
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,oval=P.oval,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp;
var sin=Math.sin,pi=Math.PI,stamp=P.stamps(true);
var ink='#231a40',brass='#a85424',gold='#ffba33',sun='#fff19c',white='#ffffed';
var deep='#103b67',jade='#058b75',mint='#69ffa9',aqua='#75fbff',sky='#4996ff';
var plum='#81255d',pink='#ff6286',blush='#ffbec0';

function read(c,events,i){
  var a=c.lamp,ids=events[i].ids||[],b={at:c.V.gclk,heals:[]};
  a.pulses.push(b);
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil||w.u.side!==c.u.side)continue;
    if(e.t==='heal'&&e.v>0&&!e.drain)b.heals.push(e.id);
    if(a.pulses.length!==1)continue;
    if(e.t==='cleanse')a.clean.push(e.id);
    if(e.t==='gauge'&&e.by===a.id&&e.v>0)a.gains.push({id:e.id,n:e.v});
    if(M.wardEvent(c,w,events,i,ward))a.guards.push({id:e.id,shield:w.u.buffs.shd});
  }
  if(a.pulses.length===1&&a.clean.length)c.sfx('star');
  else if(b.heals.length)c.sfx(a.pulses.length===a.count?'heal':'chant');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('genie',big),{guest:'genie',tier:big?5:4,own:1,
    motion:big?'세 번 연기를 감아 연꽃 보호막 두르기':'램프 연기로 두 번 별빛 나누기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(c.e.dur+.18).castPose(big?pink:mint);
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,l=v.cam?v.cam.x:0,t=v.cam?v.cam.y:0;

      var w=v.W/v.k,h=v.H/v.k,k=Math.min(1.36,w/196,h/122),side=x-l>w*.5?-1:1;
      var a=M.bindCast(c,'lamp',read,{big:big,count:c.S.tempo.count,
        x:Math.max(l+36*k,Math.min(l+w-36*k,x+side*78*k)),side:side,on:c.on,
        y:Math.max(t+92*k,Math.min(t+h-19*k,y+26*k)),scale:k,sim:v.sim,
        pulses:[],clean:[],gains:[],guards:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))
        c.fx('wishLamp',{a:a,dur:c.e.dur+.7});
    },cancel:M.cancelCast
  });
});
function gem(g,x,y,k,col){
  place(g,x,y,0,k);
  poly(g,ink,[0,-5,4,0,0,5,-4,0]);
  poly(g,col,[0,-4,3,0,0,4,-3,0]);
  poly(g,white,[0,-4,0,1,-3,0]);
  g.restore();
}

function petal(g,angle,k){
  place(g,0,9,angle,k);
  poly(g,plum,[0,1,-6,-6,-6,-13,-2,-19,0,-24,5,-17,7,-9,5,-4]);
  poly(g,pink,[0,0,-5,-7,-5,-13,0,-21,4,-16,6,-9,4,-5]);
  poly(g,blush,[0,0,-5,-7,-5,-13,0,-21,-2,-12]);
  poly(g,sun,[0,0,1,-12,3,-7]);
  g.restore();
}

function lamp(g){
  for(var i=0;i<3;i++){
    g.beginPath();g.arc(15,-5,7.2,-2,1.92);
    g.strokeStyle=[ink,brass,gold][i];g.lineWidth=[6,4,2.3][i];g.stroke();
  }
  poly(g,ink,[-11,13,-5,7,5,7,11,13,8,15,-8,15]);
  poly(g,gold,[-9,13,-4,9,4,9,9,13]);
  g.beginPath();g.moveTo(-30,-14);
  g.bezierCurveTo(-24,-8,-17,12,0,11);
  g.quadraticCurveTo(15,11,17,-5);g.lineTo(-10,-5);
  g.quadraticCurveTo(-19,-4,-22,-14);g.closePath();
  g.strokeStyle=ink;g.lineWidth=3;g.stroke();g.fillStyle=brass;g.fill();
  g.beginPath();g.moveTo(-29,-14);
  g.bezierCurveTo(-21,-1,7,18,16,-4);g.lineTo(-11,-4);
  g.quadraticCurveTo(-19,-4,-22,-14);g.fillStyle=gold;g.fill();
  stroke(g,-27,-12,-8,-2,5,3,gold,white);
  stroke(g,-15,-4,14,-4,5,4,sun,white);
  poly(g,ink,[-16,-4,-10,-9,-4,-10,0,-15,4,-10,10,-9,16,-4]);
  poly(g,gold,[-13,-5,-8,-8,-3,-9,0,-13,3,-9,9,-8,13,-5]);
  poly(g,sun,[-11,-5,-3,-9,0,-13,-2,-6]);
  gem(g,0,-14,.78,mint);gem(g,0,2,1.22,jade);
  oval(g,-26,-14,5,1.8,ink);oval(g,-26,-14,4,1,aqua);
}
function star(g){
  poly(g,brass,[0,-10,2.9,-2.9,8,0,2.9,2.9,0,10,-2.9,2.9,-8,0,-2.9,-2.9]);
  poly(g,gold,[0,-9,2.4,-2.4,7,0,2.4,2.4,0,9,-2.4,2.4,-7,0,-2.4,-2.4]);
  poly(g,white,[0,-6,1.5,-1.5,5,0,1.5,1.5,0,6,-1.5,1.5,-5,0,-1.5,-1.5]);
}
function spark(g,x,y,k){
  place(g,x,y,0,k);stamp(g,'star',-9,-11,18,22,star);g.restore();
}

function curl(g){
  g.beginPath();g.moveTo(-19,7);
  g.bezierCurveTo(-8,8,-16,-11,-1,-12);
  g.bezierCurveTo(9,-14,16,-2,9,6);
  g.bezierCurveTo(3,14,-8,12,-19,7);
  g.strokeStyle=deep;g.lineWidth=2;g.stroke();g.fillStyle=sky;g.fill();
  g.beginPath();g.moveTo(-17,7);
  g.bezierCurveTo(-6,6,-14,-11,1,-11);
  g.bezierCurveTo(15,-9,10,9,0,5);
  g.bezierCurveTo(-8,2,0,-7,4,-1);
  g.bezierCurveTo(-1,-4,-2,3,3,2);
  g.bezierCurveTo(11,-2,1,-13,-5,-4);
  g.quadraticCurveTo(-8,8,-17,7);g.fillStyle=aqua;g.fill();
  stroke(g,-8,-5,7,-8,-8,3,aqua,white);
}
function roll(g,x,y,r,k,side){
  place(g,x,y,r,k);g.scale(side,1);
  stamp(g,'curl',-20,-14,34,28,curl);g.restore();
}
function flower(g){petal(g,0,1);}
function leaf(g,x,y,r,k){
  place(g,x,y,r,k);stamp(g,'petal',-8,-16,16,27,flower);g.restore();
}

function wish(g,a,n,t,d,small,still){
  var last=n===a.count,beat=still?.52:sin(pi*B.sat(d/.54));
  var rise=still?1:out(t/.56),open=still?1:ramp((t-.16)/.34);
  var release=still?0:last?ramp((d-.24)/.65):0;
  var x=-26+26*rise,y=-14-(a.big?47:42)*rise;
  var sway=still?0:sin(t*8)*5,span=rise*(a.big?1:.8);
  g.save();g.globalAlpha*=1-release;
  g.beginPath();g.moveTo(-26,-14);
  g.bezierCurveTo(-26-9*span,-14-27*span,-26+(40+sway)*rise,-14-6*span,-26+18*rise,-14-23*span);
  g.bezierCurveTo(-26-(8+sway)*rise,-14-39*span,-26+(47+sway)*rise,y+19*span,x,y);
  g.lineCap='round';
  for(var i=0;i<4;i++){
    g.strokeStyle=[deep,sky,aqua,white][i];g.lineWidth=[12,9,5,1.6][i]*(.25+.75*rise+.14*beat);
    g.stroke();
  }
  if(open>0){
    place(g,x,y,0,open*(a.big?1:.85)*(1+beat*.09));
    var z=still?0:sin(t*5),spread=last?beat*6:0;
    roll(g,12+spread,-3+z*6,-.3+.25*z,1.18,1);
    roll(g,-13-spread,3-z*7,.3-.4*z,1.26,-1);
    if(a.big){
      roll(g,-5+z*7,-10,.35+.48*z,1.22,-1);
      roll(g,13-z*4,12+z*4,.7-.32*z,1.04,1);
    }
    roll(g,1-z*6,4+z*2,z*.61,1.24,1);
    for(i=0;i<n;i++){
      var u=still?.5:(t*1.33+i*.37)%1;
      spark(g,18*sin(4*u+i*2),14-32*u,.82+(.24+beat*.11)*sin(pi*u));
    }
    g.restore();
  }
  g.restore();
  if(last&&!still)for(i=0;i<(small?5:a.big?16:10);i++){
    var f=(d-.12-i%4*.063)/.65;
    if(f<=0||f>=1)continue;
    spark(g,x+((i*23)%61-30)*out(f*3),y+74*f*f,.46*sin(pi*f));
  }
  stamp(g,'lamp',-33,-19,60,36,lamp);
}
function friend(v,id){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y)?w:null;
}

function spray(g){
  for(var s=-1;s<=1;s+=2){
    stroke(g,s*11,-7,s,0,5*s,4,jade,mint);
    B.spark(g,7*s,-7,3,mint,1);
  }
}
function stream(g,x,y,w,f,link,small){
  var tx=w.x*16+8,ty=w.y*16+14,dx=tx-x,dy=ty-y;
  var wave=out(f),bow=ty>y?19:13;
  if(link&&Math.hypot(dx,dy)<156){
    var mx=x+dx*(dy>30?.1:.53),my=ty+bow;
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(mx,my,tx,ty);
    g.lineWidth=small?2:3.6;g.strokeStyle=jade;g.stroke();
    g.lineWidth=small?1:1.7;g.strokeStyle=mint;g.stroke();
    if(!small){
      var z=1-wave;
      spark(g,z*z*x+2*z*wave*mx+wave*wave*tx,z*z*y+2*z*wave*my+wave*wave*ty,.74);
    }
  }
  place(g,tx,ty,0,.74+.3*wave);
  stamp(g,'spray',-13,-12,26,18,spray);g.restore();
}
function rinse(g){
  stroke(g,0,0,10,-13,11,4,sky,aqua);gem(g,10,-13,.76,aqua);
}
function gain(g){
  poly(g,ink,[-6,3,0,-5,6,3,0,1]);poly(g,sun,[-5,2,0,-4,5,2,0,0]);
}
function wash(g,a,v,k){
  for(var i=0;i<a.clean.length;i++){
    var w=friend(v,a.clean[i]);if(!w)continue;
    for(var s=-1;s<=1;s+=2){
      place(g,w.x*16+8,w.y*16+12,0,1);g.scale(s*(.48+.6*k),.32+.68*k);
      stamp(g,'rinse',-1,-18,16,20,rinse);g.restore();
    }
  }
  for(i=0;i<a.gains.length;i++){
    var h=a.gains[i];w=friend(v,h.id);if(!w)continue;
    place(g,w.x*16+8,w.y*16+16-k*5,0,.54+.014*h.n);
    stamp(g,'gain',-7,-6,14,10,gain);g.restore();
  }
}

function ward(g,a,w,v){
  if(!a.cut&&(a.pulses.length<a.count||v.gclk-a.pulses[a.count-1].at<.68))return;
  var k=w.vow.shd.p/w.vow.full;
  for(var s=-1;s<=1;s+=2)leaf(g,2*s,-1,s*(.48+k*.68),.19+k*.21);
}
function guard(v,h){
  var w=friend(v,h.id),r=w&&M.worn(v,w,'vow');
  return r&&r.shd===h.shield?w:null;
}
function rim(g){
  for(var s=-1;s<=1;s+=2)stroke(g,s*9,-6,0,3,-5*s,3,deep,aqua);
}
X.kind('wishLamp',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.pulses.length;if(a.cut||!n||v.sim.result)return;
  var b=a.pulses[n-1],small=M.compactCast(v),still=v.calmN;
  var t=still?.22:v.gclk-b.at,k=ramp(t/.58),q=still?.8:sin(pi*B.sat(t/.6));
  var age=v.gclk-a.at,x=a.x,y=a.y-3*q;
  g.save();g.globalAlpha*=B.sat((1-f)*6);
  if(k<1){
    g.save();g.globalAlpha*=1-ramp((k-.6)/.4);
    var links=0;
    for(var i=0;i<b.heals.length;i++){
      var w=friend(v,b.heals[i]);if(!w)continue;

      var high=n>1;
      stream(g,x-a.side*a.scale*(high?10:26),y-a.scale*(high?54:14),w,k,
        a.on&&links++<(small?2:4),small);
    }
    if(n===1)wash(g,a,v,k);
    g.restore();
  }
  if(a.on&&M.visibleCaster(v,a)){
    place(g,x,y,still?0:.055*a.side*sin(age*6),a.scale);
    g.scale(a.side,1);
    wish(g,a,n,age,t,small,still);
    g.restore();
  }
  for(i=0;i<a.guards.length;i++){
    w=guard(v,a.guards[i]);if(!w)continue;
    place(g,w.x*16+8,w.y*16+13,0,1);
    if(n===a.count)for(var s=-1;s<=1;s+=2){
      leaf(g,2*s,1,s*(.37+q*.85),.48+.26*q);
      leaf(g,s,2,s*(.18+q*.54),.42+.17*q);
    }
    stamp(g,'rim',-11,-8,22,14,rim);
    g.restore();
  }
  g.restore();
}});
M.solo.genie={floor:1,delay:.08,span:.62,
  scene:function(g,p){
    var a=p.lamp;if(!a||a.cut||p.landed||a.sim.result||!a.on)return;
    for(var s=-1;s<=1;s+=2)stroke(g,a.x+s*20,a.y+14,a.x,a.y+19,4*s,2,brass,sun);
  },
  draw:function(g,p,t,v){
    var a=p.lamp;if(!a||a.cut||a.pulses.length!==a.count||v.sim.result)return;
    for(var i=0;i<a.guards.length;i++){
      var w=guard(v,a.guards[i]);if(!w)continue;
      place(g,w.x*16+8,w.y*16+13,0,.52);
      for(var s=-1;s<=1;s+=2)leaf(g,0,9,s*(1.34-out(t)*.74),1);
      spark(g,0,4,.78);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var stamp=P.stamps(true),sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,pi=Math.PI;
var ink='#161632',indigo='#35266d',blue='#215bd5',sky='#64dcff',ice='#bdffff',snow='#fffef4';
var brass='#994129',gold='#ffb52b',sun='#fff393',ruby='#d91b59',pink='#ff90a8',mint='#81ffd4';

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

  var last=big?a.plan[a.plan.length-1]:0;
  var fall=calm?1:big?(end?1:sat(1-(last-t)/.32)):sat(age/.31);
  var after=calm?.27:Math.max(0,age-(big?0:.31));
  var soar=calm?0:big?out(t/.3):1;
  var lift=(big?41:31)*soar*(1-fall*fall),rise=out(after/.27);
  var start=big&&!v.skillPreview?.11+.24*soar:.11;
  var length=a.len*(start+(.76-start)*ramp(fall)+.12*rise),dx=Math.cos(a.r),side=dx<-.01?-1:1;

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

  if(v.skillPreview)g.scale(1,.79);
  if(a.big)ranks(g,a,t,v,small);
  if(d<.68){
    var tip=ended?a.len+7*sin(pi*sat(d/.58)):Math.min(a.len,26)+(a.len-Math.min(a.len,26))*pre;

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


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval;
var ramp=P.ramp,out=P.out,stroke=P.stroke,sat=B.sat,spark=B.spark,pi=Math.PI,sin=Math.sin;
var ink='#27203b',brass='#8c4832',amber='#e58a37',gold='#ffcf5b',cream='#fff3ac',white='#ffffef';
var deep='#204269',cobalt='#24749e',sea='#33c1c0',ice='#b3ffec',fern='#167255',leaf='#6ef2a2';
function live(w,r,k){
  var b=r[k];return b&&b===w.u.buffs[k]&&b.t>0&&b.p>0;
}
function keep(a,w){
  var r=w.shelter;
  return live(w,r,'def')||live(w,r,'shd');
}

function grant(c,w,k){
  var b=w.u.buffs[k],a=c.shelter,v=c.V;
  if(!b||b.p<=0||b.t<=0||w.u.dead)return;
  var r=w.shelter;
  if(!r||r.epoch!==v.wearEpoch)r=w.shelter={epoch:v.wearEpoch,draw:guard,keep:keep};
  r.a=a;r[k]=b;
  if(k==='shd'){r.block=null;r.open=v.gclk;}
  var z=a.gifts[w.u.id]||(a.gifts[w.u.id]={id:w.u.id});
  z[k]=b;
}
function read(c,ev,i){
  var v=c.V,a=c.shelter,e=ev[i],b={at:v.gclk,heal:[],clean:[]};
  a.pulses.push(b);
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.ids&&e.ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side!==c.u.side)continue;
    if(h.t==='buff'&&h.p>0&&(h.s==='def'||(a.big&&h.s==='shd')))grant(c,w,h.s);
    if(h.t==='heal'&&h.v>0&&!h.drain)b.heal.push({id:h.id,hp:h.v});
    if(h.t==='cleanse')b.clean.push(h.id);
  }
  if(b.heal.length)c.sfx('heal');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('heiter',big),{guest:'heiter',own:1,tier:big?5:4,
    motion:big?'금빛 날개로 감싸고 세 번 회복하기':'잔에 빛을 모아 두 번 회복하기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.32:.23).castPose(cream).sfx('holy');

      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,left=x-v.cam.x,wide=v.W/v.k,top=y-v.cam.y;
      var dx=0;
      for(var i=0;i<c.tiles.length;i++)dx+=c.tiles[i][0]-c.ux;
      var side=left<68?1:wide-left<68?-1:dx>0?-1:1;
      var z=top<52?1:Math.min(1,(top-4)/67);
      var a=M.bindCast(c,'shelter',read,{big:big,s:side,x:x,y:y,
        ox:x+side*30,oy:y+(top<52?32:-32*z),z:z,pulses:[],gifts:Object.create(null)});
      if(c.on)c.fx('votiveCup',{a:a,dur:c.e.dur+1.14});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);}))
        c.fx('votiveDew',{a:a,dur:c.e.dur+.69});
    },cancel:M.cancelCast
  });
});

function quill(g,cool,small){
  var edge=cool?deep:brass,base=cool?sea:gold,lit=cool?ice:cream;
  g.beginPath();g.moveTo(0,1);g.bezierCurveTo(3,-7,10,-2,19,-11);
  g.quadraticCurveTo(17,-4,13,-2);g.lineTo(15,-2);g.quadraticCurveTo(11,3,0,1);
  g.fillStyle=edge;g.fill();
  poly(g,base,[1,0,5,-3,12,-5,17,-8,13,-3,9,-1,13,-1,8,1,2,1]);
  poly(g,lit,[2,-1,6,-3,12,-5,17,-8,11,-3,7,-2,9,-1,4,0]);
  if(!small){
    poly(g,white,[3,-1,6,-3,12,-5,9,-3]);
    poly(g,edge,[6,0,9,-1,7,1]);
    stroke(g,-2,2,15,-6,2,1,base,white);
  }
}

function guard(g,a,w,v,front){
  var r=w.shelter,def=live(w,r,'def'),shield=live(w,r,'shd'),still=v.calmN,small=M.compact(v);
  var close=shield&&!still&&r.block!=null?1-ramp((v.gclk-r.block-.038)/.27):0;
  var opening=shield&&!still?1-out((v.gclk-r.open)/.26):0;
  for(var s=-1;s<=1;s+=2){
    place(g,s*3,-6,0,1);g.scale(s,1);
    if(!front){
      if(def){
        poly(g,ink,[-2,-2,3,-3,5,0,4,5,0,3]);
        poly(g,amber,[-1,-1,3,-2,4,0,3,4,0,2]);
        poly(g,cream,[0,-1,3,-2,4,0,2,0,1,1]);
      }
      if(shield){
        place(g,0,2,.15-.45*opening-.79*close,.57-.14*close);
        quill(g,true,true);
        if(!small){g.rotate(.49);g.scale(.74,.73);quill(g,false,true);}
        g.restore();
      }
    }else{
      if(def){
        poly(g,brass,[0,-2,3,-3,4,0,1,2,-2,1]);
        poly(g,gold,[0,-1,3,-2,3,0,1,1,-1,0]);
        poly(g,white,[0,-1,3,-2,1,0]);
      }
      if(shield){
        place(g,3-3.5*close,2-close,.3+close*.42,.78+.4*close);
        poly(g,deep,[-2,-4,2,-6,4,-1,1,4,-2,2]);
        poly(g,sea,[-1,-3,2,-5,3,-1,1,3,-1,2]);
        poly(g,ice,[-1,-3,2,-5,2,-2,0,1]);
        if(close>.1)spark(g,0,-1,3*close,white,close);
        g.restore();
      }
    }
    g.restore();
  }
}

function cup(g,big,k,small){
  poly(g,ink,[-10,12,-7,10,-3,9,-3,0,3,0,3,9,7,10,10,12,9,15,-9,15]);
  poly(g,brass,[-9,12,-2,9,-2,1,2,1,2,9,8,11,8,14,-8,14]);
  poly(g,gold,[-8,12,-1,9,-1,1,1,1,1,10,7,12,5,13,-7,13]);
  poly(g,cream,[-8,12,-2,10,1,10,-2,12]);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[9,-10,15,-11,18,-8,17,-3,11,1,7,0,9,-3,14,-5,14,-8,9,-7]);
    poly(g,gold,[10,-9,15,-10,17,-8,16,-4,10,0,8,0,15,-5,15,-8,10,-8]);
    g.restore();
  }
  poly(g,ink,[-13,-11,13,-11,12,-5,9,0,3,4,-3,4,-9,0,-12,-5]);
  poly(g,brass,[-12,-10,12,-10,10,-4,7,0,2,3,-3,3,-9,-1]);
  poly(g,amber,[-11,-9,10,-9,7,-2,3,1,-3,2,-8,-2]);
  poly(g,gold,[-11,-9,1,-9,-3,-5,1,2,-6,0,-10,-4]);
  poly(g,cream,[-10,-9,-5,-9,-7,-4,-5,-1,-9,-4]);
  oval(g,0,-10,13,3.9,ink);oval(g,0,-10,12,3,gold);
  oval(g,0,-10,10,2.2,'#802139');oval(g,0,-9.6,9.7,1.6,'#d23953');
  oval(g,-4,-10,3.4,.56,'#ffb59a');
  if(!small){
    poly(g,cream,[-10,-6,-5,-3,0,-5,6,-3,11,-7,7,-2,0,0,-6,-2]);
    oval(g,0,6,4,2,ink);oval(g,0,6,3,1.45,gold);
  }
  poly(g,ink,[-4,-2,0,-7,4,-2,0,3]);
  poly(g,big?sea:amber,[-3,-2,0,-6,3,-2,0,2]);
  poly(g,big?ice:white,[-3,-2,0,-6,1,-3,0,-1]);
  spark(g,-8,-11,2+2*k,white,1);
}

function halo(g,big,small,t,pulse){
  if(!small){
    B.glow(g,0,-7,44+10*pulse,big?ice:gold,.59);
    for(var i=0;i<14;i++){
      var a=t*.28+2*pi*i/14,r=(i%2?42:61)+pulse*6;
      place(g,0,-6,a,1);g.globalAlpha*=.17;
      poly(g,cream,[0,0,r,-3,r*1.1,2]);g.restore();
    }
  }
  g.save();g.scale(1,.56);
  B.ring(g,0,-8,big?23:19,1.2,gold,.89);
  B.ring(g,0,-8,big?21:17,.65,white,.82);
  g.restore();
}
function wings(g,big,n,k,h,small){
  var cnt=small?3:big?6:4;
  for(var s=-1;s<=1;s+=2){
    place(g,s*9,-4,0,1);g.scale(s,1);
    for(var j=cnt-1;j>=0;j--){
      var f=j/(cnt-1),spread=big?.92:.69;
      var angle=.47-.52*k+f*spread-.08*h+(big?.08*(2-n):0);
      var z=(big?1.96:1.31)*(.61+.39*k)*(1-.39*f);
      place(g,4-4*f,f*3,angle,z);
      quill(g,big&&j%2===1,small);
      g.restore();
    }
    if(!small)for(j=0;j<3;j++){
      place(g,1,1+j*.9,.35*j-.22*k,.76-j*.1);quill(g,false,true);g.restore();
    }
    g.restore();
  }
}

function pour(g,a,b,v,x,y,age,small){
  if(age>.58)return;
  var t=v.calmN?.22:age,head=out((t+.026)/.24),tail=ramp((t-.28)/.3);
  var count=small?8:14;
  for(var j=0;j<b.heal.length;j++){
    var h=b.heal[j],w=v.vu[h.id];
    if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
    var dx=w.x*16+8-x,dy=w.y*16+11-y,d=Math.hypot(dx,dy);
    if(d>117)continue;
    var bend=a.s*(14+4*(j%3)),power=.82+.48*sat(h.hp/126);
    var px=x,py=y;
    for(var i=0;i<=count;i++){
      var f=tail+(head-tail)*i/count,q=1-f;
      var u=x+dx*f*f*(3-2*f)-3*q*f*(bend*q-f*6*a.s);
      var z=y+dy*f-9*q*f+3*sin(pi*2*f)*q;
      if(i){
        var thick=power*(1.2+1.4*sin(pi*f))*(1-tail);
        B.line(g,px,py,u,z,thick+1.5,a.big?cobalt:brass,.77);
        B.line(g,px,py,u,z,thick,a.big?sea:amber,1);
        B.line(g,px,py,u,z,thick*.5,white,1);
      }
      px=u;py=z;
    }
    if(!small)for(var k=0;k<3;k++){
      var r=sat((t-k*.073)/.34),l=1-r;
      if(!r||r>=1)continue;
      var xx=x+dx*r*r*(3-2*r)-3*l*r*(bend*l-r*6*a.s)+(k-1)*sin(pi*r)*5;
      var yy=y+dy*r-9*l*r+3*sin(2*pi*r)*l;
      oval(g,xx,yy,1.6,2,a.big?ice:gold);oval(g,xx,yy-.4,.84,1,white);
    }
    spark(g,px,py,3.4*(1-tail),cream,1);
  }
}
X.kind('votiveCup',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.pulses.length,b=a.pulses[n-1],small=M.compact(v),still=v.calmN;
  var t=still?.6:v.gclk-a.at,age=a.end==null?0:v.gclk-a.end;
  var h=still?.6:b?1-ramp((v.gclk-b.at)/.48):0;
  var rise=out(t/.38),k=still?.87:ramp(t/.51)*(1-ramp((age-.52)/.55));
  var x=a.ox-a.s*(1-rise)*19,y=a.oy+(a.y-a.oy)*(1-rise)-2*h;
  var z=a.z*(small?.73:1)*(.66+.34*rise);
  var elapsed=b?v.gclk-b.at:1,tilt=b&&b.heal.length?(still?.23:.38*(1-ramp((elapsed-.22)/.31))):0;
  place(g,x,y,0,z);
  g.globalAlpha*=1-ramp((age-.42)/.66);
  halo(g,a.big,small,t,h);
  wings(g,a.big,n,k,h,small);
  g.save();g.rotate(-a.s*tilt);cup(g,a.big,h,small);g.restore();
  if(!small){
    for(var i=0;i<(a.big?8:4);i++){
      var j=(i*.38+t*.9)%1,dx=sin(i*4+1)*(13+22*j);
      spark(g,dx,-9-20*j,3*sin(pi*j),i%2?ice:cream,1);
    }
  }
  g.restore();
  if(b)pour(g,a,b,v,x-a.s*z*(11*Math.cos(tilt)+10*sin(tilt)),y+z*(11*sin(tilt)-10*Math.cos(tilt)),elapsed,small);
}});

function unbind(g,q,small){
  for(var s=-1;s<=1;s+=2){
    place(g,s*(3+11*q),-7-6*q,s*q,1-q*.62);g.scale(s,1);
    poly(g,ink,[-2,-3,4,-3,7,0,4,4,-2,3,2,0]);
    poly(g,'#bf8ee1',[-1,-2,4,-2,6,0,4,3,-1,2,3,0]);
    poly(g,white,[1,-1,4,-2,5,0,3,1]);
    if(!small)spark(g,-3,-1,3,ice,1);
    g.restore();
  }
}
function bud(g,hp,q,small){
  var amp=.69+.37*sat(hp/100);
  for(var s=-1;s<=1;s+=2){
    place(g,s*3,-2-8*q,-s*(.24+q*.72),amp);g.scale(s,1);
    poly(g,fern,[0,0,2,-4,10,-6,8,-1,3,1]);
    poly(g,leaf,[0,0,3,-3,9,-5,6,-1,2,0]);
    poly(g,ice,[1,0,4,-3,9,-5,5,-2]);
    if(!small)spark(g,9,-5,3.5*(1-q),white,1);
    g.restore();
  }
}
X.kind('votiveDew',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var b=a.pulses[a.pulses.length-1];if(!b)return;
  var small=M.compact(v),still=v.calmN,t=v.gclk-b.at;
  if(t>.62)return;
  var q=still?.47:ramp(t/.6);
  for(var i=0;i<b.heal.length+b.clean.length;i++){
    var clean=i>=b.heal.length,h=clean?null:b.heal[i];
    var w=v.vu[clean?b.clean[i-b.heal.length]:h.id];
    if(!w||w.gone||w.u.veil||w.u.dead||!v.onScreen(w.x,w.y))continue;
    place(g,w.x*16+8,w.y*16+14,0,small?.76:1);
    g.globalAlpha*=1-ramp((t-.23)/.38);
    if(clean)unbind(g,q,small);
    else bud(g,h.hp,q,small);
    g.restore();
  }
}});
M.solo.heiter={floor:1,delay:.055,span:1.07,
  scene:function(g,p){
    var a=p.shelter;if(!a||a.cut||p.landed)return;

    stroke(g,p.x-10,p.y+6,p.x+10,p.y+6,3,2,amber,cream);
  },
  draw:function(g,p,t,v){
    var a=p.shelter;if(!a||a.cut||a.end==null)return;
    var j=0;
    for(var id in a.gifts){
      var w=v.vu[id];
      if(!w||w.gone||w.u.dead||w.u.veil||!live(w,a.gifts[id],'shd')||!v.onScreen(w.x,w.y))continue;

      var s=j%2?1:-1,u=ramp((t-j%3*.067)/.86);
      var x=w.x*16+8+s*(9+5*sin(pi*u)),y=w.y*16+12-27*(1-u);
      place(g,x,y,s*(1.2-1.72*u),.57-.24*u);g.scale(-s,1);
      quill(g,j%2,true);g.restore();
      spark(g,x,y,2.2,white,1-u);j++;
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,ramp=P.ramp,out=P.out,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#100d22',blue='#35215a',violet='#7931d2',lilac='#c89aff',pink='#ff65d6',ice='#8bf6ff';
var brass='#ab5534',gold='#ffc550',ivory='#fff7d9',white='#fffefb',red='#dd3052';
function read(c,events,i){
  var a=c.quill,v=c.V,e=events[i],id=e.ids&&e.ids[0],w=v.vu[id];
  var n=a.taps.length,b={at:v.gclk,i:n,hit:false};
  a.taps.push(b);
  if(e.last)a.end=b;
  if(!w||w.gone||w.u.veil||w.u.side===c.u.side)return;
  a.tid=id;
  b.x=w.x*16+8;b.y=w.y*16+7;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.id===a.id&&h.t==='blink')a.jump={x:h.x*16+8,y:h.y*16+13};
    if(h.id!==id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)b.hit=true;
    if(!e.last)continue;
    if(h.t==='buff'&&h.s==='atk'&&h.p<0&&w.u.buffs.atk&&w.u.buffs.atk.p===h.p)
      M.clasp(c,w,'buffs','atk',smudge);
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.loss=-h.v;
  }
  if(!b.hit)return;
  if(e.last){
    c.boom(a.big?'fireRoar':'slash').shake(a.big?.4:.29).stop(a.big?.08:.055);
    if(!c.calm)c.light(w.x,w.y,a.big?42:32,pink,.68,.25);
  }else if(e.t==='beat')c.sfx(a.big?'fire':'sword');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sooyoung',big),{guest:'sooyoung',tier:big?5:4,own:1,
    motion:big?'원고지에 불을 붙여 큰 펜으로 검은 불기둥 올리기':'금촉과 은촉으로 번갈아 긋고 엇갈려 베기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(c.e.dur+.23).castPose(lilac).sfx(big?'flip':'dark');
      var o=c.e.from||[c.ux,c.uy];
      var a=M.bindCast(c,'quill',read,{big:big,tid:M.castTarget(c),plan:M.beatTimes(c.S),taps:[],
        s:c.dx<0?-1:1,ox:o[0]*16+8,oy:o[1]*16+7,x:c.cx*16+8,y:c.cy*16+7,span:c.e.dur});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('wi_kr_sooyoung',{a:a,dur:a.span+.8});
        c.fx('quillTip',{a:a,dur:a.span+.74});
      }
    },cancel:M.cancelCast
  });
});

function pen(g,x,y,r,z,silver,small){
  var rim=silver?ice:gold,dark=silver?'#336592':brass,lit=silver?white:ivory;
  place(g,x,y,r,z);
  poly(g,ink,[-.9,1,-7,-12,-5,-16,-5,-20,-3,-38,-4,-44,0,-50,4,-44,3,-38,5,-20,5,-16,7,-12,.9,1]);
  poly(g,blue,[-4,-19,-2,-41,0,-47,2,-42,3,-20]);
  poly(g,silver?'#56b7ec':violet,[-4,-20,-2,-40,-1,-41,-1,-19]);
  poly(g,rim,[-3,-43,0,-48,3,-43,0,-39]);
  poly(g,lit,[-2,-43,0,-47,0,-41]);
  poly(g,dark,[-5,-19,5,-19,5,-16,-5,-16]);
  poly(g,rim,[-5,-19,3,-19,3,-17,-5,-17]);
  poly(g,lit,[-3,-19,-1,-19,-1,-16,-3,-16]);
  poly(g,dark,[0,0,-6,-12,-4,-15,4,-15,6,-12]);
  poly(g,rim,[-6,-12,-4,-15,1,-15,4,-11,0,0]);
  poly(g,lit,[-6,-12,-3,-15,-2+sin(r),-14,-2,-7]);
  poly(g,ink,[0,0,-.7,-9,.7,-9]);
  oval(g,0,-9,1.65,1.65,ink);
  if(!small){
    poly(g,lilac,[2,-37,3,-34,4,-21,2,-25]);
    for(var j=0;j<3;j++){
      var h=-35+j*5;
      poly(g,j===1?rim:lit,[-1,h,0,h-2,1,h,0,h+2]);
    }
    poly(g,white,[-6,-12,-2,-14,-4,-11]);
    oval(g,-.4,-8.6,.62,.5,silver?ice:pink);
  }
  g.restore();
}
function target(a,v){
  if(a.end)return a.end.x!=null?a.end:a;
  var w=v.vu[a.tid];
  return w&&!w.gone&&!w.u.veil?{x:w.x*16+8,y:w.y*16+7}:a;
}

function swipe(g,b,s,d,small,still){
  var last=b.i>=6,z=last?1.22:1,fade=1-ramp((d-(last?.2:.04))/(last?.25:.14));
  if(!b.hit||fade<=0)return;
  var u=still?1:out(d/.095),w=(last?8:5)*fade,m=b.i%3;
  place(g,b.x,b.y,0,z);g.scale(s,1);g.globalAlpha*=fade;
  var x=(last?39:28)*u,y=(last?23:12+m*4)*u,col=b.i%2?ice:pink;
  g.rotate((m-1)*.11);
  stroke(g,-31,-18,x,y,2,w+3,col,lilac);
  stroke(g,-32,-19,x,y,-1,w,ink,blue);
  if(!small){
    stroke(g,-18,-14,x+5,y,4,1.25,white,white);
    for(var i=0;i<5;i++){
      var q=out((d+.015)/(.12+i*.03)),dx=x+q*(3+i*3),dy=y+q*(i%2?i+2:-i*2);
      oval(g,dx,dy,(i%3+1)*.85,.9+i%2,ink);
      oval(g,dx-.5,dy-.6,.65,.4,col);
    }
  }
  g.restore();
}

function twins(g,a,v,t,small,still){
  var n=a.taps.length,now=v.gclk,i;
  for(i=n-1;i>=0;i--){
    var b=a.taps[i],d=now-b.at;
    if(d>.46||small&&i<n-2)break;
    swipe(g,b,(i%2?-1:1)*a.s,d,small,still);
  }
  var dest=target(a,v),split=still?1:out(t/a.plan[0]),after=a.end?now-a.end.at:0;
  for(i=0;i<2;i++){
    var s=(i?-1:1)*a.s,k=n+(n%2===i?0:1),prev=a.taps[k-2];
    var age=prev?now-prev.at:1,lead=still||k>=a.plan.length?0:ramp((t-a.plan[k]+.086)/.086);
    var reach=still?0:age<.072?1+out(age/.072):2*(1-ramp((age-.072)/.1));
    if(k>=a.plan.length&&age>.072&&!still)reach=2+.44*out((age-.072)/.24);
    var u=lead+reach-1,arc=reach>0&&!still&&age>.072&&k<a.plan.length?sin(pi*reach*.5):0;
    var x=dest.x+s*22*u,y=dest.y+14*u-25*arc;
    if(prev&&age<.072&&prev.hit&&!still){x=prev.x+s*22*u;y=prev.y+14*u;}
    var fade=1-ramp((after-.12)/.26);
    if(!fade)continue;
    g.save();g.globalAlpha*=fade;
    pen(g,a.ox+(x-a.ox)*split,a.oy+(y-a.oy)*split,-s*(.85-.21*u)*split,
      (small?.72:1)*(.55+.45*split),i===1,small);
    g.restore();
  }
}

function flame(g,x,y,w,h,t,phase,small){
  var k=sin(t*15+phase),l=cos(t*11+phase);
  g.save();g.translate(x,y);g.scale(w,h);
  for(var i=0;i<3;i++){
    g.save();g.scale(1-i*.14,1-i*.097);g.fillStyle=i===0?pink:i===1?violet:ink;
    g.beginPath();g.moveTo(-.1,.04);
    g.bezierCurveTo(-1.1,.03,-1.1,-.22,-.85+k*.16,-.59);
    g.quadraticCurveTo(-.84,-.4,-.47,-.38);
    g.bezierCurveTo(-.68+k*.19,-.66,.32,-.72,-.27+.46*l,-1);
    g.bezierCurveTo(.81,-.74,.13,-.58,.56,-.39);
    g.quadraticCurveTo(.89,-.5,.8+.18*k,-.71);
    g.bezierCurveTo(1.28,-.39,1.13,.04,-.1,.04);g.fill();
    g.restore();
  }
  if(!small){
    poly(g,lilac,[-.63,-.33,-.5,-.18,-.13,-.08,-.46,-.1]);
    poly(g,ivory,[.49,-.3,.54,-.18,.25,-.08]);
  }
  g.restore();
}

function sheet(g,hot,t,j,small){
  poly(g,ink,[-10,-13,5,-13,10,-8,10,14,-10,14]);
  poly(g,hot?'#ffc08c':ivory,[-9,-12,5,-12,9,-8,9,13,-9,13]);
  poly(g,hot?red:'#d9998e',[4,-12,9,-7,4,-7]);
  poly(g,white,[-9,-12,4,-12,4,-10,-8,-10,-8,11,-9,13]);
  g.fillStyle=red;g.fillRect(-7,-9,7,2);
  if(!small){
    g.beginPath();
    for(var i=0;i<=4;i++){
      g.moveTo(-7,-5+i*3.7);g.lineTo(7,-5+i*3.7);
      g.moveTo(-7+i*3.5,-5);g.lineTo(-7+i*3.5,9.8);
    }
    g.lineWidth=.56;g.strokeStyle='#c77669';g.stroke();
  }

  g.fillStyle=blue;g.beginPath();
  for(var m=0;m<3;m++)g.rect(-6,-4+m*3.7,12-((m+j)%3)*3,1.65);
  g.fill();
  g.fillStyle=red;g.fillRect(3,6,3,3);
  if(hot)flame(g,0,13,8,12+12*hot,t,j,small);
}
function circle(g,a,v,t,small,still,front){
  var b=target(a,v),d=a.end?v.gclk-a.end.at:0;
  if(d>.25)return;
  var clock=still?0:t,n=small?3:6;
  for(var j=0;j<n;j++){
    var r=clock*2.3+j*2*pi/n+.28,y=sin(r),x=cos(r);
    if((y>0)!==front)continue;
    var u=still?1:out((t-j*.013)/.23);if(u<=0)continue;
    var close=still?0:ramp((t-a.plan[8])/.56);
    var dx=x*(43-12*close),dy=-10+y*29+3*sin(9*clock+j);
    var heat=a.taps[small?j*3:j%3*3+(j>2?1:0)];
    var hot=heat&&heat.hit?still?.72:out((v.gclk-heat.at+.04)/.22):0;
    var peel=still?0:out(d/.26);
    place(g,a.ox+(b.x-a.ox+dx*a.s)*u+15*x*peel,a.oy+(b.y-a.oy+dy)*u-21*peel-18*sin(pi*u),
      a.s*(x*.24+.16*sin(6*clock+j)+x*peel),(.8+.14*y)*u);
    g.globalAlpha*=1-ramp(d/.25);g.scale(.82+.18*cos(r*2),1);
    sheet(g,hot,clock,j,small);
    g.restore();
  }
}

function pyre(g,a,v,t,small,still){
  var b=target(a,v),clock=still?0:t,d=a.end?v.gclk-a.end.at:0;
  if(d>.63)return;
  for(var i=a.taps.length-1;i>=0;i--){
    var h=a.taps[i],age=v.gclk-h.at;if(age>.19)break;
    if(!h.hit||h===a.end||small&&i!==a.taps.length-1)continue;
    var k=still?.8:1-ramp(age/.19);
    flame(g,h.x+((i%3)-1)*6*a.s,h.y+6,6*k,11+10*k,clock,i,small);
  }
  if(a.end&&a.end.hit){
    var u=still?.75:out((d+.015)/.19),cool=still?0:ramp((d-.19)/.44);
    place(g,b.x,b.y+8,0,1);g.scale(a.s,1);g.globalAlpha*=1-ramp((d-.28)/.35);
    for(i=-1;i<=1;i+=2){
      place(g,i*(13+5*u),0,i*.32,1);
      flame(g,0,0,10*u,(40+5*i)*u*(1-.56*cool),clock,i,small);g.restore();
    }
    flame(g,0,0,19*u,73*u*(1-.42*cool),clock,3,small);
    if(!small)for(i=0;i<10;i++){
      var q=(i*.37+d*1.9)%1;
      place(g,(i%2?1:-1)*(20+i*2+q*7),4-q*63,q*4+i,1-q*.73);
      poly(g,i%2?pink:ivory,[-2,-3,2,-2,2,3,-1,2]);
      poly(g,i%2?white:red,[-2,-3,2,-2,-1,0]);g.restore();
    }
    g.restore();
  }

  var draw=still?1:ramp((t-a.plan[8]+.05)/.22),drop=still?0:ramp((t-a.span+.23)/.23);
  if(draw>0&&d<.24){
    g.save();g.globalAlpha*=draw*(1-ramp((d-.07)/.17));
    pen(g,b.x+15*a.s*(1-drop),b.y-21+21*drop+(still?0:7*out(d/.15)),
      a.s*(.63-.5*drop),(.81+.47*drop)*(small?.78:1),false,small);
    g.restore();
  }
}
X.kind('quillTip',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,small=M.compact(v),still=v.calmN;
  if(a.big){
    pyre(g,a,v,t,small,still);
    circle(g,a,v,t,small,still,true);
  }else twins(g,a,v,t,small,still);
}});

X.kind('wi_kr_sooyoung',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a&&a.cut)return;
  var small=a?M.compact(v):p.lean,still=a?v.calmN:p.still,b=a?target(a,v):{x:x,y:y};
  var t=a?v.gclk-a.at:f*p.dur,d=a&&a.end?v.gclk-a.end.at:0;
  if(a&&a.big)circle(g,a,v,t,small,still,false);
  if(d>.73)return;
  if(!a)pen(g,x,y,p.dx*.75,p.up?1:.8,false,small);
  var pool=a&&a.end&&a.end.hit,wet=pool?(still?.68:out(d/.23)):0;
  var z=(still?1:out(t/.15))*(small?.7:1);
  place(g,b.x,b.y+7,0,z);g.scale(a?a.s:1,1);
  g.globalAlpha*=.74*(1-ramp((d-.23)/.5));
  var r=13+14*wet;
  oval(g,0,0,r,4+4*wet,violet);oval(g,0,0,r-2,3+4*wet,ink);
  stroke(g,-10,1,3,2,3,1.3,lilac,white);
  for(var i=-1;i<=1;i+=2){
    g.fillStyle=pink;g.fillRect(i*(r+1),-1,2,1.5);
    if(!small&&pool){
      stroke(g,i*7,0,i*(r+18),5*i,-7,6*wet,ink,violet);
      oval(g,i*(r+8),-4*i,3,1.45,ink);
    }
  }
  g.restore();
}});

function smudge(g,a,w,v){
  var q=w.hit&&!v.calmN?sin(pi*w.hit.t):0;
  place(g,6,-7,0,1);
  poly(g,ink,[-3,-2,2,-3,3,-1,-2,1]);
  poly(g,a.big?pink:ice,[-2,-1.5,2,-2,1,-1,-2,0]);
  g.translate(1,3*q);
  poly(g,ink,[0,-1,-2,2,-2,3,0,4,2,3,2,2]);
  oval(g,-.6,2,.74,.85,lilac);
  g.restore();
}
M.solo.sooyoung={floor:1,delay:.06,span:.73,
  scene:function(g,p){
    var a=p.quill;if(!a||a.cut||a.end)return;
    stroke(g,a.ox,a.oy+6,p.tx,p.ty+5,10,2.2,blue,lilac);
  },
  draw:function(g,p,t){
    var a=p.quill;if(!a||a.cut||!a.end||!a.end.hit)return;

    if(a.loss)for(var j=0;j<4;j++){
      var s=(j%2?-1:1)*a.s,k=out(t);
      stroke(g,a.end.x+12*s,a.end.y-15,a.end.x+s*(24+5*j)*k,a.end.y-39*k+7*j,
        -18*s,3*(1-t),gold,ivory);
    }
    if(a.jump)for(var i=0;i<3;i++){
      var x=a.jump.x,y=a.jump.y,h=out(t+i*.065);
      place(g,x+a.s*(i-1)*(7+9*h),y-14*h+5*i,(i-1)*.7+t,.38*(1-.55*t));
      sheet(g,0,0,i,true);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#161128',plum='#402346',steel='#4a5579',zinc='#94a9bd',silver='#ceebf1',hot='#fe5b57',tip='#fff0b0';
var blush='#ff98c4',field='#b542df',lilac='#f2baff',white='#fffdf6';
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}

function read(c,events,i){
  var e=events[i],v=c.V,a=c.forge,b={at:v.gclk,hits:[]};
  a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(h.t==='buff'&&h.s==='def'&&h.p<0&&w.u.buffs.def&&w.u.buffs.def.p===h.p)
      M.clasp(c,w,'buffs','def',rent);
  }
  if(!b.hits.length)return;
  if(e.last){
    c.boom('shieldSlam').stop(a.big?.08:.05).shake(a.big?.42:.3);
    if(!c.calm)c.light(e.from[0],e.from[1],60,field,.7,.39);
  }else if(e.t==='beat')c.sfx('zap').shake(.12);
}
D.ironCast=function(c,big){
  D.WI_FXH.con(c);c.castPose(lilac).dim(c.e.dur+.42).sfx('zap');
  var a=M.bindCast(c,'forge',read,{big:big,x:c.ux*16+8,y:c.uy*16+8,span:c.e.dur,
    hand:c.u.face<0?-1:1,taps:[]});
  if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
    c.fx('ironSpan',{a:a,dur:a.span+.78});c.fx('ironShear',{a:a,dur:a.span+.74});
  }
};

function rent(g,a,w,v){
  var k=v.calmN||!w.hit?0:sin(pi*w.hit.t);
  place(g,5+2*k,-3,k*.48,.78);
  poly(g,ink,[-3,-4,3,-6,6,-3,4,1,1,0,2,5,-2,3,-3,0]);
  poly(g,zinc,[-2,-3,3,-5,5,-3,3,0,0,-2,0,2,-2,1]);
  poly(g,silver,[-2,-3,3,-5,4,-4,-1,-1]);poly(g,hot,[-2,2,1,-1,2,2,5,1,2,4]);
  g.restore();
}
function bolt(g,x,y,angle,z){
  place(g,x,y,angle,z);
  poly(g,ink,[-10,-3,-5,-3,-5,-6,1,-6,1,-3,7,-3,10,0,7,3,1,3,1,6,-5,6,-5,3,-10,3]);
  box(g,steel,-9,-2,16,4);box(g,silver,-9,-2,16,1);
  box(g,zinc,-4,-5,4,10);box(g,white,-4,-5,4,3);box(g,steel,-4,2,4,3);
  for(var i=1;i<7;i+=2)box(g,zinc,i,-1,1,2);
  box(g,hot,6,-2,2,4);box(g,tip,6,-1,3,2);g.restore();
}

function girder(g,small){
  for(var i=0;i<4;i++){
    var x=i*11;
    place(g,x,0,0,1);if(i%2)g.scale(1,-1);
    poly(g,ink,[-2,-5,2,-5,14,5,9,5]);poly(g,zinc,[0,-5,2,-5,12,5,10,5]);
    g.restore();
  }
  box(g,ink,-2,-8,50,5);box(g,steel,-1,-7,48,3);box(g,silver,-1,-7,48,1);
  box(g,ink,-3,3,50,6);box(g,steel,-2,4,48,3);box(g,zinc,-2,4,48,1);
  for(i=0;i<5;i++){
    x=11*i;
    box(g,plum,x-2,-8,4,16);box(g,i===4?hot:zinc,x-1,-8,2,15);
    box(g,white,x-1,-7,2,2);
    if(!small){box(g,ink,x-1,3,3,4);box(g,blush,x-1,3,2,2);}
  }

  if(!small){
    poly(g,ink,[-13,-12,-4,-9,2,-9,1,-5,-5,-6,-14,-10]);
    poly(g,silver,[-13,-11,-5,-8,1,-8,-1,-7,-5,-7]);
    poly(g,steel,[-10,9,-6,5,1,4,0,6,-5,7,-10,11]);
    box(g,ink,31,-9,12,5);box(g,hot,32,-8,10,3);
    for(var n=0;n<2;n++){
      place(g,32+5*n,-8,0,1);
      poly(g,plum,[2,0,4,0,2,3,0,3]);g.restore();
    }
    box(g,white,2,-8,24,1);box(g,silver,25,5,18,1);
  }
  poly(g,ink,[-4,-7,2,-7,0,0,3,6,-4,6,-7,0]);
  poly(g,hot,[-3,-6,1,-6,-2,0,1,5,-3,5,-5,0]);box(g,tip,-4,-2,2,4);
}
function span(g,a,t,d,small,still){
  var up=still?1:out(t/.58),open=still?0:ramp((t-.44)/.72);
  var eject=still?0:out(d/.45);
  var angle=.07+open*.87-(still?0:ramp((t-1.36)/.51)*.64)+eject*.85;
  var y=21-53*up+open*15+eject*35;
  for(var i=-1;i<=1;i+=2){
    var x=7+24*open+eject*40;
    g.save();g.scale(i,1);
    if(!small){
      stroke(g,3,4,x+3,y,11,5,plum,field);
      stroke(g,3,3,x+3,y,11,2,field,lilac);
      stroke(g,6,11,x+33,y-8,41,2,field,blush);
    }
    place(g,x,y,-angle,small?.68:1);girder(g,small);g.restore();
    g.restore();
  }
}
function orbit(g,a,t,d,small,still,front){
  var rise=still?1:out((t+.04)/.36),k=still?0:out(d/.47);
  var n=a.big?4:6;
  for(var i=0;i<n;i++){
    var r=2*pi*i/n+(still?.39:t*2.55)*a.hand;
    if((sin(r)>0)!==front)continue;
    var x=(32+9*rise+44*k)*cos(r),y=sin(r)*(22+15*k)+16-21*rise;
    var fired=!a.big&&a.taps[i],s=fired&&!still?out((t+a.at-fired.at)/.19):0;
    if(s>=1)continue;
    if(!small)stroke(g,x*.72,y*.72,x+8*sin(r)*a.hand,y-4*cos(r)*a.hand,-6,3,field,lilac);
    bolt(g,x*(1+s*.5),y*(1+s*.5),r+.9*(1-s)*a.hand,(small?.48:a.big?.57:.83)*(1-s));
  }
}
X.kind('ironSpan',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compact(v),still=v.calmN;
  if(d>.68)return;
  place(g,a.x,a.y,0,1);g.globalAlpha*=1-ramp((d-.18)/.49);
  var k=still?1:out((t+.02)/.43);
  for(var j=-1;j<=1;j+=2){
    var r=(a.big?33:28)*k;
    g.strokeStyle=field;g.lineWidth=1.3;
    g.beginPath();g.ellipse(j*r,3,r,r*.48,0,0,2*pi);g.stroke();
    if(!small)stroke(g,1,3,j*2*r,3,-r*(1+.25*sin(4*t)),2,field,lilac);
    if(a.big)oval(g,j*(30+12*k),15,23,2.5,'#24102966');
  }
  if(a.big)span(g,a,t,d,small,still);
  orbit(g,a,t,d,small,still,false);g.restore();
}});
function contact(g,a,v,small,still){
  for(var j=a.taps.length-1;j>=0;j--){
    var b=a.taps[j],d=v.gclk-b.at,last=b===a.end;
    if(d>(last?.52:.19))break;
    var k=still?.18:out(d/(last?.52:.19));
    for(var i=0;i<b.hits.length&&i<(small?5:10);i++){
      var h=b.hits[i],dx=h.x-a.x,dy=h.y-a.y,r=Math.atan2(dy,dx);
      place(g,h.x,h.y,r,small?.66:1);g.globalAlpha*=1-k;
      if(!small)stroke(g,-Math.sqrt(dx*dx+dy*dy),0,12*k,0,((j%2)*2-1)*11,last?7:3,field,lilac);
      if(last)bolt(g,2+19*k,0,k*2,.95*(1-k));
      for(var s=-1;s<=1;s+=2){
        stroke(g,-4,0,7+13*k,s*(last?20:9),s*3,last?6:3,hot,tip);
        if(!small)stroke(g,0,0,23+7*k,s*(last?11:5),0,3,blush,white);
      }
      g.restore();
    }
  }
}
X.kind('ironShear',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0,small=M.compact(v);
  if(d>.62)return;
  place(g,a.x,a.y,0,1);g.globalAlpha*=1-ramp((d-.08)/.46);
  orbit(g,a,t,d,small,v.calmN,true);
  if(a.end&&!a.big){
    var r=v.calmN?19:34*(1-ramp(d/.48));
    stroke(g,-r,4,r,4,19,3,field,lilac);
  }
  g.restore();
  contact(g,a,v,small,v.calmN);
}});

M.solo.magneto={floor:1,delay:.04,span:.74,
  scene:function(g,p){
    var a=p.forge;if(!a||a.cut||a.end)return;
    var k=out(p.t/.42);
    for(var j=-1;j<=1;j+=2)stroke(g,a.x,a.y+6,a.x+j*63*k,a.y+9,-21,3,plum,blush);
  },
  draw:function(g,p,t){
    var a=p.forge;if(!a||a.cut||!a.end)return;
    var b=t<.56?t/.56:(t-.56)/.44;
    place(g,a.x,a.y,0,1);g.globalAlpha*=1-ramp((t-.58)/.42);
    for(var j=0;j<8;j++){
      var side=j%2?1:-1,x=side*(12+(22+j*4)*out(t)),y=12+sin(j*1.5)*13;
      oval(g,x,y,4,1,plum);
      bolt(g,x,y-3-sin(pi*b)*(t<.56?19:6),side*(t*8+j),.59-.17*t);
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#171632',plum='#493065',wine='#942750',pink='#fe4c87',rose='#ffadbe';
var moss='#15544c',fern='#2d9d5f',lime='#aeec56',mint='#7bffdc',ice='#cdf8f9';
var copper='#a64e24',amber='#ff942d',gold='#ffcf36',sun='#fff58c',milk='#fffdf2';
function pos(w){return {id:w.u.id,x:w.x*16+8,y:w.y*16+7};}
function read(c,ev,i){
  var a=c.pollen,v=c.V,e=ev[i],b={at:v.gclk,last:e.last,hits:[]};
  a.taps.push(b);
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    if(w.u.side===c.u.side){
      if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v>0)a.gifts.push({id:h.id,n:h.v});
      if(e.last&&h.t==='blink'&&h.id===a.id)a.jump={from:pos(w),x:h.x*16+8,y:h.y*16+7};
      continue;
    }
    if(e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect')b.hits.push(pos(w));
    if(e.last&&h.t==='status'&&h.s==='mark'&&!w.u.dead){
      var mark=w.u.st.mark;
      if(mark&&mark.p===a.power&&mark.t>0&&(!c.ally||mark.by===a.id)){
        M.clasp(c,w,'st','mark',bud);a.marks.push(h.id);
      }
    }
  }
  if(!b.hits.length)return;
  if(e.last)c.boom('starFall').stop(a.big?.049:.031).shake(a.big?.23:.13);
  else if(e.t==='beat')c.sfx('star').shake(.058);
}
D.pollenCast=function(c,big){
  D.WI_FXH.con(c);
  c.dim(c.e.dur+.32).castPose(gold).sfx('star');
  var s=c.u.face<0?-1:1,x=c.ux*16+8,y=c.uy*16+7;
  var mark=c.S.eff.find(function(h){return h.t==='status'&&h.s==='mark';});
  var a=M.bindCast(c,'pollen',read,{big:big,s:s,x:x,y:y,tiles:c.tiles,span:c.e.dur,
    plan:M.beatTimes(c.S),power:mark.p,taps:[],marks:[],gifts:[]});
  if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
    c.fx('pollenBed',{a:a,dur:a.span+.88});
    c.fx('wi_scr_tinker',{a:a,dur:a.span+.91});
  }
};
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function flash(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,c,[-10,0,-2,-2,0,-14,2,-2,10,0,2,2,0,14,-2,2]);
  poly(g,milk,[-7,0,-1,-1,0,-9,1,-1,7,0,1,1,0,9,-1,1]);g.restore();
}
function leaf(g,x,y,r,z,bright){
  place(g,x,y,r,z);
  poly(g,ink,[-1,0,-8,-9,-7,-16,2,-23,8,-16,7,-9]);
  poly(g,moss,[0,0,-7,-10,-6,-16,2,-22,7,-16,6,-10]);
  poly(g,bright?mint:lime,[0,-1,-6,-12,-5,-16,2,-22,0,-10]);
  poly(g,fern,[1,-6,2,-18,6,-15,6,-11]);
  poly(g,ice,[0,-3,0,-13,2,-19]);g.restore();
}

function bell(g,k,quiet){
  var w=quiet?0:k*4;
  place(g,0,3,quiet?0:.27*k,1);
  poly(g,ink,[-14,10,-10,6,-7,-6,-3,-10,5,-10,9,-5,11,4,15,10,8,13,-9,13]);
  poly(g,copper,[-12,10,-8,6,-4,-8,4,-9,9,-4,10,5,13,10,7,12,-7,12]);
  poly(g,amber,[-12,10,-8,5,-6,-5,0,-9,6,-7,9,1,8,4,3,9,-2,6,-7,9]);
  poly(g,gold,[-9,7,-6,-5,-2,-7,2,-6,6,0,7,7,1,5,-1,7,-5,4]);
  poly(g,milk,[-7,3,-5,-4,-2,-6,-3,1,-5,-1]);
  poly(g,milk,[-13,10,-6,7,-2,9,3,7,8,9,13,9,9,11,3,9,-2,11,-6,9]);
  poly(g,ink,[-2,10,1,10,w+2,18,w-2,18]);
  poly(g,gold,[-1,10,1,10,w,18]);
  place(g,w,18,0,.87);
  poly(g,ink,[-5,0,0,-5,5,0,0,6]);poly(g,sun,[-4,0,0,-4,4,0,0,5]);
  box(g,-2,-2,3,3,milk);g.restore();
  leaf(g,0,-8,-.98,.69,false);leaf(g,0,-7,.96,.78,false);
  poly(g,ink,[-8,-9,-4,-14,4,-14,9,-9,5,-7,3,-4,-1,-8,-5,-5]);
  poly(g,lime,[-7,-10,-3,-13,4,-13,8,-9,4,-9,3,-6,-1,-10,-4,-7]);g.restore();
}
function petal(g,x,y,r,z,hot){
  place(g,x,y,r,z);
  poly(g,ink,[-2,1,-7,-10,-6,-16,-1,-21,1,-18,4,-20,7,-11,4,-4]);
  poly(g,hot?wine:moss,[-1,1,-6,-10,-5,-16,-1,-20,1,-17,4,-19,6,-11,3,-4]);
  poly(g,hot?pink:mint,[0,-2,-5,-10,-5,-16,-1,-20,1,-17,4,-19,5,-13,2,-8]);
  poly(g,hot?rose:ice,[-3,-9,-5,-14,-1,-20,1,-17,4,-19,4,-16,0,-13]);
  poly(g,milk,[-5,-15,-1,-20,1,-17,-2,-16]);
  g.restore();
}

function clock(g,t,k,small,quiet){
  var angle=quiet?0:t*pi*2;
  for(var j=0;j<8;j++){
    var r=j*pi/4+angle*.38;
    place(g,0,0,r,1);petal(g,0,-7,.21+.13*k,.86+.1*k,j%2===0);g.restore();
  }
  place(g,0,0,-angle,1);
  for(var i=0;i<2;i++){
    g.beginPath();
    for(j=0;j<8;j++){
      g.rotate(pi/4);g.rect(-3+i,-16+i,6-2*i,6-2*i);
    }
    g.fillStyle=i?gold:ink;g.fill();
  }
  g.restore();
  oval(g,0,0,14,14,ink);oval(g,0,0,12.6,12.6,copper);oval(g,0,-1,12,12,gold);
  oval(g,0,0,10,10,plum);oval(g,0,1,9,9,ink);
  g.beginPath();
  for(j=0;j<8;j++){
    g.rotate(pi/4);g.rect(-.8,-9,1.6,j%2?1.6:3);
  }
  g.fillStyle=sun;g.fill();
  place(g,0,0,angle,1);
  poly(g,mint,[-1,1,-1,-5,0,-10,1,-5,1,1]);g.restore();
  place(g,0,0,1.24+angle*.33,1);
  poly(g,pink,[-2,1,0,-7,2,1]);g.restore();
  flash(g,0,0,0,.32,sun);box(g,-1,-1,2,2,milk);
  if(!small)for(j=0;j<4;j++){
    r=j*pi*.5+angle*.38+.22;
    flash(g,25*sin(r),-25*cos(r),r,.31+.15*k,sun);
  }
}
function flower(g,a,x,y,t,k,d,small,quiet){
  var z=(1-ramp(d/.61))*(.53+.47*out(t/.16));
  if(z<=0)return;
  place(g,x,y,0,z);g.scale(a.s,1);
  if(a.big)clock(g,t,k,small,quiet);
  else bell(g,k,quiet);
  if(!small){

    g.beginPath();
    for(var j=0;j<12;j++){
      var b=j*pi/6+t*2,r=(a.big?26:19)+4*sin(5*t+j),s=j%3?1.4:2.3;
      g.rect(Math.round(cos(b)*r),Math.round(sin(b)*r+2),s,s);
    }
    g.fillStyle=sun;g.fill();
  }
  g.restore();
}

function center(a){
  return {x:a.x-31*a.s,y:a.y+(a.y<43?32:-33)};
}
function vine(g,a,h,z){
  var x=a.x,y=a.y;
  stroke(g,x,y+4,h.x,h.y,21*a.s,6*z,moss,lime);
  if(!a.big)stroke(g,x+1,y+4,h.x,h.y-11,28*a.s,3*z,fern,mint);
  leaf(g,x-a.s*6,y-3,-a.s*1.31,.87*z,a.big);
  leaf(g,x-a.s*10,y-9,a.s*.18,.7*z,false);
}
function flare(g,x,y,j,z,big){
  place(g,x,y,j,z);
  for(var i=0;i<3;i++){
    g.rotate(pi*2/3);
    poly(g,ink,[-2,-2,-4,-7,0,-13,4,-7,2,-2]);
    poly(g,big?pink:amber,[-1,-2,-3,-7,0,-12,3,-7,1,-2]);
    poly(g,big?ice:sun,[-1,-5,0,-11,2,-7]);
  }
  flash(g,0,0,.37,.54,big?gold:mint);g.restore();
}
X.kind('pollenBed',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var h=center(a),d=a.end==null?0:v.gclk-a.end,k=1-ramp(d/.6),j;
  if(k>0)vine(g,a,h,k);
  if(a.end==null){
    for(j=0;j<a.tiles.length;j++){
      var cell=a.tiles[j],x=cell[0]*16+8,y=cell[1]*16+13;
      stroke(g,x-10,y-1,x+10,y-1,8,5,moss,a.big?rose:sun);
      leaf(g,x+7,y,1,.34,a.big);
    }
  }else if(a.jump&&d<.71){
    var q=a.jump,dx=q.x-q.from.x,dy=q.y-q.from.y,u=out(d/.56);
    g.save();g.globalAlpha*=1-ramp(d/.71);
    stroke(g,q.from.x,q.from.y,q.x,q.y,-12,6,fern,mint);
    for(j=0;j<6;j++){
      var r=u*(1-j/6);
      petal(g,q.from.x+dx*r+8*sin(r*2*pi),q.from.y+dy*r-9*sin(r*pi),j+u*3,.43,j%2===0);
    }
    g.restore();
  }
}});

function pollen(g,a,h,t,small,quiet){
  var i=a.taps.length,next=a.plan[i],prev=i?a.plan[i-1]:0;
  var k=ramp((t-prev)/(next-prev)),u=quiet?.62:k;
  for(var j=0;j<a.tiles.length;j++){
    var tile=a.tiles[j],x=tile[0]*16+8,y=tile[1]*16+7;
    var dx=x-h.x,dy=y-h.y,arc=(j%2?14:22)+3*(i%3),lift=sin(pi*u);
    var tx=h.x+dx*u,ty=h.y+dy*u-lift*arc;
    var rot=Math.atan2(dy-pi*arc*cos(pi*u),dx);
    if(!small){
      var r=Math.max(0,u-.43),ox=h.x+dx*r,oy=h.y+dy*r-sin(pi*r)*arc;
      g.save();g.globalAlpha*=.72;
      stroke(g,ox,oy,tx,ty,-8*a.s,3,a.big?pink:amber,a.big?ice:sun);
      g.restore();
      for(var n=1;n<4;n++){
        r=u-n*.09;
        if(r<=0)break;
        var px=h.x+dx*r,py=h.y+dy*r-sin(pi*r)*arc+(n%2?4:-4);
        box(g,px,py,2.7-.38*n,2.7-.38*n,n===1?milk:sun);
      }
    }
    place(g,tx,ty,rot,.76);
    poly(g,ink,[-7,0,0,-4,4,0,0,4]);
    poly(g,a.big?rose:gold,[-6,0,0,-3,3,0,0,3]);
    poly(g,milk,[-4,0,0,-2,2,0]);g.restore();
  }
}
function deposit(g,a,v,d,small){
  if(d>.67)return;
  var u=ramp(d/.67),j,s;
  g.save();g.globalAlpha*=1-ramp((d-.35)/.32);
  for(j=0;j<a.gifts.length;j++){
    var gift=a.gifts[j],w=v.vu[gift.id];
    if(!w||w.gone||w.u.veil||w.u.dead)continue;
    var x=w.x*16+8,y=w.y*16+6;
    for(s=-1;s<=1;s+=2){
      var r=s*(8+5*sin(pi*u));
      leaf(g,x+r,y+5-16*u,s*.69,.46+gift.n/190,false);
      if(!small)flash(g,x+r*1.5,y+3-18*u,.23,.39,sun);
    }
  }
  if(a.jump){
    var q=a.jump;
    for(j=0;j<4;j++){
      var b=j*pi/2+u;
      flash(g,q.x+16*sin(b),q.y+11*cos(b),b,.64-.25*u,mint);
    }
  }
  g.restore();
}
X.kind('wi_scr_tinker',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;

  if(!a){
    flower(g,{big:p.up,s:p.dx<0?-1:1},x,y,time,sin(f*2*pi),0,p.lean,p.still);
    return;
  }
  if(a.cut)return;
  var h=center(a),i=a.taps.length,t=v.gclk-a.at,small=M.compact(v),quiet=v.calmN;
  var b=a.taps[i-1],d=b?v.gclk-b.at:t,k=quiet?0:cos(t*3*pi/a.span);
  if(a.end==null)pollen(g,a,h,t,small,quiet);
  flower(g,a,h.x,h.y,t,k,a.end==null?0:d,small,quiet);
  if(!b)return;
  var u=d/(b.last?.39:a.big?.12:.23);
  if(u<1)for(var j=0;j<b.hits.length;j++){
    var hit=b.hits[j],z=(b.last?1:a.big?.57:.73)*(1-ramp(u));
    flare(g,hit.x,hit.y,i*.6+pi*u*.22,z,a.big);
    if(!small&&b.last){
      for(var s=-1;s<=1;s+=2){
        petal(g,hit.x+s*(6+7*u),hit.y-9*sin(pi*u),s*(1+u),.59*(1-u),true);
      }
    }
  }
  if(a.end!=null)deposit(g,a,v,d,small);
}});

function bud(g,a,w,v,front,spn,pose,step){
  if(!front)return;
  var k=v.calmN?0:sin((step||0)*pi*.5);
  place(g,5,0,.12*k,.48);
  poly(g,ink,[-5,0,-11,-9,-2,-8,2,-12,11,-10,7,0]);
  poly(g,lime,[-3,0,-9,-8,-2,-6,1,-1,9,-9,6,-1]);
  poly(g,ink,[-6,-7,-5,-14,-2,-12,1,-16,4,-13,7,-14,6,-7,1,-4]);
  poly(g,a.big?pink:amber,[-5,-9,-4,-13,-2,-11,1,-15,4,-11,6,-12,5,-8,1,-5]);
  poly(g,sun,[-3,-10,1,-12,4,-9,1,-6]);g.restore();
}
M.solo.tinker={floor:0,delay:.16,span:.73,
  scene:function(g,p){
    var a=p.pollen;if(!a||a.cut||a.end!=null)return;
    var h=center(a);
    for(var s=-1;s<=1;s+=2){
      stroke(g,h.x+s*19,h.y-12,h.x+s*13,h.y+17,18*s,3,a.big?rose:amber,sun);
    }
  },
  draw:function(g,p,t,v){
    var a=p.pollen;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.marks.length;i++){
      var w=v.vu[a.marks[i]],r=w&&M.worn(v,w,'seam');
      if(!r||r.a!==a)continue;
      var k=ramp(t),x=w.x*16+8,y=w.y*16+12;
      for(var s=-1;s<=1;s+=2)petal(g,x+5*s,y,s*(1.18-k*.78),.53-.25*k,s<0);
      flash(g,x,y-1,0,.55-.31*k,sun);
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out;
var ink='#14182a',slate='#373851',ash='#746775',rim='#ccaa87',sand='#ffe5a1',
  deep='#12535d',jade='#30cf93',mint='#acff92',white='#f4ffe1';

function stone(g,bright,small){
  poly(g,ink,[-10,3,-8,-6,-4,-7,-2,-12,6,-10,10,-4,8,3,3,7,-5,6]);
  poly(g,slate,[-8,3,-7,-5,-1,-8,5,-9,8,-3,6,3,2,5,-4,5]);
  poly(g,ash,[-8,2,-7,-5,-3,-6,-1,-10,5,-9,1,-4,3,-2,-5,0]);
  poly(g,rim,[-7,-4,-3,-7,-1,-10,5,-9,0,-7,-2,-5]);
  poly(g,sand,[-2,-8,-1,-10,5,-9,0,-8]);
  poly(g,deep,[-7,3,-1,-1,1,-5,6,-9,8,-4,6,0,1,2]);
  poly(g,bright?mint:jade,[-7,3,0,-2,1,-5,6,-9,4,-3,0,1]);
  poly(g,bright?white:mint,[-5,2,1,-3,2,-5,6,-9,2,-2]);
  if(!small){
    poly(g,ash,[7,-4,6,2,2,4,4,0]);
    poly(g,rim,[-8,2,-5,-1,-4,-1,-6,2]);
    poly(g,ink,[-4,-7,-1,-4,-5,-5]);
  }
}
function chip(g,big,flash){
  poly(g,ink,[-5,1,-2,-4,5,-7,14,-3,8,5,0,5]);
  poly(g,slate,[-3,1,-1,-3,5,-5,12,-3,7,3,0,3]);
  poly(g,rim,[-2,0,0,-3,5,-6,12,-3,5,-4,2,-1]);
  poly(g,flash?white:big?mint:jade,[0,2,4,-2,12,-3,7,1]);
  poly(g,flash?sand:white,[4,-1,6,-2,12,-3,7,-1]);
}
function keep(a,w,v){return a.guard===w.u._wDf&&a.guard.t>v.sim.t;}
function dress(g,a,w,v,front,name,pose,step){
  var still=v.calmN,back=a.back,dt=back?v.gclk-back.at:1;
  var hit=dt>=0&&dt<.28,k=hit&&!still?1-ramp(dt/.28):0;
  var q=M.wrist(a,name,pose),l=!still&&w.lunge,push=l?sin(pi*l.t):0;
  var walk=!still&&step?1:0,lift=still?0:sin((v.gclk-a.end)*6)*.4;
  if(!front){

    var sw=walk*.35+push*.6;
    place(g,-4.6-2*walk,-6+lift,.65+sw,q.z*.59);
    g.scale(-1,1);chip(g,a.big,hit);g.restore();
    if(a.big){place(g,-4,-3+lift,.12+sw,q.z*.51);g.scale(-1,1);chip(g,true,hit);g.restore();}
    return;
  }
  var ang=-.86+.42*walk+.9*push+q.angle*.3;
  if(hit&&!still)ang=Math.atan2(back.dy,back.dx*(w.u.face<0?-1:1));
  else if(l)ang+=(Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-ang)*push;
  var size=q.z*(.52+.16*push+.23*k),x=q.x+1+push*2,y=q.y+lift;
  place(g,x,y,ang,size);
  if(a.big){
    place(g,1,5,.66-.45*push-.84*k,.87);
    g.scale(1,-1);chip(g,true,hit);g.restore();
  }
  chip(g,a.big,hit);
  if(push&&!M.compact(v))stroke(g,10,-2,-4,-11,-8,4*push,deep,mint);
  g.restore();
  if(hit&&!still){

    var dx=back.dx*(w.u.face<0?-1:1),dy=back.dy,t=out(dt/.24);
    place(g,0,-6,0,1);
    stroke(g,dx*t*.76,dy*t*.76,dx*(.19+.81*t),dy*(.19+.81*t),-4*k,3.4*k,jade,white);
    g.restore();
  }
}
function read(c,events,i){
  var a=c.shale,v=c.V,e=events[i],b={at:v.gclk,targets:[]};
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.t==='wiMark'&&h.k==='deflect'&&h.id===a.id&&c.u._wDf){
      a.guard=c.u._wDf;
      M.wearWhile(c,keep,dress);
    }
    if(h.t!=='hit'||h.by!==a.id||h.v<=0||h.type==='reflect'||(!e.ids||e.ids.indexOf(h.id)<0))continue;
    var w=v.vu[h.id];
    if(w&&!w.gone&&!w.u.veil&&w.u.side!==c.u.side)b.targets.push({x:w.x*16+8,y:w.y*16+8});
  }
  a.beats.push(b);
  if(e.last)a.end=v.gclk;
  else if(b.targets.length)c.sfx('wind');
}
D.shale={
  start:function(c,big){
    var a=M.bindCast(c,'shale',read,{big:big,beats:[],x:c.ux*16+8,y:c.uy*16+8});
    if(c.on||c.tiles.some(function(r){return c.vis(r[0],r[1]);})){
      c.fx('shaleFloor',{a:a,dur:c.e.dur+.62});
      c.fx('shaleLift',{a:a,dur:c.e.dur+.74});
    }
  },
  rebound:function(v,e){
    var w=v.vu[e.id],target=v.vu[e.tid],r=w&&w.attire;
    if(!r||r.draw!==dress||!target||target.u.veil||!M.worn(v,w))return false;
    r.a.back={at:v.gclk,dx:(target.x-w.x)*16,dy:(target.y-w.y)*16};
    return true;
  }
};

X.kind('shaleFloor',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.beats.length,b=a.beats[n-1],t=b?v.gclk-b.at:0;
  if(t>=.55)return;
  place(g,a.x,a.y,0,1);
  g.globalAlpha*=1-ramp((t-.22)/.33);
  var r=v.calmN?30:b?18+22*out(t/.29):14;
  var N=a.big?6:4;
  for(var i=0;i<N;i++){
    place(g,0,0,i*pi*2/N+pi/4,1);
    poly(g,ink,[3,0,r*.43,-4,r*.52,-2,r,-5,r*.6,1,r*.46,0,6,2]);
    poly(g,b?mint:jade,[5,0,r*.42,-3,r*.54,-1,r,-5,r*.55,0,r*.47,-1]);
    g.restore();
  }
  g.restore();
}});
X.kind('shaleLift',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.beats.length,b=a.beats[n-1],still=v.calmN,small=M.compact(v);
  var dt=b?v.gclk-b.at:0,end=a.end!=null,go=end?(still?.5:ramp(dt/.62)):0;
  if(go>=1||still&&end&&dt>.32)return;
  var N=small?4:(a.big?8:6),jump=still?0:sin(pi*ramp(dt/.48));
  for(var i=0;i<N;i++){
    var angle=i*2*pi/N+.4+(still?0:go*.25),k=i%2?1:-1;
    var r=(a.big?32:23)+4*k+2*n+go*(a.big?33:28);
    var baseline=n?5+3*(n-(end?1:0)):1;
    var rise=still?4:baseline+(end?(19+6*k)*sin(pi*go)-14*go:(k===1?8:5)*jump);
    var x=a.x+cos(angle)*r,y=a.y+sin(angle)*r*.67;
    g.save();g.globalAlpha*=1-ramp((go-.72)/.28);
    if(!small)oval(g,x,y+3,6,2,'#16172677');
    if(!small&&go>.02)stroke(g,a.x+(x-a.x)*.42,a.y-4,x,y-rise,3*k,3,deep,mint);
    place(g,x,y-rise,still?0:angle*.8+k*(jump*.23+go*1.74),(.82+.11*k+(a.big?.12:0))*(1-go*.32));
    stone(g,b&&dt<.16,small);
    g.restore();g.restore();
  }
  if(!b||dt>.24)return;
  for(var j=0;j<b.targets.length;j++){
    var h=b.targets[j],z=still?0:out(dt/.24);
    place(g,h.x,h.y,0,1-z*.49);
    g.globalAlpha*=1-z;
    for(k=-1;k<=1;k+=2)stroke(g,0,3,12*k,-5-9*z,3*k,5,deep,white);
    g.restore();
  }
}});

M.solo.yoda={floor:0,delay:.1,span:.74,
  scene:function(g,p){
    var a=p.shale;if(!a||a.cut||a.end!=null)return;
    for(var i=-1;i<=1;i+=2){
      place(g,p.x+9*i,p.y-6,-1.58+i*(.3+p.pulse*.48),.64);
      chip(g,a.big,false);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.shale;if(!a||!M.visibleCaster(v,a)||!a.guard||!keep(a,v.vu[a.id],v))return;
    var k=ramp(t);
    for(var i=-1;i<=1;i+=2){
      var x=a.x+(p.x-a.x)*k+i*(51-45*k),y=a.y+(p.y-a.y)*k-6-26*sin(pi*k);
      place(g,x,y,-i*2.9*(1-k),1.22-.69*k);g.scale(i,1);
      chip(g,true,k>.7);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var B=D.stellar.brush,sat=B.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#102044',navy='#183e88',blue='#2274e7',sky='#40ceff',ice='#aeffff',white='#faffff',
    gold='#ffb82f',sun='#fff4a4',mint='#64ffbd',sea='#136979';
function read(c,events,i){
  var a=c.canopy,v=c.V,e=events[i],given=Object.create(null),b={at:v.gclk,heal:[],clean:[],quick:[]};
  a.pulses.push(b);if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.dead||w.u.side!==c.u.side)continue;

    if(a.pulses.length===1&&h.t==='buff'&&h.s==='shd'&&h.p>0&&!given[h.id]){
      given[h.id]=true;
      if(M.lastBuff(events,i)&&M.ward(c,w,h,guard))a.allies.push(h.id);
    }
    if(h.t==='heal'&&h.v>0&&!h.drain)b.heal.push(h.id);
    if(h.t==='cleanse')b.clean.push(h.id);
    if(h.t==='gauge'&&h.v>0&&h.by===a.id)b.quick.push(h.id);
  }
  if(e.last)c.boom('holy');
  else if(a.pulses.length===1)c.sfx('shieldUp');
  else if(b.heal.length)c.sfx('heal');
  if(!c.calm&&c.v)c.light(c.v.x,c.v.y,e.last?44:26,e.last?ice:sky,e.last?.5:.28,.26);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sue',big),{guest:'sue',own:1,tier:big?5:4,
    motion:big?'유리 지붕을 닫아 네 번 회복하기':'유리 방패를 펼쳐 두 번 회복하기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.7:.43).castPose(sky);
      if(!c.calm)c.pose('rise',.42,big?4:2);
      var a=M.bindCast(c,'canopy',read,{big:big,s:c.u.face<0?-1:1,allies:[],pulses:[],source:c.v});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('glassHouse',{a:a,dur:c.e.dur+.88});
        c.fx('glassLeaf',{a:a,dur:c.e.dur+.83});
      }
    },cancel:M.cancelCast
  });
});
function jewel(g,x,y,r,size,big){
  place(g,x,y,r,size);
  poly(g,ink,[0,-7,5,-1,5,2,0,7,-5,2,-5,-1]);
  poly(g,big?gold:blue,[0,-6,4,0,0,6,-4,0]);
  poly(g,big?sun:ice,[0,-6,4,0,-1,-1,-4,0]);
  poly(g,white,[0,-6,-1,-1,0,4,-4,0]);g.restore();
}
function arc(g,x,y,r,h,start,end,w,c){
  g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(x,y,r,h,0,start,end);g.stroke();
}

function buckler(g,big,k,spread,small){
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s*(.61+.39*spread),1);
    poly(g,ink,[0,-7,2,-6,6,-6,6,-1,5,3,0,8]);
    poly(g,s<0?sky:blue,[0,-6,2,-5,5,-5,5,-1,4,3,0,7]);
    poly(g,s<0?ice:sky,[0,-6,2,-5,5,-5,2,-3,0,5]);
    poly(g,navy,[0,6,4,1,4,3,0,7]);
    if(k>.36){
      var h=(k-.36)*5;
      poly(g,ink,[1,-5,6,-5-h,6,-4,2,-3]);
      poly(g,big?gold:ice,[1,-5,5,-5-h*.65,5,-4,2,-4]);
    }
    if(big&&k>.68&&!small){
      poly(g,ink,[5,-3,8,-5,7,0,4,3]);
      poly(g,sun,[5,-2,7,-4,6,0,4,2]);
    }
    g.restore();
  }
  jewel(g,0,-1,0,.49,big);
  if(k<.58)poly(g,ink,[-5,-3,-1,0,-3,1,1,5,-1,1,1,0]);
}
function guard(g,a,w,v,front,name,pose){
  var r=w.vow,k=sat(r.shd.p/r.full),still=v.calmN,small=M.compact(v);
  var step=still||w.t>=1?0:sin(pi*w.t),l=!still&&w.lunge,h=l?sin(pi*l.t):0;
  var turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var block=still||r.block==null?0:1-ramp((v.gclk-r.block-.048)/.29);
  var born=still?0:1-ramp((v.gclk-a.at-.12)/.4);
  var hand=M.wrist(r,name,still?'':pose),x=hand.x+3.12-.84*step+2*h-1.3*block;
  var y=hand.y-.6+1.65*step-1.6*h-.6*block;
  place(g,0,-5,turn*h,1);
  if(h&&!small)stroke(g,x-8,y+11,x+4,y-3,9,6*h,a.big?gold:sky,white);
  place(g,x,y+5,-.16+.41*step+.52*h+.18*block,(.52+.17*k+.39*block+.18*born)*(small?.89:1));
  if(block){
    arc(g,0,0,9,10,-1.4,1.4,2.8*block,sky);
    arc(g,0,0,10,11,-1.22,1.22,1.4*block,white);
  }
  buckler(g,a.big,k,.32+.68*Math.max(block,born,h)-.3*step,small);
  if(block)B.spark(g,7,-3,7*block,white,1);
  g.restore();g.restore();
}

function crown(g,z,small){
  place(g,0,-44,0,z);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[1,4,3,-3,15,-6,11,1,6,4]);
    poly(g,gold,[2,3,4,-2,13,-5,10,0,5,3]);
    poly(g,white,[3,1,4,-2,13,-5,7,-2]);
    poly(g,sky,[5,3,10,0,16,-2,11,3]);
    g.restore();
  }
  jewel(g,0,-1,0,1.26,true);
  if(!small)B.spark(g,-2,-5,4,white,1);
  g.restore();
}
function pane(g,r,b,t,y,z,small,last){

  poly(g,'rgba(48,149,255,.25)',[r,b,t,y,t*.74,y+3,r*.8,b+3]);
  poly(g,'rgba(114,240,255,.29)',[r,b,t,y,t*.88,y+1,r*.96,b+1]);
  poly(g,'rgba(103,204,255,.095)',[0,b+5,r,b,t,y,0,y+5]);
  if(!small){
    poly(g,'rgba(177,255,255,.27)',[t*.73,y+3,t*.56,y+4,r*.67,b+4]);
    poly(g,'rgba(229,255,255,.53)',[t*.8,y+2,t*.76,y+2,r*.75,b+4]);
    B.line(g,r*.8,b+3,t*.74,y+3,.73,ice,.53);
    B.line(g,t,y,0,y+5,.84,ice,.54);
  }
  B.line(g,r,b,t,y,3.5,navy,1);
  B.line(g,r,b,t,y,2,sky,1);
  B.line(g,r-1,b,t-1,y,.84,white,1);
  if(!last)jewel(g,t,y,.25,z*.71,false);
}
function roof(g,a,v,small){
  var n=a.pulses.length,still=v.calmN,end=a.end?v.gclk-a.end.at:0;
  if(end>.57||!n)return;
  var scale=small?.77:1,s=still?1:out((v.gclk-a.at+.04)/.26);
  var flash=still?0:1-ramp((v.gclk-a.pulses[n-1].at)/.32);
  var fade=still?0:ramp((end-.18)/.38);
  g.save();g.globalAlpha*=1-fade;
  g.scale(scale*(.42+.58*s+.07*flash),scale*(1-.06*flash));
  var wall=[46,43,31,0],top=[13,-14,-33,-44];
  for(var side=-1;side<=1;side+=2){
    g.save();g.scale(side,1);
    var r=wall[0],b=top[0];
    for(var i=0;i<Math.min(3,n);i++){
      var z=still?1:out((v.gclk-a.pulses[i].at+.04)/.42);
      var t=r+(wall[i+1]-r)*z+sin(pi*z)*7,y=b+(top[i+1]-b)*z;
      pane(g,r,b,t,y,z,small,i===2);
      if(!small&&z<1)B.spark(g,t,y,5,white,1);
      r=t;b=y;
    }

    if(n<3||r>.3)jewel(g,r,b,.42,.94,true);
    g.restore();
  }
  arc(g,0,13,46,12,0,2*pi,2.6,blue);
  arc(g,0,13,46,12,0,pi,1.2,white);
  if(!small){
    arc(g,0,13,42,10,0,2*pi,.79,ice);
    if(n>=3)arc(g,0,7,42,46,pi*1.13,pi*1.38,2.3,ice);
    for(var j=-1;j<=1;j+=2)jewel(g,39*j,19,.26*j,.81,true);
  }
  if(n>=3)crown(g,still?1:out((v.gclk-a.pulses[2].at-.18)/.24)*(1+.24*flash),small);
  if(a.end&&!still){
    var z=out(end/.41);
    arc(g,0,5,46+16*z,48+11*z,pi,2*pi,3.6*(1-z),white);
    B.spark(g,0,-44,12*flash,sun,1);
  }
  g.restore();
}

X.kind('glassHouse',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compact(v),still=v.calmN,t=v.gclk-a.at;
  place(g,w.x*16+8,w.y*16+8,0,1);g.scale(a.s,1);
  if(a.big)roof(g,a,v,small);
  else{
    var d=a.end?v.gclk-a.end.at:0,q=still?1:out((t+.04)/.38),r=12+24*q;
    g.globalAlpha*=1-ramp(d/.56);
    oval(g,0,6,r,8,'rgba(43,131,255,.27)');
    arc(g,0,6,r,8,0,2*pi,1.35,ice);
    if(!small)for(var j=-1;j<=1;j+=2){
      var close=still?0:ramp((d-.12)/.45),burst=still||!a.end?0:1-ramp(d/.32);
      place(g,j*r,6,0,1);g.scale(j,1);
      for(var i=2;i>=0;i--){
        var k=out(q*1.44-i*.2),z=1-.14*i;
        place(g,3,-1,.14+i*.55*k+.57*close-.25*burst,z*(.52+.48*k));
        poly(g,ink,[-4,1,-4,-13,5,-27,8,-12,3,2]);
        poly(g,blue,[-3,0,-3,-13,5,-24,7,-12,2,1]);
        poly(g,sky,[-3,0,-3,-13,5,-24,2,-12]);
        poly(g,white,[-3,-5,-3,-13,5,-24,-1,-12]);
        poly(g,ice,[1,-1,6,-13,5,-8]);
        if(burst)B.spark(g,5,-25,6*burst,white,1);
        g.restore();
      }
      jewel(g,1,-2,.5,.99,false);g.restore();
    }
  }
  g.restore();
}});

function bubble(g,big,d,still,small){
  var rise=still?1:out((d+.06)/.32),bend=still?0:ramp((d-.31)/.31);
  var size=(big?10.45:11.35)*(1-.32*bend)*(small?.84:1);
  g.save();g.globalAlpha*=1-bend;
  oval(g,0,0,size,size,'rgba(85,183,255,.11)');
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var end=pi*.5-rise*pi;
    arc(g,0,0,size,size,end,pi*.5,2.1,navy);
    arc(g,0,0,size,size,end,pi*.5,1.45,big?gold:sky);
    arc(g,0,0,size-1,size-1,end,pi*.5,.86,white);
    if(rise<1)jewel(g,cos(end)*size,sin(end)*size,end,.55,big);
    if(!small&&rise>.73&&s===-1)arc(g,0,0,size-3,size-3,-1.12,-.53,1.71,white);
    g.restore();
  }
  if(rise>.9&&!small)B.spark(g,-size*.66,-size*.69,3.6,white,1);
  g.restore();
}
function recipient(v,a,j){
  var w=v.vu[a.allies[j]],r=w&&w.vow;
  if(r&&r.a===a&&M.worn(v,w,'vow')&&v.onScreen(w.x,w.y))return w;
}
function pulse(g,b,v,still,small){
  var d=v.gclk-b.at;if(d>=.46)return;
  var t=still?.5:out(d/.45),lists=[b.heal,b.clean,b.quick],n=0;
  g.save();g.globalAlpha*=still?1:1-ramp((d-.21)/.25);
  for(var i=0;i<lists.length;i++){
    for(var j=0;j<lists[i].length;j++){
      var w=v.vu[lists[i][j]];
      if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
      var s=w.u.face<0?-1:1;
      place(g,w.x*16+8,w.y*16+12,0,small?.76:1);g.scale(s,1);
      if(i===0){
        var x=-7-3*sin(pi*t),y=-11*t;
        poly(g,sea,[x-4,y-1.5,x+4,y-1.5,x+4,y+1.5,x-4,y+1.5]);
        g.fillStyle=sea;g.fillRect(x-1.5,y-4,3,8);
        g.fillStyle=mint;g.fillRect(x-3,y-1,6,2);g.fillRect(x-1,y-3,2,6);
        g.fillStyle=white;g.fillRect(x-1,y-1,2,2);
      }else if(i===1){
        for(var k=-1;k<=1;k+=2){
          var r=6+10*t;
          poly(g,'#f0dbff',[k*r,-5,k*(r+4),-10,k*(r+3),-5,k*(r+1),-3]);
        }
      }else{
        g.translate(0,3-6*t);
        poly(g,gold,[-4,2,0,-2,4,2,0,1]);poly(g,sun,[-3,1,0,-2,3,1,0,0]);
      }
      g.restore();if(++n>=(small?6:14))break;
    }
    if(n>=(small?6:14))break;
  }
  g.restore();
}
X.kind('glassLeaf',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compact(v),d=v.gclk-a.at;
  for(var i=0;i<a.pulses.length;i++)pulse(g,a.pulses[i],v,still,small);
  if(a.end)d=v.gclk-a.end.at;
  if(d>.71||a.big&&a.end&&!small)return;
  var n=0;
  for(var j=0;j<a.allies.length;j++){
    var z=recipient(v,a,j);if(!z)continue;
    var t=still?0:d-Math.min(n,4)*.032;
    if(t>=0){
      place(g,z.x*16+8,z.y*16+6,0,1);
      bubble(g,a.big,t,still,small);g.restore();
    }
    if(++n>=(small?4:8))break;
  }
}});

M.solo.sue={floor:0,delay:.08,span:.94,
  scene:function(g,p){
    var a=p.canopy,w=a&&a.source;if(!w||w.gone||w.u.dead||w.u.veil||a.cut||a.end)return;
    var u=sin(pi*p.h),f=out(p.h*5);
    for(var i=-1;i<=1;i+=2){
      place(g,p.x+i*(9+6*u),p.y+3-8*u,i*(.2+.54*u),f);
      g.scale(i,1);
      poly(g,ink,[-2,-5,4,-10,4,4,-1,7,-3,2]);
      poly(g,blue,[-1,-5,3,-8,3,4,-1,6,-2,2]);
      poly(g,ice,[1,-6,3,-8,3,4,1,2]);
      jewel(g,0,0,0,.58,a.big);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.canopy;if(!a||!a.end||!M.visibleCaster(v,a))return;
    var count=0;
    for(var j=0;j<a.allies.length;j++){
      var z=recipient(v,a,j);if(!z)continue;
      var u=sat(t*1.31-count*.044),q=ramp(u*1.5);
      var x=z.x*16+8,y=z.y*16+6,dx=x-p.x,dy=y-p.y;
      var lift=sin(q*pi),r=count%2?-1:1;
      var px=p.x+dx*q+r*lift*(20+3*(count%3)),py=p.y-45+(dy+45)*q-7*lift;
      if(q<1){
        stroke(g,p.x,p.y-45,px,py,12*r*lift,4*lift,sky,white);
        jewel(g,px,py,r*q*pi,.82,true);
      }
      if(u>.56&&u<1){
        place(g,x,y,0,1);bubble(g,true,(u-.56)*1.6,false,false);g.restore();
      }
      if(++count>=7)break;
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#21132a',wine='#742433',rust='#bf4020',fire='#ff691d',gold='#ffc339',cream='#fff3ae',
  white='#fffef1',deep='#163952',teal='#087781',aqua='#59ffe8';

function read(c,events,i){
  var a=c.windlass,v=c.V,e=events[i],ids=e.ids||[],w=c.v;
  var b={at:v.gclk,x:(w?w.x:c.ux)*16+8,y:(w?w.y:c.uy)*16+7,hits:[],shoves:[],
    side:e.last?0:a.taps.length?-a.s:a.s,last:!!e.last};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='buff')M.wearEvent(c,events,i,'atk',carry);
    var z=v.vu[h.id];
    if(!z||z.gone||z.u.veil||z.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0)b.hits.push(h.id);

    if(h.t==='knock'&&!h.pull&&(z.tx!==h.x||z.ty!==h.y))
      b.shoves.push({id:h.id,x:z.x*16+8,y:z.y*16+12,tx:h.x*16+8,ty:h.y*16+12});
  }
  if(!e.last){
    if(b.hits.length)c.sfx('punch').shake(.15);
    if(!c.calm){c.pose('back',.14,3,b.side,0);a.pose=w&&w.skp;}
    return;
  }
  c.boom('shout');
  if(b.hits.length)c.sfx('punch').shake(a.big?.44:.34).stop(a.big?.08:.06);
  if(c.calm)return;
  c.light(c.ux,c.uy,a.big?52:44,gold,.68,.32);
  if(M.compact(v))return;
  for(var j=0;j<b.hits.length&&j<8;j++){
    var t=v.vu[b.hits[j]];
    c.burst(t.x,t.y-.25,[rust,gold,cream,teal],4,{spd:66,up:38,life:.46,grav:160,size:2});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('chewie',big),{guest:'chewie',tier:big?5:4,own:1,
    motion:big?'양팔의 포를 번갈아 쏜 뒤 함께 쏘기':'두 팔을 벌려 포 소리로 밀어내기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.77).castPose(gold).sfx('wolfHowl');
      var times=M.beatTimes(c.S);
      if(!c.calm)c.pose('rise',times[0],3);
      var a=M.bindCast(c,'windlass',read,{big:big,times:times,taps:[],s:c.u.face<0?-1:1,pose:c.v&&c.v.skp});
      if(!c.on&&!c.tiles.some(function(q){return c.vis(q[0],q[1]);}))return;
      c.fx('windlassWake',{a:a,dur:c.e.dur+.92});
      c.fx('windlassGuns',{a:a,dur:c.e.dur+.84});
    },
    cancel:function(c){
      M.cancelCast(c);if(c.v&&c.v.skp===c.windlass.pose)c.v.skp=null;
    }
  });
});


function horn(g,big,k,small){
  var rim=big?aqua:cream;
  if(small){

    var x=21-7*k;
    poly(g,ink,[-12,-6,5,-8,x,-15,x+6,-9,x+6,10,x,15,6,8,-12,6]);
    poly(g,rust,[-10,-4,7,-5,x,-12,x,12,7,5,-10,4]);
    poly(g,gold,[-10,-4,7,-5,x,-12,x,2,4,-1,-10,2]);
    oval(g,x,0,4,12,deep);oval(g,x,0,2,6+k*4,rim);
    oval(g,0,0,10,10,ink);oval(g,0,0,8,8,big?teal:fire);

    g.fillStyle=ink;g.fillRect(-4,-3,8,6);g.fillStyle=rim;g.fillRect(-3,-2,2+4*k,4);return;
  }
  if(big){
    place(g,-5,0,.49*k,1);
    poly(g,ink,[-2,-3,-16,-17,-4,-14,4,-3,0,6,-16,11]);
    poly(g,teal,[-1,-4,-13,-15,-5,-12,3,-3,0,4,-12,9]);
    poly(g,aqua,[-1,-4,-13,-15,-5,-11]);g.restore();
  }
  poly(g,ink,[-15,-3,-12,-7,5,-8,16,-5,16,5,5,8,-12,7,-15,3]);
  poly(g,wine,[-13,-3,-11,-5,4,-6,11,-4,10,4,3,6,-11,5,-13,2]);
  poly(g,fire,[-13,-2,-10,-5,6,-5,6,0,-8,2]);
  g.fillStyle=gold;g.fillRect(-11,-6,2,12);g.fillRect(-7,-6,2,12);
  place(g,-7*k,0,0,1);
  poly(g,ink,[3,-5,13,-8,22,-15,22,15,13,8,3,5]);
  poly(g,rust,[4,-4,14,-7,21,-13,21,13,14,7,4,4]);
  poly(g,gold,[4,-4,14,-7,21,-13,21,2,8,1]);
  poly(g,cream,[6,-3,13,-6,20,-10,20,-7]);
  oval(g,21,0,6,15,ink);oval(g,21,0,4.5,13,gold);
  oval(g,22,0,3.4,11,deep);oval(g,22,0,2,5+4*k,rim);
  if(k>.04){
    poly(g,gold,[19,0,22,-10*k,25,-4*k,23+18*k,0,25,4*k,22,10*k]);
    poly(g,white,[19,0,22,-6*k,23+13*k,0,22,6*k]);
  }
  g.restore();

  poly(g,ink,[-10,-6,-7,-10,3,-10,9,-6,8,7,3,10,-7,9,-10,5]);
  poly(g,wine,[-8,-5,-6,-9,3,-8,8,-6,6,6,2,8,-6,7,-8,4]);
  poly(g,gold,[-9,-4,-6,-9,2,-9,8,-5,4,-3,-7,-3]);
  poly(g,cream,[-7,-7,-6,-9,2,-9,5,-7]);
  g.fillStyle=ink;g.fillRect(-7,-4,14,8);
  g.fillStyle=big?teal:rust;g.fillRect(-6,-3,12,5);
  var stop=4-8*k;
  g.fillStyle=rim;g.fillRect(-6,-2,stop+6,2);
  g.fillStyle=ink;g.fillRect(stop-2,-6,4,12);
  g.fillStyle=gold;g.fillRect(stop-1,-6,2,11);
  g.fillStyle=cream;g.fillRect(stop-1,-5,2,3);
  g.fillStyle=rust;g.fillRect(-5,5,8,1);
}

function pair(g,a,v,w){
  var still=v.calmN,small=M.compact(v),t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  if(a.end&&(d>.67||still))return;
  var fold=ramp((d-.28)/.39),up=still?.65:out((t+.03)/a.times[0]);
  for(var s=-1;s<=1;s+=2){
    var arm=s===a.s?0:1,b=a.end||(a.big&&a.taps[arm]),age=b?v.gclk-b.at:0;

    var next=a.big&&!b?a.times[arm]:a.times[a.times.length-1];
    var aim=still||a.end?0:ramp(1-(next-t)/.1);
    var open=still?0:b?1-ramp(age/(b.last?.34:.22)):0;
    var kick=open*(1-.4*open),turn=still?0:a.big?ramp((t-a.times[1])/.34):up;
    var swing=aim*.79+open;
    var angle=(-1.14+.34*up-.57*turn)*(1-swing)+.35*open;
    if(a.end)angle=.08+.68*ramp(d/.22)-1.73*fold;
    var size=(a.big?1.15:.98)*(small?.72:1)*(.74+.26*up)*(1-.68*fold);
    var x=(16+17*up+7*turn-14*kick)*(1-.8*fold),y=(-5-10*up-4*turn+18*swing+13*ramp(d/.29))*(1-fold);
    place(g,w.x*16+8,w.y*16+6,0,1);g.scale(s,1);g.globalAlpha*=1-fold;
    if(!small){
      stroke(g,5,0,x,y,11+18*kick,6,ink,fire);
      stroke(g,5,0,x,y,11+18*kick,2,gold,cream);
    }
    place(g,x,y,angle,size);
    if(open>.01&&!small){
      stroke(g,20,-10,26+19*open,-14*open,-9,6*open,fire,cream);
      stroke(g,20,10,26+19*open,14*open,9,6*open,fire,cream);
    }
    horn(g,a.big,open,small);g.restore();g.restore();
  }
}


X.kind('windlassWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,b=a.end;if(!b||v.calmN||!M.visibleCaster(v,a))return;
  var t=(v.gclk-b.at)/.88;if(t>=1)return;
  g.save();g.globalAlpha*=1-ramp((t-.29)/.71);
  for(var i=0;i<b.shoves.length;i++){
    var r=b.shoves[i],w=v.vu[r.id];if(!w||w.gone||w.u.veil)continue;
    var x=r.tx-r.x,y=r.ty-r.y,len=Math.hypot(x,y)*out(t/.31);
    place(g,r.x,r.y,Math.atan2(y,x),1);
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,s*2,len,s*3,0,3.5,ink,rust);
      if(!M.compact(v))stroke(g,len*.4,s*3,len+2,s*(3+10*t),s*4,3*(1-t),gold,cream);
    }
    g.restore();
  }
  g.restore();
}});
function roar(g,a,b,v){
  var small=M.compact(v),q=(v.gclk-b.at)/(b.last?.72:.3);
  if(q>=1)return;
  var z=out(q),wide=b.last?(a.big?66:57):43;
  for(var s=-1;s<=1;s+=2){
    if(b.side&&s!==b.side)continue;
    var radius=18+wide*z,h=radius*.69;
    place(g,b.x,b.y,0,1);g.scale(s,1);g.globalAlpha*=(1-q)*.92;
    stroke(g,radius*.31,-h,radius*.31,h,-radius*1.34,small?4:10,fire,cream);
    if(!small){
      stroke(g,radius*.51,-h*.91,radius*.48,h*.91,-radius*1.27,4,gold,white);
      for(var j=-1;j<=1;j++){
        place(g,cos(j*.54)*radius,sin(j*.54)*h,.54*j,1-q*.78);
        poly(g,a.big?aqua:cream,[-10,-5,9,0,-10,5,-5,0]);g.restore();
      }
    }
    g.restore();
  }
}
X.kind('windlassGuns',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  if(!v.calmN)for(var i=0;i<a.taps.length;i++)roar(g,a,a.taps[i],v);
  pair(g,a,v,w);
  if(v.calmN)return;

  for(i=0;i<a.taps.length;i++){
    var b=a.taps[i],q=(v.gclk-b.at)/(b.last?.21:.13);if(q>=1)continue;
    for(var j=0;j<b.hits.length;j++){
      var u=v.vu[b.hits[j]];if(!u||u.gone||u.u.veil)continue;
      var x=u.x*16+8,y=u.y*16+7;
      place(g,x,y,Math.atan2(y-b.y,x-b.x)+b.side*.54,(b.last?1:.7)*(1-q));
      poly(g,fire,[-12,0,-2,-2,1,-10,4,-2,14,0,4,2,1,10,-2,2]);
      poly(g,white,[-8,0,0,-1,1,-7,3,-1,10,0,3,1,1,7,0,1]);g.restore();
    }
  }
}});


function carry(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,pose),l=!still&&w.lunge;
  var stride=!still&&step&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  var recoil=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var load=still?1:out((v.gclk-a.end.at+.02)/.53);
  var kick=l?sin(pi*sat(l.t)):0;
  if(!front){
    place(g,-4.5,-6+stride*.75,.7+stride*.18+.35*recoil,h.z*load*.29);
    g.scale(-1,1);horn(g,a.big,.45*kick,true);g.restore();return;
  }
  var angle=h.angle-.48+.24*stride-.69*recoil;
  if(l){
    var dir=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=Math.atan2(sin(dir),cos(dir))*kick;
  }
  place(g,h.x,h.y,angle,h.z*load*(.39+.08*kick));
  if(kick&&!M.compact(v)){
    stroke(g,20,-15,20,15,-41*kick,10*kick,fire,cream);
    poly(g,white,[17,0,24,-6*kick,25+22*kick,0,24,6*kick]);
  }
  horn(g,a.big,kick,true);g.restore();
}
M.solo.chewie={floor:0,delay:.19,span:.79,
  scene:function(g,p){
    var a=p.windlass;if(!a||a.cut||a.end)return;
    var q=sin(pi*p.h);
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*(66-20*q),p.y-5,p.x+s*20,p.y-24,s*13,6*q,gold,cream);
  },
  draw:function(g,p,t,v){
    var a=p.windlass,w=a&&M.visibleCaster(v,a),r=w&&M.worn(v,w);
    if(!a||!a.end||!r||r.a!==a||v.calmN)return;

    var k=ramp(t),h=sin(pi*k),x=w.x*16+8,y=w.y*16+6;
    for(var s=-1;s<=1;s+=2){
      var dx=s*(42-49*k),dy=-4-h*(s===a.s?39:22);
      stroke(g,x+dx+22*s*h,y+dy+14*h,x+dx,y+dy,-10*s*h,5*h,teal,aqua);
      place(g,x+dx,y+dy,s*k*pi*2,.94-.68*k);
      poly(g,ink,[-12,-4,-4,-4,0,-7,7,-7,11,0,7,7,0,7,-4,4,-12,4]);
      poly(g,gold,[-10,-2,-2,-2,1,-5,6,-5,9,0,6,5,1,5,-2,2,-10,2]);
      oval(g,3,0,4,4,deep);oval(g,3,0,2.5,2.5,aqua);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#180f23',coal='#362339',ash='#594258',edge='#ae7481',rust='#90242e',
  red='#ed371e',fire='#ff7e18',gold='#ffd33b',hot='#ffffba';
function read(c,events,i){
  var a=c.kiln,e=events[i],v=c.V,ids=e.ids||[],b={at:v.gclk,hits:[],push:[],heavy:e.t==='beat'};
  a.taps.push(b);if(b.heavy)a.blows[e.i]=b;
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.id===a.id){
      if(h.t==='taunt')M.readTaunt(c,h,ids,grip);
      if(a.big&&h.t==='buff')M.bestow(c,events,i,'def',guard);
    }
    if(h.t!=='hit'&&h.t!=='knock')continue;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||w.u.veil||ids.indexOf(h.id)<0)continue;
    var z={id:h.id,x:w.x*16+8,y:w.y*16+8};
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0)b.hits.push(z);

    if(h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty)){
      z.dx=(h.x-w.tx)*16;z.dy=(h.y-w.ty)*16;b.push.push(z);
    }
  }
  if(!b.heavy||!b.hits.length)return;
  if(e.last)c.boom('quakeHit').sfx('fireRoar').shake(a.big?.45:.32).stop(a.big?.08:.05);
  else c.sfx('meteorHit').shake(.16);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('akainu',big),{guest:'akainu',tier:big?5:4,own:1,
    motion:big?'돌주먹 셋을 쏟고 식은 돌로 팔 감싸기':'두 주먹으로 번갈아 땅 내려찍기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.32).castPose(fire).sfx('fireRoar');

      var pos=c.e.from||[c.ux,c.uy],a=M.bindCast(c,'kiln',read,{big:big,owner:c.u,
        x:pos[0]*16+8,y:pos[1]*16+8,side:c.u.face<0?-1:1,taps:[],blows:[],calls:[],beats:c.S.beats});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('kilnBed',{a:a,dur:c.e.dur+1.52});
      c.fx('kilnDrive',{a:a,dur:c.e.dur+.72});
    },cancel:M.cancelCast
  });
});

function glove(g,fine){
  poly(g,ink,[-9,-13,8,-13,8,-10,10,-10,10,-6,8,-6,8,-4,12,-4,12,-1,15,0,15,6,12,9,10,9,10,12,5,12,5,15,-7,15,-7,13,-12,13,-12,10,-14,10,-14,-1,-11,-1,-11,-4,-8,-4,-8,-6,-10,-6,-10,-10,-9,-10]);
  poly(g,rust,[-11,-2,-7,-3,-7,-7,7,-7,7,-3,11,-3,13,3,10,9,1,11,-10,9,-12,4]);
  poly(g,fire,[-9,-1,-5,-6,4,-6,9,0,8,8,-9,8,-12,1]);
  poly(g,gold,[-6,-5,-2,-2,3,-5,6,0,1,5,1,10,-3,9,-3,4,-8,1]);
  poly(g,hot,[-6,-3,-1,0,3,-3,2,0,-1,5,-2,2]);
  poly(g,coal,[-9,-9,-7,-9,-7,-12,7,-12,7,-9,9,-9,9,-7,3,-7,1,-5,-4,-5,-5,-7,-9,-7]);
  poly(g,ash,[-7,-9,-7,-11,6,-11,6,-9,2,-9,-1,-7,-5,-8,-7,-8]);
  poly(g,gold,[-9,-9,-4,-9,-1,-7,2,-9,9,-9,9,-8,3,-8,0,-6,-3,-6,-5,-7,-9,-7]);
  if(fine){
    poly(g,coal,[-12,0,-9,-3,-6,-3,-7,0,-4,2,-4,6,-11,5]);
    poly(g,ash,[-11,0,-8,-2,-9,1,-5,3,-10,4]);
    poly(g,coal,[4,-4,8,-3,10,0,7,5,3,5,5,1]);
    poly(g,ash,[6,-2,8,-2,9,0,7,3,6,3]);
  }
  for(var i=0;i<4;i++){
    var x=i*6-13,y=i===0||i===3?3:5;
    g.fillStyle=ink;g.fillRect(x,y,6,9);
    g.fillStyle=rust;g.fillRect(x+1,y,5,8);
    g.fillStyle=red;g.fillRect(x+1,y+2,4,6);
    g.fillStyle=gold;g.fillRect(x+1,y+6,4,2);
    g.fillStyle=coal;g.fillRect(x+1,y+1,4,4);
    if(fine){
      g.fillStyle=edge;g.fillRect(x+1,y+1,3,1);
      g.fillStyle=hot;g.fillRect(x+2,y+6,2,1);
    }
  }
  poly(g,ink,[10,-2,14,0,14,6,11,9,7,6,7,2]);
  poly(g,rust,[10,0,13,1,13,6,11,7,8,5,8,3]);
  poly(g,gold,[10,0,13,1,11,1,9,5,8,3]);
}
function cinder(g,x,y,angle,z){
  place(g,x,y,angle,z);
  poly(g,ink,[-6,-3,-2,-6,4,-5,7,0,4,6,-4,5,-7,1]);
  poly(g,ash,[-5,-3,-2,-5,4,-4,2,-1,-4,1]);
  poly(g,red,[-6,0,-2,2,1,0,6,0,4,5,-3,4]);
  poly(g,gold,[-5,1,0,3,5,1,3,4,-2,4]);g.restore();
}

function drive(g,a,v){
  var still=v.calmN,small=M.compact(v),t=v.gclk-a.at,n=a.big?3:2;
  if(still&&a.end)return;
  for(var i=0;i<n;i++){
    var side=(i%2?-1:1)*a.side,last=a.blows[i];
    var start=i?a.beats[i-1]-.08:0,age=last?v.gclk-last.at:0;
    if(still&&i||!still&&(t<start||age>=.26))continue;
    var u=still?.32:last?1:sat((t-start)/(a.beats[i]-start));
    var wind=out(u/.48),down=sat((u-.43)/.57),recoil=ramp(age/.26);
    down*=down;
    var x=a.x+side*(14+16*wind-11*down+6*recoil);

    var lift=a.big?23:18,y=a.y-11-lift*wind+(lift+7)*down-14*recoil;
    var size=(small?.61:.86)*(1+.14*wind+.21*down-.66*recoil);
    place(g,x,y,0,size);g.scale(side,1);g.rotate(-.88+1.29*wind-.24*down+.61*recoil);
    g.globalAlpha*=1-recoil;
    if(!small){
      var l=22+15*down*(1-recoil);
      poly(g,red,[-9,-8,-14,-l+3,-8,-16,-6,-l-8,-2,-18,5,-l-2,6,-14,11,-l+5,8,-7]);
      poly(g,gold,[-5,-9,-6,-l+2,0,-14,5,-l+5,4,-9]);
      if(down)stroke(g,-15,-l,-14,8,-5,3*down,fire,hot);
    }
    glove(g,!small);g.restore();
  }
}

function bed(g,a,age,small){
  var q=out(age/.18),cool=ramp((age-.23)/.89),r=(a.big?46:34)*q;
  place(g,a.x,a.y+6,0,1);g.scale(r/40,r/57);g.globalAlpha*=1-ramp((age-.89)/.55);
  poly(g,ink,[-47,-4,-31,-12,-36,-22,-18,-21,-7,-36,3,-30,16,-38,20,-23,37,-19,34,-10,46,3,29,13,31,23,11,23,0,37,-11,28,-27,30,-25,16,-40,14]);
  poly(g,rust,[-42,-3,-27,-8,-32,-19,-15,-19,-8,-32,3,-26,15,-34,16,-20,34,-17,30,-9,41,3,26,11,27,21,9,19,0,34,-11,24,-25,27,-21,13,-36,12]);
  g.save();g.globalAlpha*=1-cool;
  poly(g,fire,[-40,-3,-13,-8,-26,-18,-9,-14,-10,-27,3,-17,15,-30,13,-10,30,-15,22,-4,40,3,17,9,24,19,6,15,1,31,-9,14,-22,23,-16,7,-34,11]);
  poly(g,gold,[-24,-2,-6,-5,-8,-16,1,-5,9,-14,12,0,32,4,4,6,1,21,-6,6]);
  g.restore();
  if(!small){
    for(var j=0;j<15;j++){
      var theta=j*2*pi/15,rim=40+(j*7)%12;
      place(g,cos(theta)*rim,sin(theta)*rim*.75,theta,.36+(j%3)*.14);
      poly(g,ink,[-7,-4,-4,-6,3,-5,7,-1,6,3,-2,5,-6,1]);
      poly(g,cool>.5?ash:red,[-5,-4,2,-4,5,1,-1,2]);
      g.restore();
    }
  }
  var count=small?5:9;
  for(var i=0;i<count;i++){
    var ang=i*2*pi/count+.1;
    place(g,cos(ang)*20,sin(ang)*20,ang,.43+.67*cool);
    poly(g,ink,[-20,-2,-8,-6,3,-4,8,-8,13,-1,6,6,-5,4]);
    poly(g,coal,[-12,-2,0,-2,8,-6,11,-2,5,4,-4,2]);
    if(!small)poly(g,ash,[-8,-2,1,-3,8,-6,4,-2,-1,0]);
    g.restore();
  }
  g.restore();
}

function jets(g,a,t,small){
  for(var s=-1;s<=1;s+=2){
    place(g,a.x,a.y+6,0,1);g.scale(s,1);
    for(var i=0;i<(small?1:a.big?3:2);i++){
      var u=sat((t-.04*i-(s<0?.035:0))/(a.big?.82:.61)),k=4*u*(1-u);
      if(!k)continue;
      var x=14+u*((i===0?43:i===1?67:22)+s*4),h=((i===0?56:i===1?34:41)+s*4)*(a.big?1:.72)*k;
      var width=(i===0?10:6)*(1-u);
      if(u<.66){
        place(g,14,0,Math.atan2(x-14,h),1);
        g.scale(width,Math.hypot(h,x-14));g.globalAlpha*=1-ramp((u-.42)/.24);
        poly(g,rust,[-1.6,0,-.4,-.36,-1,-.64,-.39,-1,.44,-1,1,-.56,.64,-.41,1.6,0]);
        poly(g,red,[-1,0,-.25,-.4,-.74,-.6,-.34,-1,.2,-1,.69,-.54,.42,-.38,1.3,0]);
        poly(g,fire,[-.85,0,.08,-.53,-.43,-.78,.32,-.66,.29,-.25,.91,0]);
        poly(g,hot,[-.57,0,.18,-.4,.01,-.19,.49,0]);g.restore();
      }
      cinder(g,x,-h,u*6+i,(i? .87:1.26)*(1-u*u));
      if(!small){
        g.fillStyle=gold;g.fillRect(x+6,-h+3,3,3);g.fillStyle=red;g.fillRect(x-8,-h-2,2,2);
      }
    }
    g.restore();
  }
}
X.kind('kilnBed',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,b=a.end||a.taps[a.taps.length-1];
  if(!M.visibleCaster(v,a)||v.calmN||!b||!b.hits.length)return;
  var d=v.gclk-b.at,small=M.compact(v);
  if(!a.end){
    for(var i=0;i<b.hits.length;i++){
      var z=b.hits[i];
      stroke(g,a.x,a.y+6,z.x,z.y+5,(i%2?-6:6),b.heavy?6:3,rust,gold);
    }
    return;
  }
  if(d>=1.44)return;
  bed(g,a,d,small);
  if(d<.95)jets(g,a,d,small);
  if(!small&&d<.63)for(i=0;i<b.push.length;i++){
    z=b.push[i];
    var q=out(d/.25);
    stroke(g,z.x,z.y+6,z.x+z.dx*q,z.y+6+z.dy*q,3,8*(1-ramp(d/.63)),rust,fire);
  }
}});
X.kind('kilnDrive',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  drive(g,a,v);if(v.calmN)return;
  var small=M.compact(v),i=a.taps.length;
  while(i--){
    var b=a.taps[i],d=(v.gclk-b.at)/(b.heavy?.23:.12);
    if(d>=1||small&&i<a.taps.length-1)break;
    for(var j=0;j<b.hits.length;j++){
      var z=b.hits[j],w=v.vu[z.id];if(!w||w.gone||w.u.veil)continue;
      var sc=(1-d*d)*(b.heavy?.82:.55)*(small?.72:1);
      place(g,w.x*16+8,w.y*16+11,(i%3-1)*.42,sc);
      poly(g,red,[-12,-5,-4,-2,-5,-9,1,-2,9,-12,5,-3,12,0,3,3,-3,3]);
      poly(g,hot,[-8,-3,-2,0,-3,-5,1,0,5,-5,3,0,7,1,0,2]);
      g.restore();
    }
    if(!d)break;
  }
}});

function wrist(g,a,w,v,name,pose,step){
  var hand=M.wrist(a,name,pose),still=v.calmN,l=!still&&w.lunge;
  var walk=!still&&w.t<1?sin(pi*w.t)*(step===2?-1:1):0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,sw=l?sin(pi*sat(l.t)):0;
  var angle=hand.angle-.45+.32*walk-.63*hit;
  if(sw){
    var turn=Math.atan2(l.dy,(w.u.face<0?-1:1)*l.dx)-angle;
    angle+=sw*Math.atan2(sin(turn),cos(turn));
  }
  place(g,hand.x,hand.y,angle,hand.z);
  g.translate(1.8+7*sw-hit,walk*.75-hit);
  return sw;
}
function grip(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var q=wrist(g,a,w,v,name,pose,step);
  if(q&&!M.compact(v))stroke(g,-15,1,6,0,6*q,6*q,red,gold);
  g.rotate(-pi/2);g.scale(.31+.13*q,.31+.13*q);glove(g,false);g.restore();
}
function guard(g,a,w,v,front,name,pose,step){
  var q=wrist(g,a,w,v,name,pose,step);
  g.translate(-2-q,0);
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(1,i);g.rotate(q*.46);
    poly(g,ink,[-5,0,-5,4,-2,6,4,5,7,2,0,3,-3,0]);
    poly(g,ash,[-4,1,-4,4,-1,5,3,4,4,3,-1,4]);
    poly(g,edge,[-4,1,-4,3,-1,5,-3,4]);
    poly(g,gold,[-4,0,-1,3,4,3,0,4,-3,3]);g.restore();
  }
  g.restore();
}
M.solo.akainu={floor:0,delay:.32,span:.69,
  scene:function(g,p){
    var a=p.kiln;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    for(var s=-1;s<=1;s+=2)stroke(g,a.x+12*s,a.y+4,a.x+28*s,a.y+3,6*s,7,ink,fire);
  },
  draw:function(g,p,t,v){
    var a=p.kiln,w=a&&M.visibleCaster(v,a),plate=w&&M.worn(v,w,'plate');
    if(!plate||plate.a!==a||v.calmN)return;
    var q=ramp(t),tx=w.x*16+8+(w.u.face<0?-5:5),ty=w.y*16+10;
    for(var s=-1;s<=1;s+=2){
      var x=a.x+s*31,y=a.y-36;
      var xx=x+(tx-x)*q+s*17*sin(pi*q),yy=y+(ty-y)*q-13*sin(pi*q);
      if(!M.compact(v))stroke(g,x,y,xx,yy,-15*s,6*sin(pi*q),rust,gold);
      cinder(g,xx,yy,s*q*4,.88-.47*q);
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,stroke=P.stroke,oval=P.oval,poly=P.poly;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#16233d',denim='#244d88',sea='#1888ce',sky='#69dbff',foam='#efffff',
    rust='#9d442c',clay='#ef8030',flax='#ffdc83';

function spool(g,b){
  poly(g,ink,[-11,1,-8,-6,5,-7,15,-4,8,1,5,6,-7,6]);
  poly(g,rust,[-9,0,-6,-5,11,-4,5,1,4,4,-6,5]);
  poly(g,clay,[-9,0,-7,-5,6,-6,11,-4,2,-2,-2,2,-7,3]);
  poly(g,flax,[-9,0,-7,-5,6,-6,11,-4,-5,-3]);
  poly(g,ink,[-5,-5,-1,-5,-4,5,-8,4]);
  poly(g,sky,[-4,-5,-2,-5,-5,4,-6,4]);
  poly(g,denim,[0,3,11,-1,16,-7,14,1,9,5,-4,7]);
  poly(g,foam,[-4,6,9,3,16,-7,12,3,7,5]);
  if(b){
    poly(g,ink,[-6,-6,4,-12,17,-12,9,-9,3,-5]);
    poly(g,sky,[-5,-6,5,-11,16,-12,3,-6]);
    poly(g,foam,[1,-7,5,-11,16,-12,7,-10]);
  }
}
function cuff(g,a,w,v,front,name,pose,step){
  var f=!v.calmN&&step?(step===1?1:-1):0,l=!v.calmN&&w.lunge;
  var hit=!v.calmN&&pose==='hit',t=l?sat(l.t/.59):0,k=sin(t*pi),b=a.big;
  if(!front){
    var x=hit?-5:-11+f-3*k,y=-8+f*2+k*4;
    stroke(g,-1,-9,x,y,hit?-6:3,3.2,rust,flax);
    if(b)stroke(g,-1,-8,x-3,y+2,-2,2,sea,sky);
    return;
  }
  var h=M.wrist(a,name,v.calmN?'':pose);
  place(g,h.x,h.y,l?Math.atan2(l.dy,Math.abs(l.dx)):0,1);
  if(k>.05){
    stroke(g,-4,3,10+6*k,-3,-10*k,5*k,sea,foam);
    if(b)stroke(g,0,5,14*k+3,-6,9*k,4*k,denim,sky);
  }
  place(g,2.6*k,-1.5*k,hit?-1.2:l?-.94+1.42*k:-.21+f*.25,.32+.08*k);
  spool(g,b);g.restore();g.restore();
}
function read(c,ev,i){
  var a=c.spool,v=c.V,e=ev[i];
  a.n++;a.tap=v.gclk;a.pts.length=0;
  for(var j=i+1;j<ev.length;j++){
    var h=ev[j];if(M.beatBoundary(h.t))break;
    if(h.t==='spawn')M.issueSword(c,h,cuff);
    if(h.t!=='hit'||h.by!==a.id||h.v<=0||h.series&&h.series!==c.qid||!e.ids||e.ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    a.pts.push(w.x*16+8,w.y*16+10);a.hits++;
  }
  if(e.t!=='beat')return;
  if(!e.last){c.sfx('punch').shake(.12).light(c.ux,c.uy,30,flax,.6,.23);return;}
  a.end=a.tap;
  c.boom(a.big?'wind':'water').shake(a.big?.4:.26).stop(a.big?.08:.05)
   .light(c.ux,c.uy,a.big?48:36,sky,.8,.42);
}
[false,true].forEach(function(b){
  X.reg(D.wiUlt('naruto',b),{guest:'naruto',own:1,tier:b?5:4,
    motion:b?'다섯 갈래 바람을 엮어 날을 뒤집고 풀어 내기':'넷이 손목에 감은 바람을 모아 한쪽으로 밀어내기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.S.beats[1]+.69).castPose(clay).sfx('swoosh');
      var a=M.bindCast(c,'spool',read,{big:b,issued:[],pts:[],n:0,hits:0,s:c.u.face<0?-1:1,
        x:c.ux*16+8,y:c.uy*16+8,first:c.S.beats[0],last:c.S.beats[1]});
      M.windup(c,'rise',a.first+.1,b?4:3);
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('spoolWake',{a:a,dur:a.last+1.2});
        c.fx('spoolFold',{a:a,dur:a.last+.53});
      }
    },cancel:M.cancelCast
  });
});

X.kind('spoolWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var dt=v.gclk-a.at,k=sat(dt/a.last),d=a.end==null?0:v.gclk-a.end;
  var q=v.calmN?(a.end==null?0:1):out(d/.54),turn=v.calmN?0:k*3.5,lean=M.compact(v);
  place(g,a.x,a.y+5,0,1);g.scale(a.s,.57);g.globalAlpha*=1-ramp((d-.19)/.81);
  var alpha=g.globalAlpha,r=(a.big?49:39)*(1-.45*k+.85*q);
  g.globalAlpha=alpha*.45;oval(g,0,0,r,r,ink);g.globalAlpha=alpha*.86;
  for(var i=0;i<(lean?4:8);i++){
    place(g,0,0,turn+i*pi/(lean?2:4),r/40);
    stroke(g,35,-19,34,21,-13,5,denim,i%2?sky:foam);
    if(a.end!=null){
      poly(g,ink,[7,-1,22,2,25,-2,41,1,25,0,23,5]);
      stroke(g,11,0,40,1,5,2,sea,sky);
    }
    g.restore();
  }
  g.restore();
}});
X.kind('spoolFold',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.big,dt=v.gclk-a.at,u=sat(dt/a.first),k=ramp((dt-a.first)/(a.last-a.first));
  var d=a.end==null?0:v.gclk-a.end,lean=M.compact(v),q=v.calmN?0:out(d/.37);
  var turn=v.calmN?0:u*2.1+k*2.8+q*1.6,n=b?5:4;
  place(g,a.x+a.s*(v.calmN?6:4+7*k),a.y-6,0,1);
  g.scale(a.s,1);g.globalAlpha*=(.83+.17*k)*(1-ramp(d/.42));
  for(var i=0;i<n;i++){
    var angle=turn+i*2*pi/n,r=v.calmN?18:40-28*out(u)+q*27;
    place(g,r*cos(angle),r*sin(angle)*.74,angle+pi*.61,.64-.32*k+.48*q);
    stroke(g,-32,11,4,0,-11,7,sea,foam);
    if(!lean)stroke(g,-29,17,6,2,-7,4,denim,sky);
    spool(g,b);g.restore();
  }

  var z=(b?1.17:1)*(.28+.49*out(u)+.44*k+.23*q);
  if(b)for(i=0;i<5;i++){
    place(g,0,0,turn+i*2*pi/5,z);
    stroke(g,6,0,15+20*k,-3,-16+11*q,10,sea,foam);
    if(!lean)stroke(g,11,2,18+18*k,1,-7,3,denim,sky);
    g.restore();
  }
  place(g,0,0,-turn,z);oval(g,0,0,13,13,denim);oval(g,0,-1,11,11,sky);
  for(i=0;i<3;i++){
    g.rotate(pi*2/3);
    stroke(g,-6,-9,12,3,-8,6,sea,foam);
    stroke(g,0,0,10,4,-8,5,denim,foam);
  }
  oval(g,-1,-1,4,4,foam);g.restore();g.restore();
  if(!a.n)return;
  var t=sat((v.gclk-a.tap)/.19),s=a.n%2?1:-1;
  g.save();g.globalAlpha*=1-t;
  for(i=0;i<a.pts.length;i+=2){
    var x=a.pts[i],y=a.pts[i+1];
    stroke(g,x-8*s,y+7,x+11*s,y-8,s*6,5,a.end==null?clay:sea,foam);
  }
  g.restore();
}});

M.solo.naruto={floor:1,delay:.03,span:.76,draw:function(g,p,t,v){
  var a=p.spool;if(!a||a.cut||a.end==null)return;
  for(var i=0;i<a.issued.length;i++){
    var w=v.vu[a.issued[i].id],r=w&&M.worn(v,w);
    if(!r||r.a!==a)continue;
    var k=ramp((t-i*.035)/.82),q=sin(k*pi),x=w.x*16+8+w.u.face*3,y=w.y*16+3;
    var ang=Math.atan2(y-a.y,x-a.x),s=i%2?-1:1;
    place(g,x,y,ang,1);g.globalAlpha*=q;
    stroke(g,-29*(1-k),s*9*q,7,0,s*19*q,5,sea,foam);
    stroke(g,-20*(1-k),s*4*q,5,0,s*12*q,2,clay,flax);
    g.restore();
  }
}};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var night='#0d102a',ink='#28194e',plum='#75298e',rose='#ff64bb',gold='#ffd472';
var sea='#094675',blue='#2d79c0',ice='#74efff',mint='#64ffbe',pearl='#d9f6ff',white='#fffef6';
function read(c,events,i){
  var a=c.inkCut,v=c.V,e=events[i],id=e.ids&&e.ids[0],w=v.vu[id];
  var b={at:v.gclk,n:a.beats.length,last:!!e.last};
  a.beats.push(b);if(e.last)a.end=b;
  if(!w||w.gone||w.u.side===c.u.side)return;
  a.target=id;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(a.big&&h.t==='heal'&&h.id===a.id&&h.v>0&&(b.hit||b.block))b.back=true;
    if(h.id!==id)continue;
    if(!w.u.veil){
      if(h.t==='hit'&&h.by===a.id&&h.series===c.qid&&h.v>0)b.hit=true;
      if(h.t==='shd'&&h.v>0)b.block=true;
    }
    if(!e.last||w.u.dead)continue;
    if(!a.big&&h.t==='status'&&h.s==='slow'&&M.activeStatus(c,w,events,i,0))
      M.clasp(c,w,'st','slow',ankle);
    if(a.big&&h.t==='buff'&&h.s==='atk')M.claspLoss(c,w,events,i,cuff);
  }
  if(!b.hit&&!b.block)return;
  b.x=w.x*16+8;b.y=w.y*16+8;
  if(!b.hit){c.sfx('flip');return;}
  if(e.last){
    c.boom(a.big?'iceBreak':'slash').stop(a.big?.076:.046).shake(a.big?.39:.26);
    if(!v.calmN)c.light(w.x,w.y,a.big?51:39,a.big?ice:rose,.62,.37);
  }else if(e.t==='beat')c.sfx('slash').shake(.11);
  else c.sfx('swoosh');
}
D.silverInk=function(c,big){
  D.WI_FXH.con(c);
  c.castPose(big?ice:mint).dim(c.e.dur+.22).sfx(big?'holy':'dark');
  var a=M.bindCast(c,'inkCut',read,{big:big,beats:[],target:M.castTarget(c),
    times:M.beatTimes(c.S),x:c.ux*16+8,y:c.uy*16+7,s:c.dx<0?-1:1});
  M.windup(c,big?'rise':'lunge',a.times[0],big?4:2);
  if(c.on||c.vis(c.cx,c.cy)){
    c.fx('inkFord',{a:a,dur:c.e.dur+.85});
    c.fx('inkQuill',{a:a,dur:c.e.dur+.94});
  }
};

function ankle(g,a,w,v,front,name,pose,step){
  var k=v.calmN?0:w.t<1?sin(pi*w.t):w.lunge?.5*sin(pi*sat(w.lunge.t)):0;
  var x=-7-5*k,y=-1+(step===1?-2:1)*k;
  stroke(g,4,-3,x,y,2.5,4,night,mint);
  stroke(g,2,-1,x-1,y-3*k,-4,3,ink,rose);
  if(!M.compactCast(v))oval(g,x-1,y+1,1+.7*k,.84,night);
}
function cuff(g,a,w,v,front,name,pose,step){
  var h=M.wrist(a,name,pose),l=!v.calmN&&w.lunge,k=l?sin(pi*sat(l.t)):0;
  var run=v.calmN?0:w.t<1?sin(pi*w.t):0;
  var angle=h.angle+run*.31+(w.hit&&!v.calmN?.34:0);
  if(l){
    var d=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=k*Math.atan2(sin(d),cos(d));
  }
  place(g,h.x,h.y,angle,h.z);
  stroke(g,1,0,-4-4*run-3*k,3-run*6,6,3,night,ice);
  if(k&&!M.compactCast(v))stroke(g,12*k,4,1,1,5,3,sea,pearl);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*(.84-.72*k),1);g.scale(1,s);
    poly(g,night,[-2,-2,2,-4,8,-4,4,1,0,2]);
    poly(g,blue,[-1,-2,3,-3,7,-3,3,0,0,1]);
    poly(g,pearl,[-1,-2,3,-3,7,-3,2,-1]);g.restore();
  }
  oval(g,0,0,2.1,2.1,night);oval(g,0,0,1,1,rose);g.restore();
}

function quill(g,x,y,angle,z){
  place(g,x,y,angle,z);
  poly(g,night,[1,0,-7,4,-14,3,-22,7,-18,2,-30,4,-23,-5,-17,-5,-21,-7,-12,-7,-6,-3]);
  poly(g,sea,[-7,0,-13,2,-20,5,-15,0,-26,2,-15,-4,-10,-3]);
  poly(g,mint,[-7,-2,-15,-3,-27,2,-22,-4,-14,-4,-17,-6,-12,-6]);
  stroke(g,-25,2,-4,-1,-5,2,sea,white);
  poly(g,night,[-8,-4,-4,-3,2,0,-6,3,-9,1]);
  poly(g,gold,[-7,-3,-1,0,-6,2,-8,0]);stroke(g,-6,0,1,0,0,1.2,night,white);
  g.restore();
}

function leg(g,x,y,knee,foot,far,hind){
  var c=far?blue:pearl;
  place(g,x,y,knee,1);
  poly(g,sea,[-3,-4,3,-4,2,4,1,7,-2,7,-3,2]);
  poly(g,c,[-2,-3,2,-3,1,5,-1,6,-2,1]);
  place(g,0,6,foot-knee,1);
  poly(g,sea,[-1.8,-1,1.4,-1,1,6,2,8,-1,8,-1,5]);
  poly(g,c,[-1,0,1,0,.5,6,-.5,6]);
  poly(g,ice,[-1,6,1,6,hind?0:2,8,-1,8]);g.restore();g.restore();
}
function doe(g,q,small){
  var lift=sin(pi*q),t=sin(2*pi*q);
  leg(g,-8,0,.6*t-.34,1.5*lift-.24,true,true);
  leg(g,8,0,-.96*lift+.45,-.84*lift+.64,true,false);
  poly(g,sea,[-13,0,-19,-7,-12,-5,-8,-8,4,-7,9,-9,14,-19,17,-17,14,-7,13,-2,9,2,1,2,-5,0,-9,3]);
  poly(g,pearl,[-13,-2,-17,-6,-11,-4,-7,-7,5,-6,10,-9,14,-18,16,-15,13,-6,12,-2,8,1,-4,-1,-10,2]);
  poly(g,white,[-12,-4,-7,-7,5,-6,10,-9,14,-18,12,-7,9,-4,-3,-5]);
  poly(g,ice,[-10,1,-2,-4,7,0,2,1,-5,-1]);
  leg(g,-9,-1,.7*t-.65,1.58*lift+.15,false,true);
  leg(g,9,-1,-1.36*lift+.15,-2*lift+.53,false,false);
  place(g,14,-15,.24-.49*q,1);
  poly(g,sea,[-2,-1,-7,-8,-2,-6,0,-4,1,-10,4,-5,5,-3,10,0,8,3,3,2,0,4,-2,2]);
  poly(g,white,[-1,0,-5,-6,-2,-5,1,-3,2,-7,4,-3,9,0,7,2,2,1,-1,3]);
  oval(g,3,-1,1,1,night);oval(g,8.5,.6,1,.9,sea);g.restore();
  if(!small)for(var j=0;j<3;j++)oval(g,-7+j*3,-4+j%2,1,.8,blue);
}
X.kind('inkFord',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,b=a.beats[a.beats.length-1];
  var w=v.vu[a.target];
  if(a.cut||v.sim.result||!b||!b.hit||!w||w.gone||w.u.veil||!M.visibleCaster(v,a))return;
  var d=v.gclk-b.at;if(d>.54)return;
  var k=v.calmN?.4:out(d/.54),r=b.last?23:10;
  place(g,b.x,b.y+7,0,1);g.scale(1,.38);g.globalAlpha*=1-ramp((d-.18)/.36);
  oval(g,0,0,r*k+2,5,night);
  for(var j=-1;j<=1;j+=2)stroke(g,-r*k,0,r*k,0,j*16,4,a.big?blue:ink,a.big?ice:mint);
  g.restore();
}});

function leap(g,a,x,y,q,small,still){
  var k=still?.54:q,dx=x-a.x,dy=y-a.y,lift=sin(k*pi);
  var bx=a.x+(x-a.x)*k,by=a.y+dy*k-7-15*lift;
  place(g,bx,by,0,(.86+.65*lift)*(small?.82:1));g.scale(a.s,1);
  g.globalAlpha*=1-ramp((q-.78)/.22);
  if(!small){
    stroke(g,-10,-3,-16-dx*a.s*.42,10-dy*.24,-8,4,blue,ice);
    stroke(g,-10,0,-26,13,1,2.5,ice,white);
  }
  g.rotate((k-.5)*.65);doe(g,k,small);g.restore();
}
function slash(g,a,b,t,small,still){
  var u=t/(b.last?.57:.25);if(u>=1||!b.hit&&!b.block)return;
  var s=b.n%2?-a.s:a.s,k=still?.75:out(u*2.6);
  var r=b.hit?(b.last?43:24):9,dir=b.last?-.17:(b.n%3-1)*.66+.15;
  var shade=a.big?blue:plum,edge=a.big?ice:mint;
  place(g,b.x,b.y+1,dir,1);g.scale(s,1);
  g.globalAlpha*=1-ramp((u-.28)/.72);
  var w=b.last?9:4,x=r*(k*2-1),x0=-r+r*ramp((u-.32)/.68);
  stroke(g,x0,0,x,0,6,w+3,night,shade);
  stroke(g,x0,0,x,0,6,w,a.big?sea:ink,edge);
  stroke(g,x0,1,x,0,4,w*.34,edge,white);
  if(b.hit&&b.last){
    stroke(g,-x,-3,-x0,2,-8,5,night,a.big?white:rose);
    for(var j=-1;j<=1;j+=2){
      var d=4+k*14;
      poly(g,shade,[3,-j*4,d,-j*9,d+7,-j*15,d+2,-j*8]);
      stroke(g,-2,0,-d,-j*13,2,3,edge,white);
    }
  }
  if(!small){
    poly(g,white,[x-6,0,x,-2,x+1,-8,x+1,-1,x+5,0,x+1,1,x,6,x-1,1]);
    if(!a.big)quill(g,x,0,-2.26,.72-u*.26);
  }
  g.restore();
}
X.kind('inkQuill',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.target],src=M.visibleCaster(v,a);
  if(a.cut||v.sim.result||!src||!w||w.u.veil||w.gone)return;
  var n=a.beats.length,t=v.gclk-a.at,small=M.compactCast(v),still=v.calmN;
  var x=w.x*16+8,y=w.y*16+8,ox=src.x*16+8,oy=src.y*16+7;
  if(a.big){
    var q=sat(t/(a.times[0]+.49));
    if(q<1)leap(g,a,x,y,q,small,still);
  }else if(!a.end){
    var r=n?a.times[n-1]:0,u=still?.62:ramp((t-r)/(a.times[n]-r)),s=n%2?-1:1;
    var tx=ox+(x-ox)*u-4*a.s,ty=oy+(y-oy)*u+sin(pi*u)*s*10;
    stroke(g,ox,oy,tx,ty,-6*s,3,night,mint);
    place(g,tx,ty,0,1);g.scale(a.s,1);quill(g,0,0,.84-.41*s*u,small?.59:.81);g.restore();
  }
  for(var j=n-1;j>=0;j--){
    var b=a.beats[j],d=v.gclk-b.at;
    if(d>.58||n-1-j>(small?0:2))break;
    slash(g,a,b,d,small,still);
    if(!small&&b.back&&d<.38){
      var h=ramp(d/.38),xx=b.x+(ox-b.x)*h,yy=b.y+(oy-b.y)*h+13*sin(pi*h);
      stroke(g,xx+(b.x-ox)*.24,yy+1,xx,yy,-3,3,blue,mint);
      oval(g,xx,yy,1.8,1.3,white);
    }
  }
}});

M.solo.snape={floor:1,delay:.05,span:.82,
  scene:function(g,p){
    var a=p.inkCut;
    if(!a||a.cut||a.end||!a.beats.length)return;
    var k=sat((p.t-p.mark)/.23);
    stroke(g,a.x,a.y,a.x+a.s*(7+15*k),a.y+3,-7,4*(1-k),night,a.big?ice:mint);
  },
  draw:function(g,p,t,v){
    var a=p.inkCut,b=a&&a.end,w=a&&v.vu[a.target];
    if(!b||a.cut||!w||w.u.veil||!b.hit||v.sim.result)return;
    place(g,b.x,b.y+6,0,1);
    var k=out(t),r=7+24*k;
    oval(g,0,0,20*(1-t),3,sea);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);
      stroke(g,0,0,r,-6,-10,6*(1-t),night,ice);
      for(var j=0;j<3;j++){
        var q=ramp(t*1.32-.15*j);
        place(g,4+(8+6*j)*k,-3-(8+j*5)*q,.43+q*1.1,1-q*.78);
        poly(g,sea,[0,1,-4,-6,1,-13,4,-4]);
        poly(g,ice,[0,0,-3,-6,1,-12,2,-4]);poly(g,white,[0,0,-1,-4,1,-12]);g.restore();
      }
      g.restore();
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#0e1127',stone='#373b56',slate='#687596',chalk='#b9d2e1',foam='#f3ffff',
    sea='#1746b4',surf='#169bfa',aqua='#56fff3',abyss='#34166c',iris='#813aff',
    orchid='#ce8cff',pink='#ff6fb8';

M.readDelayed=function(c,events,i,kind,burst){
  var v=c.V,a=c.motionState,e=events[i],id=e.ids&&e.ids[0],b={i:e.i,at:v.gclk,id:id};
  a.taps.push(b);a.target=id;
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.id!==id||h.by!==a.id)continue;
    if(h.t==='hit'&&h.series===c.qid&&h.v>0)b.hit=h.v;
    if(e.last&&h.t==='wiDoom'){
      a.seed=h;

      var list=v.sim._wDmL||[],mark;
      for(var j=list.length-1;j>=0;j--){
        var m=list[j];
        if(m.v.id===id&&m.by.id===a.id){mark=m;break;}
      }
      a.mark=mark;
      c.fx(kind,{a:a,ctx:c,mark:mark,burst:burst,dur:h.dur+1.36});
    }
  }
  return b;
};
function read(c,events,i){
  var v=c.V,a=c.rift,e=events[i],b=M.readDelayed(c,events,i,'riftLock',breakRock),w=v.vu[b.id];
  if(e.t!=='beat'||!w||w.gone||w.u.veil)return;
  if(b.hit)c.sfx('punch').shake(e.last?(a.big?.37:.26):.12);
  if(!e.last)return;
  if(!v.calmN){
    c.lunge(c.dx,c.dy).light(w.x,w.y,a.big?41:33,a.big?orchid:aqua,.62,.34);
    if(b.hit)c.stop(a.big?.076:.052);
  }
  c.boom(a.big?'quakeHit':'water');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('garou',big),{guest:'garou',tier:big?5:4,own:1,
    motion:big?'두 주먹으로 물살을 가두고 안에서 터뜨리기':'돌주먹에 실은 물살로 바위 쪼개기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.25).castPose(big?orchid:aqua).sfx('wind');
      M.windup(c,big?'back':'sink',c.S.beats[0],big?5:3);
      var a=M.bindCast(c,'rift',read,{owner:c.u,big:big,target:M.castTarget(c),taps:[],beats:c.S.beats});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('riftWake',{a:a,dur:c.e.dur+.95});c.fx('riftFist',{a:a,dur:c.e.dur+.72});
    },cancel:M.cancelCast
  });
});


D.riftFlow=function(v,e){
  var list=v.skfx||[];
  for(var i=0;i<list.length;i++){
    var p=list[i];if(!p.burst||!p.mark)continue;
    var a=p.a,h=a.seed;
    if(e===h)return true;
    if(e.t!=='wiDoomEnd'||h.by!==e.by||h.id!==e.id||a.breakAt!=null)continue;
    if(v.sim._wDmL&&v.sim._wDmL.indexOf(p.mark)>=0)continue;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||v.sim.result||a.cut){p.dur=p.t;return true;}
    a.breakAt=v.gclk;a.x=w.x*16+8;a.y=w.y*16+8;p.dur=p.t+1.06;
    if(!v.onScreen(w.x,w.y))return true;
    p.burst(p.ctx,w,a);
    return true;
  }
  return false;
};
function breakRock(c,w,a){
  c.boom('quakeHit');
  if(!c.V.calmN){
    c.shake(a.big?.42:.28).light(w.x,w.y,a.big?42:33,a.big?pink:aqua,.7,.43);
    if(a.big)c.flash(orchid,.066);
  }
}

function fist(g,b,load,small){
  var low=b?abyss:sea,mid=b?iris:surf,light=b?orchid:aqua;
  poly(g,ink,[-21,-11,-7,-14,4,-17,13,-15,18,-6,17,10,11,15,-1,15,-10,10,-21,10,-24,-2]);
  poly(g,low,[-20,-9,-6,-12,3,-15,13,-13,16,-6,15,9,10,13,-2,13,-12,8,-20,8,-22,-2]);
  poly(g,mid,[-20,-8,-4,-12,12,-13,14,8,6,11,-5,8,-13,5,-19,6]);
  poly(g,light,[-20,-8,3,-13,-3,-8,-15,-5,-12,-1,-18,4]);
  poly(g,ink,[-22,-12,-13,-12,-11,-4,-13,10,-22,12,-26,1]);
  poly(g,stone,[-21,-10,-15,-11,-13,-4,-15,8,-21,10,-24,1]);
  poly(g,b?iris:slate,[-21,-10,-15,-11,-13,-5,-20,-3,-23,1]);
  poly(g,b?pink:chalk,[-21,-10,-15,-11,-14,-8,-22,-7]);
  poly(g,light,[-22,6,-20,0,-16,-3,-18,3]);
  for(var i=3;i>=0;i--){
    var x=(i===0?1:i===1?3:i===2?2:-1)+load*2,y=-11+i*7;
    place(g,x,y,0,1);
    poly(g,ink,[-6,-3,6,-5,13,-5,17,-2,17,3,12,5,0,4,-7,2]);
    poly(g,b?stone:slate,[-5,-2,6,-4,12,-4,15,-1,15,2,11,3,0,3,-5,1]);
    poly(g,b?iris:chalk,[-4,-2,6,-4,12,-4,14,-1,6,0,2,-1]);
    poly(g,b?orchid:foam,[5,-3,12,-4,14,-2,8,-2]);
    poly(g,b?pink:aqua,[11,3,14,-1,15,1,14,3]);
    if(!small)poly(g,ink,[2,-3,6,-4,5,-1,3,0]);
    g.restore();
  }
  place(g,-8,2,.14-.21*load,1);
  poly(g,ink,[-3,-3,2,-8,8,-8,17,-3,16,3,12,6,3,6,-2,4]);
  poly(g,stone,[-1,-3,3,-6,8,-6,15,-2,14,2,11,4,4,4,-1,2]);
  poly(g,b?iris:slate,[-1,-2,3,-6,8,-6,14,-2,10,0,5,-2,2,1]);
  poly(g,b?orchid:chalk,[2,-4,4,-6,8,-6,13,-3,7,-4,4,-2]);g.restore();
  if(load>.1){
    poly(g,light,[-17,5,-12,1,-9,3,-2,8,9,8,-2,10,-10,5]);
    if(!small)stroke(g,-22,-13,16,-14,-5,5*load,mid,foam);
  }
}

function torrent(g,b,t,z,small){
  var lo=b?abyss:sea,mid=b?iris:surf,hi=b?orchid:aqua;
  g.save();g.scale(z,1);
  var wave=sin(t*15)*4;
  poly(g,ink,[1,-11,-18,-15,-27,-11,-44,-14+wave,-38,-7,-56,1,-44,2,-45,9+wave,-16,13,1,8]);
  poly(g,lo,[1,-9,-17,-13,-26,-9,-41,-12+wave,-33,-7,-51,0,-40,0,-42,8+wave,-12,11,1,8]);
  poly(g,mid,[-2,-8,-17,-12,-23,-7,-40,-11+wave,-29,-5,-46,-1,-29,2,-37,5+wave,-18,9,-1,6]);
  poly(g,hi,[-4,-7,-16,-11,-24,-6,-40,-11+wave,-28,-4,-14,-7,-3,-2]);
  stroke(g,-43,6+wave,-1,3,-6,6,hi,foam);
  if(!small){
    stroke(g,-58,-8+wave,-13,-12,7,4,mid,hi);
    stroke(g,-46,10+wave,-8,7,9,3,hi,foam);
  }
  g.restore();
}
function debris(g,b,z){
  place(g,0,0,0,z);
  poly(g,ink,[-8,-2,-4,-7,3,-8,9,-3,5,6,-1,8,-8,4]);
  poly(g,stone,[-6,-2,-3,-5,3,-6,7,-2,4,5,-1,6,-6,3]);
  poly(g,b?iris:slate,[-6,-2,-3,-5,3,-6,7,-2,1,1,-3,0,-5,3]);
  poly(g,b?orchid:chalk,[-6,-2,-3,-5,3,-6,6,-3,1,-4]);g.restore();
}
function target(v,a){
  var w=v.vu[a.target];
  if(w&&!w.gone&&!w.u.veil)return w;
}

function rush(g,a,t,len,power,small,still){
  var i=0,b=a.big;
  while(i<a.beats.length-1&&t>a.beats[i])i++;
  var prev=i?a.beats[i-1]:0,k=still?.76:sat((t-prev)/(a.beats[i]-prev));
  var pull=1-ramp(k*1.2),side=i%2?-1:1;
  var reach=len-11+4*power,x=reach-(len+11)*pull,y=side*(5+23*pull);
  if(b){
    for(var j=-1;j<=1;j+=2){
      var r=side===j?1:.72,spread=13+pull*10;
      place(g,len-12-(len*.7+7)*pull,j*spread,-j*(.55+.29*pull),r*(.66+.19*power));
      if(j>0)g.scale(1,-1);
      if(!still)torrent(g,true,t,.57+.41*(1-pull),small);
      fist(g,true,power,small);g.restore();
    }
  }else{
    place(g,x,y,-side*(.39+.32*pull),.79+.17*power);
    if(!still)torrent(g,false,t,.46+.65*(1-pull),small);
    fist(g,false,power,small);g.restore();
  }
}
function focus(g,b,power,small){
  for(var i=0;i<(small?4:8);i++){
    g.rotate(small?pi/2:pi/4);
    var r=(i%2?16:26)*power;
    poly(g,b?pink:surf,[1,-5,r,0,5,3,-1,2]);poly(g,foam,[1,-2,r*.83,0,2,2]);
  }
}
X.kind('riftFist',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),m=target(v,a);
  if(!w||!m)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1,small=M.compactCast(v),still=v.calmN;
  if(d>=.63)return;
  var x=w.x*16+8,y=w.y*16+6,dx=m.x*16+8-x,dy=m.y*16+6-y;
  var len=Math.hypot(dx,dy),j=a.taps.length-1,tap=a.taps[j];
  var power=!still&&tap&&tap.hit?1-sat((v.gclk-tap.at)/.15):0;
  place(g,x,y,Math.atan2(dy,dx),1);
  if(d<.27){
    g.save();g.globalAlpha*=1-ramp((d-.074)/.196);
    rush(g,a,still?0:t,len,power,small,still);g.restore();
  }
  if(power){
    place(g,len,0,j*1.38,d<0?.37:.91);focus(g,a.big,power,small);g.restore();
  }
  if(!still&&d>=0){
    var q=sat(d/.63),u=out(q),h=4*q*(1-q);
    for(var i=0;i<(small?5:9);i++){
      var r=i%2?1:-1;
      place(g,len+cos(4.59*i)*39*u,r*(9+27*sin(i*2.8)*h),i+u*4,.64*(1-q*q));
      debris(g,a.big,1);g.restore();
    }
  }
  g.restore();
}});

function crest(g,b){
  poly(g,ink,[-33,15,-16,9,-6,-1,0,-13,10,-20,20,-18,26,-10,26,-3,20,-7,17,-2,13,-6,8,-3,8,6,-2,15,-17,18]);
  poly(g,b?abyss:sea,[-29,15,-14,10,-5,0,2,-12,11,-18,19,-16,24,-10,24,-6,19,-9,17,-4,13,-8,6,-4,6,5,-3,14,-19,17]);
  poly(g,b?iris:surf,[-24,15,-11,9,-3,-1,3,-12,10,-17,17,-16,23,-11,17,-7,13,-9,6,-5,2,6,-5,13]);
  poly(g,b?orchid:aqua,[-15,11,-5,1,2,-12,11,-18,19,-16,24,-10,24,-6,19,-9,17,-4,13,-8,5,-6,0,1]);
  poly(g,foam,[-6,2,3,-13,10,-18,19,-16,24,-10,18,-12,17,-8,11,-13,9,-10,6,-12,4,-7,2,-7]);
  stroke(g,-23,15,6,-3,8,3,b?pink:aqua,foam);
}
X.kind('riftWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),m=target(v,a);if(!w||!m)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1,still=v.calmN;
  if(d>=.86)return;
  var x=w.x*16+8,y=w.y*16+11,dx=m.x*16+8-x,dy=m.y*16+11-y;
  var q=still?1:out((t+.06)/.45),u=still?0:ramp(d/.75),r=Math.hypot(dx,dy);
  place(g,x,y,Math.atan2(dy,dx),1);
  g.globalAlpha*=1-ramp((d-.24)/.62);
  for(var i=-1;i<=1;i+=2){
    stroke(g,-9,0,r+14,0,i*q*(23+16*u),8*q,a.big?abyss:sea,a.big?orchid:aqua);
    place(g,r*.78,i*(18+8*u),i*(.22+u),q*(a.big?1.02:.78));g.scale(1,-i);
    crest(g,a.big);g.restore();
  }
  g.restore();
}});

function fault(g,b,k,still){
  var mid=b?iris:surf,light=b?pink:aqua;
  for(var i=-1;i<=1;i+=2){
    place(g,i*(1.3+1.5*k),0,.24*i*(1-k),1);g.scale(i,1);
    poly(g,ink,[-2,-14,6,-11,13,-5,14,4,9,11,-1,15,2,4,-3,0,2,-5]);
    poly(g,stone,[0,-12,6,-9,11,-4,12,3,8,9,1,12,4,4,-1,0,4,-5]);
    poly(g,b?abyss:slate,[0,-12,6,-9,11,-4,12,3,7,0,7,5,1,12,4,4,-1,0,4,-5]);
    poly(g,b?orchid:chalk,[0,-12,6,-9,11,-4,6,-5,4,-2]);
    poly(g,mid,[3,-6,8,-4,6,1,4,-1]);
    poly(g,light,[0,-11,4,-5,0,0,4,4,1,12,1,4,-2,0,2,-5]);g.restore();
  }
  if(!still){
    poly(g,light,[0,-15,1,-5,-1,-1,2,4,0,13,-1,5,-3,0,0,-6]);
    poly(g,foam,[0,-11,1,-4,-1,0,1,5,0,10,0,5,-2,0,0,-4]);
  }
}
function lock(g,b,t,small,still){
  var k=still?.55:ramp(t),h=still?0:sin(t*32)*k;
  var r=18-6*k;
  for(var i=0;i<4;i++){
    var angle=i*pi/2+(still?.71:pi*2*(t+k));
    place(g,cos(angle)*r,sin(angle)*r*.77,angle,.4);
    if(!still)stroke(g,-8,-18,0,0,-9,6,b?iris:sea,b?orchid:aqua);
    debris(g,b,small?.74:1);g.restore();
  }
  place(g,0,-18-h*.8,.09*h,.53+.14*k+.07*h);
  fault(g,b,k,still);g.restore();
}

function spout(g,t,small){
  var q=out(t/.23),close=ramp((t-.25)/.55);
  if(close>=1)return;
  place(g,0,6,0,q);g.scale(1-close*.7,1-close);
  poly(g,ink,[-12,4,-22,-9,-12,-6,-13,-24,-6,-20,-9,-44,-2,-38,2,-60,8,-39,7,-28,15,-36,11,-14,22,-20,15,-1,5,8]);
  poly(g,sea,[-10,3,-20,-8,-10,-4,-12,-22,-5,-17,-7,-41,-1,-34,2,-57,6,-39,6,-25,14,-33,9,-10,19,-17,13,-2,6,6]);
  poly(g,surf,[-8,2,-15,-5,-8,-3,-10,-17,-4,-15,-6,-38,0,-31,2,-51,4,-38,4,-22,12,-29,7,-8,17,-15,11,-3,6,4]);
  poly(g,aqua,[-6,2,-8,-13,-4,-9,-5,-33,0,-24,2,-45,4,-15,9,-22,5,-4,12,-8,6,3]);
  poly(g,foam,[-4,1,-5,-11,-1,-6,-2,-24,1,-17,2,-34,4,-10,3,-6,7,-9,4,2]);
  for(var i=-1;i<=1;i+=2){
    place(g,i*19,0,i*.19,.87);g.scale(i,1);crest(g,false);g.restore();
    if(!small)stroke(g,i*8,-3,i*30,-42,i*21,6,aqua,foam);
  }
  g.restore();
}

function collapse(g,t,small){
  var size=out((t+.04)/.19)*(1-ramp((t-.36)/.53));if(size<=0)return;
  var q=ramp((t-.14)/.48),r=32*(1-q),k=1-ramp((t-.21)/.47);
  place(g,0,0,-.27,size);
  oval(g,0,0,35*k,33*k,ink);oval(g,0,0,27*k,24*k,abyss);
  for(var i=0;i<6;i++){
    place(g,0,0,pi*i/3+q,1);
    var len=25+q*(i%2?21:40);
    poly(g,abyss,[0,-8,17,-16,len,-13,26,-8,21,1,12,-2,3,8]);
    poly(g,iris,[0,-6,18,-14,len,-13,24,-9,19,-3,12,-5,4,5]);
    poly(g,i%2?pink:orchid,[4,-6,19,-12,len,-13,22,-10,18,-6,12,-8]);
    poly(g,foam,[2,-2,15,-6,22,-4,17,-2,13,-4]);
    g.restore();
  }
  for(i=-1;i<=1;i+=2){
    place(g,i*(15+21*k-8*q),0,.14,.87*(1-q));
    g.scale(-i,1);fist(g,true,k,small);g.restore();
  }
  oval(g,0,0,r*.44,r*.44,ink);
  place(g,0,0,q*3,.53+q);focus(g,true,.45+.5*q,small);g.restore();g.restore();
}
X.kind('riftLock',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.target],small=M.compactCast(v),still=v.calmN;
  if(a.cut||v.sim.result)return;
  if(a.breakAt==null){
    if(!w||w.gone||w.u.dead||w.u.veil||!p.mark||!v.sim._wDmL||v.sim._wDmL.indexOf(p.mark)<0)return;
    var k=sat(1-(p.mark.t-v.gclk)/a.seed.dur);
    place(g,w.x*16+8,w.y*16+7,0,1);
    lock(g,a.big,k,small,still);g.restore();return;
  }
  var t=v.gclk-a.breakAt;if(t>=1.04)return;
  place(g,a.x,a.y,0,1);
  if(still){
    g.globalAlpha*=1-ramp((t-.19)/.32);
    place(g,0,-13,0,.78);fault(g,a.big,1,true);g.restore();
  }else{
    if(a.big)collapse(g,t,small);else spout(g,t,small);
    var n=small?6:a.big?14:10;
    for(var i=0;i<n;i++){
      var u=sat(t/(.72+.07*(i%5))),h=4*u*(1-u),q=out(u);
      var angle=i*pi*2/n,r=(a.big?58:46)+12*sin(i*8.4);
      var x=r*q*cos(angle),y=6+28*sin(angle)*q-(16+12*cos(i*4))*h;
      place(g,x,y,i+5.6*u,(.41+.18*cos(4*i))*(1-u*u));
      if(i%3)debris(g,a.big,1);
      else stroke(g,0,0,1,-27,8,9,a.big?orchid:aqua,foam);
      g.restore();
    }
  }
  g.restore();
}});
M.solo.garou={floor:0,delay:.13,span:.73,
  scene:function(g,p){
    var a=p.rift;if(!a||a.end||a.cut||a.owner.dead||a.owner.veil)return;
    for(var i=-1;i<=1;i+=2)
      stroke(g,p.x,p.y,p.tx,p.ty,i*(35+8*p.h),3.4,a.big?iris:sea,a.big?pink:aqua);
  },
  draw:function(g,p,t,v){
    var a=p.rift,w=a&&target(v,a);if(!w||!a.mark||a.breakAt!=null||w.u.dead||v.calmN)return;
    if(v.sim.result||!v.sim._wDmL||v.sim._wDmL.indexOf(a.mark)<0)return;

    var q=ramp(t),h=sin(pi*q);
    place(g,w.x*16+8,w.y*16+8,0,1);
    for(var i=-1;i<=1;i+=2){
      place(g,i*(49-43*q),-19*q+8*h,i*(2+q),.82-.5*q);
      stroke(g,-24,0,0,0,12,8*h,iris,pink);
      debris(g,true,1);g.restore();
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,sin=Math.sin,pi=Math.PI,sat=D.stellar.brush.sat;

function index(a,w){
  for(var i=0;i<a.tiles.length;i++){
    var z=a.tiles[i];
    if(z[0]===w.tx&&z[1]===w.ty)return i;
  }
  return 0;
}

M.drainOne=function(a,b,h){b.loss=-h.v;};
M.drainMany=function(a,b,h,w){a.loss.push({id:h.id,x:w.x*16+8,y:w.y*16+5,n:-h.v});};
M.readVolley=function(c,ev,i,brake,flag,dtype,drain){
  var a=c.motionState,v=c.V,e=ev[i];
  if(a.cut||a.end||e.sk!==c.e.sk||e.id!==a.id||e.qid!==c.qid)return;
  var b={at:v.gclk,hits:[],blocks:[],push:[],main:e.t==='beat',group:e.i},seen=Object.create(null);
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    var j=index(a,w),x=w.x*16+8,y=w.y*16+6;
    if(e.last&&h.t==='status'&&(brake&&h.s==='slow'||flag&&a.power&&h.s==='mark')&&M.activeStatus(c,w,ev,i,h.s==='slow'?0:a.power)){
      M.clasp(c,w,'st',h.s,h.s==='slow'?brake:flag);
      a.tags[h.id]=j;
      if(h.s==='mark')a.marks.push({id:h.id,x:x,y:y,j:j});
    }
    if(w.u.veil)continue;
    if(drain&&e.last&&h.t==='gauge'&&h.by===a.id&&h.v<0)drain(a,b,h,w);
    if(h.t==='hit'&&!seen[h.id]&&h.v>0&&h.by===a.id&&h.type===(dtype||c.u.dtype||'phys')&&(!h.series||h.series===c.qid)){
      seen[h.id]=true;b.hits.push({id:h.id,j:j,x:x,y:y});
    }
    if(h.t==='shd'&&h.v>0)b.blocks.push({id:h.id,x:x,y:y});
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      b.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+14,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  return b;
};


M.pushPoint=function(w,p,contact){
  if(!p)return contact;
  var x=p.x+p.dx,y=p.y+p.dy;
  if(w.skid&&Math.abs(w.tx*16+8-x)<.01&&Math.abs(w.ty*16+14-y)<.01)
    return {x:w.x*16+8,y:w.y*16+6};
  return {x:x,y:y-8};
};
M.bindVolley=function(c,key,big,read){
  var mark=c.S.eff.find(function(h){return h.s==='mark';}),f=c.e.from||[c.ux,c.uy];
  return M.bindCast(c,key,read,{source:c.v,big:big,x:f[0]*16+8,y:f[1]*16+6,
    s:c.dx<0?-1:1,tiles:c.tiles,times:M.beatTimes(c.S),pieces:c.S.tempo.pieces[0],
    taps:[],tags:Object.create(null),marks:[],power:mark&&mark.p});
};
M.firingPose=function(w,v,pose,step){
  if(v.calmN)return {walk:0,jab:0,hit:0,t:0};
  return {walk:step===1?1:step===2?-1:0,jab:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0,
    hit:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0,t:v.gclk};
};

M.readScorch=function(c,ev,i,sight,slag,sleeve){
  var a=c.motionState,e=ev[i],v=c.V,b=M.readVolley(c,ev,i,null,sight);
  if(!b)return;
  if(e.last){

    for(var j=0;j<a.marks.length;j++){
      var id=a.marks[j].id,z=v.vu[id];z.seam.full=z.u.st.mark.t;
      a.links.push({id:id,slot:'seam'});
    }
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      if(h.t!=='status'||h.s!=='burn'||!e.ids||e.ids.indexOf(h.id)<0)continue;
      var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side)continue;
      var st=M.activeStatus(c,w,ev,i,a.heat);if(!st)continue;
      M.clasp(c,w,'st','burn',slag);w.cinder.full=st.t;a.links.push({id:h.id,slot:'cinder'});
    }
    M.wearLinked(c,a.links,null,sleeve);
  }
  return b;
};

M.readDrain=function(c,ev,i,flag,band){
  var a=c.motionState,v=c.V,b=M.readVolley(c,ev,i,null,flag,'magic',M.drainMany);
  if(!b)return;
  if(a.end){

    for(var j=0;j<a.marks.length;j++){
      var z=v.vu[a.marks[j].id];z.seam.full=z.u.st.mark.t;
    }
    M.wearLinked(c,Object.keys(a.tags),'seam',band);
  }
  return b;
};
M.readBreach=function(c,ev,i,plate,weapon){
  var v=c.V,e=ev[i],a=c.motionState,b=M.readVolley(c,ev,i);
  if(!b)return;
  b.n=a.taps.length-1;
  if(e.last){

    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      if(h.t==='leap'&&h.dash&&h.id===a.id)a.land={x:h.x*16+8,y:h.y*16+6};
      if(h.t!=='buff'||h.s!=='def'||!e.ids||e.ids.indexOf(h.id)<0)continue;
      var z=v.vu[h.id];if(!z||z.gone||z.u.side===c.u.side)continue;
      M.claspLoss(c,z,ev,i,plate);
      if(z.splinter&&z.splinter.a===a)a.broken.push(h.id);
    }
    M.wearLinked(c,a.broken,'splinter',weapon);
  }
  return b;
};
M.bindBreach=function(c,key,big,read){
  var a=M.bindVolley(c,key,big,read),o=c.e.from||[c.ux,c.uy],z=a.tiles[a.tiles.length-1]||o;
  var dx=z[0]-o[0],dy=z[1]-o[1],n=Math.hypot(dx,dy);
  a.len=n*16;a.dx=n?dx/n:c.dx;a.dy=n?dy/n:c.dy;
  a.angle=Math.atan2(a.dy,a.dx);a.s=a.dx<0?-1:1;a.broken=[];
  return a;
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#11172e',iron='#354668',slate='#5c7399',blue='#96b5d8',ice='#c8eeff',white='#ffffed',
    rust='#982f26',red='#fa4f2e',copper='#ba581d',gold='#ffaf24',sun='#fff185',jade='#009781',mint='#60ffce';
function keeps(a,w){return w.u._wMhp===a.power;}
function read(c,ev,i){
  var a=c.linkage,v=c.V,e=ev[i],b={at:v.gclk,heal:[],foe:[],clean:[]};
  a.pulses.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.dead)continue;
    var ally=w.u.side===c.u.side;
    if(ally&&h.t==='cleanse')b.clean.push(h.id);
    if(h.t!=='heal'||h.drain||h.v<=0)continue;
    var list=ally?b.heal:b.foe;
    if(list.indexOf(h.id)<0)list.push(h.id);

    if(!ally||h.wMhp!==a.power||!keeps(a,w)||a.pulses.length!==1)continue;
    a.party.push(h.id);w.traces=true;
    w.linkage={a:a,draw:brace,keep:keeps,epoch:v.wearEpoch};
  }
  if(e.last)c.boom('shieldUp').sfx('heal').shake(.12);
  else c.sfx(a.pulses.length===1?'ready':'guard');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('schweitzer',big),{guest:'schweitzer',own:1,tier:big?5:4,
    motion:big?'톱니 세 개를 돌려 강철 손을 펴고 나사 보내기':'강철 팔을 맞추고 팔꿈치 나사 조이기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.61).castPose(gold).light(c.ux,c.uy-1,42,sun,.45,.6);
      var a=M.bindCast(c,'linkage',read,{big:big,s:c.u.face<0?-1:1,source:c.v,
        power:c.S.eff.find(function(e){return e.t==='wMhp';}).p,pulses:[],party:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('repairArm',{a:a,dur:c.e.dur+1.13});
      c.fx('repairAid',{a:a,dur:c.e.dur+.67});
    },cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function bolt(g,x,y,r,t){
  place(g,x,y,t,r/6);
  poly(g,ink,[-7,0,-4,-6,4,-6,7,0,4,6,-4,6]);
  poly(g,copper,[-5,0,-3,-5,3,-5,5,0,3,5,-3,5]);
  poly(g,gold,[-5,0,-3,-5,3,-5,5,0,2,3,-3,3]);
  box(g,sun,-3,-5,6,2);box(g,ink,-3,-1,6,2);g.restore();
}
function glint(g,x,y,r){
  place(g,x,y,0,r);
  for(var i=0;i<2;i++){
    box(g,gold,-2,-7,4,14);box(g,white,-1,-10,2,20);g.rotate(pi/2);
  }
  box(g,white,-3,-3,6,6);g.restore();
}

function brace(g,a,w,v,front,name,pose,step){
  var still=v.calmN,l=!still&&w.lunge,h=!still&&w.hit,walk=still?0:step===1?1:step===2?-1:0;
  var q=M.wrist(w.linkage,name,still?'':pose),push=l?sin(pi*sat(l.t)):0,lock=h?sin(pi*sat(h.t)):0;
  var k=(still?1:.66+.34*out((v.gclk-a.at)/.28))*q.z,angle=q.angle+.19*walk-.21;
  if(l){
    var turn=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=push*Math.atan2(sin(turn),cos(turn));
  }else if(h)angle-=lock*.87;
  place(g,-2.2-1.55*walk-1.6*push,-1.3-Math.max(0,walk)-lock,.32*walk+.35*push,k);
  box(g,ink,-2,-2.7,3.8,4);box(g,blue,-1.3,-2.2,2.5,3);
  box(g,ink,-2,-.8,5,2.2);box(g,ice,-1.5,-.5,3.6,1);box(g,a.big?mint:gold,-1.3,-2.3,2.3,1);
  if(walk<0&&!M.compact(v))box(g,sun,-4,.2,1.5,1);
  g.restore();
  place(g,q.x,q.y+walk*.6,angle,k);
  var reach=push*(a.big?8:6),thick=1+lock*.5;
  g.scale(1,thick);
  box(g,ink,-2,-1.8,5+reach,3.6);box(g,ice,-1,-1,3+reach,2);
  box(g,slate,-1,0,4+reach,1);box(g,ink,-2.4,-2.4,4.4,4.8);
  box(g,blue,-1.7,-1.8,3,3.6);box(g,white,-1.7,-1.8,3,1);
  box(g,ink,1+reach,-2,3,4);box(g,a.big?mint:gold,1.6+reach,-1.25,1.7,2.5);
  box(g,a.big?gold:red,-1.5,-.3,2.7,1.3);
  if(push>.05&&!M.compact(v)){
    box(g,sun,1,-2.6,reach,1);box(g,mint,2,2,reach,1);
    glint(g,4+reach,0,.47*push);
  }
  g.restore();
}
function aid(g,w,v,b,foe){
  var t=(v.gclk-b.at)/.44;if(t>=1||!w||w.u.dead||w.gone||w.u.veil||!v.onScreen(w.x,w.y))return;
  var f=v.calmN?.45:out(t),s=w.u.face<0?-1:1;
  place(g,w.x*16+8-s*(foe?7:10),w.y*16+11-f*(foe?6:11),0,foe?.47:.73);
  g.globalAlpha*=1-ramp((t-.62)/.38);
  box(g,ink,-6,-2.5,12,5);box(g,ink,-2.5,-6,5,12);
  box(g,foe?ice:mint,-5,-1.5,10,3);box(g,foe?ice:mint,-1.5,-5,3,10);
  box(g,white,-1,-4,1,5);
  if(!foe&&b.clean.indexOf(w.u.id)>=0)glint(g,26*s,-3,.97);
  g.restore();
}
X.kind('repairAid',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  for(var i=0;i<a.pulses.length;i++){
    var b=a.pulses[i];if(v.gclk-b.at>=.44)continue;
    for(var j=0;j<Math.min(10,b.heal.length);j++)aid(g,v.vu[b.heal[j]],v,b,false);
    for(j=0;j<Math.min(6,b.foe.length);j++)aid(g,v.vu[b.foe[j]],v,b,true);
  }
}});

function plate(g,x,y,w,h,c,d){
  box(g,ink,x+2,y,w-4,h);box(g,ink,x,y+2,w,h-4);
  box(g,d,x+2,y+1.5,w-4,h-3);box(g,c,x+2,y+2,w-4,h*.49);
  box(g,white,x+3,y+2,w-7,1.5);
}
function wheel(g,x,y,r,t){
  place(g,x,y,t,r/20);
  for(var i=0;i<10;i++){
    box(g,ink,-4,-21,8,9);box(g,gold,-2.5,-19.5,5,7);
    box(g,sun,-2.5,-19.5,5,1.5);g.rotate(pi/5);
  }
  oval(g,0,0,17,17,ink);oval(g,0,0,15.5,15.5,gold);oval(g,0,0,13,13,copper);
  oval(g,0,0,10,10,iron);
  for(i=0;i<5;i++){box(g,gold,-1.5,-11,3,10);g.rotate(pi*.4);}
  bolt(g,0,0,6,0);g.restore();
}
function key(g,tilt){
  place(g,0,0,tilt,1);
  plate(g,-46,-5,41,10,ice,slate);plate(g,-53,-7,26,14,red,rust);
  box(g,iron,-26,-1,15,2);
  for(var i=0;i<3;i++)box(g,rust,-41+i*4,-4,2,7);
  oval(g,-47,0,3,3,ink);oval(g,-47,0,1.5,1.5,gold);
  poly(g,ink,[-13,-5,-6,-13,7,-13,13,-6,-2,-6,-7,0,-2,6,13,6,7,13,-6,13,-13,5]);
  poly(g,blue,[-11,-5,-5,-11,6,-11,9,-8,-3,-8,-9,0,-3,8,9,8,6,11,-5,11,-11,5]);
  box(g,white,-5,-11,11,1.5);box(g,ice,-4,8,10,1.5);
  g.restore();
}
function hand(g,curl){
  plate(g,33,-10,17,20,blue,iron);
  box(g,ice,37,-7,4,13);box(g,slate,38,-3,3,9);
  for(var i=0;i<4;i++){
    var fold=ramp(curl*1.35-.1*i),len=8+(i===1?2:i===3?-2:0);
    place(g,46,i*5-7.5,(i-1.5)*.049*(1-fold),1);
    box(g,ink,-2,-2.8,12,5.6);box(g,blue,-1,-1.8,9,3.6);box(g,white,-1,-1.8,8,1.3);
    box(g,iron,1,-1.8,1.5,3.6);
    g.translate(9,0);g.scale(1-fold*.73,1);
    box(g,ink,0,-2.8,len+2,5.6);box(g,fold>.5?gold:ice,1,-1.7,len,3.4);box(g,white,2,-1.7,len-2,1);
    g.restore();
  }
  place(g,40,7,.9-curl*1.21,1);plate(g,0,-4,16,9,ice,slate);g.restore();
}
function sparks(g,t){
  if(t<=0||t>=1)return;
  var r=out(t);
  for(var i=0;i<9;i++){
    place(g,0,0,i*2.8+.2,1);
    var x=10+r*(14+i%3*8);
    box(g,gold,x,-1,11*(1-t),2);box(g,white,x,-1,6*(1-t),1.5);g.restore();
  }
  glint(g,0,0,1.7*(1-t));
}

function bench(v,w,a){
  var x=w.x*16+8,y=w.y*16,left=v.cam.x,top=v.cam.y,W=v.W/v.k,small=M.compactCast(v);
  var z=Math.min(W/155,small?.68:a.big?.99:.88,Math.max(.58,(y-top-32)/36)),margin=69*z;
  var line=Math.max(y-62,Math.min(y-32,top+36*z));
  return {x:Math.max(left+margin,Math.min(left+W-margin,x)),y:line,z:z,small:small,short:line-top<57*z};
}
function mount(g,q,x,y){
  g.save();g.translate(x*(1-q),y*(1-q));g.globalAlpha*=sat(q*3);
}
X.kind('repairArm',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=bench(v,w,a),big=a.big,still=v.calmN,t=still?1:v.gclk-a.at,tail=a.end?v.gclk-a.end.at:0;
  var fade=ramp((tail-(big?.21:.49))/(big?.38:.46));if(fade>=1)return;
  var n=a.pulses.length,k=still?1:.2+.8*out(t/(big?.41:.24)),turn=still?.5:ramp(tail/.24);
  var jaw=big?n>1?v.gclk-a.pulses[1].at:-1:t-.19,ratchet=still?1:out(jaw/.28);
  var curl=still?0:big?ratchet*(1-turn):turn;
  place(g,b.x,b.y+7*(1-k),-.06*a.s,b.z*(still?1:1-fade*.27));
  g.scale(a.s,1);g.globalAlpha*=1-fade;
  if(big&&!b.small){
    mount(g,k,0,-12);
    wheel(g,-33,-8,20,t*1.8);wheel(g,1,-11,17,-t*1.8);wheel(g,34,-8,19,t*1.8);g.restore();
  }
  mount(g,.25+.75*out(t/.19),-23,-7);
  plate(g,-44,-8,44,16,blue,iron);
  box(g,ink,-36,-5,27,10);box(g,gold,-35,-4,25,3);box(g,mint,-35,1,25,2);
  plate(g,-52,-15,22,30,ice,slate);plate(g,-56,-11,8,22,red,rust);
  bolt(g,-41,0,7,t*3);g.restore();
  var fit=still?1:ramp((t-.05)/(big?.42:.24));
  mount(g,fit,16,-15);
  g.rotate(-.13*curl);
  plate(g,1,-6,42,12,ice,slate);
  mount(g,still?1:ramp((t-.16)/(big?.39:.22)),19,13);
  hand(g,curl);g.restore();
  plate(g,5,-11,29,22,ice,slate);
  box(g,ink,9,-4,14,9);
  for(var i=0;i<3;i++)box(g,(big?i<n:i<2*n)?mint:slate,10+i*4,-3,3,6);
  box(g,rust,25,-10,6,20);box(g,red,25,-9,6,13);box(g,sun,25,-9,6,3);
  g.restore();
  mount(g,k,0,25);
  oval(g,0,0,12,12,ink);oval(g,0,0,10,10,blue);oval(g,0,0,8,8,iron);
  bolt(g,0,0,7,turn*1.2+ratchet);g.restore();
  var take=still?1:out((t-(big?.36:.14))/(big?.32:.29));
  if(take>0){
    mount(g,take,15,b.short?-2:-24);
    key(g,b.short?.55-.26*ratchet+(big?.07:0)-turn*.51:.89-.58*ratchet+(big?.4:0)-turn*.78);g.restore();
  }
  if(!still&&!b.small){if(big)sparks(g,jaw/.32);sparks(g,tail/.38);}
  g.restore();
}});

M.solo.schweitzer={floor:0,delay:.08,span:1.08,
  scene:function(g,p){
    var a=p.linkage,w=a&&a.source;
    if(!w||w.gone||w.u.veil||w.u.dead||a.cut||a.end)return;
    var z=out(p.t/.29);
    for(var s=-1;s<=1;s+=2){
      place(g,p.x+s*10,p.y+6,0,z);g.scale(s,1);
      box(g,ink,0,-2,10,4);box(g,gold,1,-1,8,2);
      box(g,ink,5,-6,5,4);box(g,ice,6,-5,3,3);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.linkage,w=a&&a.end&&M.visibleCaster(v,a);if(!w)return;
    var b=bench(v,w,a),x=b.x+44*a.s*b.z,y=b.y-3;
    var open=out(t/.33),split=ramp((t-.37)/.4);
    place(g,x,y,0,b.z);g.scale(a.s,1);
    g.globalAlpha*=1-split;
    for(var s=-1;s<=1;s+=2){
      place(g,s*17*open,-s*11*open,s*t*3,.62*open);
      wheel(g,0,0,16,0);g.restore();
    }
    bolt(g,0,0,8*open,t*6);glint(g,0,0,1.55*sin(pi*open));g.restore();
    var n=0;
    for(var j=0;j<a.party.length;j++){
      var r=v.vu[a.party[j]],o=r&&M.worn(v,r,'linkage');
      if(!o||o.a!==a||!v.onScreen(r.x,r.y))continue;
      var u=sat((t-.17-n*.033)/.59),q=ramp(u),dx=r.x*16+8+(r.u.face<0?-4:4),dy=r.y*16+10;
      var side=(n%2?-1:1)*a.s,bow=sin(pi*q);
      if(u>0&&u<1){
        var bx=x+(dx-x)*q+side*(17+n*4)*bow,by=y+(dy-y)*q-20*bow;
        P.stroke(g,bx,by,bx+side*13*bow,by-17*bow,side*6,3*bow,copper,sun);
        bolt(g,bx,by,6-3*q,q*8);
        if(q>.76)glint(g,bx,by,sin((q-.76)/.24*pi));
      }
      if(++n>=6)break;
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp;
var sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#15142e',shade='#35416b',steel='#9dc6d7',white='#faffef',jade='#30cc8c',lime='#a5ffbf',
  voidCol='#201344',blue='#3949be',aqua='#73f6ff',pink='#ff6eaf',light='#fff0b0';

function notch(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,arm=M.wrist(a,name,calm?'':pose);
  var k=calm?0:step?(step===1?1:-1)*sin(pi*sat(w.t)):0;
  var lift=!calm&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!calm&&w.hit?sin(pi*sat(w.hit.t)):0;
  g.translate(arm.x*.64+.55*k,arm.y*.57-3.4+.43*k);
  g.rotate(arm.angle-.28+lift*.62-.48*hit);
  g.scale(arm.z,arm.z);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(.39+1.64*hit+.42*lift),0,s*(.14+.58*hit),1);g.scale(s,1);
    poly(g,ink,[-.45,-3,2,-2.65,4,.7,3,3.5,0,1,1,.35]);
    poly(g,shade,[.45,-2.15,1.7,-1.95,3.13,.68,2.57,2,.9,1,1.6,.2]);
    poly(g,a.big?pink:jade,[0,-2.7,1.7,-1.9,2.4,.1,1.5,.8,2.9,3,.1,1,.88,.4]);
    poly(g,white,[0,-2.8,1.4,.4,.5,.9,2.9,3,-.5,.94,.4,.3]);
    if(a.big)poly(g,aqua,[2,0,3,-.5,5+lift*2,-3.5,3,1]);
    g.restore();
  }
}
function read(c,ev,i){
  var a=c.folding,v=c.V,e=ev[i],b={at:v.gclk,n:a.count++,hit:0};
  a.tap=b;if(e.last||!c.qid)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(a.end&&h.t==='buff'&&h.s==='def')M.claspLoss(c,w,ev,i,notch);
    if(w.u.veil)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&(!h.series||h.series===c.qid)){
      b.hit=h.v;a.x=w.tx*16+8;a.y=w.ty*16+8;
      a.angle=Math.atan2(a.y-a.oy,a.x-a.ox);
    }
    if(a.end&&h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss=-h.v;
  }
  if(!b.hit||!M.visibleCaster(v,a))return;
  if(!a.end){if(b.n%2===0)c.sfx('slash');return;}
  var x=(a.x-8)/16,y=(a.y-8)/16;
  c.boom('crit').sfx('star').light(x,y,a.big?50:40,a.big?pink:lime,.79,.43);
  if(v.calmN)return;
  c.shake(a.big?.41:.28).stop(a.big?.083:.058).flash(a.big?pink:lime,.075);
  c.spray(x,y,[white,a.big?pink:jade,aqua],M.compact(v)?4:10,a.angle,.79,{spd:107,up:25,grav:110,life:.53});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('gamora',big),{guest:'gamora',own:1,tier:big?5:4,
    motion:big?'두 날을 교차해 별이 쏟아지는 틈 열기':'접은 날을 펴서 어깨받이 가르기',
    cast:function(c){
      D.WI_FXH.con(c);
      var span=c.e.dur||0;
      c.dim(span+.61).castPose(lime).sfx('swoosh');
      M.windup(c,'back',c.S.beats[0],big?4:2);
      var a=M.bindCast(c,'folding',c.qid?read:null,{big:big,span:span,count:0,owner:c.u,
        ox:c.ux*16+8,oy:c.uy*16+8,x:c.cx*16+8,y:c.cy*16+8,angle:c.ang});
      if(!c.qid)c.readInstant=read;
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('jointKnife',{a:a,dur:span+.87});
      c.fx('cutSky',{a:a,dur:span+1.29});
    },cancel:M.cancelCast
  });
});

function knife(g,open,rim){
  g.fillStyle=ink;g.fillRect(-10,-2.1,12,4.2);
  poly(g,steel,[-6,-1,-1,-1,-7,.7,-9,.7]);
  poly(g,ink,[-3,-7,1,-5,4,5,-1,7]);
  poly(g,rim,[-2,-5,0,-4,2,4,-.5,5]);
  for(var j=0;j<3;j++){
    g.rotate((1-ramp(open*2.5-.75*j))*(j===1?2.66:j===2?-2.52:-.94));
    var tip=j===2?21:15;
    poly(g,ink,[-2,-2,10,-4,tip,-2,14,2,1,3,-2,1]);
    poly(g,shade,[0,-1,10,-3,tip-2,-2,12,1,3,2]);
    poly(g,rim,[0,0,10,-1,tip-2,-2,13,1,2,2]);
    poly(g,white,[0,-1,9,-3,tip-2,-2,10,-1]);
    P.oval(g,0,0,2,2,ink);P.oval(g,0,0,1,1,light);
    g.translate(13,0);
  }
}
X.kind('jointKnife',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=a.tap,still=v.calmN,d=b?v.gclk-b.at:0;
  if(a.end&&d>.76)return;
  var k=a.end?1:still?.4:sat((v.gclk-a.at)/a.span),turn=a.end&&!still?ramp((d-.16)/.58):0;
  var swing=still?0:a.end?.67+.35*out(d/.17):b?(b.n%2?1:-1)*(.72-.9*ramp(d/.1)):-1;
  var reach=Math.hypot(a.x-a.ox,a.y-a.oy);
  place(g,a.ox,a.oy,a.angle,1);g.scale(1,cos(a.angle)<0?-1:1);
  g.globalAlpha*=1-turn;
  for(var s=1;s>=(a.big?-1:1);s-=2){
    var rim=s<0?pink:lime;
    place(g,5+4*k,-5*s,s*(swing-.88*turn),Math.max(.55,reach/47)*1.21);
    if(s<0)g.scale(1,-1);
    knife(g,(still?.94:a.big?ramp(k*3+.25):out(.55+d*5))*(1-turn),rim);
    g.restore();
  }
  g.restore();
}});
function star(g,x,y,r,col){
  place(g,x,y,0,r);
  poly(g,col,[0,-2,.36,-.35,1.4,0,.36,.4,0,2,-.33,.4,-1.4,0,-.33,-.35]);
  g.restore();
}

X.kind('cutSky',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,b=a.tap;if(!b||!b.hit||!M.visibleCaster(v,a))return;
  var still=v.calmN,low=M.compactCast(v),d=still?.14:v.gclk-b.at;
  var last=!!a.end,q=sat(d/(last?1.12:.17));if(q===1)return;
  var r=(last?(a.big?104:74):38)*(.66+.34*out(q*5)),h=last?(a.big?15:8)*out(q*6)*(1-ramp((q-.46)/.52)):0;
  place(g,a.x,a.y,a.angle,1);g.scale(1,cos(a.angle)<0?-1:1);g.rotate(last?-.59:b.n%2?.9:-1);
  g.globalAlpha*=1-ramp((q-.74)/.26);
  if(last&&h>.01){
    var n=low?6:19;
    poly(g,voidCol,[-r,0,-r*.42,-h*.77,r*.23,-h,r,0,.4*r,h*.7,-r*.13,h]);
    stroke(g,-r*.7,0,r*.81,0,h*.34,h*.82,blue,a.big?pink:jade);
    for(var i=0;i<n;i++){
      var u=((i*.618+q*.15)%1)*1.7-.85;
      star(g,u*r,h*sin(i*2.98)*(1-Math.abs(u))*.57,.52+(1+cos(i+q*10))*.43,i%4?white:light);
    }
  }
  for(var s=-1;s<=1;s+=2)stroke(g,-r,0,r,0,s*h*1.92,(last?5:8)*(1-q),s<0?jade:a.big?pink:aqua,white);
  if(!still&&q<.48)star(g,0,0,(1-q/.48)*(last?12:5),light);
  g.restore();
}});

M.solo.gamora={floor:0,delay:.02,span:.93,
  scene:function(g,p){
    var a=p.folding;if(!a||a.cut||a.owner.dead||a.owner.veil||!a.tap||!a.tap.hit)return;
    place(g,a.x,a.y,a.angle,1);
    var n=a.tap.n%2?1:-1;
    stroke(g,-16,-18*n,19,19*n,6,4,shade,aqua);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.folding;if(!a||!a.end||!a.end.hit||!M.visibleCaster(v,a))return;
    place(g,a.x,a.y,a.angle,1);g.scale(1,cos(a.angle)<0?-1:1);g.rotate(-.59);
    for(var s=-1;s<=1;s+=2){
      var r=out(t)*83;
      star(g,s*r,0,5-3*t,white);star(g,s*r*.72,6*s,2-t,s<0?pink:aqua);
      if(a.end.loss){
        place(g,s*(7+r*.54),s*(15+38*t)-22*sin(t*pi),s*5*t,1-t*.77);
        poly(g,ink,[-4,-4,3,-5,6,0,3,6,-2,4,1,0]);
        poly(g,steel,[0,-3,2,-4,4,0,2,4,0,3,2,0]);
        poly(g,aqua,[-3,-3,1,-4,3,0]);g.restore();
      }
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#190f20',soot='#372337',rust='#88201a',red='#f03b16',fire='#ff8319',
  gold='#ffc133',sun='#fff47e',hot='#fffff4',ash='#dacdbd',steel='#776372';
function rect(g,c,x,y,w,h){
  g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h);
}

function cuff(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),b=w.u.buffs.def;
  var walk=still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t));
  var atk=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var hit=still?0:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0;
  var heat=b.t>a.life*.28,edge=heat?(a.big?hot:sun):fire;
  place(g,h.x+1+atk-hit,h.y+.4*walk,h.angle-.23+.58*atk-.72*hit,h.z);
  if(!still)g.globalAlpha*=ramp(b.t/.33);
  for(var s=-1;s<=1;s+=2){
    place(g,0,s*(.38+hit*1.37),s*(.1+.31*hit)+(s>0?.44*walk-.36*atk:0),1);
    g.scale(s,s);
    rect(g,ink,-4,0,8,3);rect(g,ink,-3,3,6,1);
    rect(g,a.big?steel:rust,-3,1,6,2);rect(g,soot,-2,1,4,1);
    rect(g,heat?red:rust,-3,0,6,1);rect(g,edge,0,0,3,1);rect(g,edge,-1,1,2,1);
    if(hit>.33&&!M.compact(v)){rect(g,fire,4,2,2,1);rect(g,edge,6,3,1,2);}
    g.restore();
  }
  g.restore();
}
function read(c,events,i){
  var e=events[i],a=c.ashSteel,v=c.V;
  if(a.end||a.cut||e.id!==a.id||e.sk!==c.e.sk||e.qid!==c.qid)return;
  var b={at:v.gclk,group:e.i,main:e.t==='beat',hit:[],block:[]},seen=Object.create(null);
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;

    if(e.last&&h.t==='buff'&&h.s==='def'&&h.p<0&&!seen[h.id]){
      seen[h.id]=true;M.claspLoss(c,w,events,i,cuff);
      if(w.splinter&&w.splinter.a===a)a.cracks.push(h.id);
    }
    if(w.u.veil)continue;
    if(h.t==='hit'&&h.type==='magic'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid))b.hit.push(h.id);
    if(h.t==='shd'&&h.v>0)b.block.push(h.id);
    if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v<0)a.drained.push(h.id);
  }
  if(b.block.length&&!b.hit.length)c.sfx('guard');
}

function arm(c,dur){
  if(c.blade)c.blade.t=c.blade.dur;
  c.blade=c.fx('ashBlade',{a:c.ashSteel,dur:dur});
}
function cast(c,big){
  var a=M.bindCast(c,'ashSteel',read,{big:big,s:c.u.face<0?-1:1,taps:[],cracks:[],drained:[],
    view:c.V,times:M.beatTimes(c.S),life:c.S.eff.find(function(e){return e.s==='def';}).dur});
  c.windup=c.v&&c.v.skp;
  if(c.calm&&c.windup)c.v.skp=null;
  if(!c.on)return;
  var x=c.ux,y=c.uy;
  if(big){
    c.fx('yama_ring',{a:a,x:x,y:y,m:2,s:a.s,r:52,n:c.lite?9:15,t1:.5,t2:.85,dur:.86});
    c.wash(red,.1,.5).shake(.2);a.wash=c.V.skWash;
    c.at(.5,function(){
      if(!M.visibleCaster(c.V,a)||a.end)return;
      c.sfx('dark').fx('spike',{a:a,x:x+a.s*.3,y:y,h:30,w:3,c:[hot,sun,fire],dur:.4});
    });
    c.at(.88,function(){
      if(!M.visibleCaster(c.V,a)||a.end)return;
      c.dim(.5).wash(ink,.1,.4);a.wash=c.V.skWash;
    });
  }else{
    c.fx('spike',{a:a,x:x+a.s*.3,y:y,h:26,w:3,c:[sun,fire,red],dur:c.S.beats[0]+.05});
    c.fx('stain',{steel:a,x:x,y:y+.3,r:44,c:'#3a1408',dur:c.e.dur+2});
  }
  arm(c,c.e.dur+.45);
}
function beat(c,i,last){
  var a=c.ashSteel,x=c.ux,y=c.uy;
  if(last){a.x=x*16+8;a.y=y*16+8;}
  if(!M.visibleCaster(c.V,a)||!c.vis(x,y))return;
  if(!last){
    c.fx('yama_ring',{a:a,x:x,y:y,r:24+i*8,n:c.lite?10:16,sd:i,dur:.6});
    c.sfx('fireRoar').shake(.12).light(x,y,40,fire,.55,.2);
    arm(c,.8);return;
  }
  if(a.big){
    c.fx('yama_stroke',{a:a,x:x+a.s*1.5,y:y,s:a.s,len:120,w:7,lean:c.lite,dur:.9});c.sfx('slash');
    c.at(.14,function(){
      if(!M.visibleCaster(c.V,a))return;
      c.boom('quakeHit').shake(.42).stop(.08).flash(hot,.08).light(x+a.s*2,y,60,hot,.8,.4);
      c.fx('crack',{x:x,y:y+.3,r:46,n:9,c:ash,dur:2.6});
      c.fx('stain',{x:x,y:y+.3,r:54,c:'#5a5048',dur:2.6});
      if(!c.calm)c.burst(x,y,[ash,'#a89a8a',hot],20,{spd:40,up:50,grav:30,life:1.1});
    });
  }else{
    c.boom('fireRoar').shake(.3).stop(.05).light(x,y,50,fire,.85,.45);
    c.fx('yama_ring',{a:a,x:x,y:y,m:1,r:40,n:c.lite?6:9,h:44,dur:.95});
    c.wash(red,.08,.8);
    if(!c.calm)c.burst(x,y,[sun,fire,red],16,{spd:40,up:50,grav:-20,life:.8});
  }
  arm(c,1.24);
}
function cancel(c){
  var v=c.V,a=c.ashSteel;
  M.cancelCast(c);
  if(a.wash&&v.skWash===a.wash)v.skWash=null;
  for(var i=v.skfx.length-1;i>=0;i--)if(v.skfx[i].a===a||v.skfx[i].steel===a)v.skfx.splice(i,1);
  for(i=v.skq.length-1;i>=0;i--)if(v.skq[i].c===c)v.skq.splice(i,1);
}
M.ashSteel={cast:cast,beat:beat,cancel:cancel};

function wood(g,t){
  var q=out(t),i,s;
  for(s=-1;s<=1;s+=2){
    place(g,s*15*q,-q*9,s*.61*q,1);g.scale(s,1);g.globalAlpha*=1-ramp((t-.36)/.64);
    rect(g,ink,0,-33,5,35);rect(g,'#985332',0,-32,4,33);
    rect(g,'#edb779',1,-32,1,33);
    for(i=0;i<4;i++){
      rect(g,ink,0,-32+i*10,6,4);rect(g,gold,0,-31+i*10,5,2);rect(g,sun,1,-31+i*10,2,1);
    }
    g.restore();
  }
}

function blade(g,big,k,small){
  rect(g,ink,-2,-3,5,14);rect(g,rust,-1,0,3,10);
  for(var j=0;j<3;j++)rect(g,gold,0,2+j*3,2,1);
  rect(g,ink,-3,9,7,4);rect(g,gold,-2,10,5,2);
  poly(g,ink,[-4,-4,-4,-25,-2,-34,2,-41,4,-36,4,-26,5,-5]);
  poly(g,big?soot:rust,[-3,-4,-3,-25,1,-38,3,-34,3,-5]);
  poly(g,big?steel:fire,[-3,-5,-3,-23,1,-38,0,-25,0,-5]);
  poly(g,big?ash:sun,[1,-4,1,-24,2,-38,3,-33,4,-5]);
  poly(g,hot,[2,-5,2,-24,2,-38,3,-31,4,-5]);
  if(!small)for(j=0;j<3;j++){
    var y=-9-j*7;
    rect(g,ink,-3,y,3,4);rect(g,k>(j+.3)/3?hot:red,-3,y,2,2);
  }
  rect(g,ink,-9,-6,19,6);rect(g,ink,-7,-8,3,9);rect(g,ink,5,-8,3,9);
  rect(g,gold,-8,-5,17,3);rect(g,sun,-8,-5,17,1);
  rect(g,ink,-3,-6,7,7);rect(g,big?ash:red,-2,-5,5,5);rect(g,hot,-1,-4,3,2);
}
function spark(g,x,y,n,c){
  rect(g,c,x-1,y-n,3,2*n+1);rect(g,c,x-n,y-1,2*n+1,3);
  rect(g,hot,x,y-n,1,n*2+1);rect(g,hot,x-n,y,n*2+1,1);
}

function wake(g,ang,sw,r,k,big){
  if(k<=0)return;
  for(var j=0;j<3;j++){
    var edge=r+j*1.6;
    g.beginPath();
    for(var i=0;i<=16;i++){
      var q=i/16,t=ang-sw*q,z=edge+6*q;
      g.lineTo(sin(t)*z,-cos(t)*z);
    }
    for(i=16;i>=0;i--){
      q=i/16;t=ang-sw*q;z=edge+6*q-(1-q)*(11-j*4)*k;
      g.lineTo(sin(t)*z,-cos(t)*z);
    }
    g.fillStyle=j===2?hot:j?big?ash:sun:big?soot:red;g.fill();
  }
}
function ember(g,x,y,t,i){
  var h=4*t*(1-t);
  place(g,x+(i%2?1:-1)*(9+4*sin(i))*t,y-(11+9*cos(i*7))*h+8*t*t,i+4*t,1-.58*t);
  rect(g,ink,-2,-4,5,7);rect(g,fire,-1,-3,3,5);rect(g,sun,-1,-3,2,2);
  g.restore();
}
function armorBursts(g,v,a,b,k){
  if(k>=1)return;
  for(var i=0;i<b.hit.length;i++){
    var w=v.vu[b.hit[i]];
    if(!w||w.gone||w.u.veil||w.u.dead)continue;
    var x=w.x*16+8,y=w.y*16+5;
    spark(g,x,y,Math.round(5*(1-k)),a.big?steel:fire);
  }
}
X.kind('ashBlade',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,u=M.visibleCaster(v,a);if(!u)return;
  var still=v.calmN,small=M.compactCast(v),dt=v.gclk-a.at,big=a.big,n=a.taps.length,b=a.taps[n-1];
  var x=a.end?a.x:u.x*16+8,y=a.end?a.y:u.y*16+8;
  var age=b?v.gclk-b.at:dt,end=a.end?age:0;
  var k=still?1:out((dt+.015)/a.times[0]),ang=0,j;
  place(g,x,y-4,0,1);g.scale(a.s,1);
  if(big){
    var draw=still?1:out((dt+.04)/.34),heat=still?1:ramp((dt-.45)/.4);
    var cut=still?(a.end?1:0):out(end/.17);
    g.globalAlpha*=1-ramp((end-.27)/.39);
    g.translate(7,-5*draw+4*cut);
    if(!still&&!small&&!a.end&&dt>.38&&dt<.87){
      for(j=-1;j<=1;j+=2){
        var r=46*(1-heat);
        stroke(g,r*j,-16,0,-36,j*(17+9*heat),12*(1-heat),red,sun);
        stroke(g,r*j,17,0,-36,j*17,7*(1-heat),fire,hot);
      }
    }
    ang=-.6*(1-draw)+cut*1.63;
    if(!still&&cut>0&&!small)wake(g,ang,1.6,47,1-ramp(end/.41),true);
    g.rotate(ang);g.scale(1.18,1.12+.24*cut);
    blade(g,true,heat,small);
    if(!a.end&&heat>.1)spark(g,2,-38,Math.round(3+5*heat),gold);
  }else if(!a.end){

    g.translate(6,-3*k);
    ang=still?.39:.97*k;
    if(b&&!still){

      var dir=b.group%2?-1:1,mid=b.group?dir*.32:-.78;
      var start=b.main?mid:b.group?-dir*1.11:.97;
      var finish=b.group===3?0:b.main?dir*1.11:mid;
      ang=start+(finish-start)*out(age/(b.main?.17:.21));
      if(!small)wake(g,ang,ang-start,34,1-ramp(age/.24),false);
    }
    g.rotate(ang);g.scale(.9,.86);
    blade(g,false,n/6,small);
    if(!still&&dt<.29)wood(g,ramp((dt-.02)/.27));
  }else{
    var slam=still?1:out((end+.02)/.18),sink=still?0:ramp((end-.37)/.51);
    g.globalAlpha*=1-ramp((end-.55)/.65);
    if(!small)for(j=0;j<10;j++){
      var t=sat((end-(j%3)*.05)/.93);
      if(t>0&&t<1)ember(g,cos(j*2.4)*38,8+sin(j*2.4)*17,t,j);
    }
    g.translate(5,-32*slam+15*sink);
    if(!small)wake(g,pi*slam,2.1,33,1-ramp(end/.29),false);
    g.rotate(pi*slam);blade(g,false,1,small);
    if(!small&&end<.28)spark(g,1,-40,Math.round(11*(1-end/.28)),fire);
  }
  g.restore();
  if(b&&!small)armorBursts(g,v,a,b,age/.17);
}});

M.solo.yamamoto={floor:0,delay:.07,span:1.16,
  scene:function(g,p){
    var a=p.ashSteel;
    if(!a||a.end||!M.visibleCaster(a.view,a))return;
    var r=(a.big?49:25+3*a.taps.length)*(.54+.46*p.h);
    var close=a.big?1-ramp((p.h-.48)/.27):1;
    if(!close)return;
    for(var s=-1;s<=1;s+=2){
      place(g,p.x,p.y+4,0,close);g.scale(s,1);
      stroke(g,0,16,r,0,13,4,rust,fire);
      stroke(g,r,0,r*.26,-15,7,3,red,sun);
      for(var i=0;i<4;i++){
        var q=i*.21+.15;
        rect(g,fire,q*r,16-11*q*q,5,2);rect(g,hot,q*r,16-11*q*q,2,1);
      }
      g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.ashSteel;
    if(!a||!a.end||M.compactCast(v)||!M.visibleCaster(v,a))return;
    var x=a.x,y=a.y-6;
    for(var i=0;i<13;i++){
      var q=sat((t-.013*i)*1.21);
      if(!q||q>=1)continue;
      var k=out(q),s=i%2?-1:1,r=(i-6)*9+4*sin(i);
      var h=4*q*(1-q),z=(12+9*cos(i*4))*h;
      place(g,x+a.s*(r+8*k),y+s*(4+z)+10*q*q,s*q*(1+i%4),1-.54*q);
      g.scale(1,s);
      poly(g,ink,[-6,0,5,0,4,5,1,9,-3,7]);
      poly(g,steel,[-5,0,4,0,1,7,-2,5]);
      rect(g,ash,-4,0,8,2);rect(g,hot,-3,0,6,1);
      if(q<.48)rect(g,fire,0,3,2,2);
      g.restore();
    }

    for(i=0;i<a.drained.length;i++){
      var w=v.vu[a.drained[i]];
      if(!w||w.gone||w.u.dead||w.u.veil)continue;
      for(var j=0;j<3;j++)rect(g,j===1?hot:ash,w.x*16+j*5+2,w.y*16-16+33*t*t+3*j,2,4);
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,pi=Math.PI;
var ink='#221830',deep='#57326e',plum='#9864c6',iris='#c492ff',foam='#ffefff',red='#de4357',grey='#9b98b8';
function read(c,ev,i){
  var a=c.voice,v=c.V,b=M.readFall(c,ev,i,a.big&&fork,weight);
  if(!M.visibleCaster(v,a)||!b.hits.length)return;
  c.sfx('shout');
  if(!ev[i].last){c.shake(.12);return;}
  c.boom(a.big?'boom':'shout').shake(a.big?.45:.28).stop(a.big?.09:.06);
  if(!c.calm){
    c.flash(foam,a.big?.1:.06).light((a.x-8)/16,(a.y-8)/16,44,iris,.8,.5);
    if(a.big&&!M.compactCast(v))c.fx('crack',{x:(a.x-8)/16,y:(a.y-8)/16+.3,r:42,n:10,c:iris,dur:2.3});
  }
}
D.reedHornCast=function(c,big){
  D.WI_FXH.con(c);c.dim(c.e.dur+.37).castPose(iris).sfx('charge');
  var x=0,y=0,n=c.tiles.length,pin=c.S.eff.find(function(e){return e.s==='mark';});
  for(var i=0;i<n;i++){x+=c.tiles[i][0];y+=c.tiles[i][1];}
  var a=M.bindCast(c,'voice',read,{big:big,source:c.v,x:(n?x/n:c.cx)*16+8,y:(n?y/n:c.cy)*16+8,
    s:c.u.face<0?-1:1,taps:[],times:M.beatTimes(c.S),hitType:c.u.dtype||'phys',power:pin&&pin.p,slow:[],mark:[]});
  if(!c.on&&!c.tiles.some(function(q){return c.vis(q[0],q[1]);}))return;
  M.windup(c,'back',a.times[0],3);
  c.fx('voiceHorn',{a:a,dur:c.e.dur+.8});
};

function weight(g,a,w,v,front,name,pose,step){
  var k=v.calmN?0:step===1?1:step===2?-1:0,push=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  for(var i=-1;i<=1;i+=2){
    var up=Math.max(0,k*i);
    place(g,i*3-up+push,-1-2*up,k*.4-push*.5,1);
    poly(g,ink,[-3,-2,2,-2,3,1,-4,1]);poly(g,iris,[-2,-1,2,-1,1,0,-3,0]);
    if(up+push)stroke(g,-1,0,-9*up-6*push,2,2,2,deep,iris);
    g.restore();
  }
}
function fork(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(w.seam,name,still?'':pose),walk=still?0:step===1?.26:step===2?-.26:0;
  var hit=still?0:w.hit?sin(5*pi*sat(w.hit.t)):pose==='hit'?1:0;
  place(g,h.x,h.y,h.angle+walk+.31*hit,h.z);
  poly(g,ink,[-2,1,-1,-3,8,-4,8,2,0,3]);
  for(var i=-1;i<=1;i+=2)stroke(g,0,0,9,i*(2+hit),i*2,2.6,iris,foam);
  oval(g,0,0,1.5,1.5,red);g.restore();
}
function horn(g,a,q,k,low){
  var d=11+q*7-k*8;
  poly(g,ink,[-12,2,0,3,-7,21,-17,17]);poly(g,grey,[-11,5,-3,6,-8,18,-14,16]);
  poly(g,ink,[-26,-10,-10,-10,-10,10,-26,10,-29,6,-29,-6]);
  poly(g,red,[-26,-8,-13,-8,-13,8,-26,8,-27,3,-27,-5]);g.fillStyle=foam;g.fillRect(-25,-7,10,2);
  for(var i=0;i<4;i++){
    var x=-12+(d+12)*i/4;
    poly(g,ink,[x-2,-9,x+2,-12,x+9,-8,x+9,9,x+2,12,x-2,9]);
    poly(g,grey,[x,-8,x+2,-10,x+6,-8,x+6,8,x+2,10,x,8]);
    poly(g,foam,[x,-8,x+2,-10,x+4,-8,x+3,2,x,1]);
  }
  place(g,d,0,0,1);
  if(a.big)for(i=-1;i<=1;i+=2){
    g.save();g.scale(1,i);g.rotate(-.22-.62*q-.22*k);
    poly(g,ink,[-3,-5,18,-15,33,-18,32,-6,2,2]);
    poly(g,red,[0,-4,18,-13,30,-15,29,-8,2,0]);
    poly(g,foam,[1,-4,25,-13,27,-10]);g.restore();
  }
  poly(g,ink,[-4,-10,21,-26,26,-25,26,25,21,26,-4,10]);
  poly(g,grey,[-2,-9,21,-23,21,23,-2,9]);poly(g,foam,[-2,-9,21,-23,21,9,-2,4]);
  oval(g,23,0,10,26,ink);oval(g,23,0,8,24,plum);oval(g,24,0,6,21,deep);
  oval(g,21,0,4,10,ink);oval(g,23,0,2,8,k>.2?foam:iris);
  if(!low)stroke(g,21,-24,17,-4,-4,2,iris,foam);
  g.restore();
}

function echo(g,x,y,q,r){
  place(g,x,y,-.11,1);
  g.globalAlpha*=1-ramp(q);
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(1,i);
    poly(g,deep,[-3,0,-8,-r*.32,-4,-r*.31,-14,-r*.71,-10,-r*.65,-23,-r,2,-r*.48,-2,-r*.52,6,0]);
    poly(g,foam,[0,0,-5,-r*.29,-1,-r*.26,-10,-r*.62,-5,-r*.53,-19,-r*.93,0,-r*.5,-4,-r*.55,3,0]);
    g.restore();
  }
  g.restore();
}
function clasp(g,x,y,dt,last,big,low){
  var q=sat(dt/(last?.5:.25)),r=last?10+out(q)*(big?31:24):9+8*(1-out(q));
  place(g,x,y,0,low?.73:1);
  g.globalAlpha*=1-ramp((q-.36)/.64);
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(i,i);
    stroke(g,-r,-3,r,4,-r,6,deep,iris);
    poly(g,foam,[-r,-4,-r+6,-8,-r+5,-4,-r+10,-3,-r,-2]);
    if(last){
      stroke(g,-1,0,big?r*.85:9,-r-5,big?6:0,7,plum,foam);
      if(big)poly(g,deep,[0,0,r,-r*.3,r*.68,0,r*1.3,r*.27,r*.4,r*.2]);
      if(big){
        poly(g,iris,[3,0,r*.78,-r*.2,r*.53,0,r,r*.2]);
        poly(g,foam,[-3,-2,r*.6,-r*.1,r*.23,0,r*.38,r*.09,2,4]);
      }
    }
    g.restore();
  }
  g.restore();
}
X.kind('voiceHorn',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=v.gclk-a.at,n=a.taps.length,b=a.taps[n-1],dt=b?v.gclk-b.at:0,low=M.compactCast(v),calm=v.calmN;
  var q=calm?1:ramp(t/a.times[0]),k=calm||!b?0:out(dt/.049)*(1-ramp((dt-.06)/.14));
  var s=a.x===w.x*16+8?a.s:a.x<w.x*16+8?-1:1;
  var x=w.x*16+8-(22+7*k)*s,y=w.y*16-21-6*q,scale=(a.big?1.1:.95)*(low||calm?.72:1);
  place(g,x,y,0,scale);g.scale(s,1);
  g.globalAlpha*=(calm?1:.45+.55*sat(t/.12))*(a.end?1-ramp(dt/.43):1);
  g.rotate(.41-.13*q-.14*k);horn(g,a,q,k,low);g.restore();
  if(!b||!b.hits.length||dt>.54)return;
  if(!calm){
    place(g,x,y,0,1);g.scale(s,1);
    var flight=out(dt/.53);
    for(var j=0;j<(low?1:a.end?4:2);j++)
      echo(g,39*scale+flight*(a.end?104:65)+j*6,14+flight*17,dt/.54,(18+flight*23)*(1+j*.18));
    g.restore();
  }
  for(var i=0;i<b.hits.length;i++){
    var z=v.vu[b.hits[i]];if(!z||z.gone||z.u.veil)continue;
    if(a.big&&!low&&!calm&&n===a.times.length-1){
      var r=9+13*ramp(dt/.25);
      place(g,z.x*16+8,z.y*16+5,i*.8,1);
      g.globalAlpha*=.26;oval(g,0,0,r,r,plum);g.globalAlpha*=3;
      stroke(g,-r,0,r,0,-2*r,3,deep,foam);
      stroke(g,r,0,-r,0,-2*r,3,deep,iris);
      poly(g,foam,[-3,-r,3,-4,0,-5,3,5,-5,-6,-1,-5]);g.restore();
    }
    clasp(g,z.x*16+8,z.y*16+5,dt,!!a.end,a.big,low||calm);
  }
}});
M.solo.inumaki={floor:0,delay:.04,span:.78,
scene:function(g,p){
  var a=p.voice;if(!a||a.end||a.cut||a.source.gone||a.source.u.dead||a.source.u.veil)return;
  stroke(g,p.x,p.y+5,p.x-14*a.s,p.y-17,6*a.s,3,ink,iris);
},
draw:function(g,p,t,v){
  var a=p.voice,b=a&&a.end;
  if(!b||M.compactCast(v)||v.calmN||!M.visibleCaster(v,a))return;
  for(var i=0;i<b.hits.length;i++){
    var z=v.vu[b.hits[i]];if(!z||z.gone||z.u.veil)continue;
    var s=i%2?-1:1,q=out(t),h=sin(pi*t);
    place(g,z.x*16+8+s*(12+q*(24+i*4)),z.y*16+6-45*h+18*t,t*s*5,h);
    poly(g,ink,[-8,-6,9,-3,1,5,-8,3]);poly(g,iris,[-7,-5,6,-3,1,3,-5,2]);poly(g,foam,[-7,-5,6,-3,-3,-2]);g.restore();
  }
}};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,poly=P.poly,stroke=P.stroke,place=P.place,oval=P.oval;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ash='#321b2f',brick='#92232e',red='#ec3819',hot='#ff8018',amber='#ffc238',sun='#fff797',white='#ffffeb';
function read(c,ev,i){
  var a=c.jet,v=c.V,e=ev[i],ids=e.ids||[],b={at:v.gclk,hits:[],blocked:0,loss:0};
  a.last=b;a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type==='magic'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid))
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    if(h.t==='shd'&&h.v>0)b.blocked++;
    if(!e.last)continue;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss-=h.v;
    if(h.t==='status'&&h.s==='burn'&&M.activeStatus(c,w,ev,i,a.heat)){
      M.clasp(c,w,'st','burn',cuff);a.burns.push(h.id);
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocked)c.sfx('guard');return;}
  if(e.last)c.boom('boom').shake(a.big?.46:.32).stop(a.big?.085:.054);
  else if(e.t==='beat')c.sfx('emberPop').shake(.14);
  if(c.calm)return;
  if(e.last){
    c.flash(sun,a.big?.1:.07).light(a.sx/16-.5,a.sy/16-.375,a.big?76:58,amber,.91,.55);
    c.burst(a.sx/16-.5,a.sy/16-.5,[white,amber,hot],a.big?18:12,{spd:78,up:19,grav:68,life:.71});
  }else if(e.t==='beat')c.light(c.ux,c.uy,28,hot,.64,.22);
}
M.sunbreaker=function(c,big){
  D.WI_FXH.con(c);c.dim(c.e.dur+.7).castPose(hot).sfx('fireRoar');
  var x=c.ux*16+8,y=c.uy*16+6,len=c.tiles.length*16,reach=Math.max(0,len-13);

  var turn=-pi*.5-c.ang;if(turn< -pi)turn+=2*pi;
  var a=M.bindCast(c,'jet',read,{big:big,x:x,y:y,len:len,r:c.ang,flip:c.dx<-.01?-1:1,turn:turn,
    sx:x+c.dx*reach,sy:Math.max(21,y+c.dy*reach-(big?34:33)),span:c.e.dur,plan:M.beatTimes(c.S),burns:[],taps:[],
    heat:c.S.eff.find(function(e){return e.s==='burn';}).p});
  if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  M.windup(c,'sink',a.plan[0],4);
  c.fx('jetRush',{a:a,dur:a.span+1.02});
  c.fx('jetHeat',{a:a,dur:a.span+.47});
};

function cuff(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,atk=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var t=v.calmN?0:sin(v.gclk*18),len=(a.big?8:6)+atk*6+walk*1.5+t-hit*2;
  place(g,4+atk*2-hit,-3+walk*.7-atk*1.4,.28+.15*walk-.43*hit-.54*atk,.83);
  poly(g,ash,[2,1,-3,1,-len,-4,-4,-3,-5,-7,1,-4,3,-2]);
  poly(g,red,[2,0,-3,0,-len,-4,-3,-2,-4,-6,1,-3]);
  poly(g,amber,[1,0,-2,-1,-len*.81,-3,-2,-2,-2,-4,2,-2]);
  g.fillStyle=a.big?white:sun;g.fillRect(-1,-2,3,1.5);
  if(a.big){g.fillStyle=hot;g.fillRect(-len,-6+t,2,2);}
  g.restore();
}

function jet(g,x,y,r,size,tip,big){
  place(g,x,y,r,size);
  poly(g,brick,[2,3,-11,6,-8,3,-28,6+tip,-21,2,-38,tip,-14,-4,-20,-6,0,-4]);
  poly(g,red,[1,2,-9,5,-5,2,-24,5+tip,-18,1,-35,tip,-11,-3,-14,-5,1,-3]);
  poly(g,big?amber:hot,[1,1,-12,3,-10,1,-27,tip,-7,-2,-9,-4,1,-2]);
  poly(g,big?white:sun,[1,1,-9,0,-5,-1,-18,tip*.6,-5,-2,0,-1]);g.restore();
}

function rush(g,x,y,a,k,t,drive,lift,small){
  place(g,x,y,a.r+a.turn*lift,k);g.scale(1,a.flip);
  var d=4*drive,turn=sin(17*t);
  jet(g,-6,-2,-.18,.85+.28*drive,3*turn,a.big);
  if(!small)jet(g,-7,3,.24,.64+.27*drive,-3*turn,false);
  poly(g,brick,[-12,-3,-4,-8,4,-6,9,-4,5,4,-7,3,-18,8,-11,0,-21,-2]);
  poly(g,red,[-12,-2,-4,-7,5,-5,4,3,-8,2,-16,6,-10,0,-17,-2]);
  poly(g,amber,[-10,-3,-3,-5,5,-4,1,1,-6,0,-12,3,-8,0]);
  place(g,-2,-3,-.38+.48*drive,1);
  poly(g,brick,[0,0,-6,1,-12,-7,-9,-9,-5,-5,1,-5]);
  poly(g,hot,[0,-1,-5,0,-11,-7,-9,-8,-4,-4,0,-4]);g.restore();
  poly(g,brick,[9,-7,2,-5,-9,-13,-1,-12,-5,-16,6,-14,10,-11]);
  poly(g,red,[8,-7,1,-6,-7,-12,0,-11,-3,-15,6,-12,9,-10]);
  poly(g,sun,[8,-8,3,-7,-3,-11,2,-10,1,-13,6,-11,8,-10]);
  g.fillStyle=red;g.fillRect(5,-10,3,1);
  place(g,2,-3,.25-.23*drive,1);
  poly(g,brick,[-1,-3,10+d,-4,14+d,-6,18+d,-3,18+d,1,12+d,3,-1,2]);
  poly(g,hot,[0,-2,11+d,-3,14+d,-5,17+d,-3,17+d,1,11+d,2,0,1]);
  poly(g,a.big?white:sun,[-2,-2,11+d,-2,14+d,-4,16+d,-2,15+d,1,9+d,0]);
  g.fillStyle=amber;g.fillRect(12+d,-2,1,3);g.fillRect(14+d,-2,1,2);
  g.restore();g.restore();
}

function thrust(v,a){return a.last&&!v.calmN?1-ramp((v.gclk-a.last.at)/.16):0;}
function flight(g,a,t,v){
  var push=thrust(v,a),heat=out(t/a.plan[0]),load=ramp(t/a.span);
  var start=a.plan[0],stop=a.span-.29,travel=ramp((t-start)/(stop-start));

  var q=a.big?ramp((t-a.span*.58)/(.36*a.span)):travel;
  var dist=Math.max(0,a.len-16)*q,dx=cos(a.r),dy=sin(a.r);
  var x=a.x+dist*dx,y=a.y+dist*dy-2-13*(1-q)*heat-14*sin(pi*q);
  var lift=ramp((t-stop)/.29);
  x+=(a.sx-x)*lift;y+=(a.sy-y)*lift;
  var size=heat*(a.big?.57+.95*load:1.18)*(1-.68*lift);
  if(t<start){
    var r=sin(pi*t/start)*(a.big?11:9);
    place(g,a.x+dx*7,a.y+dy*7,t*3,1);
    for(var i=0;i<6;i++) {
      g.rotate(pi/3);
      poly(g,hot,[-r*.62,r*.34,0,-r*1.4,r*.45,-r*.37]);
    }
    oval(g,0,0,r*.74,r*.74,sun);g.restore();
  }
  if(size>0)rush(g,x,y,a,size,t,push,lift,M.compactCast(v));
}
D.skfx.kind('jetHeat',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.last;if(v.calmN||!M.visibleCaster(v,a))return;
  if(!a.end)flight(g,a,v.gclk-a.at,v);
  if(!b)return;
  var t=v.gclk-b.at;if(t>.2)return;
  var z=1-ramp(t/.2),s=a.taps.length%2?-1:1;
  for(var i=0;i<b.hits.length&&i<8;i++){
    var h=b.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    var x=h.x,y=h.y+3,j=s*(i%2?-1:1);
    stroke(g,x-5*j,y+3,x+j*(6+6*z),y-6*z,j*3,5*z,hot,white);
    if(a.end)stroke(g,x+5*j,y+4,x-j*13,y-9,6*j,8*z,red,sun);
  }
}});

function flare(g,a,t,small){
  var swell=out(t/.22),fade=1-ramp((t-.31)/.65),k=(a.big?1.12:.88)*swell;
  if(k<=0||fade<=0)return;
  place(g,a.sx,a.sy,t*.7,k);g.globalAlpha*=fade;
  var n=small?6:11;
  for(var i=0;i<n;i++){
    var r=pi*2*i/n,d=24+(i%3)*5+5*sin(t*7+i*4);
    place(g,0,0,r,1);
    poly(g,red,[6,12,17,1,14,-7,d,-4-8*t,17,4,23,10]);
    poly(g,amber,[6,7,13,-5,d-4,-3-7*t,17,3,20,7]);
    if(a.big)stroke(g,15,4,d,-8,12,5,hot,white);
    g.restore();
  }
  oval(g,0,0,18,18,hot);oval(g,-1,-1,15.5,15.5,sun);
  oval(g,0,0,(a.big?14:11)*fade,12*fade,white);g.restore();
}
D.skfx.kind('jetRush',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,u=M.visibleCaster(v,a);if(!u)return;
  var t=v.calmN?.3:v.gclk-a.at,dt=a.end?v.gclk-a.end.at:0,small=M.compactCast(v);
  var push=thrust(v,a);
  if(a.end){
    if(!a.end.hits.length||v.calmN)return;
    var rise=out(dt/.24);
    if(rise<1)stroke(g,a.x,a.y,a.sx,a.sy+24*(1-rise),13,16*(1-rise),red,sun);
    flare(g,a,dt,small);return;
  }
  var heat=out(t/a.plan[0]),load=ramp(t/a.span),wide=1+push*.24;
  place(g,a.x,a.y,a.r,1);
  for(var s=-1;s<=1;s+=2){
    var turn=s*(.33+.28*sin(t*9))*(1-load);
    jet(g,-4,s*5,turn,(.49+.42*heat+.18*push)*(a.big?1.23:.82),s*4*sin(t*24),a.big);
    if(a.big&&heat){
      var bend=s*(30+9*cos(14*t))*(1-load)+s*6;
      stroke(g,-22,s*8,a.len*heat,0,bend,7*wide,red,amber);
      stroke(g,-18,s*7,a.len*heat,0,bend,3*wide,sun,white);
    }
  }
  if(heat)stroke(g,3,1,a.len*heat,0,0,(a.big?14:8)*wide*heat,brick,hot);
  g.restore();
}});
M.solo.endeavor={floor:0,delay:.22,span:1.01,draw:function(g,p,t,v){
  var a=p.jet;if(!a||!a.end||!M.visibleCaster(v,a))return;
  var q=out(t),lift=sin(t*pi);
  for(var i=0;i<a.burns.length&&i<8;i++){
    var w=v.vu[a.burns[i]],r=w&&M.worn(v,w,'cinder');if(!r||r.a!==a)continue;
    var dx=w.x*16+8-a.sx,dy=w.y*16+7-a.sy,s=i%2?-1:1;
    var x=a.sx+dx*q+s*11*lift,y=a.sy+dy*q-15*lift;
    stroke(g,x-dx*lift*.44,y-dy*lift*.54-6*lift,x,y,11*s*lift,6*lift,red,white);
    oval(g,x,y,2.5*lift,3*lift,sun);
  }
}};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#211625',scoria='#422735',ash='#71505a',clay='#a13a2c',red='#d8300c',
    rim='#ff6a1a',gold='#ffc23a',white='#fff4d0';

function scale(g,a,w,v,front,name,pose,step){
  var quiet=v.calmN,stride=!quiet&&step?(step===1?1:-1)*sin(pi*w.t):0;
  var hit=!quiet&&w.hit?sin(pi*w.hit.t):0,atk=!quiet&&w.lunge?sin(pi*w.lunge.t):0;
  var life=w.u.buffs.def.t,drip=quiet?0:(1+sin(life*7))*.75,edge=life<2?rim:a.big?white:gold;
  g.translate(2.6+atk-hit,-4+.5*stride);g.rotate(.14+.26*stride-.5*atk+.54*hit);
  poly(g,ink,[-3,-2,1,-3,3,-1,2,1,0,2,-3,1]);
  poly(g,ash,[-3,-2,1,-3,2,-2,0,-1,-1,1,-2,0]);
  g.translate(hit,-hit);
  poly(g,red,[-1,-2,2,-2,1,0,2,2,1,3+drip,-.5,1,-2,1,0,0]);
  poly(g,edge,[1,-2,0,0,1,1,1,2+drip,-1,0]);
  if(a.big){g.fillStyle=rim;g.fillRect(-3,0,1,2);}
}
function read(c,ev,i){
  var e=ev[i],b=M.readFall(c,ev,i);
  if(!e.last)return;
  b.x=c.ux*16+8;b.y=c.uy*16+11;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t!=='buff'||h.s!=='def'||e.ids.indexOf(h.id)<0)continue;
    var w=c.V.vu[h.id];
    if(w&&!w.gone&&w.u.side!==c.u.side)M.claspLoss(c,w,ev,i,scale);
  }
}
M.caldera=function(c,big){
  var a=M.bindCast(c,'caldera',read,{big:big,s:c.u.face<0?-1:1,taps:[],fall:c.S.beats[c.S.beats.length-1]});
  c.windup=c.v&&c.v.skp;
  if(c.calm&&c.windup)c.v.skp=null;
  if(!c.on)return;
  c.fx('jogo_vent',{a:a,dur:a.fall+1.36});
  c.fx('jogo_eruption',{a:a,dur:a.fall+.83});
};
M.erupt=function(c,big,last){
  var x=c.ux,y=c.uy;
  if(!last){
    c.sfx(big?'emberPop':'fireRoar').shake(.14).light(x,y,36,rim,.5,.2);return;
  }
  c.boom(big?'meteorHit':'quakeHit').shake(big?.45:.3).stop(big?.09:.05).light(x,y,56,big?white:gold,.9,.5);
  c.fx('stain',{x:x,y:y+.3,r:big?52:40,c:'#2a120a',dur:2.6});
  if(c.calm)return;
  c.burst(x,y,[scoria,ash,rim],big?22:14,{spd:50,up:70,grav:140,life:.9,size:2});
  if(big)c.flash(white,.1).fx('shock',{x:x,y:y,r:64,c:gold,c2:rim,w:3,dur:.6});
};

function slab(g,edge){
  poly(g,ink,[-9,-1,-6,-6,3,-7,9,-3,8,2,3,5,-5,4,-9,2]);
  poly(g,scoria,[-8,-1,-3,1,3,0,8,-3,7,2,3,4,-6,3]);
  poly(g,ash,[-8,-2,-5,-5,3,-6,7,-3,2,-1,-3,0]);
  poly(g,clay,[-7,0,-2,2,0,1,4,2,8,-1,7,2,4,4,-4,4]);
  poly(g,edge,[-7,1,-3,2,1,3,4,2,7,0,5,3,1,4,-4,3]);
}
X.kind('jogo_vent',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=a.end,t=b?(v.calmN?.37:v.gclk-b.at):0,x=b?b.x:w.x*16+8,y=b?b.y:w.y*16+11;
  var small=M.compactCast(v),n=small?6:10,k=v.calmN?1:out((v.gclk-a.at)*3);
  var r=b?34+12*out(t*4):k*(a.big?22:14)+(v.calmN?0:a.taps.length*1.4);
  g.save();g.globalAlpha*=.83*(1-ramp((t-.47)/.82));
  oval(g,x,y,r,r*.47,ink);oval(g,x,y,r*.89,r*.41,b?clay:red);
  oval(g,x,y,r*.76,r*.36,scoria);
  if(!small){
    for(var i=0;i<5;i++){
      var len=r*(1.44+.14*(i%3));
      place(g,x,y,0,1);g.scale(1,.61);g.rotate(.43+pi*i*.4);
      poly(g,ink,[0,1,.76*len,-4,.69*len,1,len,0,len*.61,5,len*.68,0,0,4]);
      poly(g,t>.53?clay:rim,[0,1,.74*len,-3,.67*len,2,len,0,len*.62,4,len*.7,-1,0,3]);
      g.restore();
    }
  }
  for(var j=0;j<n;j++){
    var z=2*pi*j/n,edge=j%2?gold:rim,dist=r+(j%3)*1.6;
    place(g,x+dist*cos(z),y+.45*dist*sin(z),.43*cos(z),.56+k*.33);
    slab(g,edge);g.restore();
  }
  g.restore();
}});

function plume(g,x,y,tilt,h,s){
  place(g,x,y,tilt,s);
  g.scale(1,h);
  poly(g,ink,[-7,0,-6,-7,-9,-19,-4,-14,-4,-26,0,-22,3,-35,5,-20,3,-10,8,-16,6,-4,4,1]);
  poly(g,red,[-6,0,-5,-6,-7,-16,-2,-10,-3,-23,1,-19,3,-32,4,-21,2,-6,7,-13,4,0]);
  poly(g,rim,[-5,-1,-3,-2,-4,-8,-1,-6,0,-15,3,-27,1,-4,5,-8,3,0]);
  poly(g,gold,[-3,-1,-2,-4,-1,-3,1,-14,2,-1]);
  poly(g,white,[-2,0,0,-6,1,0]);
  g.restore();
}

function meteor(g,a,x,y,t,still,small){
  var q=still?.84:Math.pow(Math.min(1,t/a.fall),2.25),s=a.s,peel=still?.4:a.taps.length/11;
  place(g,x-62*s*(1-q),y-82*(1-q)-5,0,.58+.46*q);
  g.scale(s,1);
  for(var j=-1;j<=1;j++)plume(g,0,-3,-.69+.23*j,1.42-Math.abs(j)*.23,1.87);
  oval(g,0,0,22,22,rim);oval(g,2,2,19,19,gold);oval(g,6,6,13,13,white);
  g.rotate(.85*q);
  poly(g,ink,[-18,-3,-14,-14,-5,-17,7,-15,15,-5,13,4,5,8,7,13,-8,12,-15,5]);
  poly(g,scoria,[-13,-6,-5,-14,7,-11,12,-6,5,0,1,9,-9,4]);
  poly(g,ash,[-12,-7,-3,-13,7,-10,0,-6,-3,1]);
  poly(g,rim,[-11,12,-2,1,-3,-5,0,0,13,-6,10,-2,2,2,6,6,12,3,2,10,0,4]);
  poly(g,gold,[-7,9,1,1,8,-1,2,2,3,6,0,3]);
  for(var i=0;i<6;i++){
    var z=i*pi/3,loss=i%2?peel*2:peel*5;
    place(g,0,0,z,1);
    g.translate(-loss*.58,-16-loss);
    poly(g,ink,[-10,0,-8,-4,-1,-6,10,-2,10,3,3,8,-2,6,-5,9]);
    poly(g,scoria,[-9,0,-7,-3,-1,-5,9,-1,9,2,3,7,-2,4,-5,8]);
    if(!small)poly(g,ash,[-8,-1,-1,-5,9,-1,2,-1,-4,2]);
    poly(g,red,[-6,6,-1,3,3,6,8,4,3,8,-1,5,-5,9]);
    g.restore();
  }
  g.restore();
}
function dome(g,x,y,q){
  var r=50*out(q*3),hole=r*.9*ramp((q-.15)*2);
  g.save();g.globalAlpha*=1-ramp((q-.26)/.74);
  oval(g,x,y-r*.14,r*1.13,r*.5,scoria);
  oval(g,x,y-r*.14,r,r*.46,rim);
  oval(g,x,y-r*.11,r*.79,r*.38,gold);
  oval(g,x,y-r*.08,r*.52,r*.29,white);
  if(hole)oval(g,x,y,hole,hole*.25,ink);
  g.restore();
}
X.kind('jogo_eruption',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var end=a.end,still=v.calmN,small=M.compactCast(v),x=w.x*16+8,y=w.y*16+11;
  if(!end){
    if(a.big)meteor(g,a,x,y,v.gclk-a.at,still,small);
    var b=a.taps[a.taps.length-1];if(!b)return;
    var q=still?.35:ramp((v.gclk-b.at)/(a.big?.16:.26));
    if(q===1)return;
    g.save();g.globalAlpha*=1-q*q;
    for(var j=0;j<Math.min(b.hits.length,small?3:6);j++){
      var u=v.vu[b.hits[j]];if(!u||u.u.veil||u.gone)continue;
      var tx=u.x*16+8,ty=u.y*16+12;
      if(a.big){
        place(g,tx+q*8*a.s,ty-4-13*sin(pi*q),-.65*a.s,.53*(1-.46*q));
        plume(g,0,0,0,1,1);slab(g,white);g.restore();
      }else plume(g,tx,ty,(tx-x)*.009,(1.16+.24*(j%2))*sin(pi*(.31+.69*q)),.89);
    }
    g.restore();return;
  }
  var t=still?.33:(v.gclk-end.at)/.79;if(t>=1)return;
  if(a.big)dome(g,end.x,end.y,t);
  else{
    var n=small?8:14,r=23+16*out(t*3);
    g.save();g.globalAlpha*=1-ramp((t-.45)/.55);
    for(var i=0;i<n;i++){
      var z=i*pi*2/n,h=out(t*4+.09*(i%3))*(1.24-.13*(i%4));
      plume(g,end.x+cos(z)*r,end.y+sin(z)*r*.45,.58*cos(z),h,.97);
    }
    g.restore();
  }
}});

M.solo.jogo={floor:1,delay:.09,span:1.18,draw:function(g,p,t,v){
  var a=p.caldera,b=a&&a.end;if(!b||!M.visibleCaster(v,a))return;
  for(var j=0;j<9;j++){
    var k=ramp((t-.055*(j%4))/.83),z=j*pi*2/9,s=sin(k*pi),r=38+26*s-18*k;
    place(g,b.x+cos(z)*r,b.y+sin(z)*r*.46-s*(16+j%3*6),cos(z)*k*3,1-k*.76);
    slab(g,k<.56?gold:clay);g.restore();
  }
}};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,oval=P.oval,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#482340',shade='#933a29',amber='#f58127',honey='#ffce56',pale='#fff5cd',
    teal='#176077',blue='#64c4ea',sky='#c7fdff';
function petal(g,x,y,r,k,cool){
  place(g,x,y,r,k);
  poly(g,ink,[0,0,3,-4,9,-6,13,-4,16,-5,15,0,10,4,5,4]);
  poly(g,cool?teal:shade,[1,0,4,-3,10,-5,14,-3,13,1,9,3,5,3]);
  poly(g,cool?blue:amber,[1,0,4,-3,10,-5,12,-3,15,-4,14,-1,9,2,6,2]);
  poly(g,cool?sky:pale,[1,0,5,-3,10,-5,12,-3,8,-3]);
  poly(g,cool?pale:honey,[2,0,9,-1,13,-3,8,0]);
  g.restore();
}

function brace(g,a,w,v,front,name,pose,step){
  var h=M.wrist(a,name,v.calmN?'':pose),move=!v.calmN,walk=move&&step?(step===1?1:-1)*sin(pi*w.t):0;
  var strike=move&&w.lunge?sin(pi*w.lunge.t):0,block=move&&w.hit?sin(pi*w.hit.t):0;
  var fold=move?ramp((v.gclk-a.at)/.34):1,fan=1.18+.52*strike-.6*block+.14*walk;
  g.translate(h.x+1.4+block,h.y+.46*walk);g.rotate(h.angle-.24*walk+.4*strike);g.scale(h.z,h.z);
  if(move)g.globalAlpha*=ramp(w.u.buffs.def.t/.38);
  for(var s=-1;s<2;s+=2){
    petal(g,0,s*(.4+1.7*(1-fold)),s*(pi-fan),.29+.08*strike,true);
    petal(g,.4,0,s*fan,.29+.12*block,false);
  }
  oval(g,0,0,1.7,1.7,ink);oval(g,0,-.5,1,1,pale);
  if(!M.compact(v)&&strike>.12)P.stroke(g,-.3,3,-3-7*strike,5-2*strike,3,1.6,amber,honey);
}
var protection={key:'def',draw:brace};
function read(c,ev,i){
  var a=c.amber,v=c.V;
  M.careBeat(c,ev,i,null,a.big&&protection);
  var b=a.beats[a.beats.length-1];
  if(!M.visibleCaster(v,a))return;
  if(!a.end){c.sfx(b.clean.length?'ward':'runeTick');return;}
  c.boom('heal').light(c.ux,c.uy,44,honey,.6,.4);
  if(a.big)c.sfx('shield').ring(c.ux,c.uy,62,amber,{dur:.6,w:2});

  if(c.on)c.fx('orihime_dome',{a:a,x:c.ux,y:c.uy,big:a.big,lean:M.compactCast(v),dur:a.big?1.85:1.6});
  if(v.calmN)return;
  var seen=Object.create(null),n=0,lim=M.compactCast(v)?2:6;
  for(var j=0;j<a.beats.length;j++){
    var beat=a.beats[j];
    for(var k=0;k<beat.clean.length+beat.heal.length&&n<lim;k++){
      var id=k<beat.clean.length?beat.clean[k]:beat.heal[k-beat.clean.length].id,w=v.vu[id];
      if(seen[id]||!w||w.gone||w.u.dead||w.u.veil||!c.vis(w.x,w.y))continue;
      seen[id]=true;
      c.fx('orihime_back',{a:a,x:w.x,y:w.y,d:n++*.075,dur:.85});
    }
  }
}
M.amberPin=function(c,big){
  var span=c.S.beats[0];
  c.dim(span+.8).castPose(amber).sfx('chant').light(c.ux,c.uy,44,honey,.5,.6);
  var a=M.bindCast(c,'amber',read,{big:big,beats:[],party:[],span:span});
  M.windup(c,'rise',.4,3);
  if(c.on)c.fx('amberFlight',{a:a,dur:a.span+.38});
};

X.kind('amberFlight',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=v.gclk-a.at,x=w.x*16+8,y=w.y*16+4,b=a.beats[a.beats.length-1],still=v.calmN;
  var q=still?.58:ramp(t/a.span),tail=a.end?out((v.gclk-a.end.at)/.37):0;
  var pulse=b&&!still?1-out((v.gclk-b.at)/.31):0;
  if(tail>=1)return;
  g.save();g.globalAlpha*=1-tail;
  for(var i=0;i<(a.big?6:2);i++){
    var s=i%2?1:-1,j=i>>1,lock=a.big?ramp((a.beats.length-j-1)*.95+(.95-pulse)):q;
    var rot=a.big?i*pi/3-1.72*(1-q):pi*i+q*3.7,dist=a.big?9+29*(1-lock):34-28*q;
    var px=x+cos(rot)*dist,py=y+sin(rot)*dist*.66-13*q;
    if(!still&&!M.compactCast(v))P.stroke(g,px,py,x+cos(rot-.67)*dist,y+sin(rot-.67)*dist*.66-13*q,-3,2,s>0?blue:amber,pale);
    petal(g,px,py,rot+1.43*(1-lock),.72+.29*lock+.13*pulse,s>0);
  }
  g.restore();
}});
M.solo.hippocrates={floor:0,delay:.28,span:1.38,draw:function(g,p,t,v){
  var a=p.amber;if(!a||!a.end||!M.visibleCaster(v,a))return;
  var seen=0;
  for(var i=0;i<a.party.length&&seen<6;i++){
    var w=v.vu[a.party[i]],b=w&&M.worn(v,w,'plate');if(!b||b.a!==a)continue;
    var k=ramp((t-.04*seen)/.77),z=seen*pi/3-1.1;
    var x=p.x+cos(z)*26,y=p.y-40+sin(z)*22,h=sin(k*pi);
    var dx=w.x*16+8-x,dy=w.y*16+5-y;
    petal(g,x+dx*k+10*h*cos(z),y+dy*k-15*h,z+k*2.8,.82-.59*k,seen%2);
    seen++;
  }
}};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,ramp=P.ramp,out=P.out,place=P.place;
var sin=Math.sin,pi=Math.PI;

function plate(g,a,w,v,front,name,pose,step){
  var c=a.c,quiet=v.calmN,h=M.wrist(a,name,quiet?'':pose);
  var stride=!quiet&&step?(step===1?1:-1)*sin(pi*w.t):0;
  var thrust=!quiet&&w.lunge?sin(pi*w.lunge.t):0,flinch=!quiet&&w.hit?sin(pi*w.hit.t):0;
  var lift=quiet?0:1-out((v.gclk-a.end)/.38),gap=.48+lift*2+thrust*1.8+flinch*1.4;
  g.translate(.9+.42*h.x+.7*stride,-4.8+.24*h.y-.3*stride);
  g.scale(h.z,h.z);g.rotate(h.angle-.25-.27*stride-.62*thrust+.55*flinch);
  poly(g,c.ink,[-3,1,-3,-2,0,-3,2,-2,.5,0,1,1,-1,3]);
  poly(g,c.deep,[-2.4,1,-2.4,-1.6,0,-2.4,1,-2,-.5,0,0,1,-1,2]);
  poly(g,c.glass,[-2,-1.5,0,-2.4,1,-2,-.5,0,0,1,-1,2,-1,0,0,-1.6]);
  g.translate(gap,flinch+.3*gap);g.rotate(.24*gap);
  poly(g,c.ink,[.9,-2.6,3.5,-1.6,4,1,2,4,-1,3,1,1,0,0]);
  poly(g,c.violet,[1,-2,3,-1,3.4,1,2,3,0,3,1.6,1,.6,0]);
  poly(g,c.pale,[1,-2,2,-1.6,1.3,0,2,1,0,3,1,1,0,0]);
  if(a.big){g.fillStyle=c.gold;g.fillRect(2,1,1,1);}
}
function read(c,ev,i){
  var a=c.steel,v=c.V,e=ev[i],id=e.ids&&e.ids[0],w=v.vu[id];
  if(e.last)a.end=v.gclk;
  if(!w||w.gone||w.u.side===c.u.side)return;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id!==id)continue;
    if(e.last&&h.t==='buff'&&h.s==='def'){M.claspLoss(c,w,ev,i,plate);break;}
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid)&&!w.u.veil){
      a.strikes++;a.tick=v.gclk;a.x=w.x*16+8;a.y=w.y*16+7;
      if(e.last)a.shattered=true;
    }
  }
}
D.nightSteel=function(c,big,palette,b){
  M.windup(c,'back',b[0]-.06,6);
  var a=M.bindCast(c,'steel',read,{c:palette,big:big,strikes:0,angle:c.a0});
  function lift(start,hit,side,len){
    c.fx('junghyuk_blade',{x:c.ux,y:c.uy,a:a,s:side,up:hit-start-.08,len:len,
      w:big?6:4.6,fin:hit===b[b.length-1],d:start,dur:hit-start+.32});
  }

  c.at(.02,function(){
    if(!M.visibleCaster(c.V,a))return;
    lift(.02,b[0],c.s,big?70:58);
    if(big){lift(.6,b[1],-c.s,74);lift(.88,b[2],c.s,78);lift(1.2,b[3],c.s,98);}
  });
  return a;
};

function shard(g,c,len,w,k){
  poly(g,c.ink,[-.6,0,1,-w,len+1,-.62*w,len+3,0,len-1,.75*w,0,w]);
  poly(g,c.deep,[0,0,1,-w+.9,len,-.62*w+.7,len+1,0]);
  poly(g,c.ink,[0,-.61*w,len,-.48*w,len+1,0,len-1,.56*w,0,.86*w]);
  poly(g,c.gold,[0,w,0,.58*w,len,.39*w,len+3,0,len-1,.8*w]);
  poly(g,c.gold,[0,-w,len,-.78*w,len+3,0,len-1,-.35*w,1,-.67*w]);
  poly(g,k?c.pale:c.glass,[0,-w,len,-.78*w,len,-.78*w+.66,0,-w+.7]);
}
X.kind('junghyuk_blade',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||p.t<0)return;
  var c=a.c,t=a.end&&p.fin?Math.max(p.up+.106,f*p.dur):f*p.dur,calm=v.calmN,small=M.compactCast(v),s=p.s;
  var rise=calm?1:ramp(t/(p.up*.78)),cut=calm?+(t>=p.up+.08):ramp((t-p.up)/.12);
  var back=calm?0:ramp((t-p.up-.14)/.24),l=p.len*(.42+.58*out(1.6*rise)-.29*back);
  var start=a.angle-s*(2.05+.36*(1-rise)),ang=start+s*cut*(2.25-.36*back);
  var edge=a.tick&&!calm?1-ramp((v.gclk-a.tick)/.113):0;
  place(g,w.x*16+8,w.y*16+2,ang,1);g.scale(1,s);
  g.globalAlpha*=calm?1:out(t*11)*(1-back);
  if(cut&&!calm){
    var sweep=-2.25*cut;
    g.save();g.globalAlpha*=.49;g.fillStyle=c.violet;
    g.beginPath();g.arc(0,0,l,sweep,0);g.arc(0,0,l*.55,0,sweep,true);g.closePath();g.fill();g.restore();
    g.fillStyle=c.gold;g.beginPath();g.arc(0,0,l,sweep,0);g.arc(0,0,l*.93,0,sweep,true);g.closePath();g.fill();
  }
  g.fillStyle=c.ink;g.fillRect(-4,-1.4,14,2.8);g.fillStyle=c.gold;g.fillRect(-4,-1,2,2);
  poly(g,c.ink,[4,-8,9,-5,10,4,5,7,7,2,7,-3]);poly(g,c.gold,[4,-8,10,-5,10,4,5,7,9,3,8,-4]);
  if(small){shardAt(9,l-9,p.w,0,0);}
  else{
    var n=a.big?5:3,len=(l-9)/n;
    for(var j=0;j<n;j++){
      var loose=(1-ramp(1.75*rise-j*.16)+back)*(j%2?-1:1);
      shardAt(9+j*len,len,p.w*(1-.04*j),loose*(2+2.4*j),loose*j*.12);
    }
  }
  function shardAt(x,d,r,y,turn){
    place(g,x,y,turn,1);shard(g,c,d,r,edge>.4||cut>0);
    if(edge>.01&&!small){g.globalAlpha*=edge;g.fillStyle=c.pale;g.fillRect(1,-1,d,a.strikes%2?2:1);}
    g.restore();
  }
  g.restore();
}});

M.solo.junghyuk={floor:0,delay:.16,span:.89,draw:function(g,p,t,v){
  var a=p.steel,w=a&&M.visibleCaster(v,a);if(!w||!a.shattered)return;
  var x=w.x*16+8,y=w.y*16+2;
  for(var j=0;j<5;j++){
    var q=ramp((t-.047*j)/.79),b=(j%2?1:-1)*sin(pi*q);
    if(!q||q>=1)continue;
    place(g,a.x+(x-a.x)*q+(j-2)*14*(1-q),a.y+(y-a.y)*q+21*b+16*(1-q),
      a.angle+b*(1-q)*1.7,1-q*.82);
    g.globalAlpha*=sin(q*pi);shard(g,a.c,13-j,3,j===0);g.restore();
  }
}};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat;
var ink='#210e28',wine='#680933',garnet='#bf0643',ruby='#ff194d',rose='#ff708c',pearl='#ffd6c1',white='#fffeea';
var basalt='#41324c',shale='#725063',clay='#ab7776',lit='#e2b092',brass='#dc762e',gold='#ffdf6b';
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function visible(v,h){var w=v.vu[h.id];return w&&!w.gone&&!w.u.veil&&v.onScreen(w.x,w.y);}
function read(c,ev,i){
  var a=c.shale,v=c.V,e=ev[i],ids=e.ids||[];
  if(a.end||a.cut||e.qid!==c.qid||e.id!==a.id||e.sk!==c.e.sk)return;
  var b={at:v.gclk,hits:[],guards:[],skids:[],drain:[]};
  a.taps.push(b);if(e.last)a.end=b;
  a.x=e.from[0]*16+8;a.y=e.from[1]*16+7;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(e.last&&h.t==='buff'&&h.s==='def'&&h.p<0){
      M.claspLoss(c,w,ev,i,split);
      if(w.splinter&&w.splinter.a===a){
        w.splinter.full=w.u.buffs.def.t;
        a.cracks.push(h.id);
      }
    }
    if(w.u.veil)continue;
    var x=w.x*16+8,y=w.y*16+7;
    if(h.t==='hit'&&h.type==='magic'&&h.by===a.id&&h.series===c.qid&&h.v>0)b.hits.push({id:h.id,x:x,y:y});
    if(h.t==='shd'&&h.v>0)b.guards.push({id:h.id,x:x,y:y});
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      b.skids.push({id:h.id,x:w.tx*16+8,y:w.ty*16+14,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
    if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v<0)b.drain.push({id:h.id,n:-h.v});
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.guards.length&&e.t==='beat')c.sfx('guard');return;}
  if(e.last){
    c.boom(a.big?'quakeHit':'curse').shake(a.big?.38:.22).stop(a.big?.07:.035);
    if(!v.calmN)c.light(e.from[0],e.from[1],44,ruby,.7,.29);
  }else if(e.t==='beat')c.sfx('dark');
}
D.rubyCast=function(c,big){
  D.WI_FXH.con(c);c.dim(c.e.dur+.36).castPose(rose).sfx('curse');
  var a=M.bindCast(c,'shale',read,{big:big,x:c.ux*16+8,y:c.uy*16+7,span:c.e.dur,
    sign:c.u.face<0?-1:1,plan:M.beatTimes(c.S),taps:[],cracks:[]});
  M.windup(c,'rise',c.S.beats[0],big?4:2);
  if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
    c.fx('rubyFault',{a:a,dur:a.span+.83});c.fx('rubyBind',{a:a,dur:a.span+.66});
  }
};

function split(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,atk=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var f=v.calmN?1:out(w.u.buffs.def.t*3/w.splinter.full);
  place(g,-4+walk*.65+atk,-5-walk*.55+hit,.19*walk+.55*atk-.16*hit,.54+.32*f);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(.54+1.8*hit),s*.5*walk,s*(.19+.42*hit),1);g.scale(s,1);
    poly(g,ink,[0,-5,5,-4,6,0,2,5,-1,7,1,1,-1,0]);
    poly(g,shale,[1,-4,4,-3,5,0,1,5,2,1,0,-1]);
    poly(g,a.big?gold:pearl,[0,-4,4,-3,4,-1,1,-2]);
    poly(g,ruby,[1,-3,3,1,1,5,2,1,0,0]);g.restore();
  }
  stroke(g,-5,2,5,-2,2,3,wine,rose);
  if(hit>.1)stroke(g,-3,-7,3,7,-3,3.5*hit,ruby,white);
  g.restore();
}
function shard(g,x,y,r,z,light){
  place(g,x,y,r,z);
  poly(g,ink,[-5,-1,-2,-7,2,-7,6,-1,1,8,-2,5]);
  poly(g,garnet,[-4,-1,-1,-6,2,-6,5,-1,1,6,-1,4]);
  poly(g,ruby,[-4,-1,0,-6,1,6]);poly(g,rose,[0,-6,2,-5,4,-1,0,1]);
  poly(g,light?gold:pearl,[-4,-1,0,-6,-1,-1,0,2]);box(g,white,-2,-4,2,2);
  g.restore();
}

function slab(g,x,y,r,z,opened,small){
  place(g,x,y,r,z);
  var gap=4*opened;
  poly(g,ink,[-12,-1,-8,-8,3,-9,12,-4,10,4,5,10,-4,12,-10,6]);
  poly(g,basalt,[-10,-1,-7,-6,3,-8,10,-3,9,3,4,9,-3,10,-9,5]);
  poly(g,shale,[-10,-2,-3,1,1,3,-3,10,-9,5]);
  poly(g,clay,[-10,-1,-9,-4,5,-8,10,-4,4,1,-2,3]);
  poly(g,lit,[-10,-1,-8,-6,3,-8,8,-6,0,-6,-3,-3]);
  poly(g,ruby,[-9,1,-3,3,2,1,9,-2,7,1,-2,5,-8,3]);
  poly(g,pearl,[-5,3,0,2,7,0,-2,4]);
  if(!small){
    poly(g,ink,[-3,3,-1,0,2,-1,1,-4,6,-6,3,-4,4,-1,0,1]);
    poly(g,rose,[-1,0,3,-1,2,-3,4,-1,0,1]);
    box(g,clay,-8,4,3,2);
  }
  place(g,0,gap,0,1);
  poly(g,ink,[-7,7,-1,8,6,5,4,12,0,15,-6,12]);
  poly(g,basalt,[-6,8,-1,9,5,6,3,11,0,14,-5,11]);
  poly(g,opened>.5?rose:clay,[-6,8,-1,9,5,6,4,9,-1,11]);
  g.restore();g.restore();
}

function uplift(g,a,t,d,small,still){
  var n=small?4:6,up=still?.78:out(t/1.12),fall=still?0:sat(d/.43);
  for(var i=0;i<n;i++){
    var r=2*pi*i/n+.38,dx=cos(r),dy=sin(r),x=a.x+dx*45,y=a.y+dy*34+10;
    var at=still?.67:ramp((t-i*.085)/1.13);
    var h=at*(1-fall*fall)*(26+8*(i%3)+3*sin(t*4+i));
    var z=(.57+(i%3)*.14)*(small?.85:1);
    place(g,x,y,0,z);g.scale(1,.43);
    poly(g,ink,[-14,-1,-9,-8,4,-9,15,-4,10,7,-3,10,-11,6]);
    poly(g,wine,[-12,0,-7,-7,4,-6,12,-3,8,5,-3,8,-10,4]);
    poly(g,ruby,[-11,0,-4,-4,10,-2,1,1,6,3,-6,4]);
    g.restore();
    if(!small&&h>3){
      stroke(g,x,y,x+dx*3,y-h,8*dx,4,wine,ruby);
      shard(g,x+dx*6,y-h*.51,r+t,.35,false);
    }
    var k=at*(1-fall);
    slab(g,x+sin(t*3+i)*k*4,y-h-3,(i%2?1:-1)*(up*.38+k*.92)*k,z,k,small);
  }
}
function pulse(a,v){
  var n=a.taps.length,t=v.gclk-a.at,b=n?a.plan[n-1]:0;
  if(v.calmN)return .35;
  return n===a.plan.length?1:1-ramp((t-b)/(a.plan[n]-b));
}
X.kind('rubyFault',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result||!a.end&&!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compactCast(v),t=still?.98:v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  var h=pulse(a,v),q=still?.6:out(t/.48),fade=1-ramp((d-.4)/.37);
  g.save();g.globalAlpha*=fade;
  var r=10+q*(a.big?23:13)+h*4;
  oval(g,a.x,a.y+9,r,r*.44,'rgba(39,4,33,.44)');
  for(var s=-1;s<=1;s+=2){
    stroke(g,a.x-r,a.y+9,a.x+r,a.y+9,s*r*.83,5,wine,ruby);
    stroke(g,a.x-r*.8,a.y+9,a.x+r*.8,a.y+9,s*r*.75,2,ruby,pearl);
  }
  if(a.big)uplift(g,a,t,d,small,still);
  for(var i=a.taps.length-1;i>=0;i--){
    var b=a.taps[i],u=sat((v.gclk-b.at)/.56);if(u>=1)break;
    for(var j=0;j<b.skids.length;j++){
      var l=b.skids[j];if(!visible(v,l))continue;
      var z=still?1:out(u*3);
      stroke(g,l.x,l.y,l.x+l.dx*z,l.y+l.dy*z,0,6*(1-u),ink,rose);
    }
  }
  g.restore();
}});

function cinch(g,x,y,h,s,small){
  place(g,x,y+2,s*(.22-.36*h),1);
  var r=8+2*h;
  stroke(g,-r,-4,r+1,3,4*h,3.2,wine,ruby);
  stroke(g,-r,-4,r+1,3,4*h,1.4,rose,pearl);
  stroke(g,-r-2,4,r,-3,3,3,garnet,rose);
  if(!small)shard(g,r*.87,-2,s*.68,.44+h*.14,false);
  g.restore();
}
function release(g,a,v,b,u,small){
  for(var i=0;i<b.drain.length;i++){
    var h=b.drain[i],w=v.vu[h.id];if(!visible(v,h))continue;
    var y=w.y*16+5,x=w.x*16+8,r=7+12*out(u);
    stroke(g,x+5,y-5,x+7,y+r,-5,3,brass,gold);
    shard(g,x+7,y+r,.22,(.4+.3*h.n/30)*(1-.6*u),true);
  }
  if(!a.big||!b.hits.length)return;
  var z=out(u*2.6);
  for(i=0;i<(small?4:8);i++){
    var r0=2*pi*i/(small?4:8)+.31,dx=cos(r0),dy=sin(r0)*.76;
    var x0=a.x+dx*15*z,y0=a.y+dy*15*z,x1=a.x+dx*(19+37*z),y1=a.y+dy*(19+37*z);
    stroke(g,x0,y0,x1,y1,7,7*(1-u),garnet,rose);
    shard(g,x1,y1,r0+1.5+u,.87*(1-.63*u),false);
  }
}
X.kind('rubyBind',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.taps.length,b=a.taps[n-1];
  if(a.cut||v.sim.result||!a.end&&!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compactCast(v),t=still?.54:v.gclk-a.at,h=pulse(a,v);
  var side=n%2?-1:1,d=a.end?v.gclk-a.end.at:0,u=still?.36:sat(d/.57);
  g.save();g.globalAlpha*=1-ramp((d-.18)/.4);
  if(a.end)release(g,a,v,b,u,small);
  if(b&&d<.31){
    for(var i=0;i<b.hits.length;i++){
      var e=b.hits[i];if(!visible(v,e))continue;
      var w=v.vu[e.id],x=w.x*16+8,y=w.y*16+8,s=e.x<a.x?-1:e.x>a.x?1:i%2?-1:1;
      var bend=side*(6+9*h)*s;
      if(!a.end&&(!small||i<4)){
        stroke(g,a.x+s*8,a.y-5,x,y,bend,4,wine,ruby);
        stroke(g,a.x+s*8,a.y-5,x,y,bend,1.7,rose,pearl);
      }
      cinch(g,x,y,h,side,small);
    }
    for(i=0;i<b.guards.length;i++){
      e=b.guards[i];if(!visible(v,e))continue;
      stroke(g,e.x-7,e.y+6,e.x+7,e.y-7,-9,5,basalt,white);
    }
  }
  for(s=-1;s<=1;s+=2){
    var lift=sin(8*t+s)*3,x0=a.x+s*(10+3*h),y0=a.y-4+lift;
    stroke(g,a.x+s*3,a.y+4,x0,y0,11*s,4,garnet,rose);
    var z=(a.big?1.02:.8)+.24*h;
    shard(g,x0,y0,s*(.36+lift*.19),z,a.big);
    if(!small)stroke(g,x0,y0,x0+s*(9+3*h),y0-8-lift,6*s,3,ruby,white);
  }
  g.restore();
}});

M.solo.wanda={floor:1,delay:.04,span:.84,
  scene:function(g,p){
    var a=p.shale;if(!a||a.cut||a.end)return;
    var t=p.t*a.sign;
    for(var s=-1;s<=1;s+=2){
      var x=a.x+cos(t*6)*17*s,y=a.y-6+sin(t*6)*10*s;
      stroke(g,x,y,x-s*13,y-6,7*s,3,wine,ruby);
      shard(g,x,y,t,.39,false);
    }
  },
  draw:function(g,p,t,v){
    var a=p.shale;if(!a||a.cut||!a.end||v.sim.result)return;
    var rise=Math.abs(sin(t*pi*2))*(1-t)*19;
    for(var i=0;i<6;i++){
      var r=i*pi/3+.38,x=a.x+cos(r)*(33+23*out(t)),y=a.y+sin(r)*30+13;
      slab(g,x,y-rise,r+4*t,.32*(1-.4*t),1-t,true);
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,stroke=P.stroke,place=P.place;
var sin=Math.sin,pi=Math.PI,ramp=P.ramp,out=P.out;
var shade='#521346',wine='#ae2366',rose='#ff689e',opal='#ffbddb',white='#fff9ee',
    rust='#a52226',red='#ed4114',flame='#ff8317',gold='#ffc838',hot='#fff49c';
function read(c,ev,i){
  var a=c.ember,v=c.V,b=M.readFall(c,ev,i),last=ev[i].last;
  var w=v.vu[b.hits[0]];
  if(w&&!w.gone&&!w.u.veil){a.x=w.x*16+8;a.y=w.y*16+9;}
  if(!last){
    if(b.hits.length)c.sfx(a.big?'runeTick':'magic').shake(a.big?.09:.19);
    return;
  }
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t==='chain'&&h.id===a.id)M.addChain(c,h,a.links);
  }
  if(!b.hits.length&&!a.links.length)return;
  var x=(a.x-8)/16,y=(a.y-8)/16;
  c.boom(a.big?'fireRoar':'slam').shake(a.big?.45:.32).stop(a.big?.09:.06);
  if(v.calmN)return;
  c.light(x,y,64,a.big?gold:rose,.85,.5).flash(a.big?hot:opal,.065);
  c.fx('shock',{x:x,y:y,r:a.big?52:38,c:a.big?gold:rose,w:4,dur:.53});
  if(!M.compact(v))c.spray(x,y,a.big?[gold,flame,hot]:[opal,rose,white],a.big?23:13,-pi/2,2.8,
    {spd:83,up:34,life:.68,grav:130,size:3});
}
D.emberwing={start:function(c,big){
  D.WI_FXH.con(c);
  var v=c.V,color=big?flame:rose,times=M.beatTimes(c.S),first=c.e.fall+times[0];
  c.dim(c.e.dur+.46).castPose(color).sfx(big?'fireRoar':'magic');
  var a=M.bindCast(c,'ember',read,{big:big,x:c.cx*16+8,y:c.cy*16+9,target:M.castTarget(c),
    first:first,taps:[],links:[],owner:c.u});
  M.windup(c,'rise',first,big?5:3);
  if(!c.on&&!c.vis(c.cx,c.cy))return;
  if(!v.calmN){
    c.light(c.ux,c.uy-1,big?38:28,color,.55,first);
    if(big)c.wash(flame,.08,first+.4);
  }
  c.fx('emberWing',{a:a,dur:c.e.dur+1.2});
}};

function hand(g,grip,press){
  var i,q,x,y;
  poly(g,shade,[-13,-44,10,-46,13,-25,18,-18,14,-3,-12,0,-18,-19,-12,-28]);
  poly(g,wine,[-12,-43,9,-45,12,-23,16,-17,12,-3,-11,-2,-16,-19,-10,-27]);
  poly(g,rose,[-10,-43,8,-45,7,-27,-6,-25,-10,-29]);
  poly(g,opal,[-9,-43,-3,-44,-5,-26,-10,-30]);
  poly(g,rose,[-15,-19,-9,-26,10,-24,16,-16,9,-6,-10,-5]);
  poly(g,opal,[-15,-19,-8,-26,10,-24,1,-21,-8,-21,-13,-11]);
  poly(g,white,[-14,-19,-8,-25,-3,-24,-10,-21,-14,-15]);
  for(i=0;i<4;i++){
    q=ramp(grip*1.48-i*.16);x=-11.5+7*i;y=-7+sin(i*.97)*2;
    place(g,x,y,(1.5-i)*(.12-.19*q),1);
    var h=(i===0?9:13)-6*q+press;
    poly(g,shade,[-4,-3,4,-3,4,h,1,h+3,-4,h]);
    poly(g,rose,[-3,-3,3,-3,3,h,1,h+2,-3,h]);
    poly(g,opal,[-3,-3,1,-3,-1,h,-3,h]);
    place(g,0,h-1,0,1);
    var l=7-14*q;
    poly(g,wine,[-3,-2,4,-1,3,l+2,-2,l+2]);
    poly(g,opal,[-3,-1,2,-1,2,l,-2,l]);
    poly(g,white,[-3,-1,-1,-1,-2,l,-3,l]);g.restore();g.restore();
  }
  place(g,13,-19,.1+.9*grip,1);
  poly(g,shade,[-3,0,5,0,10,10,6,22,-1,20,1,10]);
  poly(g,rose,[-3,0,4,1,8,11,5,20,0,19,2,9]);
  poly(g,opal,[-3,0,1,0,5,8,3,17,2,10]);
  poly(g,white,[4,13,7,12,5,19,2,18]);g.restore();
}

function quill(g,x,y,angle,l,z){
  place(g,x,y,angle,z);
  poly(g,rust,[0,-3,l*.6,-6,l,0,l*.46,5,0,2]);
  poly(g,flame,[0,-3,l*.63,-5,l,0,l*.4,3,0,1]);
  poly(g,gold,[1,-2,l*.61,-5,l,0,l*.52,-1]);
  poly(g,hot,[1,-1,l*.49,-2,l*.75,0,l*.41,0]);g.restore();
}
function bird(g,open,n,d,small){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.rotate(-1.15+open*1.45);
    for(var i=3;i>=0;i--){
      var lost=i<3&&2*i+(s>0?1:0)<n;
      if(!lost||d>=0)quill(g,14,-9+i*4,-.83+.28*i,55-6*i,lost?.81:1);
    }
    poly(g,rust,[1,0,14,-20,50,-27,35,-10,40,-11,24,3,14,2,7,9]);
    poly(g,red,[2,2,15,-19,48,-26,31,-9,38,-10,24,1,15,0,6,7]);
    poly(g,flame,[2,-1,15,-19,44,-25,22,-11,29,-12,13,1]);
    poly(g,gold,[2,-1,15,-19,36,-23,16,-15,10,-3]);
    poly(g,hot,[6,-6,15,-19,24,-20,14,-16]);
    if(!small)for(i=0;i<3;i++)quill(g,9,-4+i*2,-.9+i*.31,22-i*3,.83);
    g.restore();
    stroke(g,s*16,-32,s*2,0,-12*s,8,red,gold);
  }

  var sweep=d<0?0:out(d/.32);
  for(var k=-1;k<=1;k++)
    stroke(g,k*13,-36-18*sweep,0,-4,-14*k,12-2*k*k,red,k?gold:hot);
  place(g,0,0,-.39*(1-sweep),1);
  poly(g,rust,[-10,-9,-4,-21,7,-16,10,-4,6,5,-3,9,-8,4]);
  poly(g,red,[-9,-8,-3,-21,6,-16,8,-6,5,5,-5,6]);
  poly(g,flame,[-6,-9,-2,-19,6,-10,2,2,-2,6]);
  poly(g,hot,[-4,-7,-1,-17,4,-9,1,1]);
  poly(g,wine,[-13,-9,-4,-4,2,-7,8,-3,10,6,4,4,-1,8,-7,6,-10,0,-6,1]);
  poly(g,gold,[-12,-8,-4,-3,2,-6,7,-3,9,4,4,2,-2,5,-8,1,-3,2]);
  poly(g,white,[-7,-4,-1,-3,2,-5,6,-2,2,-2,-2,0]);
  poly(g,shade,[-2,-1,5,0,3,2,1,2]);
  poly(g,hot,[5,2,10,3,9,7,7,5,3,4]);
  g.restore();
}
X.kind('emberWing',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var w=!a.end&&v.vu[a.target],x=a.x,y=a.y;
  if(w&&!w.gone&&!w.u.veil){x=w.x*16+8;y=w.y*16+9;}
  var small=M.compact(v),n=a.taps.length,b=a.taps[n-1],age=b?v.gclk-b.at:0;
  var t=v.gclk-a.at,q=ramp(t/a.first),d=a.end?age:-1;
  if(d>.85)return;
  if(v.calmN){if(d<0)P.oval(g,x,y+5,9,2,a.big?gold:rose);return;}
  var z=small?.74:1,r=d<0?0:ramp(d/.49);
  if(!a.big){
    var squeeze=n?1-ramp(age/.34):0,press=n===3?1-ramp(d/.23):0;
    var grip=n===3?1:Math.min(1,q*.47+squeeze*.56);
    var reach=out(q),lift=n?sin(pi*ramp(age/.42))*12:9*(1-reach);
    if(!small&&d<0){
      var handX=a.owner.x*16+8,handY=a.owner.y*16+6;
      stroke(g,handX,handY,x,y-32-lift,-22,3.4+1.6*squeeze,wine,opal);
    }
    place(g,x+9*(1-reach),y-lift-8+9*press-21*r,-.24*(1-reach)+.08*sin(q*pi*2),z*(.62+.48*reach));
    g.globalAlpha*=(.36+.54*reach)*(1-r);
    hand(g,grip*(1-r),2*press);g.restore();
    if(b&&b.hits.length&&age<.31)for(var s=-1;s<=1;s+=2)
      stroke(g,x,y,x+s*(a.end?34:18),y+4,-s*13,9*(1-age/.31),wine,opal);
    return;
  }
  var flare=out((q-.06)/.82),fall=n===6?ramp(age/.4):n===7?1:0;
  var offset=(1-fall*fall)*(12+13*flare)+14*r;
  place(g,x,y-offset,0,z*(.71+.41*flare+.22*sin(pi*r)));
  g.globalAlpha*=1-r*r;
  bird(g,n===7?1-r*.63:flare-.36*fall,n,d,small);g.restore();
  for(var i=Math.max(0,n-3);i<Math.min(6,n);i++){
    var k=ramp((v.gclk-a.taps[i].at)/.23),side=i%2?-1:1;
    if(k>=1)continue;
    stroke(g,x+side*(40-i*3),y-31,x,y,side*8,8*(1-k),red,hot);
    quill(g,x,y,side>0?2.43:.71,24*(1-k),1-k);
  }
  if(d>=0)for(i=0;i<a.links.length;i++){
    var link=a.links[i],u=link.from,l=link.to;
    var bend=i%2?-16:15,travel=out(d/.28);
    stroke(g,u.x,u.y,l.x,l.y,bend,11*(1-d/.85),red,hot);
    quill(g,u.x+(l.x-u.x)*travel,u.y+(l.y-u.y)*travel,Math.atan2(l.y-u.y,l.x-u.x),16,1-r);
  }
}});
M.solo.jeangrey={floor:1,delay:.04,span:.79,
  scene:function(g,p){
    var a=p.ember;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    var s=a.x>p.x?1:-1;
    stroke(g,p.x-9*s,p.y-6,p.x+12*s,p.y-4,-16*s,7*sin(pi*p.h),wine,opal);
  },
  draw:function(g,p,t,v){
    var a=p.ember;if(!a||!a.end||!M.visibleCaster(v,a)||v.calmN)return;
    if(a.end.drain)for(var s=-1;s<=1;s+=2)
      stroke(g,a.x+s*35*(1-t),a.y-21*sin(pi*t),a.x,a.y+6,11*s,7*(1-t),rose,white);
    for(var i=0;i<a.links.length;i++){
      var u=a.links[i].to;
      quill(g,u.x,u.y,pi*(t-1),17,1-t);
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#201637',plum='#561c62',rose='#cd216a',pink='#ff6bb0',pearl='#ffddec',white='#fffdf1';
var blue='#25459a',aqua='#55eeff',violet='#9544da',gold='#ffae2f',sun='#fff486';
function read(c,ev,i){
  var v=c.V,a=c.wingheel,b=M.readBreach(c,ev,i,buckle,boots);
  if(!b||!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  var h=b.hits[0];

  for(var j=1;j<b.hits.length;j++){
    var r=b.hits[j];if(r.j>h.j)h=r;
  }
  b.reach=(h.j+1)*16;
  var x=(h.x-8)/16,y=(h.y-6)/16;
  if(a.end)c.boom('kick').sfx('star').shake(a.big?.44:.3).stop(a.big?.087:.064);
  else c.boom('charge').shake(.2).stop(.035);
  if(v.calmN)return;
  if(!a.end)M.windup(c,'hop',a.times[1]-a.times[0],8);
  else c.lunge(a.dx,a.dy);
  c.light(x,y,a.end?44:29,a.big?aqua:pink,.72,.38);
  if(M.compactCast(v))return;
  if(a.end)c.flash(pearl,a.big?.09:.07);
  if(a.end&&a.big)c.wash(violet,.09,.72);
  c.spray(x,y,[pink,aqua,white,sun],a.end?a.big?19:13:8,a.angle+(a.big?.7:-.9),1.2,
    {spd:126,up:32,life:.56,grav:120,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('endorsi',big),{guest:'endorsi',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'첫발을 딛고 돌아 뒤축으로 내려찍기':'날개 달린 장화로 올려 차기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.57).castPose(pink).sfx('magic');
      var a=M.bindBreach(c,'wingheel',big,read);
      if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'back',a.times[0],3);
      if(!c.calm)c.fx('wingheel',{a:a,L:0,dur:c.e.dur+1.36});
      c.fx('wingheel',{a:a,dur:c.e.dur+1.01});
    }
  });
});
function bar(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function star(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[0,-1,.26,-.26,.82,0,.24,.26,0,1,-.24,.26,-.82,0,-.26,-.26]);
  bar(g,white,-.13,-.19,.26,.38);g.restore();
}

function boot(g,big,open,small){
  var c=big?aqua:pink;
  place(g,-9,-3,.16+.6*open,1);
  poly(g,ink,[3,5,-12,4,-19,0,-13,0,-24,-6,-15,-5,-27,-14,-9,-10,3,-3]);
  poly(g,big?blue:rose,[1,4,-12,3,-9,1,-20,-5,-12,-3,-23,-12,-9,-9,1,-2]);
  poly(g,c,[0,1,-11,1,-8,-1,-16,-4,-8,-3,-21,-11,-9,-8,0,-2]);
  poly(g,white,[-3,-3,-16,-9,-7,-7,0,-2]);g.restore();
  place(g,-8,-3,-.37+.28*open,1);
  poly(g,ink,[-6,4,-8,-7,-11,-17,11,-17,7,-8,8,4]);
  poly(g,plum,[-5,3,-6,-7,-9,-16,9,-16,6,-7,6,3]);
  poly(g,rose,[-4,-1,-6,-11,7,-12,3,0]);
  bar(g,gold,-9,-16,18,4);bar(g,sun,-8,-16,12,2);
  if(!small){
    bar(g,pearl,0,-11,6,2);bar(g,pearl,-1,-7,6,2);
    bar(g,ink,-3,-13,6,4);bar(g,c,-2,-13,4,3);
  }
  g.restore();
  poly(g,ink,[-16,-7,-10,-10,0,-6,5,-4,14,-5,20,-1,20,4,15,8,0,8,-5,5,-7,9,-17,9]);
  poly(g,plum,[-14,-6,-10,-9,4,-3,13,-4,18,0,14,6,2,6,-5,2,-10,3,-15,2]);
  poly(g,rose,[-12,-6,-7,-7,3,-2,10,-2,5,3,-5,0,-12,1]);
  poly(g,pearl,[-5,-6,1,-3,7,-2,3,0,-3,-2]);
  poly(g,gold,[-15,2,-4,1,4,4,11,2,10,-3,15,-4,19,0,18,3,14,6,2,6,-5,3,-9,7,-15,7]);
  poly(g,sun,[11,-3,15,-3,18,0,13,1,9,4,3,4,10,2]);
  bar(g,ink,-13,-6,8,7);bar(g,c,-12,-5,6,5);bar(g,white,-11,-5,2,2);
  if(!small)star(g,15,-2,4+2*open,white);
}

function buckle(g,a,w,v,front,name,pose,step){
  var still=v.calmN,k=still||!step?0:step===1?1:-1;
  var push=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,2+k*.84+1.1*push,-4.6+.45*k-1.3*push,-.26*k+.43*push-.31*hit,.87);
  bar(g,ink,-3,-1,6,3);bar(g,gold,-2,-.4,4,1.6);
  for(var s=-1;s<=1;s+=2){
    place(g,s*.7,0,-s*(.14+hit*.6+(s===1?.24:.04)+push*.35),1);g.scale(s,1);
    poly(g,ink,[-.6,0,3,-.8,3.2,4.8,.2,6,-.6,4.6]);
    poly(g,blue,[.2,.5,2,.2,2.4,4,.3,5]);
    poly(g,a.big?aqua:pink,[0,.3,1.8,2.6,.6,2.5,1.8,4.3,.3,5]);
    bar(g,white,1,.3,1,1);g.restore();
  }
  g.restore();
}

function boots(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var still=v.calmN,l=!still&&w.lunge,p=l?sin(pi*sat(l.t)):0;
  var k=still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t)),hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var z=still?1:ramp((v.gclk-a.end.at-.27)/.18);
  if(!z)return;
  for(var s=-1;s<=1;s+=2){
    var kick=s>0?p:0,stride=s*k,angle=.18*stride+.4*hit;
    if(kick)angle+=p*(Math.atan2(l.dy||0,(l.dx||0)*(w.u.face<0?-1:1))-.52);
    place(g,s*(2.1+k*1.42)+kick*6-hit,-1.4-1.5*Math.max(0,stride)-3.3*kick-.8*hit,angle,z*(.23+kick*.11));
    if(!M.compact(v)&&kick)stroke(g,-24,16,20,2,9,10*kick,rose,pearl);

    poly(g,ink,[-14,-15,5,-15,6,-4,17,-4,22,1,17,7,-14,7,-14,-1,-27,-15,-14,-7]);
    poly(g,a.big?aqua:pink,[-22,-12,-11,-3,-11,-12,2,-12,5,1,-11,1]);
    poly(g,gold,[-12,1,10,1,14,-3,19,1,15,5,-12,5]);
    bar(g,white,-9,-11,9,3);bar(g,rose,-10,-6,9,5);g.restore();
  }
}
function visible(v,id){var w=v.vu[id];return w&&!w.gone&&!w.u.veil;}
function contact(g,a,b,t,v){
  var k=1-ramp(t/.29);if(!k)return;
  for(var j=0;j<b.hits.length;j++){
    var h=b.hits[j];if(!visible(v,h.id))continue;
    place(g,h.x,h.y,a.angle,1);
    star(g,1,0,k*(a.end?13:9),a.end?sun:aqua);g.restore();
  }
  for(j=0;j<b.blocks.length;j++){
    h=b.blocks[j];if(!visible(v,h.id))continue;
    bar(g,aqua,h.x-3,h.y-k*6,2,k*12);bar(g,white,h.x,h.y-k*4,1,k*8);
  }
}

function vault(g,a,b,t,small){
  var q=sat(t/(a.times[1]-a.times[0])),lift=ramp((q-.21)/.62),vx=out(q/.24);
  var x=4+vx*(b.reach-11)-lift*Math.min(12,b.reach-17),y=5-43*lift+43*ramp((q-.8)/.2);
  stroke(g,0,4,x+9,y+6,-7+62*lift,10*(1-q),blue,aqua);
  if(!small)stroke(g,-6,3,x-5,y,8+53*lift,6*(1-q),rose,pearl);
  place(g,x,y,pi*(-.08-1.93*lift),.76+.2*vx+.19*lift);
  boot(g,true,1-.8*sin(pi*lift),small);g.restore();
}

function sweep(g,angle,r,small){
  var c=pink,d=rose;
  place(g,0,0,angle,r/42);
  poly(g,ink,[-42,21,-45,6,-41,-15,-29,-31,-13,-41,5,-44,26,-39,42,-23,48,-8,49,6,44,18,34,28,30,14,31,1,25,-14,14,-23,-3,-28,-21,-25,-32,-16,-40,0]);
  poly(g,d,[-42,14,-43,2,-40,-15,-28,-30,-12,-40,4,-43,25,-38,40,-23,47,-7,47,5,43,17,35,25,32,13,32,0,26,-15,15,-25,-2,-30,-22,-26,-34,-15,-41,0]);
  poly(g,c,[-43,3,-38,-16,-24,-32,-7,-40,9,-40,25,-35,37,-24,45,-7,44,8,37,18,35,1,28,-17,15,-28,-3,-33,-22,-27,-38,-9]);
  poly(g,white,[-39,-12,-24,-33,-7,-41,8,-41,25,-36,38,-24,44,-8,44,2,39,-14,28,-29,14,-35,-1,-37,-16,-34,-28,-26]);
  if(!small){
    stroke(g,-38,-26,18,-44,-14,4,d,c);
    star(g,22,-34,7,white);star(g,-28,-29,3,sun);
  }
  g.restore();
}

function wings(g,l,t,small){
  var k=out(t/.31),late=ramp((t-.28)/.62),z=1-late;
  if(!z)return;
  place(g,Math.max(2,l-27),5,0,.38+.62*k);g.globalAlpha*=z;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    stroke(g,1,0,72*k,1,12,9*z,plum,pink);
    if(!small)stroke(g,1,0,46*k,19,7,6*z,rose,pearl);
    g.rotate(-.68*(1-k)+.24*late);
    poly(g,ink,[0,0,7,-23,21,-35,42,-43,62,-57,57,-40,49,-31,56,-33,52,-22,42,-14,49,-14,39,-5,22,0]);
    poly(g,violet,[2,-1,8,-22,23,-34,41,-41,60,-54,55,-40,42,-27,53,-31,49,-22,37,-12,45,-13,36,-6,20,-1]);
    poly(g,aqua,[5,-8,13,-24,29,-34,41,-39,59,-52,49,-36,25,-19,49,-28,37,-17,17,-9,37,-11,27,-6,10,-4]);
    poly(g,white,[5,-7,11,-25,24,-34,42,-42,60,-54,46,-40,28,-31,18,-25]);
    poly(g,pearl,[9,-6,20,-16,34,-21,22,-13,14,-8,33,-10,16,-4]);
    if(!small){
      star(g,16+37*k,-22-23*k,7*z,sun);
      stroke(g,17,-38,58,-60,-3,4,blue,aqua);
    }
    g.restore();
  }
  star(g,0,0,17*z,sun);g.restore();
}
function finish(g,a,b,t,small){
  var big=a.big,k=out(t/.25),recede=ramp((t-.31)/.58),l=b.reach;
  var r=39*(.66+.34*k+.18*recede),x=l*.55;
  g.globalAlpha*=1-recede;
  if(big){
    place(g,Math.max(10,l-19)+9*k+14*recede,5+8*k-11*recede,-.06+.26*k,1.16-.43*recede);
    boot(g,true,k,small);g.restore();
  }else{
    var turn=.95-1.45*k-.64*recede;
    if(k<1)stroke(g,0,1,x+r*cos(turn),3+r*sin(turn),28,10*(1-k),rose,pearl);
    place(g,x,3,0,1);g.scale(1,-1);
    sweep(g,-turn,r,small);g.restore();
    place(g,x+r*cos(turn),3+r*sin(turn),turn-.31,.86+.12*k-.4*recede);
    boot(g,false,k,small);g.restore();
  }
}
function path(g,a,b,t,v,small){
  var k=out(t/.21),fade=ramp((t-.35)/.92);
  if(fade>=1)return;
  g.save();g.globalAlpha*=1-fade;
  if(a.land)stroke(g,a.x,a.y+7,a.land.x,a.land.y+7,7,7,ink,gold);

  for(var i=0;i<b.push.length;i++){
    var h=b.push[i];if(!visible(v,h.id))continue;
    stroke(g,h.x,h.y,h.x+h.dx*k,h.y+h.dy*k,3,6,plum,aqua);
  }
  if(b.reach){
    place(g,a.x,a.y+7,a.angle,1);g.scale(1,a.s);
    if(a.big&&a.end)wings(g,b.reach,t,small);
    var l=b.reach+6*k;
    stroke(g,-11,0,l,0,2,8*(1-fade),a.big?blue:rose,a.big?aqua:pink);
    if(!small)for(var s=-1;s<=1;s+=2){
      stroke(g,-6,0,l,0,s*24,6,plum,pearl);
      for(i=0;i<4;i++)star(g,(i+.5)*l/4,s*(7+6*sin(pi*(i+.5)/4)),2+3*(1-k),sun);
    }
    g.restore();
  }
  g.restore();
}
X.kind('wingheel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.taps[a.taps.length-1],t=v.gclk-(b?b.at:a.at),small=M.compactCast(v);
  if(!p.L){if(b&&!v.calmN)path(g,a,b,t,v,small);return;}
  if(a.end&&(v.calmN||t>=.89))return;
  if(b&&!v.calmN)contact(g,a,b,t,v);
  place(g,a.x,a.y,a.angle,1);g.scale(1,a.s);
  if(!b||v.calmN){
    var q=v.calmN?.5:sat(t/a.times[0]);
    place(g,6+8*q,2,-.54+.38*q,.6);boot(g,a.big,q,small);g.restore();
  }else if(b.reach){
    if(a.end)finish(g,a,b,t,small);
    else vault(g,a,b,t,small);
  }
  g.restore();
}});
M.solo.endorsi={floor:0,delay:.07,span:.89,
  scene:function(g,p){
    var a=p.wingheel,w=a&&a.source;
    if(!w||a.cut||a.end||w.u.veil||w.u.dead||w.gone)return;
    place(g,a.x,a.y,a.angle,1);
    stroke(g,-8,-6,a.len,1,-14,4,rose,sun);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.wingheel;
    if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    for(var i=0;i<a.broken.length;i++){
      var id=a.broken[i],w=v.vu[id],r=w&&M.worn(v,w,'splinter');
      if(!r||r.a!==a)continue;
      var k=sat((t-.045*i)/.76);if(k===0||k===1)continue;
      var x=w.x*16+8+a.dx*12*k+sin(4*i)*19*k,y=w.y*16+7-48*sin(k*pi)+14*k;
      place(g,x,y,7*k,.94-.7*k);
      bar(g,ink,-4,-5,8,10);bar(g,gold,-3,-4,6,8);bar(g,plum,-1,-2,3,4);
      star(g,-3,-4,4,white);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#201936',plum='#492769',violet='#8752d1',lilac='#d19bff',blue='#89d9ff',ivory='#fffbe8',gold='#ffbd56';
function read(c,ev,i){

  var a=c.rack,b=M.readVolley(c,ev,i,null,null,'magic');
  if(!b)return;
  b.n=a.taps.length-1;
  if(!M.visibleCaster(c.V,a))return;
  if(!b.hits.length){if(b.blocks.length&&b.main)c.sfx('guard');return;}
  if(a.end){
    c.boom(a.big?'starFall':'zap').shake(a.big?.47:.33).stop(a.big?.085:.06);
    if(!c.calm)c.light(b.hits[0].x/16,b.hits[0].y/16,52,lilac,.56,.43);
  }else if(b.main){
    c.sfx(b.group%2?'zap':'runeTick');
    M.windup(c,'back',a.big?.135:.075,a.big?3.6:2);
  }
}
D.prismRackCast=function(c){
  var big=!!c.S.wa;
  D.WI_FXH.con(c);c.dim(c.e.dur+.43).castPose(lilac).sfx('chant');
  M.windup(c,'rise',c.S.beats[0],big?4:3);
  var a=M.bindVolley(c,'rack',big,read);
  a.angle=Math.atan2(c.dy,c.dx);a.count=c.S.beats.length-1;
  if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  c.fx('prismrack',{a:a,L:0,dur:c.e.dur+.74});
  c.fx('prismrack',{a:a,L:1,dur:c.e.dur+.74});
};
function facet(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,ink,[-8,0,-2,-3,5,-2,10,0,4,2,-3,3]);
  poly(g,violet,[-6,0,-1,-2,9,0,-2,2]);
  poly(g,c,[-6,0,-1,-2,9,0,0,1]);
  poly(g,ivory,[-5,0,-1,-2,4,-1]);
  g.restore();
}

function rib(g,a,i,active,open,fold,age){
  var side=a.big?(i%2?-1:1):-a.s;
  var k=a.big?(i>>1):i,d=side*open*(1-fold);
  var x=-23+4*k+fold*31,y=d*((a.big?19:10)+k*10);
  var q=active?1-ramp(age/.13):0;
  x-=q*4;
  stroke(g,4,0,x,y,4*d,2.2,plum,blue);

  place(g,x,y,d*(.35-.13*k),1);
  var width=5+q*5;
  stroke(g,-8,0,8,0,-width,2.6,violet,ivory);
  stroke(g,-8,0,8,0,width,2.6,plum,lilac);
  facet(g,0,0,0,1.02+.27*q,active?ivory:side<0?blue:lilac);
  g.restore();
  return [x+5,y];
}
function cross(g,x,y,r,k,c){
  place(g,x,y,r,k);
  poly(g,c,[0,-15,2,-2,11,0,2,1,0,15,-2,1,-11,0,-2,-2]);
  poly(g,ivory,[0,-10,1,-1,7,0,1,1,0,10,-1,1,-7,0,-1,-1]);
  g.restore();
}
function shaft(g,x,y,angle,len,k,c){
  place(g,x,y,angle,1);
  g.globalAlpha*=.38;
  poly(g,lilac,[0,-7*k,len,-5*k,len+12,0,len,6*k,0,7*k]);
  g.globalAlpha/=.38;
  poly(g,violet,[0,-4*k,len,-3*k,len+8,0,len,3*k,0,4*k]);
  poly(g,c,[0,-3*k,len,-2*k,len+5,0,len,2*k,0,3*k]);
  poly(g,ivory,[0,-1.8*k,len,-.92*k,len,.92*k,0,1.8*k]);
  g.restore();
}
X.kind('prismrack',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),b=a.taps[a.taps.length-1];
  var h=b&&(b.hits[0]||b.blocks[0]),age=b?(still?.045:v.gclk-b.at):0;
  var t=still?.25:v.gclk-a.at,open=out(t/a.times[0]),tail=a.end?ramp((age-.09)/.46):0;
  if(tail>=1)return;
  var x=w.x*16+8,y=w.y*16+4,dx=h?h.x-x:0,dy=h?h.y-y:0;
  var r=h?Math.atan2(dy,dx):a.angle,len=Math.sqrt(dx*dx+dy*dy);
  var last=b&&b.group===a.count,fold=last?1:b&&b.group===a.count-1?.48*ramp(age/.16):0;
  var power=last?(a.big?1.65:1.32):.55;
  g.save();g.globalAlpha*=1-tail;
  if(p.L){
    place(g,x,y,r,1);
    var at;
    for(var j=0;j<a.count;j++){
      var active=b&&b.group===j;
      if(small&&j>1&&!active||last&&j>0)continue;
      var z=rib(g,a,j,active,open,fold,age);
      if(active)at=z;
    }
    if(at&&h){
      var run=Math.sqrt((len-at[0])*(len-at[0])+at[1]*at[1]);
      shaft(g,at[0],at[1],Math.atan2(-at[1],len-at[0]),run,.56,b.group%2?blue:lilac);
    }
    g.restore();
  }else{
    place(g,x,y,r,1);
    if(last&&h&&b.hits.length){
      shaft(g,7,0,0,len+43,power,lilac);
      if(!small)for(var s=-1;s<=1;s+=2)
        stroke(g,0,0,len+18,0,s*(16+22*tail),3*(1-tail),violet,blue);
    }
    g.restore();
    if(a.big&&a.end&&b.hits.length)shaft(g,h.x,h.y+9,-pi/2,154,1.58*(1-tail),gold);
    if(b&&!small)for(var j2=0;j2<b.push.length;j2++){
      var z2=b.push[j2];
      stroke(g,z2.x,z2.y,z2.x+z2.dx,z2.y+z2.dy,5,4,plum,blue);
    }
  }
  if(p.L){
    if(last&&h&&b.hits.length)stroke(g,x+10*cos(r),y+10*sin(r),h.x+24*cos(r),h.y+24*sin(r),0,power*3.6,lilac,ivory);
    if(last){
      place(g,x+13*cos(r),y+13*sin(r),r,1);
      g.scale(.44,1);
      var radius=13+tail*12;
      g.lineWidth=2.5;g.strokeStyle=lilac;
      g.beginPath();g.arc(0,0,radius,0,2*pi);g.stroke();
      for(var i=0;i<6;i++){
        g.rotate(pi/3);facet(g,radius,0,pi/2,.52,ivory);
      }
      g.restore();
    }
    if(h&&b.hits.length){
      cross(g,h.x,h.y,r+.28+(still?0:.13*b.n),power*(1+tail),last?lilac:blue);
      if(a.big&&a.end)cross(g,h.x,h.y,0,1.24,gold);
    }
  }
  g.restore();
}});
M.solo.frieren={floor:1,delay:.06,span:.81,
  scene:function(g,p){
    var a=p.rack;if(!a||a.taps.length||a.cut||!a.source||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    facet(g,p.x-6*a.s,p.y-5,-a.s*.85,.76,blue);
  },
  draw:function(g,p,t,v){
    var a=p.rack,w=a&&M.visibleCaster(v,a),h=a&&a.end&&a.end.hits[0];if(!w||!h)return;
    var n=M.compactCast(v)?4:a.count*2,k=out(t);
    for(var i=0;i<n;i++){
      var r=2*pi*i/n+.36,d=(12+i%3*8)*k;
      var x=h.x+cos(r)*d,y=h.y+sin(r)*d*.62+16*t*t-10*sin(t*pi);
      stroke(g,h.x,h.y,x,y,3,2*(1-t),violet,ivory);
      facet(g,x,y,r+t*pi,(.55-.4*t),a.big&&i%2?gold:blue);
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#11162d',steel='#344775',sky='#32eaff',sea='#1468bb',ice='#b3fcff',white='#ffffec';
var copper='#ac3920',fire='#ff7426',gold='#ffd246',pale='#fff69f';
function read(c,ev,i){
  var a=c.sawtooth,v=c.V,b=M.readBreach(c,ev,i,shoulder,grip);
  if(!b||!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length&&(!b.n||a.end))c.sfx('guard');return;}

  var edge=b.hits[0];
  for(var j=1;j<b.hits.length;j++)if(b.hits[j].j>edge.j)edge=b.hits[j];
  b.reach=(edge.j+1)*16;

  if(!a.end&&b.n%(a.big?3:2))return;
  if(a.end)c.boom('quakeHit').sfx('slash').shake(a.big?.45:.32).stop(a.big?.09:.067);
  else c.sfx(b.n?'slash':'whirl').shake(.13);
  var x=(edge.x-8)/16,y=(edge.y-6)/16;
  if(v.calmN||!c.vis(x,y))return;
  if(a.end)c.lunge(a.dx,a.dy);
  c.light(x,y,a.end?44:24,a.big?gold:sky,a.end?.75:.5,a.end?.37:.17);
  if(M.compactCast(v))return;
  if(a.end){
    c.flash(a.big?pale:ice,a.big?.09:.067);
    if(a.big)c.wash(copper,.085,.58);
  }
  c.spray(x,y,[white,sky,gold,fire],a.end?a.big?19:12:5,a.angle+(a.end?0:pi),1.23,
    {spd:a.end?137:91,up:22,life:a.end?.5:.24,grav:125,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('tanjiru',big),{guest:'tanjiru',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'두 톱날을 엇갈려 갑옷 가르기':'두 톱날을 모아 들이받기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.56).castPose(big?gold:sky).sfx('charge');
      var a=M.bindBreach(c,'sawtooth',big,read);
      if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'sink',a.times[a.times.length-1],big?5:4);
      if(!c.calm)c.fx('wi_guest_tanjiru',{a:a,L:0,dur:c.e.dur+1.42});
      c.fx('wi_guest_tanjiru',{a:a,dur:c.e.dur+1});
    }
  });
});
function bar(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function glint(g,x,y,r,c){
  place(g,x,y,.21,r);
  poly(g,c,[0,-1,.21,-.22,1.23,0,.2,.19,0,1,-.18,.2,-1.23,0,-.2,-.15]);
  bar(g,white,-.16,-.24,.32,.48);g.restore();
}

function saw(g,len,hot,q,small){
  var c=hot?gold:sky,d=hot?copper:sea,h=hot?pale:ice;
  g.save();g.scale(len/60,1);
  poly(g,ink,[0,-5,12,-6,8,-11,23,-7,19,-13,35,-8,31,-14,47,-9,44,-15,54,-10,62,3,46,5,27,5,3,3]);
  poly(g,d,[1,-4,15,-5,12,-9,26,-5,23,-11,38,-6,35,-11,50,-7,48,-12,53,-9,59,2,29,4,2,2]);
  poly(g,c,[2,-3,17,-4,13,-8,28,-3,24,-10,40,-4,36,-11,52,-5,49,-11,58,1,31,-1,5,1]);
  poly(g,white,[4,1,28,1,53,-1,60,2,45,3,27,4]);
  poly(g,h,[10,-5,13,-9,23,-5,14,-7,16,-5,29,-3,23,-11,35,-6,27,-8,30,-3,41,-4,35,-12,45,-7,39,-9,44,-4,52,-5,48,-13,54,-9,60,2,51,-8,54,-3,29,-2]);
  if(!small){
    for(var j=0;j<3;j++)poly(g,d,[7+5*j,-3,10+5*j,-3,13+5*j,-1,10+5*j,-1]);
    glint(g,5+53*q,-3,7*sin(pi*q),white);
  }
  g.restore();
  poly(g,ink,[-17,-4,-13,-4,-11,-3,-3,-3,-5,-9,0,-8,5,-4,7,5,1,8,-4,8,-2,2,-12,2,-16,3]);
  bar(g,d,-15,-2,15,3);bar(g,c,-15,-2,11,1);bar(g,gold,-16,-3,3,5);
  poly(g,gold,[-3,-7,2,-5,5,-1,4,5,-2,7,0,2]);
  poly(g,ink,[-1,-3,4,-3,6,0,3,3,-1,2]);
  bar(g,c,0,-2,4,3);bar(g,white,0,-2,2,1.5);
}

function shoulder(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,still?'':pose);
  var k=still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t));
  var l=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0,r=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var c=a.big?gold:sky;
  place(g,h.x*.62+k*.41,h.y*.52-3.5+.42*k,h.angle+.28*k-.41*r+.26*l,h.z*.92);
  for(var i=1;i>=0;i--){
    place(g,i*(.72+.58*k),i*(2.4-1.23*l+1.8*r),i*(.21*k-.42*l+.17*r),1);
    poly(g,ink,[-4,1,-4,-1,-2,-3,2,-3,4,-1,4,2,1,1,0,3,-1,1]);
    poly(g,steel,[-3,0,-2,-2,2,-2,3,1,1,0,0,2,-1,0]);
    poly(g,c,[-3,1,-3,0,0,-1,3,0,3,1,0,0]);
    g.restore();
  }
  place(g,-.6,-.5-1.3*r,-.18-.62*r+.47*l,1);
  poly(g,ink,[-2,-4,2,-4,.4,-1,1.6,-1,-1.4,3,-1,0,-2,0]);
  poly(g,c,[-1.5,-3,1,-3,-.6,-.6,.8,-.6,-1,2]);
  bar(g,white,-1.5,-3,1.6,1);g.restore();g.restore();
}

function grip(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),l=!still&&w.lunge;
  var z=still?1:ramp((v.gclk-a.end.at-.23)/.21);
  if(!z)return;
  var k=still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t));
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,p=l?sin(pi*sat(l.t)):0;
  var angle=h.angle-.59+.23*k-.66*hit;
  if(p){
    var turn=Math.atan2(l.dy||0,(l.dx||0)*(w.u.face<0?-1:1))-angle;
    angle+=p*Math.atan2(sin(turn),cos(turn));
  }
  place(g,h.x-.94*hit,h.y+k*.68,angle,z*h.z);
  for(var s=-1;s<=1;s+=2){
    place(g,1+s*k*.64,-s*.87,-s*(.44-.48*p-.2*hit+.09*k),.27);g.scale(1,s);
    if(p&&!M.compact(v))stroke(g,-21,-18,62,-4,8,11*p,sea,white);
    saw(g,37+6*s+20*p,a.big&&s>0,p,true);g.restore();
  }
  g.restore();
}
function seen(v,h){var w=v.vu[h.id];return w&&!w.gone&&!w.u.veil;}

function touch(g,a,v,small){
  var n=a.taps.length;
  for(var i=n-1;i>=0&&i>=n-(small?1:3);i--){
    var b=a.taps[i],last=b===a.end,q=sat((v.gclk-b.at)/(last?.28:.11));
    if(q===1)break;
    var s=i%2?1:-1;
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j];if(!seen(v,h))continue;
      place(g,h.x,h.y,a.angle+s*.91,1);g.globalAlpha*=1-q;
      stroke(g,-15,-2,15,1,1,5*(1-q),s>0&&a.big?fire:sea,white);
      if(last)glint(g,0,0,9*(1-q),a.big?gold:ice);
      g.restore();
    }
    for(j=0;j<b.blocks.length;j++){
      h=b.blocks[j];if(seen(v,h))glint(g,h.x,h.y,4*(1-q),ice);
    }
  }
}

function drawBlades(g,big,k,len,small){
  var open=out(3*k),turn=pi*2*k;
  for(var s=-1;s<=1;s+=2){
    var hot=big&&s>0;
    var x=6+open*(len*.4-10)+s*(big?15*sin(turn):8*sin(turn*2));
    var y=-(big?19*cos(turn):6+12*open)*s;
    var r=s*(big?.68*sin(turn):-.53+.87*open);
    place(g,x,y,r,.62+.3*open);g.scale(1,s);
    if(!small)stroke(g,-24,3,52,1,16,7,hot?copper:sea,hot?gold:sky);
    saw(g,35+15*open,hot,k,small);g.restore();
  }
}

function wake(g,l,hot,k,small){
  var c=hot?gold:sky,d=hot?copper:sea;
  stroke(g,-32,-1,l+13,2,-7,17*k,d,c);
  stroke(g,-25,2,l+17,2,4,8*k,c,white);
  if(!small){
    stroke(g,-36,-13,l+7,0,-19,4*k,d,c);
    stroke(g,-24,9,l,3,11,5*k,d,white);
    for(var i=0;i<4;i++){
      var x=l*(.31+i*.18);
      poly(g,c,[x,-7,x-(11+i)*k,-(19+i*2)*k-4,x+10,-6]);
    }
  }
}

function finish(g,a,b,t,small){
  var big=a.big,k=out(t/.21),away=ramp((t-.17)/.55),tail=1-away;
  var reach=b.reach,l=big?55+reach*.48:41+reach*.36;
  g.globalAlpha*=tail;
  for(var s=-1;s<=1;s+=2){
    var hot=big&&s>0;
    if(big){
      place(g,reach*.55+9*k,1+s*29*away,s*(.2+.43*k-.64*away),1-.25*away);
      g.scale(1,s);g.translate(-l*.53+14*away,0);
    }else{
      place(g,reach-l-10+23*k+5*away,-s*(22-9*k+17*away),s*(.11+.06*k-.26*away),1-.16*away);
      g.scale(1,s);
    }
    g.save();g.globalAlpha*=.8*tail;wake(g,l,hot,tail,small);g.restore();
    g.scale(1,1.03+.23*k-.29*away);
    saw(g,l,hot,sat(t/.43),small);g.restore();
  }
  if(!small)glint(g,big?reach*.55+9*k:reach+13*k,big?1:0,tail*(17-11*k),white);
}

function furrow(g,a,b,t,v,small){
  if(!a.end)return;
  var k=out(t/.21),fade=ramp((t-.36)/.98);
  if(fade===1)return;
  g.save();g.globalAlpha*=1-fade;
  if(a.land)stroke(g,a.x,a.y+8,a.land.x,a.land.y+8,5,7,ink,sky);
  for(var j=0;j<b.push.length;j++){
    var h=b.push[j];if(!seen(v,h))continue;
    stroke(g,h.x,h.y,h.x+h.dx*k,h.y+h.dy*k,2,7,copper,gold);
  }
  if(b.reach){
    place(g,a.x,a.y+7,a.angle,1);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(1,s);
      var y=9+9*k,c=a.big?gold:ice;
      stroke(g,-9,8,b.reach+11*k,9,y*1.36,6,ink,c);
      if(!small)for(j=0;j<b.hits.length;j++){
        h=b.hits[j];if(!seen(v,h))continue;
        var x=(h.j+1)*16,air=sat(t/(.54+.06*((h.j+s+1)%3)));
        var crack=11+(y-9)*sin(pi*x/(b.reach+4));
        poly(g,ink,[x-11,crack+1,x-4,crack,x-8,crack+9*k,x+5,crack-3]);
        poly(g,c,[x-6,crack,x-5,crack+5*k,x+2,crack-2]);

        var lift=57*air*(1-air),dy=(h.j%2?7:13)*k-s*lift*a.dx;
        place(g,x+10*air-lift*a.dy,y+dy,3.7*air+3*j,.78-.42*fade);
        poly(g,ink,[-5,1,-2,-6,4,-4,5,1,-1,5]);
        poly(g,steel,[-4,1,-2,-4,3,-3,3,2,-1,4]);
        poly(g,c,[-4,0,-2,-5,3,-4,1,-2]);g.restore();
      }
      g.restore();
    }
    g.restore();
  }
  g.restore();
}
X.kind('wi_guest_tanjiru',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;
  if(!a){
    place(g,x,y,Math.atan2(p.dy,p.dx),1);
    drawBlades(g,p.up,p.still?.1:f,p.reach,p.lean);g.restore();return;
  }
  if(!M.visibleCaster(v,a))return;
  var n=a.taps.length,b=a.taps[n-1],t=v.gclk-(b?b.at:a.at),small=M.compactCast(v);
  if(!p.L){if(!v.calmN)furrow(g,a,b,t,v,small);return;}
  if(a.end&&(v.calmN||t>=.72))return;
  place(g,a.x,a.y,a.angle,1);g.scale(1,a.s);
  if(!a.end){
    var q=sat(t/(a.times[n]-(a.times[n-1]||0)));
    drawBlades(g,a.big,v.calmN?.1:(n+q)/a.times.length,a.len,small);
  }else if(b.reach)finish(g,a,b,t,small);
  g.restore();
  if(!v.calmN)touch(g,a,v,small);
}});
M.solo.tanjiru={floor:0,delay:.07,span:.92,
  scene:function(g,p){
    var a=p.sawtooth,w=a&&a.source;
    if(!w||w.gone||w.u.dead||w.u.veil||a.cut||a.end)return;
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2)stroke(g,-24,12*s,a.len,0,s*(8+27*p.h),6,sea,a.big?gold:ice);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.sawtooth;
    if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    for(var i=0;i<a.broken.length;i++){
      var id=a.broken[i],w=v.vu[id],r=w&&M.worn(v,w,'splinter');
      if(!r||r.a!==a)continue;
      var k=sat((t-.042*i)/.81);if(!k||k===1)continue;
      var x=w.x*16+8+(i%2?17:-18)*k,y=w.y*16+6-(i%2?41:33)*sin(pi*k)+12*k;
      place(g,x,y,(i%2?1:-1)*k*6.7,1-.62*k);
      poly(g,ink,[-5,-6,5,-6,3,1,-6,8,-3,0]);
      poly(g,fire,[-4,-5,4,-5,2,0,-4,6,-2,0]);
      poly(g,pale,[-4,-5,1,-5,-1,-1,-4,6,-2,0]);
      glint(g,1,-4,4,white);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#1a1223',slate='#483444',steel='#806071',wine='#922636',red='#e23a19',fire='#ff7718',gold='#ffcb46',hot='#fff5b9';
function read(c,ev,i){
  var a=c.kiln,b=M.readVolley(c,ev,i,a.eye&&a.big&&fetters,a.eye&&seal,'magic');
  if(!b)return;
  if(a.end&&a.eye)M.wearLinked(c,a.marks.map(function(m){return m.id;}),'seam',gauntlet);
  if(!M.visibleCaster(c.V,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(a.end){
    var h=b.hits[0];
    c.boom(a.eye?'sau_roar':'boom').shake(a.big?.45:.32).stop(a.big?.083:.06);
    if(!c.calm)c.light((a.eye?a.x:h.x)/16-.5,(a.eye?a.y:h.y)/16-.7,a.big?55:40,fire,.8,.43).flash(gold,a.big?.1:.06);
  }else if(a.eye)c.sfx('dark');
  else if(a.taps.length%3===1)c.sfx('fire');
}
function cast(c){
  var big=!!c.S.wa,eye=c.S.wi==='sauron';
  D.WI_FXH.con(c);c.dim(c.e.dur+.48).castPose(eye?red:fire).sfx(eye?'dark':'fire');
  var a=M.bindVolley(c,'kiln',big,read);
  a.eye=eye;
  if(eye){
    var at=M.diamondCenter(c,c.tiles);
    a.x=at.x;a.y=at.y;
    a.times=a.times.map(function(t){return t+c.e.fall;});
  }else a.target=M.castTarget(c);
  if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
  M.windup(c,eye?'rise':'back',a.times[0],big?4:2.8);
  for(var j=0;j<2;j++)c.fx(eye?'kilneye':'kilnlance',{L:j,a:a,dur:c.e.dur+.79});
}
function register(id,one,two){
  [false,true].forEach(function(b){
    X.reg(D.wiUlt(id,b),{guest:id,tier:b?5:4,own:1,cast:cast,cancel:M.cancelCast,motion:b?two:one});
  });
}
register('jongin','달군 창끝을 찔러 불기둥 세우기','양쪽 날을 맞물려 불길을 비틀어 올리기');
register('sauron','돌틈에서 뜬 눈이 노려본 자리 낙인찍기','타격마다 고리를 좁혀 발목을 조이기');

function slag(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,ink,[-3,2,-2,-4,1,-7,3,-1,2,2]);
  poly(g,wine,[-2,1,-1,-4,1,-6,1,1]);
  poly(g,fire,[-2,0,1,-4,2,1]);g.restore();
}
function spray(g,x,y,t,n,d){
  var k=out(t);
  for(var i=0;i<n;i++){
    var r=pi*(.1+.81*i/(n-1)),z=d*(.71+.16*(i%3));
    slag(g,x+cos(r)*z*k,y-sin(r)*z*k+z*.82*t*t,t*5+i,.96*(1-t));
  }
}

function lance(g,x,y,r,z,open){
  place(g,x,y,r,z);
  poly(g,ink,[-49,-1,-32,-3,-26,-6,-15,-5,0,0,-20,6,-32,3,-49,1]);
  poly(g,red,[-53,0,-30,-2,-26,-4,-19,-4,-1,0,-20,5,-32,1]);
  poly(g,hot,[-43,0,-20,-2,0,0,-22,2]);
  poly(g,gold,[-30,-1,-18,-4,0,0,-22,-1,-30,1]);
  for(var s=-1;s<=1;s+=2){
    place(g,-14,s*2,s*(.16+open*.74),1);
    g.scale(1,s);
    poly(g,wine,[0,0,-8,4,-19,3,-28,6,-19,0,-10,-1]);
    poly(g,fire,[0,0,-9,3,-22,3,-18,1,-10,-1]);
    poly(g,gold,[-2,0,-10,2,-17,1]);g.restore();
  }
  g.restore();
}

function plume(g,x,y,d,t,big,small,top){
  var dx=d?d.dx:0,dy=d?d.dy:0,n=small?5:9;

  var height=Math.min(big?92:80,Math.max(38,.91*(y+Math.min(0,dy)-top-5)));
  var spread=14+(big?5:1)+.18*((big?92:80)-height);
  for(var j=0;j<n;j++){
    var u=j/(n-1),i=2*u-1,m=u*.14;
    if(t<m)continue;
    var f=(t-m)/(1-m),k=out(f*3.5),fall=ramp((f-.39)/.61);
    var q=height*k*(1-.94*fall)*(1-.38*Math.abs(i)+.078*sin(20*f+j*4));
    var a=small?15:9,tip=j%2?-3:3,b=x+dx*u*.84+i*(dx<0?-spread:spread);
    place(g,b,y+dy*u*.84-15*fall,.14*i+(big?.15*sin(8*f+j*.37):.06*sin(17*f+j)),1);
    g.globalAlpha*=1-fall;
    poly(g,wine,[-a*.6,2,-a,-q*.36,-a*.53,-q*.68,tip,-q,a*.54,-q*.71,a,-q*.34,a*.53,1,0,6]);
    poly(g,red,[-a*.44,2,-a*.88,-q*.35,tip,-q*.96,a*.81,-q*.35,3,1,0,4]);
    poly(g,fire,[-a*.27,0,-a*.82,-q*.36,tip,-q*.88,a*.7,-q*.32,1,1]);
    poly(g,gold,[-3,0,-a*.64,-q*.4,tip,-q*.79,a*.52,-q*.35,1,2]);
    poly(g,hot,[-2,0,-a*.34,-q*.41,tip,-q*.66,a*.32,-q*.34,1,2]);g.restore();
  }
}
X.kind('kilnlance',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var big=a.big,still=v.calmN,small=M.compactCast(v),n=a.taps.length,b=a.taps[n-1];
  var t=still?.06:v.gclk-a.at,age=b?(still?.1:v.gclk-b.at):0,last=!!a.end;
  var h=b&&(b.hits[0]||b.blocks[0]),z=v.vu[h?h.id:a.target];
  if(!h&&(!z||z.gone||z.u.veil))return;
  var x=h?h.x:z.x*16+8,y=h?h.y:z.y*16+6;
  if(last&&h&&b.hits.length){
    var d=b.push[0],k=out(age/.22);
    if(d){x+=d.dx*k;y+=d.dy*k;}
    if(!p.L)plume(g,h.x,h.y+11,d,sat(age/.73),big,small,v.cam.y);
    else if(!still){
      spray(g,x,y+7,sat(age/.65),small?4:8,big?39:29);
      if(age<.29)lance(g,x,y,Math.atan2(y-a.y+11,x-a.x),1.15*(1-ramp(age/.29)),1);
    }
    return;
  }
  if(!p.L||last&&age>.16)return;
  var ox=w.x*16+8,oy=w.y*16-5,s=a.s,dx=x-ox,dy=y-oy,r=Math.atan2(dy,dx);
  var phase=still?.58:ramp(t/a.times[0]),reach=b?1-.28*sin(pi*sat(age/.1)):phase;
  var rise=still?7:16*sin(phase*pi),q=big?(n%2?-1:1):1;
  var px=ox+dx*reach,py=oy+dy*reach-rise;
  if(!small&&phase>.12)stroke(g,ox,oy,px,py,-s*rise,5,red,gold);
  if(!b||h){
    if(big){
      var poised=n===7?ramp(age/.36):0,fork=(1-phase)*10+(b?7:0)+19*poised;
      for(var j=-1;j<=1;j+=2)lance(g,px-16*s*poised,py+j*fork*(1-reach+poised*.25),r+j*(.32+.14*q-.21*poised),j===q?.89:.6,.45);
    }else lance(g,px,py,r-s*.9*(1-phase),.46+.43*phase,.3*(1-phase));
    if(h&&b.hits.length&&age<.13)stroke(g,x-8*s,y+6*q,x+11*s,y-9*q,3,5*(1-age/.13),fire,hot);
  }
}});
M.solo.jongin={floor:1,delay:.035,span:.7,
  scene:function(g,p){
    var a=p.kiln;if(!a||a.cut||a.taps.length)return;
    stroke(g,p.x-11,p.y+3,p.x+11,p.y+3,6,3,wine,gold);
  },
  draw:function(g,p,t,v){
    var a=p.kiln;if(!a||!a.end||!M.visibleCaster(v,a)||!a.end.hits.length||M.compactCast(v))return;
    var h=a.end.hits[0],k=out(t*2.4),d=a.end.push[0],x=h.x+(d?d.dx*k:0),y=h.y+(d?d.dy*k:0);
    for(var s=-1;s<=1;s+=2){
      var r=s*(22+14*k)*cos(8*t);
      stroke(g,x-r,y+6,x+r,y-62*k,r*1.8,7*(1-t),red,hot);
    }
  }
};

function seal(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var t=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,-4-t,-6+t,-.4-.6*t,.84);
  poly(g,ink,[-4,-5,0,-3,2,-5,3,0,0,4,-3,0]);
  poly(g,fire,[-3,-3,0,-1,2,-4,1,1,0,3,-1,0]);
  g.fillStyle=hot;g.fillRect(-1,0,2,1);g.restore();
}
function fetters(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var j=v.calmN?0:step===1?1:step===2?-1:0;
  place(g,2+j,-1-j,.34*j,1);
  poly(g,ink,[-6,1,-3,-2,3,-2,4,1,1,2,-3,1]);
  poly(g,wine,[-5,1,-2,-1,3,-1,0,1]);
  g.fillStyle=gold;g.fillRect(0,-1,2,1);g.restore();
}
function gauntlet(g,a,w,v,front,name,pose,step){
  var h=M.wrist(a,name,v.calmN?'':pose),walk=v.calmN?0:step===1?1:step===2?-1:0;
  var k=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0,d=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  if(!front){
    if(k)stroke(g,-7,-3,h.x+10*k,h.y,8*k,4*k,wine,gold);
    return;
  }
  place(g,h.x+3*k-d,h.y+walk+d,h.angle-.24+.26*walk+.63*k-.85*d,h.z);
  poly(g,ink,[-5,-3,0,-4,4,-2,6,0,3,3,-4,2]);
  poly(g,slate,[-4,-2,2,-3,5,0,0,1,-3,0]);
  poly(g,steel,[-4,-2,2,-3,4,-1,0,-2,-3,0]);
  for(var s=-1;s<=1;s+=2){
    place(g,1,s,s*(.32+.2*walk-.46*k),1);g.scale(1,s);
    poly(g,ink,[0,0,2,4,7,3,10+4*k,-1,5,1]);
    poly(g,a.big?fire:wine,[0,0,3,3,6,2,9+4*k,0,4,1]);
    poly(g,gold,[1,0,3,2,7,1]);
    if(k>.1)stroke(g,3,2,14*k,0,4,2*k,fire,hot);
    g.restore();
  }
  g.restore();
}
function iris(g,x,y,z,open,look,small){
  place(g,x,y,0,z);
  g.scale(1,open);
  poly(g,ink,[-31,1,-22,-7,-9,-12,3,-13,17,-9,31,0,18,9,4,13,-9,12,-24,6]);
  poly(g,wine,[-29,0,-20,-7,-5,-11,6,-11,18,-8,29,0,14,9,0,11,-10,10]);
  poly(g,fire,[-27,0,-16,-6,-6,-9,6,-9,14,-7,28,0,16,6,6,9,-6,9,-15,6]);
  poly(g,gold,[-24,0,-13,-5,-6,-7,6,-7,14,-4,24,0,12,5,0,7,-12,5]);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,red,[10,-8,14,-15,16,-9,21,-12,20,-7,31,-6,26,1,17,-5]);
    poly(g,fire,[8,-7,13,-12,15,-7,26,-6,21,-3]);
    if(!small)poly(g,hot,[12,-3,16,-5,24,0,20,-1]);
    g.restore();
  }
  g.translate(look,0);
  poly(g,hot,[-9,0,-6,-6,0,-9,6,-6,9,0,6,6,0,9,-6,6]);
  poly(g,fire,[-6,0,-3,-6,1,-8,5,-4,6,1,1,8,-4,5]);
  poly(g,ink,[-3,0,0,-10,3,0,0,10]);
  g.fillStyle=hot;g.fillRect(-3,-4,3,2);g.restore();
}

function rim(g,x,y,r,t,front){
  place(g,x,y,0,1);g.scale(r,r*.47);
  for(var i=0;i<8;i++){
    var angle=(i+t)*pi/4;
    if((sin(angle)>0)!==front)continue;
    g.save();g.rotate(angle);
    poly(g,ink,[.75,-.31,1,-.39,1.07,-.21,1.07,.24,1,.4,.75,.31]);
    poly(g,wine,[.8,-.29,.98,-.35,1.03,-.19,1,.31,.81,.3]);
    poly(g,fire,[.77,-.23,.86,-.32,.93,.26,.81,.31]);
    poly(g,hot,[.78,-.21,.83,-.26,.86,.26,.81,.29]);g.restore();
  }
  g.restore();
}
X.kind('kilneye',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compactCast(v),still=v.calmN,n=a.taps.length,b=a.taps[n-1],big=a.big;
  var t=still?.45:v.gclk-a.at,age=b?(still?.09:v.gclk-b.at):0,open=out(t/.36);
  var fall=a.end?ramp(age/.34):0,hit=b?1-ramp(age/.21):0,x=a.x,y=a.y+5;
  var cy=y-(big?48:40)+fall*28+hit*4,r=big?36:28;
  var close=big?n/5:0,look=still?0:(1-open)*-6+4*sin(6*t)*(1-ramp(t/a.times[0]));
  if(!p.L){
    g.save();g.globalAlpha*=.55*(1-ramp((age-.28)/.48));
    oval(g,x,y,r*(.43+.57*open),r*.48,ink);g.restore();
    if(fall<1)for(var s=-1;s<=1;s+=2){
      place(g,x+s*(r-4),y,s*.12*fall,1-fall);g.scale(s,1);
      var h=(big?52:43)*open;
      poly(g,ink,[-7,2,-2,-h*.6,3,-h,8,-h*.52,12,-h*.66,9,-10,13,1]);
      poly(g,slate,[-4,0,3,-h*.95,5,-h*.32,9,-h*.54,7,-2]);
      poly(g,red,[-5,-3,-1,-h*.61,2,-h*.81,0,-h*.29,2,-h*.24]);
      poly(g,steel,[4,-h*.24,10,-h*.56,6,-6]);g.restore();
    }
    if(b)for(var i=0;i<b.hits.length&&hit>0;i++){
      var q=b.hits[i];stroke(g,x+look,cy,q.x,q.y,0,(a.end?6:3)*hit,red,hot);
    }
  }
  if(big&&(!a.end||age<.32)){
    g.save();g.globalAlpha*=1-fall;
    rim(g,x,y-(1-close)*open*21,r*(1-.52*close+.49*fall),still?0:t*1.12,!!p.L);g.restore();
  }
  if(p.L&&fall<1){
    var wide=big?1.23:1;
    iris(g,x,cy,wide*(.22+.78*open)*(1-.64*fall),(.1+.9*open)*(1-.44*hit)*(1-fall),look,small);
  }
  if(!p.L&&a.end&&age<.75){
    var k=out(age/.44),m=small?5:10;
    for(var j=0;j<m;j++){
      var arc=2*pi*j/m+.21,dx=cos(arc)*k,dy=sin(arc)*k*.56;
      stroke(g,x+dx*7,y+dy*7,x+dx*(r+13),y+dy*(r+13),j%2?3:-3,6*(1-age/.75),wine,gold);
    }
    if(b.hits.length&&!still)spray(g,x,y,sat(age/.73),small?4:9,r+12);
  }
}});
M.solo.sauron={floor:1,delay:.025,span:.69,
  scene:function(g,p){
    var a=p.kiln;if(!a||a.cut||a.end)return;
    stroke(g,a.x-11,a.y+6,a.x+11,a.y+6,5,2,red,gold);
  },
  draw:function(g,p,t,v){
    var a=p.kiln;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    var k=out(t*1.45);
    for(var i=0;i<8;i++){
      var u=pi*(i+.5)/4,dx=cos(u),dy=sin(u)*.53;
      place(g,a.x+dx*(14+29*k),a.y+5+dy*(14+29*k),u+pi*.5,1-t*t);
      poly(g,ink,[-7,-3,0,-10,8,-2,6,4,-6,4]);
      poly(g,wine,[-6,0,0,-9,6,-1,2,3]);
      poly(g,fire,[-6,-1,0,-8,1,-6,-4,1]);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#131528',iron='#38415e',shade='#7786a6',bone='#c3d3e0',ice='#edffff',thread='#53e6fc';
var coal='#061914',jade='#116356',mint='#2ee88a',lime='#d8ffe8';
function read(c,ev,i){
  var a=c.loom,b=M.readVolley(c,ev,i,a.palm&&stitch,null,a.palm?'magic':null);
  if(!b)return;
  if(a.end){
    if(a.palm)M.wearLinked(c,Object.keys(a.tags),'snare',gauntlet);
    else if(a.big){
      var ids=ev[i].ids;
      while(++i<ev.length){
        var h=ev[i];if(M.beatBoundary(h.t))break;
        if(h.t!=='status'||h.s!=='burn'||!ids||ids.indexOf(h.id)<0)continue;
        var w=c.V.vu[h.id];
        if(w&&w.u.side!==c.u.side&&M.activeStatus(c,w,ev,i,3)){
          M.clasp(c,w,'st','burn',brand);M.wearLinked(c,[h.id],'cinder',spur);
        }
      }
    }
  }
  if(!M.visibleCaster(c.V,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!a.end){c.sfx(a.taps.length%2?'curse':'dark');return;}
  var z=b.hits[0],x=z.x/16-.5,y=(z.y-6)/16;
  c.boom(a.palm?'curse':a.big?'zap':'thunder').shake(a.big?.42:.28).stop(a.big?.082:.06);
  if(!c.calm)c.light(x,y,42,a.palm?thread:mint,.78,.45);
  if(a.palm){
    if(a.big)c.wash(ink,.1,.52);
    return;
  }

  var go=a.big?.72:.55;
  c.fx('crack',{x:x,y:y+.3,r:a.big?46:28,n:a.big?12:8,c:mint,dur:2.5});
  c.at(go,function(){
    if(!M.visibleCaster(c.V,a))return;
    c.boom('thunderBig').shake(a.big?.45:.3).stop(a.big?.09:.06);
    if(!c.calm)c.flash(mint,a.big?.09:.06).burst(x,y,[mint,lime,coal],a.big?18:12,{spd:120,up:55,grav:160,life:.53,size:2});
  });
}
function cast(c){
  var big=!!c.S.wa,palm=c.S.wi==='mahito';
  D.WI_FXH.con(c);c.dim(c.e.dur+(palm?.47:1)).castPose(palm?thread:mint).sfx(palm?'curse':'dark');
  var a=M.bindVolley(c,'loom',big,read);
  a.palm=palm;
  if(palm){
    var z=a.tiles[Math.floor(a.tiles.length/2)]||[c.cx,c.cy];
    a.cx=z[0]*16+8;a.cy=z[1]*16+6;a.angle=c.ang;
  }else{

    a.x=c.ux*16+8;a.y=c.uy*16+6;a.target=M.castTarget(c);
  }
  if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  M.windup(c,palm?'sink':'rise',a.times[0],big?4:2.8);
  for(var j=0;j<2;j++)c.fx(palm?'seamgrip':'wingthorn',{L:j,a:a,dur:c.e.dur+(palm?.79:1.49)});
}
function register(id,base,awake){
  [false,true].forEach(function(b){
    X.reg(D.wiUlt(id,b),{guest:id,tier:b?5:4,own:1,cast:cast,cancel:M.cancelCast,motion:b?awake:base});
  });
}
register('mahito','꿰맨 손이 다섯 칸을 쓸어 쥐기','두 손으로 여섯 번 감아 솔기를 당기기');
register('ulquiorra','검은 날개 아래에서 손끝으로 빛 뚫기','갈라진 창날을 모아 비스듬히 꽂기');
function motion(w,v,step){
  return {k:v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t)),h:v.calmN||!w.hit?0:sin(pi*sat(w.hit.t)),
    walk:v.calmN?0:step===1?1:step===2?-1:0};
}

function gauntlet(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step),h=M.wrist(a,name,v.calmN?'':pose),k=m.k;
  if(!front){
    stroke(g,-7-6*k,-3+m.walk*2,h.x,h.y,5+3*k,3,iron,thread);return;
  }
  place(g,h.x,h.y,h.angle-.42+.74*k-.61*m.h+.17*m.walk,h.z);
  poly(g,ink,[-3,-2,2,-4,6,-3,7,1,5,3,0,3,-3,1]);
  poly(g,bone,[-2,-1,2,-3,5,-2,6,0,4,2,0,2]);
  poly(g,iron,[-1,0,5,-2,6,0,1,2]);
  for(var i=0;i<3;i++){
    var x=2*i;
    stroke(g,x,-1,x+2,2-i,0,1.7,thread,ice);
    if(k>.04)stroke(g,4,-2+i*2,5+(13-i*2)*k,(i-1)*6*k,2,2*k,iron,thread);
  }
  g.restore();
}
function stitch(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step);
  place(g,m.k,-2-m.h,.24*m.walk-.35*m.k,1+.13*m.k);
  stroke(g,-7,-2,7,1,3,4,ink,bone);
  for(var i=-1;i<=1;i++)stroke(g,3*i-1,2+i,3*i+1,-2+i,0,1.7,iron,thread);
  if(a.big)stroke(g,-5,2,6,-3,0,1.9,ink,thread);
  g.restore();
}

function finger(g,x,y,r,len,k,side){
  place(g,x,y,r,1);
  for(var j=0;j<3;j++){
    var l=len*(j===0?.44:j===1?.32:.24)*(1-k*(.13+j*.19)),w=4.6-j*.47;
    g.rotate(side*k*(j===2?1.18:j===1?.81:.12));
    poly(g,ink,[-w,-2,w,-2,w,l-1,w-2,l+2,1-w,l+2,-w,l-1]);
    poly(g,shade,[1-w,-1,w-1,-1,w-1,l-1,w-2,l+1,2-w,l+1,1-w,l-1]);
    poly(g,bone,[1-w,-1,w-2,-1,w-3,l-1,2-w,l]);
    if(j!==1)stroke(g,1-w,1,w-1,-1,1,2.4,iron,ice);
    g.translate(0,l);
  }
  g.restore();
}
function palm(g,x,y,r,z,sign,k){
  place(g,x,y,r,z);g.scale(sign,1);
  for(var i=0;i<4;i++){
    var j=i-1.5;
    finger(g,j*8,9-Math.abs(j)*1.5,-j*(.36-.25*k),[27,32,30,24][i],k,j>0?1:-1);
  }
  poly(g,ink,[-18,5,-15,-9,-6,-16,8,-15,17,-9,18,9,9,15,-12,14]);
  poly(g,shade,[-16,5,-14,-8,-6,-14,8,-13,15,-8,16,8,9,13,-11,12]);
  poly(g,bone,[-16,3,-14,-7,-7,-13,6,-12,13,-8,13,3,4,10,-10,8]);
  poly(g,ice,[-14,-6,-6,-13,6,-12,-5,-10]);
  stroke(g,-16,-6,16,6,2,4.4,ink,iron);
  for(i=-2;i<=2;i++)stroke(g,i*5-2,i*2+4,i*5+2,i*2-4,0,2.3,ink,thread);
  finger(g,-13,-3,.97-.95*k,21,k,-1);
  if(k>.25)stroke(g,-10,13,13,9,5,5*k,iron,thread);
  g.restore();
}
X.kind('seamgrip',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var big=a.big,n=a.taps.length,b=a.taps[n-1],still=v.calmN,low=M.compactCast(v);
  var dt=b?v.gclk-b.at:0,t=still?1:out((v.gclk-a.at+.03)/a.times[0]);
  var leave=a.end?ramp((dt-.22)/.46):0,cl=still?.62:b?.38+.6*(1-ramp(dt/.25)):0;
  var x=a.cx,y=a.cy;
  if(!p.L){
    oval(g,x,y+7,(big?48:40)*(1-leave),10,'#14113166');
    if(!b)return;
    place(g,x,y+5,a.angle,1-leave);
    var l=8*a.tiles.length;
    stroke(g,-l,0,l,0,7*cl,7,ink,thread);
    if(big)stroke(g,-l,0,l,0,-7*cl,6,iron,ice);
    g.restore();return;
  }
  if(leave>=1)return;
  g.save();g.globalAlpha*=1-leave;
  var r=still?0:(n%2?1:-1)*.32*cl*(1-ramp(dt/.26));
  var lift=still?0:26*(1-t)+24*leave;
  if(big){
    var d=35-14*cl+26*leave;
    for(var s=-1;s<=1;s+=2)palm(g,x+s*d,y-28-lift-4*cl+s*(3+4*sin(r)),s*(.31-.59*cl)+r,1.03,s,cl);
  }else palm(g,x-19*a.s*(1-t),y-28-lift,r-.28*a.s*(1-t),1.14,a.s,cl);
  g.restore();
  if(!b||dt>.39)return;
  var q=still?.36:sat(dt/.39);
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],dx=h.x,dy=h.y;
    var u=w.x*16+8,o=w.y*16+3;
    stroke(g,dx-6,dy+9,dx+5,dy-11,2,5*(1-q),ink,thread);
    if(!low){
      stroke(g,dx,dy,u,o,18,2.5*(1-q),iron,thread);
      oval(g,dx+(u-dx)*q,dy+(o-dy)*q+16*q*(1-q),2.3,1.6,ice);
    }
  }
}});
M.solo.mahito={floor:1,delay:.018,span:.68,
  scene:function(g,p){
    var a=p.loom;if(!a||a.cut||a.taps.length)return;
    stroke(g,a.x,a.y,a.cx,a.cy-13,9,3,iron,thread);
  },
  draw:function(g,p,t,v){
    var a=p.loom;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    place(g,a.cx,a.cy+5,a.angle,1);
    for(var i=-2;i<=2;i++){
      var x=i*16,h=sin(pi*t)*23*(i%2?1:-1);
      stroke(g,x-8,h,x+7,-h,3,6*(1-t),ink,ice);
      stroke(g,x+8,h,x-7,-h,-3,4*(1-t),shade,thread);
    }
    g.restore();
  }
};

function thorn(g,x,y,r,z,k){
  place(g,x,y,r,z);
  poly(g,coal,[-88,0,-71,-5,-37,-4,-24,-8,-14,-7,0,0,-23,8,-36,4,-69,4]);
  poly(g,mint,[-84,0,-56,-3,-36,-1,-24,-7,-16,-6,0,0,-22,6,-27,4,-44,2]);
  poly(g,lime,[-80,0,-26,-2,-15,-4,0,0,-24,2]);
  poly(g,jade,[-57,1,-27,1,-21,4,-26,3]);
  for(var s=-1;s<=1;s+=2){
    place(g,-54,0,s*.41*k,1);
    poly(g,coal,[-43,0,-18,-5,0,-3,9,0,-16,5]);
    poly(g,mint,[-41,0,-17,-4,7,0,-16,3]);
    poly(g,lime,[-41,0,-15,-2,4,0]);g.restore();
    stroke(g,-72,s*7*k,-6,0,s*18*k,5*k,jade,lime);
  }
  g.restore();
}
function spur(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step),h=M.wrist(a,name,v.calmN?'':pose);
  if(!front){
    place(g,-1,-6,-.25*m.walk-.66*m.k+.55*m.h,.34);
    poly(g,coal,[5,5,-9,-20,-23,-16,-43,-8,-32,-5,-27,6,-19,1,-14,9]);
    poly(g,jade,[4,4,-10,-18,-28,-12,-12,-12,-19,0,-8,-10]);
    stroke(g,-43,-8,-9,-20,-4,5,jade,mint);g.restore();return;
  }
  var r=-.99+.14*m.walk+.92*m.k-.55*m.h,len=11+8*m.k;
  if(m.k)stroke(g,h.x-6,-7,h.x+len,0,-16*m.k,7*m.k,jade,lime);
  thorn(g,h.x+len*cos(r),h.y+len*sin(r),r,h.z*(.21+.07*m.k),.54+.46*m.k);
}
function brand(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step),q=v.calmN?0:sin(v.gclk*10);
  for(var s=-1;s<=1;s+=2){
    place(g,s*5+m.k,-1,-s*.36+.23*m.walk-.41*m.k,.94+.23*m.h+.1*q*s);
    poly(g,coal,[-3,0,-3,-4,-1,-3,1,-10,3,-3,2,1]);
    poly(g,mint,[-2,0,1,-7,2,-2,1,0]);
    poly(g,lime,[0,0,1,-4,1,0]);g.restore();
  }
}
function splinter(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,coal,[-4,0,-4,-7,1,-16,4,-4,3,1]);
  poly(g,jade,[-3,0,-3,-7,1,-14,1,0]);
  poly(g,mint,[1,-16,4,-4,2,0]);g.restore();
}
X.kind('wingthorn',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=a.end,h=b&&(b.hits[0]||b.blocks[0]),z=v.vu[h?h.id:a.target];
  if(!h&&(!z||z.gone||z.u.veil))return;
  var x=h?h.x:z.x*16+8,y=h?h.y:z.y*16+6,still=v.calmN,small=M.compactCast(v);
  var big=a.big,dt=b?v.gclk-b.at:0,t=v.gclk-a.at,wind=a.times[0],go=big?.72:.55;
  var q=still?.7:sat(t/wind),dx=x-a.x,dy=y-a.y,ang=Math.atan2(dy+6,dx);
  if(!p.L){
    if(t<wind+.9){
      g.save();
      var close=still?0:ramp((dt-.45)/.45);
      g.translate(a.x,a.y);g.scale(1-close*.7,1-close*.48);
      X.KINDS.ulq_wing.draw(g,{sz:big?1.1:.9,dur:wind+.9},still?.58:(t+.04)/(wind+.94),time,v,0,0);
      g.restore();
    }
    if(b&&b.hits.length&&dt<1.35){
      stroke(g,a.x,a.y+6,x,y+6,2*(1-q),6*(1-dt/1.35),coal,mint);
      if(dt<.41&&!small)for(var i=0;i<7;i++){
        var r=i*pi/3.5,l=out(dt/.41),d=17+19*l;
        splinter(g,x+d*cos(r),y+7+d*.55*sin(r)-13*sin(dt*pi/.41),r+l*2,.94*(1-dt/.41));
      }
    }
    return;
  }
  if(big&&dt<go){
    var drop=b?1:still?.6:ramp((q-.55)/.45),k=still?.5:sin(pi*q);
    var hx=a.x+dx*drop+(1-drop)*a.s*17,hy=a.y+(dy+10)*drop-10-10*k;
    var aim=Math.atan2(dy+39,dx+a.s*22);
    thorn(g,hx,hy,aim-a.s*(.32*k+(still?0:.085*sin(48*dt)*(1-dt/go))),(.34+.66*out(q))*(1-ramp((dt-.45)/.27)),.56+.44*k);
    if(!small&&dt<.39){
      place(g,hx,hy,aim,1);
      for(var s=-1;s<=1;s+=2){
        var l0=s*(12+7*sin(t*32));
        stroke(g,-72,0,-53,l0,0,3,mint,lime);
        stroke(g,-53,l0,-42,l0*.65,0,2,mint,lime);
        stroke(g,-42,l0*.65,-19,0,0,3,mint,lime);
      }
      g.restore();
    }
  }
  if(!big){
    var ux=a.x+cos(ang)*11,uy=a.y+sin(ang)*11;
    if(!b){
      oval(g,ux,uy-6,4+7*q,5+9*q,mint);oval(g,ux,uy-6,3+5*q,3+8*q,coal);
    }else if(h&&dt<.44){
      g.save();
      X.KINDS.ulq_cero.draw(g,{x1:(x-8)/16,y1:(y-4)/16,w:10,sd:11,dur:.47},still?.58:(dt+.03)/.47,time,v,ux,uy);
      g.restore();
    }
  }
  if(!b||!b.hits.length)return;
  var d0=dt-go+.24,dur=big?.88:.7;
  if(d0>=0&&d0<dur){
    g.save();
    X.KINDS.ulq_void.draw(g,{go:.24,dur:dur,r:big?41:28},still?.59:d0/dur,time,v,x,y+4);
    g.restore();
  }else if(dt<.32){
    var u=still?.5:out(dt/.32);
    for(var j=0;j<6;j++){
      var ar=j*pi/3+.2;
      stroke(g,x,y,x+cos(ar)*(13+u*19),y+sin(ar)*20,3,9*(1-u),mint,lime);
    }
  }
}});
M.solo.ulquiorra={floor:1,delay:.29,span:.94,
  scene:function(g,p){
    var a=p.loom;if(!a||a.cut||a.end)return;
    stroke(g,a.x-8,a.y+5,a.x+9,a.y+5,4,3,coal,mint);
  },
  draw:function(g,p,t,v){
    var a=p.loom;if(!a||!a.end||!a.end.hits.length||!M.visibleCaster(v,a)||M.compactCast(v))return;
    var z=a.end.hits[0],k=out(t),u=sin(t*pi);
    for(var i=-4;i<=4;i++){
      var r=i*.38;
      splinter(g,z.x+51*sin(r)*k,z.y+5+24*cos(r)*k,r,1.44*u);
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#191825',peat='#45232b',rust='#923c27',clay='#e27233',sun='#ffb660',cream='#fff0b9';
var moss='#164653',leaf='#298b81',dew='#87eee0',white='#f4faff',silk='#94bde0',blue='#344d82',red='#e7453a';
function read(c,ev,i){
  var a=c.pool,b=M.readVolley(c,ev,i,a.net?bind:mud,null,'magic');
  if(!b)return;
  if(a.end)M.wearLinked(c,Object.keys(a.tags),'snare',a.net?reel:reed);
  if(!M.visibleCaster(c.V,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!a.end){
    c.sfx(a.net?'hook':a.big?'shout':'quakeHit');
    return;
  }
  var x=a.cx/16-.5,y=(a.cy-6)/16;
  c.boom(a.net?'whirl':'quakeHit').shake(a.big?.45:.32).stop(a.big?.083:.061);
  if(!c.calm)c.light(x,y,a.big?42:33,a.net?white:a.big?dew:sun,.72,.33);
  if(!a.net)c.fx('crack',{x:x,y:y+.3,r:a.big?35:24,n:8,c:sun,dur:2});
  c.fx('shock',{x:x,y:y+.22,r0:6,r:a.net?(a.big?56:48):a.big?39:28,w:3,c:a.net?white:cream,dur:.45});
  if(!M.compactCast(c.V))c.burst(x,y,a.net?[silk,white,red]:[rust,sun,cream],a.net?7:12,{spd:65,up:56,life:.55,grav:150,size:2});
}
function cast(c){
  var big=!!c.S.wa,net=c.S.wi==='pito';
  D.WI_FXH.con(c);c.dim(c.e.dur+.58).castPose(net?red:clay).sfx(net?'swoosh':'spawn');
  var a=M.bindVolley(c,'pool',big,read);
  a.net=net;a.cx=net?a.x:c.cx*16+8;a.cy=net?a.y:c.cy*16+6;

  if(c.e.fall)a.times=a.times.map(function(t){return t+c.e.fall;});
  if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  M.windup(c,net&&big?'rise':'sink',net?Math.min(c.e.dur,.56):a.times[0],big?4:3);
  if(net&&big)c.sfx('zap');
  for(var j=0;j<2;j++)c.fx(net?'silkcast':'reedfall',{L:j,a:a,dur:c.e.dur+(net?1.32:1.09)});
}
function register(id,base,awake){
  [false,true].forEach(function(b){
    X.reg(D.wiUlt(id,b),{guest:id,tier:b?5:4,own:1,cast:cast,cancel:M.cancelCast,motion:b?awake:base});
  });
}
register('jiraiya','큰 두꺼비가 발을 구르며 땅 누르기','두 목소리로 물살을 휘감아 내리찍기');
register('pito','네 갈래로 줄을 날려 그물 펴기','엇갈린 줄을 차례로 당겨 한 번에 조이기');
function stepOf(w,v,step){
  return {walk:v.calmN?0:step===1?1:step===2?-1:0,k:v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t)),h:v.calmN||!w.hit?0:sin(pi*sat(w.hit.t))};
}

function toad(g,x,y,z,squat,call,arm){
  place(g,x,y,0,z);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,peat,[9,-6,14,-13,20,-12,23,-8,22,-3,17,0,10,-1]);
    poly(g,rust,[10,-6,15,-12,20,-11,22,-8,20,-5,13,-2]);
    poly(g,clay,[15,-11,20,-11,21,-9,18,-9,16,-7]);
    poly(g,sun,[16,-11,20,-11,17,-10]);g.restore();
  }
  place(g,0,-10+4*squat,0,1);
  g.scale(1+squat*.08,1-squat*.15);
  poly(g,peat,[-17,-5,-12,-11,11,-11,17,-6,18,3,12,9,4,11,-8,10,-16,6]);
  poly(g,rust,[-16,-3,-10,-10,10,-10,16,-5,16,3,12,7,4,10,-9,8,-15,5]);
  oval(g,0,3,12,6+call, sun);
  oval(g,0,3+call,10,5+call,cream);
  poly(g,peat,[-18,-3,-14,-11,-5,-13,12,-12,17,-6,17,0,9,2,-10,2,-17,0]);
  poly(g,clay,[-17,-4,-12,-10,-3,-12,12,-11,16,-5,16,-1,9,0,-9,0,-16,-1]);
  poly(g,sun,[-12,-3,-5,-7,3,-8,9,-5,14,-2,4,-3,-7,-2]);
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,peat,[3,-7,5,-14,10,-17,14,-15,16,-9,14,-5,9,-4]);
    poly(g,clay,[4,-8,6,-14,10,-16,14,-14,15,-10,12,-7]);
    poly(g,sun,[4,-8,6,-14,10,-16,13,-14,8,-13]);
    oval(g,9.6,-9.4,4.9,4,ink);
    oval(g,9.4,-9.6,3.8,3.2,'#ffdd57');
    g.fillStyle=ink;g.fillRect(8,-12,1.9,5.5);g.fillRect(1.6,-5,1.5,1.1);
    g.fillStyle=white;g.fillRect(7,-12,1.7,1.5);
    g.fillStyle=rust;g.fillRect(12,-4,2,1);g.fillRect(15,-5,1,2);
    g.restore();
  }
  oval(g,0,.25,10,1+3*call,peat);
  if(call>.2)oval(g,0,1+call,6,1.65*call,red);
  g.restore();
  for(s=-1;s<=1;s+=2){
    var h=arm*s>0?arm*s*6:0;
    g.save();g.scale(s,1);g.translate(0,-h);
    poly(g,peat,[7,-6,14,-9,17,-3,21,0,13,1,8,-1]);
    poly(g,clay,[8,-6,13,-7,16,-3,18,-1,10,-2]);
    poly(g,sun,[9,-6,13,-7,14,-6,10,-5]);
    for(var j=0;j<3;j++){
      oval(g,10+4*j,-1,2.2,1.75,peat);oval(g,10+4*j,-1.6,1.7,1.2,sun);
    }
    g.restore();
  }
  g.restore();
}
function crest(g,x,y,r,t,z){
  place(g,x,y,r,z);
  stroke(g,-19,5,21,-6,16*t,9,moss,dew);
  stroke(g,-14,9,20,-2,13*t,5,leaf,white);
  oval(g,20,-7,2.7,2,white);oval(g,24,-9,1.4,1,dew);g.restore();
}
X.kind('reedfall',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var x=a.cx,y=a.cy+7,n=a.taps.length,b=a.taps[n-1],dt=b?v.gclk-b.at:0;
  var t=v.gclk-a.at,big=a.big,still=v.calmN,small=M.compactCast(v),done=a.end;
  var q=done?1:sat(t/a.times[big?5:0]),thump=b?(still?.6:1-ramp(dt/(done?.34:.14))):0;
  var fade=done?ramp((dt-.38)/.56):0;
  g.save();g.globalAlpha*=1-fade;
  if(!p.L){
    oval(g,x,y,(big?40:31)*(.42+.58*q),4+6*q,'#1810279c');
    if(b&&b.hits.length){
      for(var i=0;i<(small?2:6);i++){
        var r=pi*(i/(small?1:3)+.08),l=19+9*thump+(done?out(dt/.55)*19:0);
        var dx=x+cos(r)*l,dy=y+sin(r)*l*.47;
        stroke(g,x,y,dx,dy,6,5,peat,sun);
        oval(g,dx,dy-6*thump,4,2.4,rust);oval(g,dx,dy-1-6*thump,3.2,1.5,sun);
      }
    }
    g.restore();return;
  }

  var k=still?1:ramp((q-(big?.61:.26))/(big?.39:.74));
  if(big){
    for(var s=-1;s<=1;s+=2){
      var u=still?.5:out(t/.48),cx=a.x+(x+s*27-a.x)*u,cy=a.y-9+(y-a.y-7)*u-19*sin(pi*u);
      if(!done||dt<.39)toad(g,cx,cy,.51*(done?1-ramp(dt/.39):1),0,(s===(n%2?1:-1))?thump:0,0);
      var r0=s*pi*.5+(still?0:7*t);
      crest(g,x+cos(r0)*23,y-8+sin(r0)*11,r0+pi*.5,1,.75+thump*.35);
    }
  }
  if(k>0){
    var lift=still?0:(1-k)*96+fade*23;
    toad(g,x,y-lift,(big?1.73:1.34)*(1-.45*fade),thump,done?thump:.06,still||done?0:(n%2?1:-1)*sin(pi*sat(dt/.12)));
  }else if(!big){
    stroke(g,a.x,a.y,x,y,-34,5,leaf,cream);
  }
  if(b&&b.hits.length&&!small)for(var j=0;j<2;j++){
    var d=j?1:-1;
    stroke(g,x+d*14,y,x+d*(40+6*thump),y-22*thump,-d*14,10*thump,clay,cream);
  }
  g.restore();
}});
function reed(g,a,w,v,front,name,pose,step){
  var m=stepOf(w,v,step),j=M.wrist(a,name,v.calmN?'':pose);
  if(!front){
    toad(g,-5,-7+m.walk+2*m.h,.39,.22*m.h,m.k,0);
    if(a.big)toad(g,4,-8-m.walk,.35,.14,m.h,0);
    return;
  }
  var r=-1+.18*m.walk+1.24*m.k-.55*m.h;
  place(g,j.x,j.y,r,j.z);
  if(m.k)crest(g,9,0,1,1,.35*m.k);
  poly(g,ink,[-5,-1,14,-1.6,15,1.1,-5,1]);
  poly(g,sun,[-5,-.7,13,-1,13,0,-5,.45]);
  poly(g,leaf,[9,0,10,-4,15,-7,13,-2]);poly(g,dew,[10,-1,12,-4,15,-7,13,-3]);
  oval(g,14,0,2.8,2.4,moss);oval(g,14,-.5,1.8,1.5,a.big?dew:clay);
  g.restore();
}
function mud(g,a,w,v,front,name,pose,step){
  var m=stepOf(w,v,step);
  for(var s=-1;s<=1;s+=2){
    place(g,s*4+m.k*3,-1,-s*.23+.25*m.walk-.6*m.k+.43*m.h,1);
    poly(g,peat,[-5,1,-4,-3,-3,-5,0,-3,2,-7,5,-3,5,1]);
    poly(g,rust,[-4,0,-3,-4,0,-2,2,-6,4,-2,3,0]);stroke(g,-4,-2,4,-2,1,2,clay,a.big?dew:sun);
    g.restore();
  }
}
M.solo.jiraiya={floor:1,delay:.018,span:.8,
  scene:function(g,p){
    var a=p.pool;if(!a||a.cut||a.end)return;
    stroke(g,a.x-9,a.y+7,a.x+9,a.y+7,3,4,peat,sun);
  },
  draw:function(g,p,t,v){
    var a=p.pool;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    for(var i=0;i<a.end.push.length;i++){
      var z=a.end.push[i],u=out(t);
      crest(g,z.x+u*z.dx,z.y+u*z.dy,Math.atan2(z.dy,z.dx)+pi*.5,1,.62*sin(pi*t));
    }
  }
};

function shuttle(g,x,y,r,z,k){
  place(g,x,y,r,z);
  poly(g,ink,[-9,0,-3,-4,6,-4,11,0,6,4,-4,4]);
  poly(g,blue,[-8,0,-2,-3,6,-3,9,0,6,3,-4,3]);
  poly(g,red,[-6,0,-1,-2,5,-1,8,0,2,2,-2,2]);
  g.fillStyle=white;g.fillRect(-2,-2,2,4);g.fillRect(1,-2,1.4,4);
  for(var s=-1;s<=1;s+=2){
    place(g,4,0,s*k*.47,1);g.scale(1,s);
    poly(g,ink,[-1,0,2,-4,11,-6,8,-2,8,-4,3,-1]);
    poly(g,white,[0,0,2,-3,10,-5,8,-3,7,-3]);g.restore();
  }
  g.restore();
}
function reel(g,a,w,v,front,name,pose,step){
  var m=stepOf(w,v,step),h=M.wrist(a,name,v.calmN?'':pose);
  if(!front){
    var tail=-12-4*m.walk-6*m.k;
    stroke(g,1,-6,tail,-3+3*m.walk,7*m.h-6,2.4,blue,silk);
    if(a.big)shuttle(g,-6,-5,-2+.22*m.walk+m.h,.55,.74);
    return;
  }
  var x=h.x+9*m.k,y=h.y-2*m.k,r=-.5+.21*m.walk+.52*m.k-.9*m.h;
  if(m.k){
    stroke(g,h.x-6,h.y,x+8,y,-9*m.k,4,blue,white);
    stroke(g,h.x-5,h.y,x+8,y,6*m.k,2,silk,white);
  }
  shuttle(g,x,y,r,h.z*(a.big?.81:.64),.26+.74*m.k);
}
function bind(g,a,w,v,front,name,pose,step){
  var m=stepOf(w,v,step);
  for(var s=-1;s<=1;s+=2){
    var x=6+s*m.walk*2-2*m.h;
    stroke(g,-x,-2+2*s+m.k,x,-2-2*s-m.k,-1+s*m.h*4,2.4,blue,white);
    stroke(g,x,-2-2*s-m.k,8+m.k*5,0,2*s,1.6,blue,white);
  }
}
X.kind('silkcast',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var n=a.taps.length,b=a.taps[n-1],t=v.gclk-a.at,d=b?v.gclk-b.at:0;
  var done=a.end,still=v.calmN,big=a.big,small=M.compactCast(v),x=a.x,y=a.y+5;
  var q=still?.65:out(d/(done?.43:big?.22:.11)),pull=done?1-ramp((d-.15)/.62):1;
  if(!p.L){

    g.save();
    if(done){
      var z=sat(d/(big?1.3:1.1));

      if(z<.22)z+=(big?.06:.07)*(1-z/.22);
      X.KINDS.pito_web.draw(g,{sz:big?70:60},still?Math.max(.54,z):z,time,v,x,y);
    }else{
      var u=still?.7:ramp(t/a.times[0]);
      for(var j=0;j<4;j++){
        var r0=j*pi/2+.45;
        stroke(g,x,y,x+cos(r0)*(16+30*u),y+sin(r0)*(10+15*u),8,3,blue,silk);
      }
    }
    g.restore();return;
  }
  g.save();
  if(big&&t<.62)X.KINDS.pito_sense.draw(g,p,still?.42:t/.62,time,v,x,y-8);

  if(b&&(!done||d<.59)){
    g.globalAlpha*=done?1-ramp(d/.59):.94-.55*q;
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],who=v.vu[h.id];
      if(!who||who.gone||who.u.dead||who.u.veil)continue;
      var ex=who.x*16+8,ey=who.y*16+6,k=(n+i)%2?1:-1;
      stroke(g,x,y-7,ex,ey,k*(2+19*q),done?4:2.4,blue,white);
      if(done||!small)stroke(g,ex-k*9,ey-4,ex+k*9,ey+5,-k*10,4*(1-.54*q),silk,white);
    }
  }
  g.restore();
  var lead=n?a.times[n-1]:0,progress=done?1:still?.75:ramp((t-lead)/(a.times[n]-lead));
  var turn=still?1:done?n:n+progress;
  if(done&&b.hits.length&&!small&&d<.43){
    for(var j=0;j<8;j++){
      var r=j*pi*.25+.13,near=17+q*28,far=25+q*48;
      stroke(g,x+near*cos(r),y+near*.62*sin(r),x+far*cos(r),y+far*.62*sin(r),4,8*(1-q),big?sun:silk,white);
    }
  }
  for(var s=-1;s<=1;s+=2){
    var angle=big?s*(.54+turn*.74):turn*1.37-.8;
    var len=still?28:done?7+pull*((big?33:39)+13*sin(pi*sat(d/.45))):big?23+17*cos(2*pi*progress):19+27*out(t/.26);
    var dx=x+s*len*cos(angle),dy=y-6+s*len*.62*sin(angle);
    stroke(g,x,y-6,dx,dy,s*(big?21:9)*pull,3*pull,silk,white);
    if(pull>0)shuttle(g,dx,dy,angle+(s<0?pi:0),(.75+.26*progress)*pull,progress);
  }
}});
M.solo.pito={floor:1,delay:.024,span:.81,
  scene:function(g,p){
    var a=p.pool;if(!a||a.cut||a.end)return;
    stroke(g,a.x-12,a.y+8,a.x+12,a.y+8,6,3,blue,white);
  },
  draw:function(g,p,t,v){
    var a=p.pool;if(!a||!a.end||!a.end.hits.length||!M.visibleCaster(v,a)||M.compactCast(v))return;
    for(var i=0;i<6;i++){
      var r=i*pi/3+.13,x=a.x+cos(r)*66,y=a.y+5+sin(r)*42;
      stroke(g,x,y,x+sin(r)*24*t,y-cos(r)*16*t,6,6*(1-t),sun,cream);
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#171427',iron='#3c3953',steel='#778da7',silver='#d7f6ff',wine='#921934',red='#ed3434',
    flame='#ff7635',amber='#ffca43',cream='#fff6c5',aqua='#50f5ee',blue='#1887b9';
function read(c,ev,i){
  var a=c.stride,v=c.V,b=M.readVolley(c,ev,i,a.big&&clog,!a.big&&bite);
  if(!b||!a.end)return;

  if(a.big){
    var pile=b.hits.length?b.hits:b.blocks;
    if(pile.length){
      a.sole=0;
      pile.forEach(function(h){a.sole+=((h.x-a.x)*a.dx+(h.y-a.y)*a.dy)/pile.length;});
    }
  }
  var slot=a.big?'snare':'seam',key=a.big?'slow':'mark';
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t==='leap'&&h.dash&&h.id===a.id)a.land={x:h.x*16+8,y:h.y*16+14};
    if(h.t!=='status'||h.s!==key)continue;
    var w=v.vu[h.id],r=w&&w[slot];
    if(!r||r.a!==a||a.linked.indexOf(h.id)>=0)continue;
    r.full=w.u.st[key].t;a.linked.push(h.id);
  }
  M.wearLinked(c,a.linked,slot,gear);
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  var p=b.hits[0];
  c.boom(a.big?'quakeHit':'slam').shake(a.big?.48:.26).stop(a.big?.08:.047);
  if(!v.calmN)c.light((p.x-8)/16,(p.y-6)/16,a.big?54:36,a.big?aqua:amber,.74,.31);
}
function cast(c){
  var big=!!c.S.wa;
  D.WI_FXH.con(c);c.dim(c.e.dur+.51).castPose(big?aqua:amber).sfx('swoosh');
  var a=M.bindVolley(c,'stride',big,read),o=c.e.from||[c.ux,c.uy],z=a.tiles[0];
  a.linked=[];a.dx=z?z[0]-o[0]:a.s;a.dy=z?z[1]-o[1]:0;
  a.s=a.dx||((c.u.face<0)?-1:1);a.r=Math.atan2(a.dy,a.dx);

  a.len=0;a.forks=[];
  a.tiles.forEach(function(t){
    var x=(t[0]-o[0])*16,y=(t[1]-o[1])*16,u=x*a.dx+y*a.dy,h=y*a.dx-x*a.dy;
    if(h)a.forks.push({u:u,h:h});
    else a.len=Math.max(a.len,u);
  });
  a.sole=a.len;
  if(big){
    var n=0,d=0;
    for(var id in c.V.vu){
      var w=c.V.vu[id];
      if(w.gone||w.u.dead||w.u.veil||w.u.side===c.u.side)continue;
      if(a.tiles.some(function(t){return t[0]===w.tx&&t[1]===w.ty;})){
        n++;d+=((w.tx-o[0])*a.dx+(w.ty-o[1])*a.dy)*16;
      }
    }
    if(n)a.sole=d/n;
  }
  if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  M.windup(c,big?'hop':'back',a.times[0],big?6:3);
  if(!c.calm)c.fx('stride',{a:a,L:0,dur:c.e.dur+.97});
  c.fx('stride',{a:a,L:1,dur:c.e.dur+.97});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('skat',big),{guest:'skat',own:1,tier:big?5:4,cast:cast,cancel:M.cancelCast,
    motion:big?'작은 장화를 키워 땅 내리찍기':'개미 떼로 달려들어 표식 남기기'});
});

function ant(g,x,y,r,z,t,open,queen){
  place(g,x,y,r,z);
  for(var s=-1;s<=1;s+=2){
    for(var j=-1;j<=1;j++){
      var k=s*cos(t+j*pi),hip=j*3,foot=j*8+3*k,up=2*Math.max(0,s*sin(t+j*pi));
      var knee=j*6+2*k+s;
      poly(g,s===1?ink:iron,[hip-1,0,knee-1,2-up,foot-1,8-up,foot+2,8-up,foot+.6,6-up,knee+.9,1-up,hip+1,-1]);
      if(queen&&s===1)oval(g,knee,1.4-up,1.1,1.1,amber);
    }
    var bend=s*(.16+.29*open);
    stroke(g,9,-6,15+3*s,-14+2*s+2*sin(t*.5),-4,2.5,ink,steel);
    oval(g,15+3*s,-14+2*s+2*sin(t*.5),1.25,1.25,amber);
    place(g,12,-3,bend,1);g.scale(1,s);
    poly(g,ink,[-2,0,2,4,6,3,8,-1,4,1,0,-2]);
    poly(g,queen?amber:silver,[0,0,2,3,5,2,7,0,4,1]);g.restore();
  }
  oval(g,-11,-2,8.7,6.4,ink);oval(g,-11,-2,7,5,wine);
  poly(g,red,[-18,-3,-15,-6,-10,-7,-5,-4,-7,-1,-14,.5]);
  poly(g,amber,[-16,-6,-13,-7,-10,-3,-12,3,-14,2,-13,-3]);
  oval(g,.5,-2,6,5,ink);oval(g,.5,-2,4.2,3.4,iron);
  oval(g,.5,-2,2.5,2.5,steel);oval(g,.5,-2,1.5,1.5,aqua);
  poly(g,ink,[4,-2,5,-8,10,-10,14,-8,16,-4,12,1,7,1]);
  poly(g,red,[5,-3,6,-7,11,-9,14,-6,9,-5,8,-2]);
  poly(g,cream,[8,-6,14,-6,12,-3,10,-3]);
  g.fillStyle=silver;g.fillRect(-10,-6,3,1.4);
  if(queen){

    place(g,0,-6,-.23*open,1);
    poly(g,ink,[-8,1,-10,-5,-8,-8,-4,-5,2,-5,6,-8,7,-3,4,1]);
    poly(g,red,[-7,0,-9,-6,-4,-3,2,-3,5,-6,4,-1]);
    poly(g,amber,[-6,-1,-7,-3,0,-2,4,-4,2,0]);
    g.restore();
  }
  g.restore();
}

function boot(g,load,small){
  place(g,-9,-17,-.07+.16*load,1);g.scale(1,1-.34*load);
  poly(g,ink,[-12,2,-13,-22,-17,-28,-15,-37,-9,-40,11,-40,17,-34,15,-24,10,-21,12,2]);
  poly(g,iron,[-10,1,-11,-25,-14,-30,-11,-38,10,-38,14,-32,8,-17,10,0]);
  poly(g,steel,[-11,-6,-10,-29,-4,-30,-5,-5]);
  poly(g,silver,[-9,-7,-9,-30,-7,-30,-7,-6]);
  poly(g,wine,[-5,-1,-4,-24,12,-27,9,-13,11,-5,4,1]);
  poly(g,red,[-3,-5,-2,-25,12,-29,8,-14,0,-9]);
  poly(g,flame,[8,-23,13,-29,9,-16,3,-11]);
  poly(g,ink,[-17,-26,-17,-35,-11,-40,12,-40,17,-36,16,-28,8,-23,-8,-22]);
  poly(g,red,[-15,-28,-15,-34,-10,-38,11,-38,15,-35,14,-30,6,-25,-6,-24]);
  poly(g,flame,[-15,-34,-11,-38,12,-38,15,-35,-9,-35,-13,-31]);
  poly(g,wine,[-15,-27,-7,-29,15,-33,14,-30,4,-25,-8,-24]);
  poly(g,ink,[-9,-31,9,-33,8,-28,-8,-26]);
  poly(g,aqua,[-7,-30,7,-32,6,-29,-7,-27]);
  if(!small)for(var i=0;i<3;i++){
    var y=-20+i*4;
    poly(g,ink,[0,y,7,y-3,6,y-1,0,y+2]);
  }
  g.restore();
  poly(g,ink,[-28,-2,-28,-13,-22,-19,-23,-24,-12,-28,2,-24,10,-18,24,-16,30,-12,32,-4,31,0,23,4,3,4,-2,1,-7,1,-9,4,-24,4]);
  poly(g,iron,[-26,-3,-26,-13,-20,-18,-20,-22,-12,-26,3,-21,11,-16,25,-13,29,-10,30,-5,22,1,3,0,-5,-3,-11,1,-23,1]);
  poly(g,wine,[-25,-10,-21,-21,-13,-26,1,-21,11,-16,24,-14,28,-12,22,-6,-2,-5,-11,-11]);
  poly(g,red,[-24,-11,-21,-21,-12,-25,3,-20,13,-15,22,-14,17,-8,2,-7,-7,-14,-18,-12]);
  poly(g,flame,[-23,-18,-21,-22,-13,-26,3,-21,-11,-21]);
  poly(g,steel,[10,-7,15,-15,24,-15,29,-12,30,-7,21,-5]);
  poly(g,silver,[12,-8,16,-15,25,-14,28,-12,18,-12]);
  poly(g,ink,[-4,-22,4,-20,12,-15,6,-11,0,-15]);
  for(var j=0;j<3;j++){
    var u=j*4;
    poly(g,j===2?amber:silver,[-4+u,-17+u*.5,1+u,-22+u*.5,3+u,-20+u*.5,-2+u,-15+u*.5]);
  }
  poly(g,ink,[-27,-8,-7,-8,1,-7,22,-7,31,-10,31,-2,23,1,4,1,-5,-2,-12,1,-27,-1]);
  poly(g,flame,[-26,-6,-6,-6,3,-5,23,-5,30,-8,29,-5,23,-2,5,-2,-7,-4,-26,-3]);
  for(var k=0;k<6;k++){
    var x=k<2?-25+k*8:1+(k-2)*7;
    poly(g,steel,[x,0,x+6,0,x+5,2,x+1,2]);
  }
  oval(g,-13,-15,9,9,ink);oval(g,-13,-15,7,7,steel);
  oval(g,-13,-15,5.7,5.7,iron);oval(g,-13,-15,4,4,blue);
  oval(g,-13,-15,2.4+load,2.4+load,aqua);
  g.fillStyle=cream;g.fillRect(-15,-17,3,2);
}

function swarm(g,a,q,t,u,small){
  var d=a.sole,run=a.big?sat(q/.69):q,k=ramp(run),h=sin(run*pi),n=small?3:8;
  var recede=1-ramp((u-.29)/.34),gone=a.big?ramp((q-.52)/.34):ramp((u-.11)/.38);
  for(var i=0;i<n;i++){
    var side=i%2?1:-1,f=sat((run-.057*i)*1.31+.39*u);
    if(!f)continue;
    var j=i>>1,x=(d-5-j*6)*f,y=side*(4+2*j+3*sin(8*f+2*j)+9*gone);
    if(!small)stroke(g,x-18,y+3*side,x,y,5*side,2.6,red,amber);
    ant(g,x,y,.15*side,.25*recede,t*40+i,0,false);
  }
  for(var m=0;m<a.forks.length;m++){
    var z=a.forks[m],b=out((run-.39)*1.67),l=z.h*b;
    if(b)ant(g,z.u*k,l,Math.sign(l)*b*1.43,.41*recede,t*39,b,false);
  }
  if(gone<1){
    var lift=2+7*h+2*cos(t*28),size=(.5+.54*out(run*3)+.22*h)*(1-gone);
    stroke(g,d*k-44,-lift+4,d*k-13,-lift,6,6*size,wine,amber);
    ant(g,d*k-3,-lift,-.28*h+.23*gone,size,t*35,.25+.75*h,true);
  }
}

function stomp(g,v,a,x,y,q,u,small,front){
  if(q<.45)return;
  var up=out((q-.45)/.33),drop=sat((q-.77)/.23),spring=ramp((u-.13)/.45);
  var room=Math.max(35,y-v.cam.y-5),z=Math.min(1.26,room/63);
  var h=Math.min(48,room*.58)*up*(1-drop*drop),k=out((q-.46)/.45);
  var press=(a.end?.74:0)*(1-ramp(u/.16)),b=sin(pi*spring);
  var size=Math.min(z*k,(room-h)/60)*(1-.91*spring);
  place(g,x,y,0,1);g.scale(a.s,1);
  if(!front){
    g.globalAlpha*=.62*k*(1-ramp((u-.14)/.42));
    oval(g,0,0,32*z*k,9*z*k,ink);
    g.restore();return;
  }
  g.globalAlpha*=1-ramp((u-.46)/.16);
  if(drop>0&&u<.09&&!small){
    for(var j=-2;j<=2;j++){
      var d=j*10;
      stroke(g,d-4,-h-58+Math.abs(d),d,-h-2,2,4*(1-u/.09),red,cream);
    }
  }
  g.translate(-8*(1-k)-7*spring,-h-3*size-12*b);
  g.rotate(-.42*(1-drop)-.21*b);g.scale(size*(1+.13*press),size);
  boot(g,press,small);
  g.restore();
}

function soil(g,x,y,u,small){
  var k=out(u/.22),fade=1-ramp((u-.31)/.49),n=small?6:11;
  place(g,x,y,0,1);g.globalAlpha*=fade;
  for(var j=0;j<n;j++){
    var r=pi*(.11+2*j/n),dx=cos(r),dy=sin(r)*.54,l=(32+j%3*8)*k;
    place(g,dx*10,dy*10,Math.atan2(dy,dx),1);g.scale(Math.hypot(dx,dy),1);
    poly(g,ink,[0,-4,l*.62,-1,l*.58,2,l,1,l*.52,5,l*.53,2,0,4]);
    poly(g,flame,[0,-1,l*.57,0,l*.56,3,l,1,l*.52,4,l*.53,2,0,2]);
    if(!small)poly(g,cream,[0,0,l*.57,1,0,1]);
    g.restore();
  }
  g.restore();
}
function rocks(g,x,y,u,n){
  var t=sat(u/.59),k=out(t);
  for(var i=0;i<n;i++){
    var s=i%2?1:-1,h=(26+i%3*13)*4*t*(1-t),r=18+(19+i%5*6)*k;
    place(g,x+s*r,y-h+4*sin(i*3),s*(6*t+i),(.65+.25*(i%3))*(1-t*t));
    poly(g,ink,[-5,-1,-2,-5,4,-3,5,2,0,4,-4,3]);
    poly(g,iron,[-4,-1,-2,-4,3,-2,4,2,0,3]);
    poly(g,amber,[-4,-1,-2,-4,3,-2,0,0]);g.restore();
  }
}

function impact(g,a,u,small){
  var b=a.end,k=out(u/.19),i,h,s;
  if(u<.39)for(i=0;i<b.push.length;i++){
    h=b.push[i];
    stroke(g,h.x,h.y,h.x+h.dx*k,h.y+h.dy*k,-5,6*(1-u/.39),a.big?blue:red,a.big?aqua:amber);
  }
  if(u>.24)return;
  for(i=0;i<b.hits.length;i++){
    h=b.hits[i];
    place(g,h.x,h.y,a.r,(a.big?1.19:1)*(1-ramp((u-.034)/.2)));
    for(s=-1;s<=1;s+=2){
      place(g,0,s*(3+9*(1-k)),0,1);g.scale(1,s);
      poly(g,wine,[-9,-4,-5,4,3,6,11,-6,1,1]);
      poly(g,amber,[-8,-4,-4,3,3,4,11,-6,1,1]);
      poly(g,cream,[-6,-2,0,3,8,-3,1,1]);
      if(!small)stroke(g,-4,3,-10,11,-3,4,flame,amber);
      g.restore();
    }
    g.restore();
  }
  for(i=0;i<b.blocks.length;i++){
    h=b.blocks[i];stroke(g,h.x-7,h.y-6,h.x+5,h.y+7,-9,6*(1-u/.24),blue,silver);
  }
}
X.kind('stride',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||!a.len)return;
  var still=v.calmN,small=M.compactCast(v),b=a.end,t=v.gclk-a.at;
  var u=b?Math.max(0,v.gclk-b.at):0;
  if(u>.81)return;
  var q=b?1:sat(t/a.times[0]),x=a.x+a.sole*a.dx,y=a.y+8+a.sole*a.dy;
  if(still){
    if(!p.L||u>.58)return;
    if(a.big)stomp(g,v,a,x,y,1,.17,true,true);
    else ant(g,x,y-8,a.r,.76,0,.3,true);
    return;
  }
  if(!p.L){
    place(g,a.x,a.y+7,a.r,1);
    var k=ramp(a.big?q/.69:q),d=a.len*k;
    g.globalAlpha*=1-ramp(u/.38);
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,0,d,0,s*(12+9*k),7,wine,flame);
      stroke(g,d*.15,s,d,s,s*(13+8*k),2,amber,cream);
    }
    g.restore();
    if(a.big){
      stomp(g,v,a,x,y,q,u,small,false);
      if(b&&b.hits.length)soil(g,x,y,u,small);
    }
    return;
  }
  if(u<.63){
    place(g,a.x,a.y+4,a.r,1);
    if(a.dx<0)g.scale(1,-1);
    swarm(g,a,q,t,u,small);
    g.restore();
    if(a.big)stomp(g,v,a,x,y,q,u,small,true);
  }
  if(b){
    if(a.big&&b.hits.length&&u<.59)rocks(g,x,y,u,small?4:10);
    impact(g,a,u,small);
  }
}});
M.solo.skat={floor:1,delay:.065,span:.78,
  scene:function(g,p){
    var a=p.stride,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    place(g,p.x,p.y+5,a.r,1);
    for(var s=-1;s<=1;s+=2)stroke(g,-17,s*(9+4*p.h),7,s*2,s*6,4,red,amber);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.stride;
    if(!a||!a.end||!a.land||!M.visibleCaster(v,a)||M.compactCast(v))return;

    var x=a.x+a.sole*a.dx,y=a.y+8+a.sole*a.dy;
    for(var j=0;j<6;j++){
      var k=sat((t-j*.045)*1.35),s=j%2?-1:1,h=sin(k*pi),d=s*(16+j*4)*h;
      if(!h)continue;
      var u=x+(a.land.x-x)*k-a.dy*d-10*a.dx*h;
      var l=y+(a.land.y-y)*k+a.dx*d-10*a.dy*h;
      ant(g,u,l,a.r+s*(2.6*k-1),.35*h,k*24+j,0,false);
    }
  }
};
function movement(w,v,step){
  if(v.calmN)return {walk:0,atk:0,hurt:0};
  return {walk:step?(step===1?1:-1)*sin(pi*sat(w.t)):0,
    atk:w.lunge?sin(pi*sat(w.lunge.t)):0,hurt:w.hit?sin(pi*sat(w.hit.t)):0};
}

function bite(g,a,w,v,front,name,pose,step){
  var m=movement(w,v,step),r=v.calmN?1:sat(w.u.st.mark.t/w.seam.full);
  place(g,-4+m.walk-m.hurt,-6+m.atk+m.hurt,.4+.39*m.walk-.55*m.atk,.86+.14*m.hurt);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*(.42-.59*m.hurt),1);g.scale(1,s);
    poly(g,ink,[0,1,2,3,5,0,2,1,0,-1]);poly(g,amber,[0,1,2,2,4,1,1,1]);g.restore();
  }
  oval(g,-2,0,3.4,3.1,ink);oval(g,-2,0,2.4,2.2,red);
  g.fillStyle=cream;g.fillRect(-3.4,-1,1.1+2*r,1.35);g.restore();
}

function clog(g,a,w,v,front,name,pose,step){
  var m=movement(w,v,step),r=v.calmN?1:sat(w.u.st.slow.t/w.snare.full);
  place(g,-m.atk+m.walk,-1-.7*m.hurt,.25*m.walk-.15*m.atk,1);
  poly(g,ink,[-7,0,-5,-3,2,-3,5,-1,6,2,-5,2]);
  poly(g,steel,[-6,0,-4,-2,2,-2,4,0,1,1,-4,1]);
  poly(g,blue,[-5,0,4,-1,4,1,-5,1]);
  g.fillStyle=aqua;g.fillRect(-4,-1,2+5*r,1);
  place(g,-5,0,.42*m.walk+.81*m.hurt,1);
  poly(g,ink,[-4,2,-3,-1,0,-2,1,2]);poly(g,silver,[-3,1,-2,-1,0,-1,0,1]);g.restore();g.restore();
}

function gear(g,a,w,v,front,name,pose,step){
  var m=movement(w,v,step),k=m.atk,h=M.wrist(a,name,v.calmN?'':pose),s;
  var r=k?Math.atan2(w.lunge.dy,w.lunge.dx*(w.u.face<0?-1:1)):0;
  if(!front){
    if(k)stroke(g,-4,0,h.x+cos(r)*12*k,h.y+sin(r)*12*k,11,5*k,a.big?blue:red,a.big?aqua:amber);
    return;
  }
  if(a.big)for(s=-1;s<=1;s+=2){
    place(g,s*(2.7+m.walk)+1.5*k,-1-1.5*Math.max(0,m.walk*s),s*.24*m.walk-.22*k,.72);
    poly(g,ink,[-3,1,-3,-4,1,-4,2,-1,5,0,4,2,-2,2]);
    poly(g,red,[-2,0,-2,-3,0,-3,1,0,4,1,-1,1]);
    g.fillStyle=aqua;g.fillRect(-2,0,3,1);g.restore();
  }
  place(g,h.x-m.hurt,h.y+.83*m.walk+m.hurt,h.angle+r-.2+.4*m.walk-.63*m.hurt,h.z);
  poly(g,ink,[-4,1,-4,-2,0,-4,4,-2,4,2,0,3,-3,3]);
  poly(g,red,[-3,1,-3,-1,0,-3,3,-2,2,1,-1,2]);
  if(a.big){
    var l=k*7;
    poly(g,iron,[1,-2,l+4,-2,l+4,2,1,2]);g.fillStyle=silver;g.fillRect(2,-1,l+2,1);
    place(g,l+4,0,.28*k,1+.36*k);
    poly(g,ink,[-3,-3,0,-4,4,-3,5,2,1,4,-3,3]);
    poly(g,red,[-2,-2,0,-3,3,-2,4,2,0,3,-2,2]);
    poly(g,steel,[1,-3,4,-2,4,2,2,3,1,0]);
    g.fillStyle=aqua;g.fillRect(-1,-2,1,4);g.restore();
  }else for(s=-1;s<=1;s+=2){
    place(g,1,s,s*(.46-.68*k+.18*m.walk),1);g.scale(1,s);
    poly(g,ink,[0,0,3,3,7+4*k,3,10+4*k,-2,5,1,0,-2]);
    poly(g,amber,[1,0,3,2,7+4*k,2,9+4*k,-1,5,1]);g.restore();
  }
  oval(g,0,-.5,1.4,1.4,a.big?aqua:cream);g.restore();
}
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#2e1026',wine='#891032',red='#df261c',flame='#ff671b',gold='#ffc23a',hot='#fff3a0',white='#fffde5';
function read(c,ev,i){
  var a=c.wickowl,v=c.V,e=ev[i],b=M.readVolley(c,ev,i,cuff,null,'magic');
  if(!b)return;
  b.loss=[];
  if(e.last){
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
      if(h.t==='gauge'&&h.by===a.id&&h.v<0&&!w.u.veil)b.loss.push({id:h.id,x:w.x*16+8,y:w.y*16+6,n:-h.v});
      if(h.t==='status'&&h.s==='slow'&&w.snare&&w.snare.a===a){
        w.snare.full=w.u.st.slow.t;a.slow.push(h.id);
      }
    }
    M.wearLinked(c,a.slow,'snare',wand);
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!a.end){c.sfx('fire').shake(a.big?.09:.21);return;}
  c.boom('fireRoar').shake(a.big?.44:.29).stop(a.big?.083:.056);
  if(!c.calm&&!M.compactCast(v))c.light(a.x/16-.5,a.y/16-1,52,gold,.85,.53).flash(hot,a.big?.095:.05);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('dumbledore',big),{guest:'dumbledore',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'불새가 날개를 다섯 번 펴고 솟아오르기':'지팡이에서 불새를 날려 두 번 불붙이기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.5).castPose(gold).sfx('swoosh');
      var a=M.bindVolley(c,'wickowl',big,read),pt=M.diamondCenter(c,c.tiles);
      a.x=pt.x;a.y=pt.y;a.slow=[];a.strength=c.u._wiS===c.id&&c.u._wiK||1;
      a.times=a.times.map(function(t){return t+c.e.fall;});
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,big?'rise':'back',big?c.e.dur:a.times[0],big?4:3);
      a.pose=c.windup;
      for(var j=0;j<2;j++)c.fx('wickowl',{L:j,a:a,dur:c.e.dur+.89});
    }
  });
});
function quill(g,k){
  poly(g,ink,[-1,0,4,-4,10,-3,18,-6,15,-1,9,3,6,1,6,3,2,3]);
  poly(g,k?gold:red,[1,0,5,-3,8,-2,16,-5,14,-1,9,2,4,0]);
  poly(g,k?white:hot,[0,0,7,-1,14,-3,8,0]);
}
function cuff(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,push=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  g.globalAlpha*=ramp(w.u.st.slow.t*5/w.snare.full);
  stroke(g,-5,-1,5,-1,2+walk,3,ink,gold);
  place(g,-1-walk,1-hit,.19*walk+.79*hit-.24*push,.68+.21*push);
  g.scale(-1,1);quill(g,a.big);g.restore();
}

function lamp(g,k){
  poly(g,ink,[-6,0,-7,-7,-4,-5,0,-15,4,-5,7,-7,6,0,0,5]);
  poly(g,gold,[-5,0,-6,-5,-3,-3,0,-12,3,-3,6,-5,5,0,0,3]);
  poly(g,red,[-4,-1,0,-8,4,-1,0,2]);
  place(g,0,-1,0,k);
  poly(g,flame,[-4,0,-6,-9,-3,-6,0,-18,1,-9,5,-13,4,-3,0,1]);
  poly(g,hot,[-3,-1,0,-11,0,-6,2,-7,3,-2,0,1]);
  oval(g,0,-2,1.6,2.6,white);g.restore();
}
function staff(g,angle,k,big){
  place(g,0,0,angle,1);
  poly(g,ink,[-8,-2,13,-2,17,-4,17,4,13,2,-8,2]);
  poly(g,big?hot:gold,[-7,-1,14,-1,16,-3,16,2,13,1,-7,1]);
  place(g,16,0,-angle,1);lamp(g,k);g.restore();g.restore();
}
function wand(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var h=M.wrist(a,name,v.calmN?'':pose),walk=v.calmN?0:step===1?1:step===2?-1:0;
  var f=!v.calmN&&w.lunge?sat(w.lunge.t):0,push=sin(pi*f),hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var aim=f?Math.atan2(w.lunge.dy,Math.abs(w.lunge.dx)):0;
  place(g,h.x+push*2-hit,h.y-.65*walk+hit,0,.54*h.z);
  staff(g,(-1+h.angle+.18*walk)*(1-push)+push*aim-.65*hit,.5+push*.86,a.big);
  g.restore();
}

function flight(g,fl,t,small){
  var i;
  for(i=-1;i<=1;i++){
    var x=-51+Math.abs(i)*7,y=9*i+4*sin(t*12+i);
    stroke(g,-9,0,x,y,6*i-fl*6,4,red,gold);
    place(g,x+2,y,.18*i+.2*fl,.7);g.scale(-1,1);quill(g,!i);g.restore();
  }
  place(g,3,-3,.19,1);g.scale(-.76,1);wing(g,fl*.75,small,true);g.restore();
  poly(g,ink,[18,-1,1,5,-19,1,-9,-6,10,-8,11,-13,16,-11,21,-6]);
  poly(g,red,[18,-2,1,4,-16,1,-7,-5,13,-7,13,-11,17,-9,20,-5]);
  poly(g,gold,[18,-1,6,3,-11,1,7,0,12,-3]);
  poly(g,gold,[13,-8,5,-16,11,-13,10,-17,18,-10]);
  oval(g,15,-7,4.9,4.8,red);oval(g,16,-8,1.5,1.3,ink);
  poly(g,hot,[18,-8,24,-7,24,-2,21,-5,18,-4]);
  place(g,2,-2,0,1);g.scale(-1,1);wing(g,fl,small,false);g.restore();
}

function wing(g,fl,small,far){
  place(g,0,0,-.68*fl,1);
  var dy=-6*fl;
  poly(g,ink,[0,2,3,-7,14,-11,30,-10+dy,38,-14+dy,32,0+dy,21,6,8,7]);
  poly(g,far?wine:red,[1,1,5,-6,14,-10,30,-9+dy,36,-12+dy,29,dy,20,5,9,6]);
  poly(g,gold,[0,0,5,-7,15,-11,35,-11+dy,16,-8,7,-4]);
  for(var i=small?1:0;i<5;i++){
    place(g,9+2*i,4-2*i,-.48*fl+.49-.14*i,1);
    g.scale(1+.095*i,.96);quill(g,i===4);g.restore();
  }
  poly(g,far?wine:flame,[0,1,5,-6,14,-8,22,-6,16,-4,20,-2,12,-2,15,1,9,1,12,4,6,4]);
  poly(g,hot,[0,0,6,-6,15,-8,8,-4,11,-4,6,-1]);g.restore();
}
function crown(g,f,k,small){
  for(var s=-1;s<=1;s+=2){
    place(g,s*3,-1,0,1);g.scale(s,1);
    wing(g,f,small,false);g.restore();
  }
  place(g,0,0,0,1.14);lamp(g,.67+k*.42);g.restore();
  poly(g,ink,[-7,1,0,3,7,1,4,8,0,14,-4,8]);
  poly(g,gold,[-5,3,0,5,5,3,0,12]);poly(g,red,[-3,5,3,5,0,10]);
}

function ground(g,a,b,t,age,k,small){
  var f=a.end?ramp(age/.81):0,q=b?1:out(t/a.times[0]),n=small?8:14;
  g.save();g.globalAlpha*=1-f;
  for(var i=0;i<a.tiles.length;i++){
    var z=a.tiles[i],x=z[0]*16+8,y=z[1]*16+12;
    oval(g,x,y,3+q*3,1.3+2*k,ink);
    poly(g,b?flame:gold,[x-5,y,x,y-2-4*k,x+5,y,x,y+1]);
  }
  var r=b?31+6*k:8+23*q;
  place(g,a.x,a.y+6,0,1);
  g.lineWidth=2;g.strokeStyle=b?flame:gold;g.beginPath();g.ellipse(0,0,r,r*.57,0,0,pi*2);g.stroke();
  for(i=0;i<n;i++){
    var d=i*2*pi/n+t*1.9,h=(6+3*sin(t*20+i*4)+11*k)*q;
    place(g,r*cos(d),r*.57*sin(d),.28*sin(d),1);
    poly(g,red,[-5,1,-6,-h*.72,-3,-h*.46,2,-h,5,-h*.3,3,1]);
    poly(g,gold,[-3,0,-3,-h*.38,0,-h*.22,2,-h*.8,3,0]);g.restore();
  }
  g.restore();
  if(a.end&&age<.5)for(i=0;i<b.push.length;i++){
    var u=b.push[i],l=out(age/.21);
    stroke(g,u.x,u.y,u.x+u.dx*l,u.y+u.dy*l,3,7*(1-age*2),red,hot);
  }
  g.restore();
}
function strike(g,b,k,age,big,small){
  for(var i=0;i<b.hits.length&&k>0;i++){
    var h=b.hits[i],s=i%2?1:-1;
    place(g,h.x,h.y,-.31*s,(big?1.15:.88)*k);
    poly(g,red,[-17,-6,-7,-4,-6,-19,1,-12,7,-26,7,-8,15,-12,7,4,-2,10,-10,3]);
    poly(g,gold,[-11,-4,-4,-1,-3,-13,1,-4,4,-19,5,-2,10,-6,3,6,-4,6]);
    poly(g,white,[-5,2,-1,-1,1,-10,2,0,7,-1,1,5]);g.restore();
  }
  for(i=0;i<b.blocks.length&&age<.17;i++){
    var p=b.blocks[i];stroke(g,p.x-7,p.y-8,p.x-7,p.y+9,-7,5,wine,hot);
  }
  var f=sat(age/.54);
  if(!small&&f<1)for(i=0;i<b.loss.length;i++){
    var m=b.loss[i],n=Math.ceil(m.n/10);
    for(var j=0;j<n;j++){
      var x=m.x+(j-(n-1)*.5)*14*out(f),y=m.y+20*f-(j%2?18:13)*sin(pi*f);
      place(g,x,y,pi*.53+f*1.8,(1-f*f)*(.24+.27*sat(m.n/10-j)));quill(g,true);g.restore();
    }
  }
}
X.kind('wickowl',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),t=still?.37:v.gclk-a.at,n=a.taps.length,b=a.taps[n-1];
  var age=b?(still?.066:v.gclk-b.at):0,k=b?1-ramp(age/(a.end?.38:a.big?.18:.29)):0;
  if(!p.L){ground(g,a,b,t,age,k,small);return;}
  var s=a.s,q=b?1:sat(t/a.times[0]),away=a.end&&!still?sat(age/.62):0;
  var pose=w.skp===a.pose&&a.pose,hx=w.x*16+8+(pose?pose.ox:0)+s*7,hy=w.y*16+4+(pose?pose.oy:0);
  if(!a.end&&(a.big||!b)){
    place(g,hx,hy,0,.93);g.scale(s,1);
    staff(g,-1.32+q*(a.big?.51:.92)+.24*k,(.63+.27*q+.26*k)*a.strength,a.big);
    g.restore();
  }
  var roof=v.cam.y+31,y=Math.max(roof,a.y-40),x=a.x;
  if(a.big){
    y+=13*k+7*(1-q)-45*away*away;
    var phase=still?.39:a.end?away:n?sat(age/(a.times[n]-a.times[n-1])):q;
    var fl=still?.32:a.end?-.35+sin(pi*phase):.12-.53*cos(pi*2*phase);
    place(g,x,y,0,(.18+.97*out(q))*(1+away*.18));
    g.globalAlpha*=1-ramp((away-.42)/.58);
    crown(g,fl,k,small);g.restore();
  }else{
    var u=ramp(q);
    x=hx+(a.x-hx)*u+s*(10-17*u+24*away);
    y=hy+(y-hy)*u-11-6*sin(pi*q)+17*k+13*u-32*away*away;
    place(g,x,y,s*(.28-.77*(1-q)-.87*away),.25+.69*out(q));
    g.scale(s,1);g.globalAlpha*=1-ramp((away-.32)/.68);
    flight(g,still?.46:.66*sin(t*12)-.35*k,t,small);g.restore();
  }
  if(b&&!still)strike(g,b,k,age,a.big,small);
}});
M.solo.dumbledore={floor:1,delay:.02,span:.76,
  scene:function(g,p){
    var a=p.wickowl,w=a&&a.source;
    if(!w||a.cut||w.u.dead||w.u.veil||w.gone||a.end)return;
    for(var i=0;i<a.times.length-a.taps.length;i++){
      place(g,p.x+(i-2)*5,p.y+7,pi*.5,.29);quill(g,i===0);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.wickowl;if(!a||!a.end||!M.visibleCaster(v,a))return;

    for(var i=0;i<10;i++){
      var q=sat(1.4*t-.04*i),r=pi*i/5+q*.64;
      var x=a.x+cos(r)*(10+24*out(q)),y=a.y+sin(r)*23-22+31*q;
      place(g,x,y,r+1.2+q*1.3,.95*(1-q*q));quill(g,i%3===0);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,poly=P.poly,oval=P.oval,stroke=P.stroke,place=P.place;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#100e20',plum='#302144',steel='#514584',iris='#9987df',fog='#d8d5ff',ice='#f8ffff';
var amber='#ffb341',lime='#fff492',wine='#7d1b43',rose='#fa4875',scale='#7e517e',sand='#ffebc3';
function read(c,ev,i){
  var a=c.ford,b=M.readVolley(c,ev,i,a.venom?knot:drag,null,'magic');
  if(!b)return;
  if(a.end)M.wearLinked(c,Object.keys(a.tags),'snare',a.venom?sleeve:arm);
  if(!M.visibleCaster(c.V,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!a.end){c.sfx(a.venom?'slash':a.taps.length===1?'shieldSlam':'swoosh');return;}
  c.boom(a.venom?a.big?'sau_roar':'swoosh':a.big?'quakeHit':'dark').shake(a.big?.45:.29).stop(a.big?.08:.055);
  var x=a.cx/16-.5,y=(a.cy-6)/16;
  if(!c.calm)c.light(x,y,a.big?43:33,a.venom?sand:iris,.69,.36);
  if(!a.venom){
    if(a.big)c.fx('crack',{x:x,y:y+.3,r:44,n:8,c:amber,dur:2.2});
    c.fx('shock',{x:x,y:y,r0:3,r:a.big?56:36,c:iris,c2:ink,w:3,dur:.56});
  }
  if(!M.compactCast(c.V))c.burst(x,y,a.venom?[plum,fog,rose]:[ink,iris,ice],a.big?11:7,{spd:68,up:36,life:.53,size:2,grav:154});
}
function cast(c){
  var big=!!c.S.wa,venom=c.S.wi==='orochimaru';
  D.WI_FXH.con(c);c.dim(c.e.dur+.78).castPose(venom?fog:iris).sfx(venom?'curse':'dark');
  var a=M.bindVolley(c,'ford',big,read),last=a.tiles[a.tiles.length-1];
  a.venom=venom;
  a.cx=(venom&&last?last[0]:c.cx)*16+8;a.cy=(venom&&last?last[1]:c.cy)*16+6;
  if(venom){
    a.ang=Math.atan2(a.cy-a.y,a.cx-a.x);a.len=Math.hypot(a.cx-a.x,a.cy-a.y);
  }
  if(c.e.fall)a.times=a.times.map(function(t){return t+c.e.fall;});
  if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  M.windup(c,venom?'back':'sink',a.times[0],big?4:3);
  for(var j=0;j<2;j++)c.fx(venom?'adderrun':'shadebank',{L:j,a:a,dur:c.e.dur+(venom?1.06:1.22)});
}
function register(id,base,awake){
  [false,true].forEach(function(b){
    X.reg(D.wiUlt(id,b),{guest:id,tier:b?5:4,own:1,cast:cast,cancel:M.cancelCast,motion:b?awake:base});
  });
}
register('megumi','흰 개와 검은 개가 엇갈려 물기','연못에서 솟은 거인이 칼을 돌려 내리치기');
register('orochimaru','뱀이 물고 늘어지며 길 열기','끝 칸에서 여덟 목을 펴고 송곳니 거두기');
function gait(w,v,step){
  return {step:v.calmN?0:step===1?1:step===2?-1:0,kick:v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t)),hit:v.calmN||!w.hit?0:sin(pi*sat(w.hit.t))};
}

function hound(g,light,paw,jaw){
  var c=light?ice:plum,h=light?'#b8caea':steel,r=light?ink:iris;
  stroke(g,-8,0,-27,-7,-7+4*paw,6,r,c);
  for(var j=-1;j<2;j+=2){
    var x=j*8,toe=8*paw*j;
    poly(g,r,[x-4,0,x+3,-1,x+toe+2,7,x+toe+4,9,x+toe-2,9,x-3,4]);
    poly(g,h,[x-3,0,x+1,-1,x+toe+1,7,x+toe-1,8,x-3,3]);
  }
  poly(g,r,[-13,2,-11,-5,-1,-6,5,-10,10,-8,9,-16,15,-11,18,-7,23,-6,21,-2,14,-2,9,3,7,1,2,4,-6,2]);
  poly(g,c,[-12,1,-10,-4,0,-5,6,-9,12,-7,11,-13,16,-9,17,-6,22,-5,20,-3,14,-3,9,1,7,0,2,3,-6,1]);
  poly(g,h,[-11,1,-5,-2,1,-1,8,-6,5,-2,10,-4,7,0,2,3,-5,1]);
  poly(g,light?steel:iris,[3,-6,7,-13,9,-7]);
  place(g,14,-3,.55*jaw,1);
  poly(g,r,[-2,1,8,0,5,3,0,3]);poly(g,rose,[0,1,7,0,2,2]);g.restore();
  poly(g,ice,[18,-3,20,-3,19,-.3]);
  g.fillStyle=ink;g.fillRect(20,-6,3,2);g.fillRect(13,-8,4,2);
  g.fillStyle=light?'#28a4d2':amber;g.fillRect(14,-8,2,1.5);
}
function edge(g,len){
  poly(g,ink,[-4,-5,13,-5,20,-8,len-7,-4,len,0,len-6,4,15,5,10,3,-4,3]);
  poly(g,fog,[10,-3,20,-6,len-8,-3,len-1,0,len-7,3,15,4]);
  poly(g,steel,[11,-2,22,-5,len-9,-2,len-4,0,19,1]);
  poly(g,ice,[11,0,len-1,0,len-7,3,15,4]);
  poly(g,amber,[8,-6,14,-4,15,5,10,6]);poly(g,lime,[9,-5,13,-4,11,2]);
  poly(g,steel,[-3,-4,8,-4,10,2,-3,2]);
}

function keeper(g,phase,arc,lift,sink,small){
  var recoil=sin(pi*arc),height=49*lift-15*sink,ax=13+4*recoil,ay=-height*.65;
  place(g,0,-height,0,1);
  if(!small){
    g.save();g.translate(-2,-2);g.rotate(phase*pi/6);
    for(var j=0;j<6;j++){
      g.rotate(pi/3);
      poly(g,ink,[-5,-12,-2,-19,4,-18,7,-10,2,-8]);
      poly(g,amber,[-5,-12,-1,-19,4,-18,5,-12]);poly(g,lime,[-4,-13,-1,-19,4,-18,0,-14]);
    }
    g.restore();
  }
  poly(g,ink,[-10,-7,-4,-13,4,-12,9,-7,8,5,2,11,-8,8]);
  poly(g,lime,[-10,-7,-4,-13,4,-12,-4,-10]);
  poly(g,steel,[-8,-6,-4,-11,4,-10,8,-6,1,-4,-3,1]);
  poly(g,fog,[-10,-2,-4,-7,2,-8,0,-4,10,-6,7,0,1,7,-1,3,-4,7,-5,1]);
  poly(g,ink,[-5,-4,7,-3,2,1,-2,0]);g.fillStyle=amber;g.fillRect(1,-3,4,1.5);
  g.restore();
  poly(g,ink,[-18,4,-12,ay+10,-24,ay,-22,ay-8,-13,ay-13,1,ay-7,12,ay-12,23,ay-5,17,ay+9,10,3,2,-3,-6,7]);
  poly(g,steel,[-22,ay,-21,ay-7,-13,ay-11,1,ay-5,9,ay-9,1,ay+7,-7,ay+2,-15,ay+4]);
  poly(g,ice,[-22,ay-7,-13,ay-13,1,ay-7,-13,ay-10]);
  poly(g,iris,[-21,ay-6,-13,ay-11,-5,ay-8,-12,ay-7,-20,ay]);
  poly(g,plum,[-16,ay+6,-4,ay+1,1,ay+8,10,ay+4,6,1,1,-5,-8,3,-6,-9]);
  poly(g,fog,[-12,ay+3,2,ay+9,13,ay-1,4,ay+12,-4,ay+10]);
  for(var i=0;i<3;i++)stroke(g,-11,ay+9+i*5,9,ay+11+i*4,6,3,steel,iris);
  var angle=-.78+phase*2.14;
  var bx=ax+14*cos(angle+.56),by=ay+14*sin(angle+.56);
  if(recoil>.03&&!small){
    place(g,ax,ay,angle,1);
    g.scale(1,arc===phase?1:-1);
    stroke(g,-14,-44,56,4,-39,15*recoil,iris,ice);
    stroke(g,9,-41,58,5,-27,4*recoil,steel,fog);g.restore();
  }
  stroke(g,ax,ay,bx,by,1,13,ink,fog);
  place(g,bx,by,angle,1);edge(g,47);g.restore();
  poly(g,ink,[ax-11,ay-6,ax-2,ay-13,ax+10,ay-10,ax+12,ay+2,ax,ay+8,ax-11,ay+3]);
  poly(g,iris,[ax-10,ay-6,ax-2,ay-11,ax+9,ay-9,ax+10,ay+1,ax,ay+6,ax-9,ay+2]);
  poly(g,steel,[ax-8,ay-3,ax+5,ay-8,ax+9,ay,ax,ay+5]);
  poly(g,ice,[ax-9,ay-6,ax-2,ay-11,ax+6,ay-9,ax-3,ay-7]);
}
function rend(g,x,y,s,k,big){
  place(g,x,y,s*.17,1);
  stroke(g,-s*13,-19*k,s*14,13*k,-s*8,7*k,steel,ice);
  if(big)stroke(g,-s*5,-21*k,s*18,12*k,-s*6,4*k,amber,lime);
  g.restore();
}
X.kind('shadebank',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.taps.length,last=a.taps[n-1],t=v.gclk-a.at,d=last?v.gclk-last.at:0,still=v.calmN,small=M.compactCast(v);
  var end=a.end,fade=end?1-ramp((d-.34)/.54):1;
  if(!fade)return;
  var x=a.cx,y=a.cy+5,s=a.s,big=a.big,i,k;
  g.save();g.globalAlpha*=fade;
  if(!p.L){
    var open=still?1:.14+.86*out(t/.46),r=(big?47:39)*open;
    oval(g,x,y,r,r*.42,ink);
    for(i=-1;i<=1;i+=2){
      stroke(g,x-i*r,y,x+i*r,y,i*31*open,5,plum,iris);
      if(!small)stroke(g,x-i*r*.8,y,x+i*r*.8,y,i*21*open,2,steel,iris);
    }
    if(big){
      var z=still?1:out(t/.37),phase=0,arc=0;
      for(i=0;i<3;i++){
        k=ramp((t-a.times[i]+.205)/.29);
        if(k>0){arc=k;phase=i===1?1-k:k;}
      }
      if(still)phase=arc=n%2?.94:.4;
      place(g,x+24*s,y+4,0,1);g.scale(-s,1);g.beginPath();g.rect(-97,-99,195,106);g.clip();
      keeper(g,phase,arc,z,end?1-fade:0,small);g.restore();
    }
    g.restore();return;
  }
  if(big){
    var lip=still?1:.16+.84*out(t/.48);
    stroke(g,x-29*lip,y+5,x+31*lip,y+3,16*lip,5,plum,iris);
    if(!small)stroke(g,x-23*lip,y+4,x+2*lip,y+10,4,2,iris,ice);
  }else{
    for(i=-1;i<=1;i+=2){
      var hop=still?.36:end?.36+.64*out(d/.56):.36*ramp(t/a.times[0]),dir=i*s;
      var dx=51-75*hop,high=still?9:sin(pi*hop)*9+1;
      place(g,x-dir*dx,y-high+i*5,still?0:dir*.45*(hop*2-1),still?.94:.15+1.02*out(t/.26));
      g.scale(dir,1);
      hound(g,i>0,still?.5:sin(hop*pi*3),end?1-out(d/.22):hop*2.6);g.restore();
    }
  }
  if(last&&d<.39){
    k=still?.8:1-ramp(d/.39);
    for(i=0;i<last.hits.length;i++){
      var hit=last.hits[i];
      rend(g,hit.x,hit.y,n===2?-s:s,k,big&&end);
    }
    if(big&&end&&!small){
      stroke(g,x-s*30,y-55,x+26*s,y+8,24*s,12*k,steel,ice);
      stroke(g,x-40,y+4,x+36,y-5,23,8*k,iris,ice);
    }
  }
  g.restore();
}});
function arm(g,a,w,v,front,name,pose,step){
  var m=gait(w,v,step),h=M.wrist(a,name,v.calmN?'':pose);
  var x=h.x+3*m.kick,y=h.y+m.step*.8+2*m.hit;
  if(!front){
    if(!a.big){
      place(g,-5-2*m.step,-2-3*m.kick,.21*m.hit,.37);
      hound(g,false,m.step,m.kick);g.restore();
    }
    return;
  }
  if(m.kick)stroke(g,x-11,y-5,x+11,y,12,3.8*m.kick,iris,ice);
  place(g,x,y,a.big?-1.18+1.39*m.kick-.36*m.hit+.13*m.step:-.32+.35*m.kick-.61*m.hit,.36*h.z);
  if(a.big)edge(g,41);else hound(g,true,m.step,m.kick);
  g.restore();
}
function drag(g,a,w,v,front,name,pose,step){
  var m=gait(w,v,step),k=m.hit*4-m.kick*2;
  place(g,m.step,-1,.15*m.step,1);
  stroke(g,-8,0,8,0,5+k,4,ink,iris);
  for(var s=-1;s<=1;s+=2){
    var x=s*(4+m.step+k*.44);
    poly(g,plum,[x-2,0,x,-6+k,x+2,1,x,2]);
    poly(g,a.big?amber:fog,[x-1,0,x,-5+k,x+1,-1]);
  }
  g.restore();
}

function jaw(g,open,fin){
  if(fin)poly(g,plum,[-1,-2,-9,-9,-4,-1,-10,3,0,4]);
  place(g,-1,1,.67*open,1);
  poly(g,ink,[-4,-2,9,-2,7,2,0,4,-5,2]);
  poly(g,sand,[-4,1,8,-1,7,1,0,3]);poly(g,wine,[-4,0,9,-2,5,1,-2,1]);
  if(open>.3)stroke(g,2,0,16,0,-4,2,rose,rose);
  g.restore();
  poly(g,ink,[-6,-2,-3,-7,2,-7,5,-5,10,-4,10,0,5,1,-2,-1,-4,2]);
  poly(g,scale,[-5,-2,-2,-6,1,-6,5,-4,9,-3,9,-1,3,0,-2,-2]);
  poly(g,fog,[-5,-2,-2,-6,1,-6,5,-4,9,-3,4,-2,0,-4]);
  poly(g,fin?amber:lime,[-3,-5,4,-4,2,-1,-1,-2]);
  if(fin){g.fillStyle=lime;g.fillRect(-2,-4,2,1.5);}
  g.fillStyle=ink;g.fillRect(.4,-4,1,2);g.fillRect(7,-3,1,1);
  if(open>.13)poly(g,ice,[5,-1,8,0,6,5*open]);
}
function neck(g,x,y,ex,ey,b,w){
  var u=Math.hypot(ex-x,ey-y)||1;
  var nx=-(ey-y)/u,ny=(ex-x)/u;
  g.save();g.lineCap='round';
  for(var i=0;i<3;i++){
    var k=i===2?-w*.21:0;
    g.beginPath();g.moveTo(x+k*nx,y+k*ny);
    g.bezierCurveTo(x+.36*(ex-x)+(b+k)*nx,y+.36*(ey-y)+(b+k)*ny,
      ex-.25*(ex-x)+(k-b*.61)*nx,ey-.25*(ey-y)+(k-b*.61)*ny,ex+k*nx,ey+k*ny);
    g.strokeStyle=i===0?ink:i===1?scale:fog;g.lineWidth=i===0?w+2:i===1?w:w*.46;g.stroke();
  }
  g.restore();
}
function crown(g,x,y,z,k,t,still,small){
  place(g,x,y,0,z);
  oval(g,0,2,20,6,ink);oval(g,0,1,16,4,scale);
  for(var i=0;i<8;i++){
    var j=i<4?i:11-i,sign=j<4?-1:1;
    var ex=(j-3.5)*11.2,ey=-31-5*Math.min(j,7-j)-j%2*5,sw=still?0:sin(6*t+i)*2;
    ex+=sw;
    neck(g,sign*5,1,ex,ey,sign*(12+sw),small?4:5);
    place(g,ex,ey,-sign*(.2+.22*k),.78);
    g.scale(sign,1);jaw(g,still?.4:.18+.82*k,true);g.restore();
  }
  stroke(g,-15,1,15,1,7,5,ink,sand);g.restore();
}
X.kind('adderrun',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var t=v.gclk-a.at,n=a.taps.length,b=a.taps[n-1],d=b?v.gclk-b.at:0,done=a.end;
  var still=v.calmN,small=M.compactCast(v),fade=done?1-ramp((d-.46)/.53):1;
  if(!fade)return;
  var fold=done?ramp(d/.48):0,count=small?2:a.big?5:4,i;
  g.save();g.globalAlpha*=fade;
  if(!p.L||!done||d<.46){
    place(g,a.x,a.y,a.ang,1);
    var span=still?a.len:Math.max(4,a.len*out(t/(a.big?.24:.16)));
    var back=a.big?span*fold:0,tip=still?span:done?span+(a.big?3:-span)*fold:span;
    if(p.L)g.globalAlpha*=1-fold;
    else stroke(g,back,6,tip,6,0,13,plum,scale);
    for(i=0;i<count;i++){
      var off=(i-(count-1)/2)*6,wave=still?0:sin(t*18+i)*4;
      var px=tip-i*1.25+(done?0:wave);
      if(!p.L)neck(g,back,1,px,off+wave,off*.77+wave,4.5);
      else{
        place(g,px,off+wave,.09*wave,.75);
        jaw(g,still?.25:.6+.37*sin(t*19+i),false);g.restore();
      }
    }
    g.restore();
  }
  if(!p.L){g.restore();return;}
  if(done&&a.big){
    var lift=still?1:.19+.81*out(d/.27);
    crown(g,a.cx,a.cy+5,lift*(.7+.3*fade),1-ramp(d/.4),d,still,small);
  }
  if(b&&d<.32)for(i=0;i<b.hits.length;i++){
    var h=b.hits[i],k=(1-d/.32)*(done?1:.65);
    for(var j=-1;j<=1;j+=2)stroke(g,h.x+5*j,h.y-9*k,h.x+2*j,h.y+6*k,1,4*k,wine,ice);
  }
  g.restore();
}});
function sleeve(g,a,w,v,front,name,pose,step){
  var m=gait(w,v,step),h=M.wrist(a,name,v.calmN?'':pose);
  if(!front){
    neck(g,0,-5,-6-2*m.step,-2+m.hit*2,6-7*m.kick,2.3);return;
  }
  var x=h.x,y=h.y,z=9*m.kick-2*m.hit;
  for(var i=0;i<(a.big?2:1);i++){
    var px=x+3+z+1.8*m.step-i*4,py=y-2-4*i+2*m.hit+1.23*m.step;
    neck(g,x-2,y,px,py,4*m.step-6+i*14,2);
    place(g,px,py,-.3+.36*m.kick-.55*m.hit,.48*h.z);jaw(g,m.kick,a.big);g.restore();
  }
}
function knot(g,a,w,v,front,name,pose,step){
  var m=gait(w,v,step),x=6+1.8*m.step-2*m.hit,y=1.1*m.step-3*m.kick;
  stroke(g,-x,-1,x,y,4+2*m.hit,3,plum,fog);
  stroke(g,-x,-1,x,y,-4+2*m.hit,2,scale,sand);
  place(g,x,y,-.72+.35*m.kick,.36);jaw(g,m.hit,false);g.restore();
}
M.solo.megumi={floor:1,delay:.025,span:.75,
  scene:function(g,p){var a=p.ford;if(a&&!a.cut&&!a.end)stroke(g,a.x-9,a.y+6,a.x+9,a.y+6,4,4,ink,iris);},
  draw:function(g,p,t,v){
    var a=p.ford;if(!a||!a.end||M.compactCast(v)||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.end.push.length;i++){
      var z=a.end.push[i],u=out(t),x=z.x+u*z.dx,y=z.y+u*z.dy;
      stroke(g,z.x,z.y,x,y,4,6*sin(pi*t),plum,iris);
    }
  }
};
M.solo.orochimaru={floor:1,delay:.015,span:.68,
  scene:function(g,p){var a=p.ford;if(!a||a.cut||a.end)return;stroke(g,a.x,a.y+6,a.cx,a.cy+6,-3,5,ink,rose);},
  draw:function(g,p,t,v){
    var a=p.ford;if(!a||!a.end||M.compactCast(v)||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.end.hits.length;i++){
      var h=a.end.hits[i],w=v.vu[h.id];
      if(w&&!w.u.veil&&!w.gone&&!w.u.dead)stroke(g,h.x-8,h.y+5,h.x+8,h.y+5,6,5*sin(pi*t),wine,sand);
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,tau=2*pi,sin=Math.sin,cos=Math.cos;
var ink='#171126',iron='#332e4a',slate='#545571',steel='#9faecb',ice='#e2faff',white='#fffde5';
var rust='#6b3118',copper='#ce5722',gold='#ffae25',sun='#ffe86c',mint='#68ffe6',green='#14958b';
function read(c,ev,i){
  var a=c.hourpress,v=c.V,e=ev[i],b=M.readDrain(c,ev,i,collar,watch);
  if(!b)return;

  if(e.from){a.x=e.from[0]*16+8;a.y=e.from[1]*16+6;}
  b.tick=a.taps.length;
  if(!b.main||!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  var x=a.x/16-.5,y=(a.y-6)/16;
  if(!a.end){
    c.sfx(a.big?'punch':'slash');
    if(a.big&&b.group===2)c.boom('quakeHit').shake(.28).stop(.04);
    return;
  }
  c.boom(a.big?'meteorHit':'thunderBig').shake(a.big?.49:.33).stop(a.big?.092:.062);
  if(v.calmN)return;
  c.light(x,y,a.big?79:62,sun,.8,.46);
  if(!M.compactCast(v))c.flash(white,a.big?.09:.062).wash(gold,.09,.61);
}
D.hourPress=function(c,big){
  D.WI_FXH.con(c);c.dim(c.e.dur+.45).castPose(sun).sfx('freeze');
  var a=M.bindVolley(c,'hourpress',big,read),v=c.V;
  a.loss=[];a.s=c.u.face<0?-1:1;a.count=a.times.length-(big?1:0);
  a.side=v.skillPreview?0:a.x-v.cam.x>v.W/v.k*.5?-1:1;
  if(!c.on&&!c.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
  M.windup(c,'rise',c.S.beats[0],big?6:4);
  for(var i=0;i<2;i++)c.fx('hourpress',{L:i,a:a,dur:c.e.dur+1.08});
};
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function ray(g,x,y,z,r,c){
  place(g,x,y,r,z);
  poly(g,c,[-3,-2,-1,-15,2,-2,8,0,1,2,0,15,-2,2,-8,0]);
  poly(g,white,[-2,0,0,-7,2,0,0,7]);g.restore();
}
function hand(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,ink,[-12,-2,-7,-4,-5,-2,1,-2,5,-4,19,0,5,4,1,2,-5,2,-7,4,-12,2]);
  poly(g,c,[-10,-1,-7,-2,-5,-1,2,-1,5,-3,16,0,5,2,1,1,-6,1,-8,2,-10,1]);
  poly(g,white,[1,0,5,-3,16,0]);
  box(g,-7,-1,2,2,rust);g.restore();
}
function cog(g,x,y,angle,size,n,c){
  place(g,x,y,angle,size);
  for(var j=0;j<2;j++){
    var w=19/n-.49*j,r=11-1.1*j;
    g.beginPath();
    for(var i=0;i<n;i++){
      var a=i*tau/n,s=sin(a),k=cos(a);
      g.lineTo(k*7.5+w*s,s*7.5-w*k);g.lineTo(k*r+w*s,s*r-w*k);
      g.lineTo(k*r-w*s,s*r+w*k);g.lineTo(k*7.5-w*s,s*7.5+w*k);
    }
    g.closePath();g.fillStyle=j?c:ink;g.fill();
  }
  oval(g,0,0,6.9,6.9,ink);oval(g,0,0,5.3,5.3,iron);g.restore();
}

function collar(g,a,w,v,front,name,pose,step){
  var m=M.firingPose(w,v,pose,step),t=v.calmN?0:1-sat(w.u.st.mark.t/w.seam.full);
  var k=m.hit,j=m.jab;
  place(g,-5-m.walk+3*j,.2-.82*k,.19*m.walk,.68+.08*k);
  g.scale(1,.52);
  cog(g,0,0,t*tau+.46*m.walk+j-.81*k,1,7,k>.2?sun:gold);
  hand(g,0,0,t*tau-.51*j,.59,mint);
  if(k>.08)ray(g,4,-6,k,-.2,mint);
  g.restore();
}
function watch(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var h=M.wrist(a,name,v.calmN?'':pose),m=M.firingPose(w,v,pose,step);
  var k=m.jab,t=v.calmN?0:v.gclk-a.end.at;
  place(g,h.x,h.y,h.angle+.17*m.walk-.58*k,h.z*.75);
  box(g,-4,-6,7,12,ink);box(g,-2,-5,3,10,green);
  cog(g,0,0,t+k*pi,.79,8,gold);
  if(k)stroke(g,0,0,17*k,-7,10*k,5*k,green,mint);
  hand(g,0,0,-1.1+.16*sin(4*t)+1.1*k,.38+.64*k,sun);
  oval(g,0,0,1.9,1.9,mint);
  g.restore();
}
function arc(g,r,c,w){
  g.beginPath();g.arc(0,0,r,0,tau);g.lineWidth=w;g.strokeStyle=c;g.stroke();
}

function dial(g,a,n,q,d,small,still){
  var big=a.big,r=big?85:72,p=n/a.count,h=out(q*3.6),away=a.end?ramp(d/.59):0;
  if(away>=1)return;
  place(g,a.x,a.y+2,0,(.54+.46*h)*(1+.21*away));
  g.scale(a.s,a.side?.72:.54);g.globalAlpha*=1-away;
  oval(g,0,0,r,r,'rgba(25,22,50,.42)');
  arc(g,r,ink,4.6);arc(g,r,big?gold:sun,2.6);
  if(!small)arc(g,r-8,big?rust:green,1.6);
  for(var i=0;i<a.count;i++){
    var angle=i*tau/a.count-pi/2;
    place(g,0,0,angle,1);
    if(i<n)box(g,r-5,-1,4,2,steel);
    else if(!big)hand(g,r-4,0,pi,.87,i%3?ice:sun);
    else if(i%6===0||!small){
      poly(g,ink,[r+5,-4,r-5,-4,r-16,0,r-5,4,r+5,4]);
      poly(g,i%6?gold:mint,[r+4,-2,r-4,-2,r-13,0,r-4,2,r+4,2]);
    }
    g.restore();
  }
  place(g,0,0,p*tau-pi/2+away*pi,1);
  poly(g,ink,[-17,-3,-10,-6,2,-3,r-19,-3,r-10,0,r-19,3,2,3,-10,6,-17,3]);
  poly(g,mint,[-15,-2,-9,-4,2,-1,r-19,-2,r-12,0,r-18,2,2,1,-10,4,-15,2]);
  g.restore();
  cog(g,0,0,-p*3,1.23,8,gold);
  if(a.end&&!still){
    var radius=9+out(d/.49)*(r+10);
    arc(g,radius,ink,7);arc(g,radius,gold,5);arc(g,radius,white,2);
  }
  g.restore();
}

function arcAtHub(g){
  g.beginPath();g.arc(23,0,15.4,pi,1.64*pi);
  g.lineWidth=2.7;g.strokeStyle=sun;g.stroke();
}
function drum(g,x,y,angle,z,small,lean){
  place(g,x,y,lean,z);
  cog(g,-24,0,angle,1.95,12,steel);
  box(g,-24,-19,49,38,ink);
  box(g,-24,-17,49,34,iron);
  for(var i=0;i<8;i++){
    var a=angle+tau*i/8,c=cos(a);if(c<=0)continue;
    var h=5.6*c,b=sin(a)*15;
    poly(g,c>.63?gold:copper,[-23,b-h,24,b-h,24,b+h,-23,b+h]);
    box(g,-22,b-h,44,c*2.3,c>.63?sun:gold);
    if(!small)for(var j=-18;j<=6;j+=8){
      poly(g,rust,[j,b-h,j+3,b-h,j+7,b+h,j+4,b+h]);
    }
  }
  for(i=-17;i<=8;i+=25){
    box(g,i-1,-19,6,38,ink);box(g,i,-18,4,36,slate);
    box(g,i,-13,4,9,steel);box(g,i,-11,4,3,ice);
  }
  cog(g,23,0,angle,2.32,12,gold);
  arcAtHub(g);
  oval(g,23,0,13,13,copper);oval(g,23,0,11,11,ink);
  if(!small)for(i=0;i<4;i++){
    place(g,23,0,i*pi/2,1);box(g,7,-1,3,2,sun);g.restore();
  }
  hand(g,23,0,-angle*1.5,.89,mint);
  oval(g,23,0,3,3,ink);oval(g,23,0,2,2,white);
  g.restore();
}
function press(g,a,n,t,d,k,v,small){
  var ready=a.times[a.count-1],fall=ramp((t-ready)/(a.times[a.count]-ready)),done=!!a.end&&!v.calmN;
  var u=n/a.count,drop=done?1:fall*fall,go=done?out((d-.09)/.64):0;
  var side=a.side||a.s,left=a.x-v.cam.x,right=v.W/v.k-left;
  var offset=a.side?side*(72-20*drop):side*40*drop;
  var x=a.x+Math.max(48-left,Math.min(right-48,offset))+side*69*go;
  var y=Math.max(v.cam.y+26,a.y-37-9*u)+drop*(a.side?36:27)-23*go-10*sin(pi*go);
  var size=(.29+.7*out(t/.41))*(1-ramp((d-.28)/.53));
  if(size<=0)return;
  if(!done&&!small&&a.side){
    for(var i=-1;i<=1;i+=2){
      var ax=x+i*21*size;
      oval(g,ax,y-39,4.8,4.8,ink);oval(g,ax,y-39,3,3,gold);
      box(g,ax-2,y-39,4,34,ink);
      for(var j=0;j<5;j++)box(g,ax-1,y-39+6*j+(n%3)*2,2,4,steel);
    }
  }
  g.save();g.translate(x,y);g.scale(side,1-.18*k);
  drum(g,0,0,u*5.7+drop*.84+go*3.4,size,small,-.21*(1-u)+.09*sin(2*pi*u)+.11*go);
  if(k)ray(g,6,14,k*1.91,.18,sun);
  g.restore();
}

function cuts(g,a,v,small){
  for(var i=a.taps.length-1;i>=0;i--){
    var b=a.taps[i],last=b===a.end,d=v.gclk-b.at,limit=last?.33:.115;
    if(d>=limit)break;
    var k=1-ramp(d/limit),top=i===a.taps.length-1;
    if(!top&&(small||i<a.taps.length-4))break;
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j],r=(b.tick+j*4)*tau/a.count-pi/2;
      var x=h.x,y=h.y,s=a.s*cos(r),z=sin(r);
      if(!top){
        stroke(g,x-s*14*k,y-z*14*k,x+s*11,y+z*11,k*5,1.9*k,green,ice);
        continue;
      }
      if(last){
        stroke(g,x-7*k,y-39*k,x+3*k,y+13*k,3*k,9*k,ink,gold);
        if(!small)stroke(g,x-19*k,y+11*k,x+18*k,y-6*k,4*k,5*k,copper,sun);
        ray(g,x,y,k*1.2,-.22,white);
      }else if(a.big){
        var u=(b.tick%2?1:-1)*a.s;
        stroke(g,x-u*8,y-19*k,x+u*6,y+7*k,-2*k,6*k,iron,mint);
        ray(g,x,y,.59*k,-u*.57,sun);
      }else{
        var l=13*(1-k)-4;
        hand(g,x+l*s,y+l*z,Math.atan2(z,s),.96*k,b.main?sun:ice);
        ray(g,x,y,k*.51,r,mint);
      }
    }
  }
}

function unwind(g,a,d,small){
  if(d>.66)return;
  var u=out(d/.66),k=1-ramp(d/.66);
  for(var i=0;i<a.loss.length;i++){
    var h=a.loss[i],r=a.s*(u*.079*h.n+i*pi/3);
    place(g,h.x,h.y-15*u,r,k);
    if(!small)stroke(g,0,-7,0,10,19*u,3,green,mint);
    hand(g,13*u,0,pi/2,.55,sun);g.restore();
  }
}
X.kind('hourpress',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||!v.onScreen(a.x/16-.5,(a.y-6)/16))return;
  var still=v.calmN,small=M.compactCast(v),n=still?0:Math.min(a.taps.length,a.count);
  var t=still?.43:v.gclk-a.at,q=sat(t/a.times[a.count-1]);
  var d=!a.end||still?0:v.gclk-a.end.at,k=!a.end||still?0:1-ramp(d/.24);
  if(!p.L){dial(g,a,n,q,d,small,still);return;}
  if(a.big)press(g,a,n,t,d,k,v,small);
  if(still)return;
  cuts(g,a,v,small);
  if(a.end)unwind(g,a,d,small);
}});

M.solo.dio={floor:1,delay:.055,span:.88,
  scene:function(g,p){
    var a=p.hourpress;if(!a||!a.source||a.cut||a.end||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    var n=a.taps.length,h=n/a.count*tau;
    for(var s=-1;s<=1;s+=2){
      var x=a.x+s*12*cos(h),y=a.y+s*8*sin(h)+2;
      hand(g,x,y,h+(s<0?pi:0),.66+.21*p.pulse,s<0?mint:sun);
    }
  },
  draw:function(g,p,t,v){
    var a=p.hourpress;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    var k=1-ramp(t),u=out(t);
    for(var i=-2;i<=2;i++){
      var x=a.x+i*(9+25*u)+12*t*a.s,y=a.y+15+8*cos(i)-Math.abs(sin(2*pi*t))*(17+i*3)*k;
      cog(g,x,y,t*9+i,k*(.72+.15*cos(i)),7,i%2?steel:gold);
    }
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=B.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#18112c',wine='#751539',ruby='#d10d3c',red='#ff4430',rose='#ff9773',brass='#b05a22',gold='#ffcd57',lemon='#fff697',
    night='#122158',indigo='#33479a',blue='#4da5fb',frost='#a3f7ff',mint='#5ce2cc',pearl='#e5fdff',white='#fffff3';
function read(c,ev,i){
  var a=c.hart,v=c.V,e=ev[i],b=M.readVolley(c,ev,i,null,null,'magic',M.drainOne);
  if(!b)return;
  var id=e.ids&&e.ids[0],w=v.vu[id],h=b.hits[0];
  if(w&&!w.gone&&w.u.side!==c.u.side){

    a.target=b.id=id;
    if(!w.u.veil){
      b.x=w.x*16+8;b.y=w.y*16+6;
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(!h){if(b.main&&b.blocks.length)c.sfx('guard');return;}
  var x=h.x/16-.5,y=h.y/16-.375,small=M.compactCast(v),col=a.big?frost:rose;
  if(!a.end){
    if(b.main){
      c.sfx(a.big?'kick':'zap').shake(a.big?.15:.1);
      if(v.skLast[a.id]===c){M.windup(c,'back',a.big?.15:.22,3.5);a.pose=c.windup;}
      if(!v.calmN)c.light(x,y,29,col,.54,.17);
    }else if(!a.big)c.sfx('runeTick');
    return;
  }
  c.boom(a.big?'holy':'charge').shake(a.big?.45:.29).stop(a.big?.082:.057);
  if(v.calmN)return;
  c.light(x,y,a.big?52:43,col,.8,.47);
  c.fx('shock',{x:x,y:y,r0:5,r:a.big?44:31,c:col,c2:a.big?blue:ruby,w:3,dur:.51});
  if(small)return;
  c.flash(a.big?pearl:lemon,a.big?.083:.057);
  if(a.big){
    c.wash(indigo,.088,.71);
    c.fx('shock',{x:x,y:y,r0:15,r:62,c:blue,c2:night,w:3,dur:.69});
    c.burst(x,y,[pearl,frost,blue],19,{spd:51,up:55,grav:27,life:.85,size:2});
  }else c.spray(x,y,[red,lemon,rose],15,Math.atan2(h.y-a.y,h.x-a.x),.72,{spd:132,up:20,grav:92,life:.44});
}
D.glassHartCast=function(c){
  var big=!!c.S.wa;
  D.WI_FXH.con(c);c.dim(c.e.dur+.65).castPose(big?frost:red).sfx(big?'chant':'swoosh');
  var a=M.bindVolley(c,'hart',big,read);
  a.target=M.castTarget(c);a.tx=c.cx*16+8;a.ty=c.cy*16+6;
  a.beats=c.S.beats;a.force=c.u._wiS===c.e.sk?c.u._wiK:1;
  if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
  M.windup(c,big?'rise':'back',a.beats[0],big?5:4);a.pose=c.windup;
  if(!c.calm)c.fx('glasshart',{L:0,a:a,dur:c.e.dur+1.03});
  c.fx('glasshart',{L:1,a:a,dur:c.e.dur+.93});
};
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function glint(g,x,y,r,z,col){
  place(g,x,y,r,z);
  poly(g,col,[-12,0,-3,-2,0,-15,2,-2,12,0,2,2,0,15,-3,2]);
  poly(g,white,[-8,0,-1,-1,0,-11,1,-1,8,0,1,1,0,10,-1,1]);g.restore();
}

function shard(g,ice){
  poly(g,ink,[-6,-2,-1,-5,6,-4,11,0,3,5,-4,3]);
  poly(g,ice?indigo:wine,[-5,-2,0,-4,6,-3,9,0,3,4,-4,2]);
  poly(g,ice?blue:red,[-5,-2,0,-4,6,-3,9,0,-2,1]);
  poly(g,ice?frost:gold,[-5,-2,1,-4,6,-3,9,0,3,-1]);
  poly(g,white,[-3,-2,2,-4,5,-3,0,-1]);
}

function tip(g,a,t,k,open,small){
  var n=small?2:4;
  for(var i=0;i<n;i++){
    var b=i*2*pi/n+7*t,d=(6+6*open+4*k)*sin(b);
    place(g,-4+2*cos(b),d,-.47*sin(b),.69+.13*cos(b));
    poly(g,ink,[-14,-2,-4,-4,8,-3,11,0,6,3,-5,4]);
    poly(g,brass,[-12,-1,-4,-3,7,-2,9,0,4,2,-5,3]);
    poly(g,gold,[-12,-1,-4,-3,7,-2,9,0,-3,0]);g.restore();
  }
  rect(g,ink,-12,-2,11,5);rect(g,wine,-11,-1,9,3);rect(g,rose,-10,-1,7,1);
  for(i=0;i<3;i++)rect(g,gold,-11+i*3,-2,2,5);
  place(g,-1,0,0,.74+.4*open+.17*k);shard(g,false);g.restore();
  if(!small)B.glow(g,4,0,18+6*k,ruby,.53);
  glint(g,5,0,pi*.25,.38+.39*k,a.force>1?white:gold);
}
function braid(g,d,t,k,small,last){
  if(d<=.1)return;
  var w=(last?7:3)+k*2;
  poly(g,wine,[0,-w,d*.43,-w*.43,d,-w*.87,d,w*.87,d*.43,w*.43,0,w]);
  poly(g,red,[0,-w*.75,d,-w*.64,d,w*.69,0,w*.75]);
  rect(g,white,0,-w*.26,d,w*.52);
  for(var s=-1;s<=1;s+=2){
    var y=s*(6+7*k)*sin(17*t);
    stroke(g,0,0,d,0,y*2,3.5+k,ruby,rose);
    if(!small){
      var u=(t*4.4+(s+1)*.25)%1;
      place(g,d*u,sin(pi*u)*y,.15*s,.52);shard(g,false);g.restore();
    }
  }
}
function channel(g,a,t,k,age,x,y,tx,ty,small){
  var d=Math.hypot(tx-x,ty-y),u=out(t/a.times[0]),tail=a.end?ramp(age/.24):0;
  if(tail>=1)return;
  place(g,x,y,Math.atan2(ty-y,tx-x),1);
  var z=Math.min(1,d/36),tipX=(11+6*u-2*k)*z,beamX=tipX+4*z;
  var length=(d-beamX)*ramp((t/a.times[0]-.36)/.64);
  g.globalAlpha*=1-tail;
  place(g,beamX+tail*length,0,0,1);braid(g,length*(1-tail),t,k,small,a.end);g.restore();
  place(g,tipX,0,0,z*(.63+.37*u)*(1-tail));
  tip(g,a,t,k,u,small);g.restore();g.restore();
}

function tine(g){
  poly(g,night,[-2,2,-4,-10,-12,-18,-11,-26,-8,-20,-6,-19,-7,-29,-3,-18,0,-14,4,-22,9,-26,6,-20,2,-12,4,-5,9,-12,14,-14,11,-9,6,-3,3,1]);
  poly(g,blue,[-1,2,-3,-10,-11,-18,-11,-23,-9,-19,-5,-17,-6,-25,-4,-18,1,-12,5,-21,8,-24,3,-13,3,-5,9,-11,12,-12,5,-3,2,1]);
  poly(g,pearl,[-1,1,-2,-11,-9,-18,-4,-16,-6,-25,-2,-16,1,-11,5,-21,8,-24,2,-11,2,-4,10,-11,5,-4,1,-1]);
  rect(g,white,-1,-10,2,8);
}

function lamp(g,t,k,load,small){
  var sway=.43*sin(27*t)-.42*k;
  for(var i=0;i<4;i++){
    var front=i>1;
    place(g,(front?8:-9)+(i%2?3:-2),5,sway+(i%2?-.29:.37),i%2?.9:.75);
    rect(g,night,-2,0,4,11);rect(g,pearl,-1,0,2,10);
    place(g,0,10,pi*.5,.53);shard(g,true);g.restore();g.restore();
  }
  place(g,10,-13,-1.02+.29*load,.88);tine(g);g.restore();
  poly(g,night,[-21,-5,-14,-3,-9,-8,2,-9,9,-22,19,-20,30,-14,24,-8,17,-10,13,4,7,9,-10,9,-16,1]);
  poly(g,blue,[-18,-3,-13,-2,-9,-6,4,-7,10,-19,18,-18,27,-14,24,-10,15,-12,12,3,7,7,-9,7,-14,0]);
  poly(g,pearl,[-18,-3,-11,-2,-8,-6,4,-7,10,-19,18,-18,27,-14,18,-15,13,-14,9,1,-7,0]);
  poly(g,white,[-10,-4,5,-7,11,-19,16,-19,10,-15,6,-5]);
  poly(g,indigo,[5,-7,10,-12,14,-11,8,2]);
  poly(g,mint,[8,0,11,-12,14,-11]);
  place(g,14,-17,.14-.26*k,.62+.38*load);tine(g);g.restore();
  place(g,0,0,0,1+.1*k);
  poly(g,night,[-12,-3,-6,-10,5,-10,11,-3,8,6,2,9,-7,6]);
  poly(g,blue,[-10,-3,-5,-8,4,-8,9,-3,6,5,1,7,-6,5]);
  poly(g,frost,[-9,-3,0,-7,7,-2,1,6,-4,1]);
  poly(g,white,[-5,-3,0,-8,4,-3,0,5]);
  rect(g,gold,-6,-10,11,2);rect(g,lemon,-4,6,9,2);
  if(!small)B.glow(g,0,0,19,frost,.63);g.restore();
}

function flight(g,a,t,k,age,b,x,y,tx,ty,small){
  var end=a.end,group=b?b.group+(b.main&&!end?1:0):0,start=group?a.beats[group-1]:0;
  var u=sat((t-start)/(a.beats[group]-start)),lift=sin(pi*u),load=out(t/.47),go=out(t/a.beats[0]);
  var s=tx===x?a.s:tx>x?1:-1,turn=end?out(age/.34):0,fade=end?1-ramp((age-.075)/.35):1;
  if(!fade)return;
  var dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy)||1;
  var cx=x+dx*go-s*(11+6*load)-dx/d*lift*12;
  var cy=y+dy*go-14-8*lift-16*turn-3*k-5*(1-load);
  g.save();g.globalAlpha*=fade;
  for(var j=-1;j<=1;j+=2){
    var bend=j*(14+6*sin(13*t));
    stroke(g,x,y,cx,cy,bend,6+2*k,indigo,frost);
    stroke(g,x,y,cx,cy,bend*.87,1.8,blue,white);
  }
  var reach=b?1:ramp(t/a.times[0]);
  stroke(g,cx,cy,cx+(tx-cx)*reach,cy+(ty-cy)*reach,5,2+5*k,blue,white);
  place(g,cx,cy,0,1);g.scale(s,1);
  var r=.38+.49*go+.13*k;
  g.rotate(.45-.27*lift+.12*k-turn*.94);g.scale(r*fade,r*fade);
  for(j=-1;j<=1;j+=2){
    stroke(g,-50,j*4+6*sin(16*t+j),-9,j*4,j*13,6,blue,frost);
    if(!small)stroke(g,-36,j*8+5*cos(16*t+j),-9,j*3,-j*12,3,mint,white);
  }
  lamp(g,t,k,load,small);g.restore();g.restore();
}

function trail(g,a,v){
  for(var i=a.taps.length-1;i>=0;i--){
    var b=a.taps[i],age=v.gclk-b.at;if(age>.62)break;
    var p=b.push[0],w=p&&v.vu[p.id];
    if(!p||!w||w.gone||w.u.veil)continue;
    var length=Math.hypot(p.dx,p.dy),u=out(age/.17),z=1-ramp(age/.62);
    if(w.skid&&w.tx*16+8===p.x+p.dx&&w.ty*16+14===p.y+p.dy){
      u=sat(((w.x*16+8-p.x)*p.dx+(w.y*16+14-p.y)*p.dy)/(length*length));
    }
    place(g,p.x,p.y,Math.atan2(p.dy,p.dx),1);g.globalAlpha*=z;
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,0,length*u,s*2,s*9,6,a.big?blue:ruby,a.big?pearl:lemon);
      place(g,length*u*.61,s*5*u,.64*s,.49*z);shard(g,a.big);g.restore();
    }
    g.restore();
  }
}
function floor(g,a,t,k,x,y,open){
  var n=a.big?6:4;
  place(g,x,y+8,0,1);g.scale(1,.46);g.globalAlpha*=.84*open;
  var r=16+6*open+4*k;
  B.ring(g,0,0,r,2,a.big?frost:rose,.92);
  for(var i=0;i<n;i++){
    var b=t*2+i*2*pi/n;
    place(g,r*cos(b),r*sin(b),b,.63);
    shard(g,a.big);g.restore();
  }
  g.restore();
}

function blast(g,a,t,small){
  var k=1-ramp(t/.69),u=out(t/.49),n=small?6:a.big?12:8;
  if(!k)return;
  g.save();g.globalAlpha*=k;
  if(a.big){
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,4,s*(15+40*u),-19-15*u,-2*s,16*k,blue,pearl);
      place(g,s*(10+27*u),-10-21*u,s*.86,1.28*k);tine(g);g.restore();
    }
    stroke(g,0,-94,0,23,0,21*k*k,blue,white);
  }
  for(var j=0;j<n;j++){
    var b=2*pi*j/n+u*.62,d=(a.big?45:36)*(j%2?.72:1),r=9+d*u;
    place(g,0,0,b,1);
    stroke(g,0,0,r,0,-7*u,(a.big?8:11)*k,a.big?blue:ruby,a.big?white:rose);
    place(g,r,0,2*u,k+.33);shard(g,a.big);g.restore();g.restore();
  }
  if(!small)B.glow(g,0,0,44,a.big?frost:red,.76);
  glint(g,0,0,.72+.6*u,2.3*k,a.big?mint:gold);g.restore();
}

function loss(g,b,w,age){
  if(!b.loss||!w||w.gone||w.u.dead||age>=.67)return;
  var q=sat(age/.67),n=Math.min(40,b.loss);
  place(g,w.x*16+8,w.y*16+16,0,1);g.globalAlpha*=1-ramp(q);
  for(var i=0;i<n;i+=10){
    place(g,(i-n*.5+5)*.69,15*q*q+4*sin(pi*q+i*.15),.4*sin(q*4+i),1);
    rect(g,ink,-4,-2,8,6);rect(g,brass,-3,-1,6,4);
    rect(g,gold,-3,-1,6*sat((n-i)/10),3);rect(g,white,-2,-1,2,1);g.restore();
  }
  g.restore();
}
X.kind('glasshart',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var n=a.taps.length,b=a.taps[n-1],end=a.end,u=v.vu[a.target],age=b?v.gclk-b.at:0;
  if(u&&u.u.veil||end&&(end.x==null||age>.73))return;
  var still=v.calmN,small=M.compactCast(v),pose=w.skp===a.pose&&a.pose;
  var x=w.x*16+8+(pose?pose.ox:0),y=w.y*16+3+(pose?pose.oy:0);
  var tx=end?end.x:u?u.x*16+8:a.tx,ty=end?end.y:u?u.y*16+6:a.ty;
  if(still){
    if(!p.L)return;
    if(!end){
      if(a.big)flight(g,a,a.beats[0],0,0,null,x,y,tx,ty,true);
      else channel(g,a,a.times[0],0,0,x,y,tx,ty,true);
    }else if(end.hits.length&&age<.39)glint(g,tx,ty,.4,1.2,a.big?frost:red);
    return;
  }
  var last=n?a.times[n-1]:0,t=end?last:last+Math.min(n?age:v.gclk-a.at,a.times[n]-last);
  var h=b&&b.hits[0],k=h?1-ramp(age/(end?.24:a.big?.12:.21)):0;
  if(!p.L){
    trail(g,a,v);
    if(!end||h)floor(g,a,t,k,tx,ty,end?1-ramp(age/.48):out(t/a.times[0]));
    return;
  }
  if(!end||h){
    if(a.big)flight(g,a,t,k,age,b,x,y,tx,ty,small);
    else channel(g,a,t,k,age,x,y,tx,ty,small);
  }
  if(!b)return;
  if(end&&h){
    place(g,h.x,h.y,0,1);blast(g,a,age,small);g.restore();
  }else if(k){
    glint(g,h.x,h.y,n*.7,k*(b.main?1.25:.83),a.big?frost:gold);
  }else if(b.blocks.length&&age<.14){
    var q=b.blocks[0];
    stroke(g,q.x,q.y-10,q.x,q.y+10,a.s*12,8*(1-age/.14),indigo,frost);
  }
  if(end)loss(g,b,u,age);
}});
M.solo.harry={floor:1,delay:.16,span:.87,
  scene:function(g,p){
    var a=p.hart,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    var k=a.force>1?1.27:a.force<1?.88:1;
    for(var j=-1;j<=1;j+=2){
      var x=p.x-a.s*(9+5*sin(p.t*7+j)),y=p.y-5+j*(8+4*p.pulse);
      stroke(g,x,y,p.x+7*a.s,p.y-4,9*j,2.5*k,a.big?blue:ruby,a.big?pearl:lemon);
      glint(g,x,y,.74,k*.37,a.big?mint:rose);
    }
  },
  draw:function(g,p,t,v){
    var a=p.hart,b=a&&a.end;
    if(!b||!b.hits.length||!M.visibleCaster(v,a)||M.compactCast(v)||v.vu[b.id]&&v.vu[b.id].u.veil)return;
    for(var s=-1;s<=1;s+=2)for(var i=0;i<4;i++){
      if(t<=i*.056)continue;
      var k=sat((t-i*.056)*1.21),d=out(k);
      place(g,b.x+s*(12+i*13)*d,b.y+7-21*sin(pi*k)+k*k*18,s*(i*.28+k*.56),(.75+.09*i)*(1-k*k));
      g.scale(s,1);tine(g);g.restore();
    }
  }
};
})(DS);





(function (D) {
'use strict';
var book = [

'kimyusin a3 b7 jeanne x22 y32 musashi k f2 gyebaek q9 g62 liubei i2 h3 caesar q6 g35 tanjiro r6 f12 jonsnow p2 s6',
'arthur s4 b12 cheokjungyeong q8 g46 seongdol p2 b6 soro a9 r27 stibu s6 a10 gandal p4 u8 bucky q18 f3 redg s3 b5',
'wolvie a8 r35 mihawk k f9 trunks r8 b13 himmel a6 b9 ichigo s4 p7 giyu q15 a10 rengoku a6 b12 junghyuk k b13',
'igris s4 b7 hooni r6 s12 batman a8 r15 wonder p3 s8 gimli s4 b10 shanks a3 b9 sasuke p2 u6 yoriichi a6 b12',
'yuta c6 u12 chahaein a8 b16 luke p2 r6 boromir y24 x42 brienne q4 g36 gamora q7 a7 puss q5 r9',

'guanyu a3 b5 zhaoyun r6 a12 leonidas x17 y28 zhangfei q5 p2 xiangyu g36 g91 achilles k j64 gwonyul s6 p12 hector g35 g65',
'lancelot q8 r8 spartacus a6 s12 baram s6 a9 tanjiru a4 r10 rokki q15 p3 akua p3 s9 mbaku p2 b5 shuri c4 c9',
'gambit s5 d11 kaido c4 b7 sabo a8 b13 stark p2 b4 byakuya c12 a48 edward s6 b10 erwin a6 s8 jinwoo p4 d9',
'bam q7 a5 hyunsu a6 b8 robin r4 a16 mando s3 p5 frodo q3 g52 okoye q6 b4 oberyn a4 r12 katakuri s6 p9',
'maul r4 a10 renji a4 b7 orm p2 c5 endorsi q5 p2 saturn g55 g114 polnareff k j32 nightking p2 u6',

'gwanggaeto s6 a15 napoleon g12 p3 alexander a4 b9 gwakjaeu q5 s3 lubu g32 g68 hannibal q4 q7 gangkamchan p2 c6 ondal q8 g41',
'donquixote q11 g48 mulan a2 s4 dalma a2 b5 taku q6 r4 skat g26 g63 jjangi r3 u7 cassie q15 p2 dpool r4 s12',
'walker q24 b4 minato r8 a16 maitogai q6 g58 buggy p2 d4 zenitsu q4 r6 yoruichi a8 r32 denji r10 a30 hani a3 b8',
'rak g28 g78 kiyoung q12 s4 flash a16 r80 woody q10 p3 donkey s3 a9 eomer s6 b10 drogo q5 b6 valkyrie k a8',
'mumen p2 b3 iida a6 r18 quicksilver r12 a36 dash a4 r14 jessie p2 s6 grievous r4 a16 kakashi q6 g25',

'genghis s3 d8 robinhood q18 f2 jangyeongsil s8 p20 jumong q8 g37 williamtell q12 g68 choemuseon p3 s9 link q6 g42 yangmanchun g41 g98',
'legolas r6 s12 odysseus p2 s6 nol k p3 youngi s6 b9 klintu p2 d6 gonan g34 g72 kate a4 s9 cyclops c6 u12',
'yelena q7 f2 usopp q12 p3 krillin s4 a12 fern r9 a24 nobara k b7 aki g43 b8 inumaki p3 u6 khun p2 s5',
'huidong q5 c5 goni s6 b10 judy q12 g38 catwoman r3 a9 nick q17 p2 riza q9 g55 hansolo q4 f5 sasha a4 p4',
'quill s4 c8 rocket s8 p16 greenarrow a5 f20 akai g62 g116 kamo q16 g44 haewonmaek a4 f12 tenten r12 d24',

'davinci s8 p15 icarus g22 b5 honggildong r4 s8 daenerys c4 u6 peterpan x18 y35 thor q12 g64 jeongpyeonggu s6 a15 seonnyeo q8 s4',
'aladdin q12 s3 earhart a6 r12 narae p2 s5 ribawi r8 a25 toni c4 c10 sera s8 p10 sam q5 p3 joaquin a4 b7',
'johnny c8 b13 vegeta c5 g6 frieza r12 a30 ochako p2 g21 mikasa a8 r20 hitsugaya s4 p8 mustang s6 b11 pororo s3 p6',
'douner q9 s4 beru r4 a12 superman q5 g38 buzz r4 c8 tinker p3 s9 carol c4 u9 storm p3 c8 kara q9 b5',
'marco q11 p3 boba s6 b9 tatsumaki a8 c15 hange s8 d12 kaitokid r8 d10 gohan c6 u10 ulquiorra q14 g66',

'yisunsin p2 s12 nelson c3 u6 jangbogo y25 x38 wanggeon q14 g42 blackbeard g33 p3 zhenghe q10 b4 hook a4 c6 sindbad q5 p4',
'popeye g22 g55 anyongbok s6 p8 haesol c4 a12 nupi g45 p2 hunk p2 b8 ppopa r8 a15 namor p2 c6 namora c3 u6',
'thing p2 b4 jinbe a6 b7 akainu s6 p16 koby a4 b6 alphonse p2 u6 todo s4 b5 panda r8 s15 gildong a6 r16',
'crong a4 s8 dooly q8 p3 shrek s3 c8 incredible q16 g57 chewie q19 b3 kizaru r9 a18 sengoku g33 g89 kisame c4 u8',
'attuma p2 s6 blackmanta c4 c10 captainhook p2 b4 tsuyu s6 p9 reiner a6 b9 colossus q11 g49 hagrid q9 s3',

'sejong s4 u8 zhugeliang s8 c15 merlin q12 g24 euljimundeok k w jeongyakyong q5 p2 newton k d2 yoda q8 p3 jeonwoochi p2 s6',
'curie c4 d9 gandalf q16 g54 byeol p2 b7 youngu q8 g29 toru c5 p7 elssa p3 u6 reed q6 b4 magneto c6 u12',
'sentry g45 b6 frieren r10 f21 law q4 q9 shoto p2 s4 megumi q7 p3 jogo s8 b12 rukia q14 g41 jongin a4 b8',
'rai q9 g63 gangrim q9 p2 harry c8 f13 hermione q4 g16 dumbledore p2 c5 wanda s6 u12 jeangrey c3 b7 endeavor c8 u15',
'zatanna p2 b3 saruman s3 p6 mcgonagall q5 s4 denken a4 b7 mera p3 s7 yamamoto c8 g112 jiraiya a4 b6',

'dracula c6 u9 faust p2 d6 nostradamus q8 p2 darthvader c6 u9 frankenstein q15 p3 wednesday p2 c4 gumiho d6 a9 medusa q12 r7',
'jekyll a10 r50 phantom p2 s6 muyeong a8 b13 narutto g32 c5 tanosu g44 p2 beida s3 a7 doom q9 u6 mystique p2 s4',
'ghost a4 r9 light g71 g119 dio r15 b31 madara g14 p2 makima q16 g54 mahito q12 c6 hisoka d2 d4 sooyoung s8 b10',
'frank q5 g25 agwi s3 b7 joker q19 b3 snape c6 b8 sauron q14 u5 orochimaru r4 a8 doflamingo r5 s10 chrollo q8 p4',
'douma d2 c6 palpatine c9 u18 bellatrix r6 c12 raven g42 s4 aura q12 p3 hela r4 s9 ryuk q8 g31',

'sunwukong a8 r72 seosan x23 y44 wusong k b5 samyeong s3 b6 luffy r20 r100 naruto s4 a16 brucelee a10 b21 choibaedal k g76',
'ali k a100 kenshiro r12 b16 bitna p3 s8 sanji a6 b11 pito r4 c8 saita g95 g115 shangchi r5 a10 beast s4 b7',
'kurt r4 s6 allmight g54 p2 jotaro r12 b40 rocklee a8 b18 akaza r12 a32 nezuko p2 s6 yor a8 r25 mori g34 b5',
'hyungseok r4 a12 ttochi s6 p8 po q13 g92 tailung a8 b13 elasti p2 s5 sakura q11 g59 neji k r128 tigress s6 b10',
'shifu a10 r20 tien c4 c8 widow q14 s4 ran a3 b7 garou s8 a16 daewi p3 b9 gyomei f10 b15',

'heojun m2 h5 nightingale h3 c6 huatuo i3 t4 janggeum i2 m5 hippocrates i2 m4 seondeok h2 t5 leejema h2 h4 simcheong t2 c4',
'schweitzer i2 m3 chopper i2 i4 onyu h3 h6 dokkaebi t2 t3 grut h2 c5 doraeng i2 i3 sue i2 h4 profx h3 c5',
'peggy x25 i2 tsunade h4 c8 brook y26 h4 king t2 t4 unohana i3 c6 anya i2 h3 leorio i2 m2 dukchun t2 h4',
'sinbi x35 i3 dokja i2 t5 genie h2 h3 olaf h3 h5 grogu i2 c4 heiter i2 t3 recoverygirl m3 m5 shoko t2 m6',
'mantis h2 c4 tamayo t3 t4 seolhwa i3 h4 byunggu m2 c5 galadriel t2 i4 dende m2 c3 josuke i3 h8'
];
var names = { j:'추격 찌르기', w:'물길 열기', f:'추격 연사', d:'시한 폭발', m:'위급 우선', r:'초고속', a:'가속 연타', b:'연타 후 일격', s:'점사', p:'여진', c:'채널링', u:'집중 폭발',
  g:'모아 치기', q:'속공', h:'지속 회복', t:'점점 큰 회복', i:'응급처치', x:'보호 먼저', y:'강화 먼저' };
function ms(n) { return Math.round(n*1000)/1000; }
function opening(e) {
  return e.t === 'cleanse' || e.t === 'wAloft' || e.t === 'taunt' || e.s === 'def' || e.s === 'shd';
}
function compose(s,code) {
  var kind=code[0], n=+code.slice(1), B=s.beats || [0], last=B.length-1;
  if (kind==='k') { s.tempo={kind:kind, name:'고유 동작'}; return; }
  if (kind==='w') {
    s.tempo={kind:kind,name:names.w,pieces:[1,1],count:1};
    s.desc='끌어당긴 뒤 자리를 떠나도 물길이 터진다. '+s.desc;
    return;
  }
  if(kind==='j') {
    var stab=s.eff.find(function(e){return e.t==='wFlurry';});
    s.beats=[n/100];
    s.tempo={kind:kind,name:names.j,pieces:[1+stab.n],count:1+stab.n,reach:stab.r};
    s.desc=names.j+' · '+s.beats[0]+'초. '+s.desc;
    return;
  }
  var buff=kind==='x'||kind==='y', single=kind==='g'||kind==='q', channel=kind==='c'||kind==='u';
  var type=s.eff.some(function(e){return e.t==='dmg';})?'dmg':'heal', heal=!buff && type==='heal';
  var groups=B.map(function(_,i){return s.eff.some(function(e){return e.t===type && (e.b||0)===i;});});
  var total=groups.filter(Boolean).length, finish=kind==='b' && total>1, j=0;

  var count=buff?2:single?1:n, pieces=groups.map(function(has){
    if(buff) return 2;
    if(!has) return 1;
    if(finish && j===total-1) return 1;
    var size=(count-(finish?1:0))/(total-(finish?1:0));
    return Math.round((++j)*size)-Math.round((j-1)*size);
  });
  var duration=single||buff?n/100:
    channel?Math.min(2.45,1.12+.087*n):
    kind==='r'?Math.min(1.14,.22+.018*n):
    kind==='a'?Math.min(1.38,.36+.038*n):
    kind==='d'?Math.min(2.28,.88+.098*n):
    kind==='f'?Math.min(1.75,.24+.073*n):
    kind==='s'?Math.min(1.75,.34+.086*n):
    kind==='p'?Math.min(1.97,.73+.14*n):
    heal?(kind==='i'?.26+.12*n:Math.min(2.3,.42+.29*n)):
    Math.max(B[last],Math.min(1.6,.59+.05*n));
  var start=groups.indexOf(true), wind=start>0?B[start-1]:0;
  if(wind) duration=Math.max(duration,wind+.15*(last-start+1));
  var done=0;
  s.beats=B.map(function(t,i){
    if(i<start || s.wi==='musashi' || s.wi==='mihawk' || s.wi==='newton') return t;
    if(finish && B[last]>0) return ms(t/B[last]*duration);
    if(!groups[i] || single || buff) return ms(duration*(i+1)/B.length);
    done+=pieces[i];
    var f=done/count;
    return ms(wind+(duration-wind)*(kind==='a'?f*(1.7-.7*f):f));
  });
  var label=names[kind], hint=label+' '+count+(heal?'회':'타');
  if(buff) hint=label+' · '+duration+'초 뒤 나머지 강화';
  else if(single) hint=kind==='q'?'속공 한 방':ms(duration+(s.fall?s.fall.delay:0))+'초 모아 한 방';
  else if(channel) hint=label+' '+duration.toFixed(1)+'초 · '+count+(heal?'회 회복':'타')+' (이동 시 중단)';
  else if(kind==='f') hint+=' · 쓰러지면 다음 적';
  else if(kind==='d') hint+=' · 처음 맞은 적을 따라감';
  else if(kind==='m') hint+=' · 체력 35% 이하면 먼저 크게';
  else if(kind==='p') hint+=' · 이동 가능';
  else if(kind==='i') hint+=' · 처음에 절반 이상';
  var t=s.tempo={kind:kind,fireOnLanding:s.wi==='nol',name:label,count:count,pieces:pieces,channel:channel,heal:heal,buff:buff};
  if(buff) {
    t.early=s.eff.map(function(e){return opening(e)===(kind==='x');});
    if(!t.early.some(Boolean)||t.early.every(Boolean)) throw Error(s.name+' 강화 순서');
  }

  var desc=s.desc.split(' 약점:');
  if(!heal && count>total && total>1) {
    desc[0]=desc[0].replace(/(두|세|네|다섯|여섯) 번(?!째)/g,'$1 차례');
    if(s.wi==='luffy') desc[0]=desc[0].replace('다섯 차례 모두','다섯 묶음으로 총');
  }
  if(!heal && s.eff.some(function(e){return e.t==='wDmgN'||e.t==='wTop'||e.t==='wMore';})) {
    hint=hint.replace('모아 한 방','후 첫 타').replace('속공 한 방','속공').replace(/(\d+)타/,'본타 $1회');
  }
  if(s.wi==='junghyuk' && s.wa) desc[0]=desc[0].replace('세 차례 내리긋고','세 차례에 걸쳐 열두 번 긋고');
  if(s.wi==='ali' && s.wa) desc[0]=desc[0].replace('손바닥 둘과 큰 주먹','백 번의 손바닥과 주먹');
  if(s.wi==='lubu') hint='모아 치기';
  s.desc=hint+'. '+desc.join(' 약점:');
}
book.forEach(function(row){
  var r=row.split(' ');
  for(var i=0;i<r.length;i+=3) {
    compose(D.SKILLS[D.wiUlt(r[i],false)],r[i+1]);
    compose(D.SKILLS[D.wiUlt(r[i],true)],r[i+2]);
  }
});


D.ultPart=function(Q) {
  var t=Q.tempo,i=Q.bi,n=t.pieces[i],j=Q.sub||0,k=t.kind;
  if(n<2) return null;
  var begin=i?Q.at[i-1]:0,end=Q.at[i],f=(j+1)/n,lo=j/n,hi=f;
  if(t.buff || t.heal) f=j/(n-1);
  if(k==='p' && !i) f=t.fireOnLanding?j/(n-1):.04+.96*j/(n-1);
  if(k==='j') {lo=0;hi=1;}
  if(k==='d' && n>1) f=j===0?.1:.75+.25*j/(n-1);
  if(k==='a') f=f*(1.65-.65*f);
  if(k==='s' && n>2) f=(j+1+3*Math.floor(j/3))/(n+3*Math.floor((n-1)/3));
  if(k==='b' && t.pieces.length===1 && j<n-1) f*=.62;
  if(k==='t'||k==='u'||(k==='b' && t.pieces.length===1)) { lo*=lo; hi*=hi; }
  if(k==='d') { lo=j?.16+.84*(j-1)/(n-1):0; hi=.16+.84*j/(n-1); }
  if(k==='p'||k==='i') { lo=j?.5+lo*.5:0; hi=.5+hi*.5; }
  return {at:begin+(end-begin)*f,lo:lo,hi:hi,first:j===0,more:j+1<n};
};
D.ultEffects=function(s,t,part) {
  if(t.kind==='j') {
    if(part.first) return s.eff.filter(function(e){return e.t==='dmg';});
    return [Object.assign({},s.eff.find(function(e){return e.t==='wFlurry';}),{n:1})];
  }
  return s.eff.filter(function(e,idx){
    if(t.buff) return t.early[idx]===part.first;
    if(t.heal) return e.t==='heal' || part.first;
    return e.t==='dmg' || !part.more;
  });
};

D.tempoHeal=function(o,v,amt) {
  var part=o.part, lo=part.lo, hi=part.hi;
  if(o.triage) {
    if(o.pools[v.id]==null) o.pools[v.id]=v.hp<=v.mhp*.35;
    if(o.pools[v.id]) { lo=part.first?0:.7+lo*.3; hi=.7+hi*.3; }
  }
  return Math.round(amt*hi)-Math.round(amt*lo);
};

D.tempoNext=function(sim,q,s) {
  var best=null,near=Infinity;
  sim.foes(q.u).forEach(function(v){
    var r=D.fpDist(q.u,v), d=D.fpDist(q.tgt,v);
    if(v.side==='neutral'||r<s.rng[0]||r>(q.tempo.reach||s.rng[1])||d>=near) return;
    best=v; near=d;
  });
  return best;
};


D.tempoRound=function(pool,key,x) {
  if(!pool) return x;
  x+=(pool[key]||0);
  var value=Math.round(x); pool[key]=x-value; return value;
};
})(DS);

(function(A){
'use strict';

A.register('arc',{
  genghis:     ['flock',0,'flight'],
  robinhood:   ['recurve',0,'flight'],
  jangyeongsil:['salvo',0,'field'],
  jumong:      ['recurve',1,'channel'],
  williamtell: ['recurve',2,'flight'],
  choemuseon:  ['salvo',1,'field'],
  link:        ['recurve',3,'trap'],
  yangmanchun: ['recurve',4,'channel'],
  legolas:     ['flock',1,'flight'],
  odysseus:    ['salvo',2,'summon'],
  nol:         ['salvo',3,'field'],
  youngi:      ['chorus',0,'field'],
  klintu:      ['flock',2,'flight'],
  gonan:       ['toss',0,'strike'],
  kate:        ['flock',3,'flight'],
  cyclops:     ['cutter',0,'channel'],
  yelena:      ['breech',0,'strike'],
  usopp:       ['toss',1,'flight','#34983f','#effe86'],
  krillin:     ['cutter',1,'flight'],
  fern:        ['relay',0,'channel'],
  nobara:      ['bind',0,'trap'],
  aki:         ['bind',1,'avatar'],
  inumaki:     ['chorus',1,'channel'],
  khun:        ['relay',1,'field'],
  huidong:     ['toss',2,'flight'],
  goni:        ['cutter',2,'flight'],
  judy:        ['chorus',2,'strike'],
  catwoman:    ['relay',2,'strike'],
  nick:        ['toss',3,'flight'],
  riza:        ['breech',1,'strike'],
  hansolo:     ['breech',2,'strike'],
  sasha:       ['flock',4,'flight'],
  quill:       ['relay',3,'flight'],
  rocket:      ['salvo',4,'field'],
  greenarrow:  ['recurve',5,'flight'],
  akai:        ['breech',3,'channel'],
  kamo:        ['cutter',3,'channel'],
  haewonmaek:  ['bind',2,'trap'],
  tenten:      ['relay',4,'summon']
},function(g,p,D){
  var v=p.v,M=p.mode,A=p.aw,t=p.t,h=p.h,q=p.tail,Q=q*(2-q),f=1-q,F=p.pulse;
  var H=p.hue,L=p.light,B='#18152f',W='#fffdea',pi=Math.PI,S=Math.sin,C=Math.cos,sat=D.sat;
  var i,j,s,n,d,a,b,r,u,w,k,x,y,l=p.len,X=p.tx-p.x,Y=p.ty-p.y,T=p.targets,N=T.length;
  var line=D.line,flash=D.spark;
  function at(x,y,a){g.save();g.translate(x,y);g.rotate(a);}
  function plate(c,o){
    var old=g.globalAlpha;g.globalAlpha*=sat(o);g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var j=4;j<arguments.length;j+=2)g.lineTo(arguments[j],arguments[j+1]);
    g.closePath();g.fillStyle=c;g.fill();g.globalAlpha=old;
  }
  function silk(x,y,u,v,b,d,w,c,o){
    var old=g.globalAlpha;g.globalAlpha*=sat(o);g.fillStyle=c;g.beginPath();g.moveTo(x,y);
    var a=Math.atan2(d-y,b-x),dx=w*S(a),dy=w*C(a);
    g.quadraticCurveTo(u-dx,v+dy,b,d);g.quadraticCurveTo(u+dx,v-dy,x,y);g.fill();g.globalAlpha=old;
  }
  function dart(x,y,a,r,c,o){
    at(x,y,a);g.scale(r,r);
    plate(c,o,-17,-3,-11,-1,-7,-1,-10,-4,1,0,-10,4,-7,1,-11,1,-17,3,-15,0);
    plate(L,o,-15,0,-6,-.9,-7,-2,1,0,-6,1);g.restore();
  }

  function toward(i){
    var dx=T[i].x-p.x,dy=T[i].y-p.y;
    at(0,0,Math.atan2(dy,dx));return Math.sqrt(dx*dx+dy*dy);
  }
  at(p.x,p.y,0);
  if(M==='recurve'||M==='flock'){
    var fan=M==='flock',again=fan?(v===1||v===4):A&&v===0,step=fan?.1:.52,second=again&&t>=step;
    k=again?(second?sat((t-step)/(fan?.3:.56)):sat(t/step)):h;
    d=fan?.31:v===4?.66:v===1?.35:.49;
    u=sat((k-d)/(1-d));b=sat(k/d);w=b*(1-sat(u*5))-.27*S(5*pi*u)*(1-u);
    r=(A?21:16)+(v===1?3:0)-3*w-8*Q;
    at(0,0,p.a+(fan?(v-2)*.14*(1-u):0));
    for(s=-1;s<=1;s+=2){
      at(8,0,0);g.scale(1,s);
      x=-2-9*w;
      plate(B,f,0,-2,6,4,1,r*.7,x+4,r-3,x,r,-1,6);
      plate(H,f,0,0,5,4,x+5,r-4,x,r,x-2,r-5,-1,7);
      silk(2,0,5,r*.4,x,r,2,L,f);
      line(g,x,r,-3-17*w,0,.95,L,f);
      if(A)plate(L,f,2,8,9,r*.9,4,r*.7,x+3,r+5,1,r*.57);
      g.restore();
    }
    if(!fan){
      x=(5-17*w)*(1-u)+l*u+Q*6;
      y=(v===4?-15:v===0?6:0)*S(pi*u);
      if(second)dart(l,0,0,1.18,H,f);
      if(v===5&&A)for(s=-1;s<=1;s+=2)dart(x-4,y+s*10*(1-u),-.2*s,.8,L,f);
      silk(x,y,x-l*u*.32,y*1.4,4+l*u*Q,0,v===1?7:3,H,.74*f);
      dart(x+8*(1-u),y,y?Math.atan2((v===4?-15:6)*pi*C(pi*u),l):0,v===1?1.75:1.14,H,f);
      if(v===3||v===2)for(i=0;i<(v===3?4:2);i++){
        at(l,0,i*pi/(v===3?2:1)+(v===3?pi*b*(A?2:1):.8*Q));
        r=10+14*(1-u);plate(H,f,r,-6,r+4,0,r,6,r+1,0);line(g,r+2,0,r-5,0,1.25,L,f);g.restore();
      }
      if(v===4&&A)for(i=-1;i<=1;i++){
        at(1-4*Math.abs(i),i*12,0);plate(H,f,0,-6,8,-5,11,0,8,5,0,6,3,0);line(g,7,-4,9,0,1.5,L,f);g.restore();
      }
      if((v===0||v===5)&&q>0)for(i=1;i<N;i++){
        x=T[i].x-p.tx;y=T[i].y-p.ty;a=Math.atan2(y,x)-p.a;d=Math.sqrt(x*x+y*y)*sat(2*Q);
        dart(l+C(a)*d,S(a)*d,a,.83,H,f);
      }
    }
    g.restore();
    if(fan)for(i=0;i<N;i++){
      d=toward(i);s=i%2?1:-1;j=i-(N-1)*.5;
      a=sat((k-.08-i*.052)/(.92-i*.052));x=7-8*w+(d-7)*a;
      b=v===1?(second?-1:1)*12:v===4?-5*Math.sign(T[i].x-p.x):v===2?0:s*(7+i);
      y=(j*4+(A?7:0)*s)*(1-a)+b*S(pi*a*(v===3?2:1));
      silk(x,y,x*.62,y*1.8,x*Q,0,A?3:2,H,.66*f);
      dart(x,y,Math.atan2(-j*4+b*pi*C(pi*a),d),.82,H,f);
      if((A||v===3)&&a>.82)flash(g,d,0,3+S(q*pi)*5,L,f);
      g.restore();
    }
  }else if(M==='salvo'){

    n=v===1?3:v===2?(A?4:3):4;
    at(0,0,p.a);
    if(v===0||v===1){
      r=(A?22:17)-6*F;plate(B,f,4,-11,r,-9,r,9,4,11,7,0);
      for(i=0;i<n;i++){
        y=(i-(n-1)*.5)*(v?7:5);x=r-(p.beat===i?4*F:0);
        line(g,4,y,x,y,4,H,f);line(g,x-3,y,x+1,y,2,i<=p.beat?B:L,f);
        if(A){
          line(g,3,y-2,x-1,y-2,.7,L,f);
          if(i===p.beat)plate(L,F,x,y-4,x+17*F,y,x,y+4);
        }
      }
    }else dart(l*sat(h*3)+4,0,0,1.3,H,f);
    g.restore();at(X,Y,0);
    if(v===2){
      y=-37*S(pi*h);silk(0,0,-5,y*.8,0,y,4,H,f);flash(g,0,y,8,L,f);
      for(i=0;i<n;i++){
        a=2*pi*i/n+(A?h*1.5:0);d=(27-18*h)*(1+Q);
        at(C(a)*d,S(a)*d*.68,0);line(g,0,5,0,-12,1.3,L,f);
        plate(H,f,0,-12,12,-10+3*S(i+15*t),8,-7,11,-3,0,-5);g.restore();
      }
    }else if(v===3){
      for(i=-3;i<=3;i++){
        u=sat(h*2.5-Math.abs(i)*.35);x=i*(4+5*u);y=(A?-26:-16)*u*f*(.84+.16*S(i+27*t));
        silk(x,5,x-7,y*.4,x+(A?10:4)*S(13*t+i),y,6,H,f);flash(g,x,2+y*.35,3,L,f);
      }
    }else for(i=0;i<n;i++){
      k=t-p.fall-(p.times&&p.times[i]||0);if(k<-.27||k>.29)continue;
      u=sat(1+k/.27);b=sat(k/.29);j=i-(n-1)*.5;
      x=j*(A?12:8)-(1-u)*(v===1?X:12);y=-(1-u)*(v===1?Y+99*u:58)+5*S(8*i);
      if(v===4){
        x=j*(7+12*b);y=-12*(1-u)-19*S(pi*b);
        if(k<0){at(x,y,u*(A?6:3));D.ring(g,0,0,A?5:3,4,H,f);line(g,4,0,9,0,2,L,f);g.restore();continue;}
      }
      if(k<0){dart(x,y,v===1?Math.atan2(Y+99*(2*u-1),X):pi*.42,A?1.27:.9,H,f);}
      else for(s=-1;s<=1;s+=2){
        d=(A?21:15)*s*b;silk(x,y,x+d*.4,y-27,x+d,y-16*b,6,H,1-b);flash(g,x+d,y-16*b,5*(1-b),L,1-b);
      }
    }
    g.restore();
  }else if(M==='cutter'){

    at(0,0,p.a);
    var times=v===0?(A?[.3,.5,.86]:[.3,.6]):v===1?(A?[.56,.72,.88]:[.62]):v===2?(A?[.36,.52,.68,1.42]:[.34,.56,.9]):[A?.42:.32];
    for(s=-1;s<=1;s+=2){
      r=13*(1-h)+4+F*4;
      if(v===3)silk(-9,s*r,9,s*r*1.7,14,0,7,H,f);
      else plate(H,f,5,s*r,12,s*(r-4),20,s*r,11,s*(r+1),8,s*(r+5));
      line(g,5,s*r,12,s*(r-4),1,L,f);
      if(v===1&&p.beat>=0)line(g,4,s*Q*10,l,s*Q*10,1+F,L,f);
    }
    for(i=0;i<times.length;i++){
      k=t-times[i];if(k<-.42||k>.25)continue;
      u=sat(1+k/(v===1?.34:.24));b=sat(k*4);x=10+(l-10)*u;
      w=A&&i===times.length-1?1.5:1;
      line(g,x*b,0,x,0,(v===0?9:3)*w,H,.72*(1-b));line(g,x*b,0,x,0,w*1.4,L,1-b);
      if(v===1){
        at(x,0,0);g.scale(.5+.28*S(pi*u),w);g.rotate(15*t);
        g.beginPath();for(j=0;j<20;j++){r=j%2?8:14;g.lineTo(r*C(pi*j/10),r*S(pi*j/10));}
        g.closePath();g.globalAlpha*=1-b;g.fillStyle=H;g.fill();D.ring(g,0,0,6,3,L,1);g.restore();
      }else if(v===2){
        at(x,7*(1-u)*(i-1),pi*u+.27*i);g.scale(w,.13+w*Math.abs(C(2*pi*u)));
        plate(B,1-b,-6,-9,6,-9,6,9,-6,9);plate(H,1-b,-5,-8,5,-8,5,8,-5,8);
        plate(L,1-b,0,-6,4,0,0,6,-4,0);g.restore();
      }else{
        dart(x,0,0,w,H,1-b);flash(g,x,0,8*w,L,1-b);
        if(A)for(s=-1;s<=1;s+=2)silk(8,0,x*.65,s*(v===3?11:5),x,0,s*3,H,1-b);
      }
    }
    g.restore();
  }else if(M==='breech'){

    at(0,0,p.a);k=v===2?.16:v===3?.59:.39;u=sat((h-k)/(1-k));w=S(pi*sat(1.8*u));
    r=15+3*v-8*w;plate(B,f,3,-3,r,-3,r+2,2,9,2,5,8,3,7);
    line(g,5,-2,r,-2,2,H,f);line(g,r-5,-2,r,-2,1.2,L,f);
    for(s=-1;s<=1;s+=2){
      y=s*(3+9*w);plate(H,f,9,y,13,y+s*3,r+5,y,r,y-2*s);
      if(A)silk(r,y,r+9,s*12,r+16,0,4,L,f);
    }
    x=r+(l-r)*u;
    if(u>0){
      k=u*.62+q*.38;at(10-k*25,-38*S(pi*k)*Math.sign(C(p.a)),k*10);
      plate(L,f,-4,-1,3,-1,3,1,-4,1);g.restore();
      line(g,r+(x-r)*Q,0,x,0,v===2?5:2,H,f);flash(g,x,0,4+w*7,L,f);
    }
    n=v===0?3:v===1?4:v===3?6:2;
    for(i=0;i<n;i++){
      at(l,0,pi*2*i/n+(A?pi:1)*(1-u)+v*.25);
      b=8+(v+3)*3*(1-u);
      plate(H,f,b,-6,b+4,0,b,6,b+1,0);line(g,b-5,0,b+4,0,1.3,L,f);g.restore();
    }
    g.restore();
  }else if(M==='toss'){

    at(0,0,p.a);u=sat((h-.34)/.66);
    b=6-14*sat(h/.34)*(1-sat(u*6));
    for(s=-1;s<=1;s+=2){
      plate(H,f,3,0,7,s*10,13,s*12,11,s*7,8,0);line(g,12,s*10,b,0,1.5,L,f);
    }
    g.restore();n=v===1||v===2?N:1;
    for(i=0;i<n;i++){
      x=n===1&&v!==1&&v!==2?X:T[i].x-p.x;y=n===1&&v!==1&&v!==2?Y:T[i].y-p.y;
      a=sat((h-.34-.05*i)/(.66-.05*i));r=v===0?(A?23:0):v===2?31:18;
      k=-r*Math.abs(S(pi*a*(v===0&&A?2:1)));
      x=x*a+C(p.a)*b*(1-a);y=y*a+S(p.a)*b*(1-a)+k;
      silk(0,0,x*.49,y*.42+k,x,y,3,H,.65*f);
      at(x,y,v===0&&!A?p.a:a*pi*(A?4:2));
      if(v===0&&!A)dart(0,0,0,1,H,f);
      else if(v===3||v===2){
        plate(v===3?'#afaaff':L,f,-5,-4,-3,-8,4,-8,6,-4,5,6,-5,6);
        line(g,0,4,0,11,3,H,f);line(g,-3,-4,-3,1,1,W,f);
      }else{
        w=v===0?3+6*a:3;D.ring(g,0,0,w,w,H,f);flash(g,0,0,w,L,f);
      }
      g.restore();
      if(v===1&&A&&q===0)for(s=-1;s<=1;s+=2)plate('#ff8036',a,x,y,x+s*9,y-11,x+s*7,y-3);
      if(q>0&&v!==0)for(s=-1;s<=1;s+=2)silk(x,y+4,x+s*3,y-12*Q,x+s*13*Q,y-11*Q,5,A?'#ff8c32':H,f);
    }
  }else if(M==='bind'){

    k=v===1?(A?.62:.88):v===0?.3:A?.42:.52;u=sat(t/k);
    at(0,0,p.a);
    for(s=-1;s<=1;s+=2){
      silk(4,0,l*.52,s*28*S(pi*u),u*l,0,s*3,H,f);dart(l*u,0,0,.84,H,1-u);
    }
    g.restore();at(X,Y,0);n=v===1?2:3;
    for(i=0;i<n;i++){
      a=2*pi*i/n+(v===0?-.4:v===1?pi*.85:t*3+q);
      at(0,0,a+(A?.68*S(t*7)*(1-h):0));x=(1-u)*19+9-F*6+Q*19;
      if(v===0){
        x+=p.beat<i?10:0;line(g,x-8,0,x+6,0,3,B,f);line(g,x-7,0,x+6,0,1,L,f);
        line(g,x+6,-5,x+6,5,3,H,f);
      }else if(v===1){
        plate(B,f,x,-19,x+10,-10,x+5,11,x-2,17,x-4,6,x+1,8,x-4,-3,x+1,-1);
        silk(x,-19,x+13,4,x-2,17,6,H,f);line(g,x-4,-3,x+1,-1,1.4,L,f);
      }else{
        silk(x,-19,x+17,1,x-8,21,7,B,f);silk(x,-17,x+11,3,x-9,22,3,L,f);
        if(!A)plate('#e42c45',f,x,-6,x+5,-6,x+5,6,x,6);
      }
      if(A&&F>0)plate(L,F,0,0,13,-5,10,-2,26,-3,7,3,8,0);
      if(h>.6&&v===0){r=31*sat((1-h)/.4);silk(r,-16,r+18,0,r,16,6,A?B:H,f);}
      g.restore();
    }
    g.restore();
  }else if(M==='chorus'){

    if(v===0){
      u=sat(2*h);r=(A?25:19)*u;
      line(g,0,-17*u,0,9,2,L,f);
      for(i=-3;i<=3;i++){
        a=(i+.5)*.42+(A?0:h*5);b=a-.42;
        x=r*C(a-pi/2);y=r*S(a-pi/2)-5;
        plate(i%2?L:H,.85*f,0,-4,x,y,r*C(b-pi/2),r*S(b-pi/2)-5);
        line(g,x,y,x*(1+q),y+q*27,1,L,f);
      }
    }else{
      at(0,0,p.a);r=7+F*5;plate(H,f,4,-3,17,-r,17,r,4,3);line(g,16,-r,16,r,2,L,f);g.restore();
      k=v===2?h:p.beat<0?sat(t/.4):p.beat===0?sat((t-.4)/(A?.18:.2)):sat((t-(A?.58:.6))/(A?.6:.4));
      for(i=0;i<(v===2?1:N);i++){
        d=v===2?l:toward(i);if(v===2)at(0,0,p.a);
        x=d*k;r=6+6*k+F*4;
        for(j=0;j<(A?3:2);j++)silk(x-6*j,-r,x+r-6*j,0,x-6*j,r,4,j%2?L:H,f);
        if(A&&q>0)line(g,d-5,-r,d+5,r,2,L,f);g.restore();
      }
    }
  }else if(M==='relay'){

    for(i=0;i<N;i++){
      d=toward(i);s=i%2?1:-1;u=sat((h-i*.073)/(.7-i*.04));r=9+5*S(pi*u);
      y=s*(r+3*(i>>1));x=5+u*(d-5);b=y*(1-u);
      if(v===2||v===4){
        k=(A?32:21)*S(pi*u)*s;if(A)b+=s*12*S(2*pi*u);
        silk(3,0,x*.61,k,x,b,v===2?5:7,H,f);
        silk(3,0,x*.61,k-3,x,b,1.8,L,f);
        if(v===4)line(g,4,y-6,4,y+6,4,L,f);
      }else{
        k=v===1?y*(1-sat((u-.64)/.36)):b+8*S(pi*u*v)*s;if(A)k+=s*13*S(pi*u);
        at(5,y,u*(A?pi*2:pi));w=v===3?3:6;
        plate(B,f,-w,-5,w,-5,w,5,-w,5);plate(H,f,1-w,-4,w-1,-4,w-1,4,1-w,4);
        line(g,-w,-4,w,-4,1.4,L,f);g.restore();
        line(g,5,y,x,k,2.5,H,.78*f);b=k;
      }
      if(v===2)flash(g,x,b,6,L,f);
      else if(v===1)plate(L,f,x-4,b-4,x+4,b-4,x+4,b+4,x-4,b+4);
      else dart(x,b,-s*.4,.76,A?L:H,f);
      if(A&&u===1)line(g,x-4,-10-8*q,x+6,8+8*q,1.7,H,f);
      if(v===3)plate(L,f,3,y-2,-7-8*u,y,3,y+2);
      g.restore();
    }
  }
  g.restore();
});
})(DS.direction);

(function(A){
'use strict';

A.register('fly',{
  davinci:       ['hangar',0,'summon'],
  icarus:        ['stoop',0,'flight'],
  honggildong:   ['grapnel',0,'rush'],
  daenerys:      ['strafe',0,'summon'],
  peterpan:      ['updraft',0,'buff'],
  thor:          ['thunder',0,'strike'],
  jeongpyeonggu: ['hangar',1,'flight'],
  seonnyeo:      ['updraft',1,'avatar'],
  aladdin:       ['hangar',2,'flight'],
  earhart:       ['strafe',1,'flight'],
  narae:         ['flock',0,'flight'],
  ribawi:        ['grapnel',1,'rush'],
  toni:          ['lens',0,'channel'],
  sera:          ['flock',1,'avatar'],
  sam:           ['stoop',1,'flight'],
  joaquin:       ['flock',2,'summon'],
  johnny:        ['flare',0,'avatar'],
  vegeta:        ['lens',1,'channel'],
  frieza:        ['lens',2,'channel'],
  ochako:        ['crags',0,'field'],
  mikasa:        ['grapnel',2,'strike'],
  hitsugaya:     ['flock',3,'summon'],
  mustang:       ['flare',1,'field'],
  pororo:        ['stoop',2,'flight'],
  douner:        ['flock',4,'flight'],
  beru:          ['flock',5,'avatar'],
  superman:      ['lens',3,'channel'],
  buzz:          ['stoop',3,'flight'],
  tinker:        ['flock',6,'flight'],
  carol:         ['lens',4,'avatar'],
  storm:         ['thunder',1,'field'],
  kara:          ['stoop',4,'strike'],
  marco:         ['updraft',2,'avatar'],
  boba:          ['strafe',2,'rush'],
  tatsumaki:     ['crags',1,'channel'],
  hange:         ['grapnel',3,'trap'],
  kaitokid:      ['flock',7,'rush'],
  gohan:         ['lens',5,'channel'],
  ulquiorra:     ['stoop',5,'strike']
},function(g,p,D){
  var m=p.mode,v=p.v,aw=p.aw,H=p.hue,L=p.light,B='#17203e';
  var sat=D.sat,pi=Math.PI,tau=pi*2,S=Math.sin,C=Math.cos;
  var t=p.t,h=p.h,z=p.tail,k=p.pulse,dx=p.tx-p.x,dy=p.ty-p.y,aim=p.a,far=p.len;
  var list=p.targets,n=list.length,i,j,a,b,s,x,y,r,u,q,l,w,e,d,f;
  function at(x,y,a){g.save();g.translate(x,y);g.rotate(a);}
  function end(c,o){
    var old=g.globalAlpha;g.globalAlpha*=sat(o);g.fillStyle=c;g.fill();g.globalAlpha=old;
  }
  function cut(c,o){
    g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var i=4;i<arguments.length;i+=2)g.lineTo(arguments[i],arguments[i+1]);
    end(c,o);
  }
  function sweep(c,o,x,y,a,b,u,v,w){
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(a,b,u,v);
    var k=w/(Math.sqrt((u-x)*(u-x)+(v-y)*(v-y))||1);
    g.quadraticCurveTo(a+(v-y)*k,b-(u-x)*k,x,y);end(c,o);
  }
  function wing(s,fold,span,type){
    at(0,0,s*fold);g.scale(span,s*span);
    if(type===1)cut(H,1,4,0,1,14,-5,21,-5,13,-10,15,-6,2);
    else if(type===2){
      g.beginPath();g.moveTo(4,0);g.lineTo(5,12);g.lineTo(-8,22);
      g.quadraticCurveTo(-4,14,-12,13);g.quadraticCurveTo(-5,9,-10,4);g.lineTo(4,0);end(H,.94);
    }else cut(H,1,5,0,4,10,0,17,-8,23,-4,15,-11,19,-6,11,-13,14,-7,4);
    cut(L,.94,4,0,3,11,type===1?-5:-7,21,0,10,0,4,-6,5);
    cut(B,.76,-1,6,-2,11,-8,14);g.restore();
  }
  function rock(x,y,a,r){
    at(x,y,a);g.scale(r,r);
    cut(B,1,-5,-2,-1,-6,4,-5,6,1,2,5,-4,4);
    cut(H,1,-4,-2,0,-5,4,-4,1,1,-3,3);
    cut(L,.95,0,-5,4,-4,2,-2,-4,-2);g.restore();
  }
  at(p.x,p.y,0);
  if(m==='stoop'){

    u=sat(h*1.42);b=S(pi*u);a=v===0?tau*2*u:v===2?tau*u:0;
    r=v===4?47:25+v*2;q=1-(1-u)*(1-u);
    x=dx*q+(v===2?12*S(tau*u):0);y=dy*q-r*b;
    e=sat((h-.704)*2.3+z);
    if(e<.8){
      at(x,y,a+Math.atan2(2*dy*(1-u)-r*pi*C(pi*u),2*dx*(1-u)));
      g.globalAlpha*=sat(1-e*1.3);
      for(s=-1;s<=1;s+=2){
        if(v===4||v===0)sweep(v===4?'#fa2548':H,1,5,0,-16,s*(8+6*S(25*t)),-31,s*(9+3*v),s*15);
        else wing(s,-.25+u*1.3-e,1+b*.12,v===5?2:v===1||v===3?1:0);
        if(aw)sweep(L,.9,-26,s*(10+6*C(t*23)),-9,-s*8,8,0,s*5);
      }
      cut(H,1,-21,-5,6,-4,aw&&v===5?23:11,0,6,4,-21,5,-12,0);
      cut(L,1,-10,-2,aw&&v===5?21:10,0,-12,2);g.restore();
    }
    for(s=-1;s<=1&&e>0;s+=2){
      q=s*(7+e*(aw?31:18));y=6-17*S(e*pi);
      sweep(H,1-e,dx,dy+5,dx+q,dy+12,dx+q,dy+y,s*14);
      sweep(L,1-e,dx,dy+6,dx+q,dy+9,dx+q,dy+y,s*5);
      if(aw)sweep(L,1-e,dx+q*.5,dy+3,dx+q*.64,dy-12,dx+q*1.2,dy-14+9*e,s*6);
    }
  }else if(m==='hangar'){

    u=v?h:sat(h*3);x=dx*u;y=dy*u-(v===2?8+6*S(t*16):22)*sat(t*5);
    if(v===2){
      at(x,y,aim);w=5*S(t*19);
      cut(H,1,-15,-7+w,0,-7,15,-7-w,15,7-w,0,7,-15,7+w);
      for(s=-1;s<=1;s+=2){
        sweep(L,1,-24,9*s+w,-13,4*s+w,15,s*6-w,4*s);
        if(aw||s===1)D.spark(g,-6-z*8,s*(3+z*12),5,L,1);
      }
      cut(L,1,-6,0,1,-4,8,0,1,4);g.restore();
    }else{
      for(i=0;i<(aw&&!v?3:1);i++){
        a=6*t+tau*i/3;at(x+(v?0:16*C(a)*u),y+(v?0:6*S(a)*u),v?aim:a+pi/2);
        r=i?.55:.86;g.scale(r,r);
        for(s=-1;s<=1;s+=2){
          wing(s,.28+.38*S(t*15+i),1,1);D.line(g,-10,0,0,12*s,1,B,1);
        }
        cut(B,1,-13,-3,5,-4,11,0,3,4,-13,3,-9,0);cut(L,1,-9,-1,9,0,-7,2);g.restore();
      }
      for(i=0;i<p.count;i++){
        a=i===p.count-1?(v?(aw?1.16:.78):(aw?1.34:1.16)):.42+i*(aw?.14:.16);
        u=1+(t-a)/.22;if(u<=0||u>1.24)continue;
        q=v?h:1;e=6*(a-.22)+(aw?i*tau/3:0);
        x=q*dx+(v?0:16*C(e));y=q*dy-22*(1-u*u)+(v?0:6*S(e)*(1-u));
        D.line(g,x,y,x,y-9*u,2,L,.94);rock(x,y,9*t,v&&aw&&i===4?1.6:.72);
      }
    }
  }else if(m==='strafe'){

    at(0,0,aim);q=v?h:0;x=q*far;y=v?5*S(h*tau)*(1-q):0;
    at(x,y,0);
    for(s=-1;s<=1;s+=2){
      if(v===2)cut(H,1,8,s*3,-11,s*7,-29-8*k,s*4,-8,0);
      else wing(s,.4+.5*S(t*17),1,v===0?2:0);
      sweep(L,.85,0,0,-14,s*(14+3*k),-32,s*(4+3*S(18*t)),s*3);
    }
    g.restore();
    for(i=0;i<(v?3:2);i++){
      a=v?.1+.25*i:.15+.35*i;u=1+(t-a)/(i?.19:.14);
      if(u<0||u>1.9)continue;
      r=sat(u);b=1-sat(u-1);e=v?sat(a/.6-.31)*far:0;
      q=e+(far-e)*r;
      for(s=-1;s<=1;s+=2){
        a=s*(v?6:aw?12:5);w=v?5:13;
        sweep(H,b,e,a*(1-r),q*.7+e*.3,a,q,0,s*w);
        sweep(L,b,e,0,q*.7+e*.3,a,q,0,s*3);
        if(aw&&v)cut(L,b,q+4,0,q-14,s*7,q-10,0);
        if(v===2&&aw&&i===2)cut(H,b,q+9,0,q-1,s*4,q-15,s*4,q-22,s*8,q-19,0);
      }
      if(aw&&!v)sweep(L,b,0,0,q*.5,-4*S(t*25),q,0,7);
    }
    g.restore();
  }else if(m==='updraft'){

    q=S(pi*h*.5);b=8*q+14*z;
    for(s=-1;s<=1;s+=2){
      at(0,-3,-pi/2);wing(s,.85-q*1.35+.25*S(t*12),.54+.56*q,0);g.restore();
      for(i=0;i<(aw?3:2);i++){
        u=(p.f+i*.31)%1;x=s*(8+u*18);y=9-(v===0?28:17)*u;
        if(v===1)x*=C(t*9+i);
        sweep(H,S(pi*u),s*4,6,s*(v===1?36:10),y+7,x,y,s*(v===2?16:8));
        sweep(L,S(pi*u),s*3,4,s*12,y+6,x,y,s*5);
        if(v===2)cut(L,S(pi*u),x-4,y,x,y-12,x+3,y-3,x,y+4);
      }
      if(aw&&v)cut(L,1-z,s*3,-6-b,s*25,-18-b,s*15,-5-b);
    }
    if(!v)for(i=aw?-1:0;i<=(aw?1:0);i++){
      y=-11-b+6*i;cut(L,1,-8,y+4,0,y-3,8,y+4,0,y+1);
    }
  }else if(m==='grapnel'){

    for(i=0;i<n;i++){
      x=list[i].x-p.x;y=list[i].y-p.y;s=i%2?-1:1;
      a=v===2?pi/2:v===1?t*(aw?24:17)+i:aim+s*(p.beat%2?.84:-.84);
      u=sat(t/(v===0?.22:.28));r=15*(1-k)+z*17;
      q=x*u-r*C(a);b=y*u-r*S(a);
      if(v)D.line(g,q,b,v===3?x:s*9,v===3?y:-12,1,L,.68*(1-z));
      at(q,b,a);g.globalAlpha*=1-z;
      if(v===3){
        cut(B,1,-12,-3,8,-3,14,0,5,3,-12,3);
        if(h>.68)D.spark(g,8,0,4+9*k,L,1-z);
      }
      for(j=-1;j<=1;j+=2){
        if(j===1&&!aw&&v!==2&&v!==1)continue;
        d=j*(v===2?3:9);sweep(H,1,-17,d,-2,-d,16,0,j*9);
        cut(L,1,-9,d*.4,11,-j,17,0,2,2*j);
      }
      if(aw&&h>.73)cut(L,1,-4,-16,0,3,-1,14,4,-3);
      g.restore();
    }
  }else if(m==='lens'){

    u=v===5?sat(h/.3):v===2?sat(t/.32):sat(h*2.5);q=v===5||v===2?k:1-z;
    b=v===5?-12*(1-u):-12*u*(1-z);
    if(v===4){
      for(j=0;j<5;j++){
        at(0,b,t*6+tau*j/5);cut(H,.62,4,-4,15+8*S(t*11),0,5,3);g.restore();
      }
    }
    if(v===2&&aw&&h>.49){
      r=sat((h-.55)/.45);D.glow(g,dx,dy-30+30*r*r,17,H,1);
      D.spark(g,dx,dy-30+30*r*r,10+5*z,L,1);
    }
    for(i=0;i<(v===2?n:1);i++){
      x=v===2?list[i].x-p.x:dx;y=v===2?list[i].y-p.y:dy;
      at(0,b,Math.atan2(y-b,x));d=Math.sqrt(x*x+(y-b)*(y-b));
      w=v===2?1.3:v===1?9:6;
      for(s=-1;s<=1;s+=2){
        l=s*(v===2?0:4+(1-u)*9);e=aw?l*C(t*22):l*.7;
        if(s===1&&v===2)break;
        if(i===0){
          cut(H,1,-8,l,4,l-5,10,l,4,l+5);D.spark(g,4,l,w+3*q,L,1);
          if(v===4||v===0)cut(L,1,-10+s*4,l-6,-1,l,-8+s*4,l+7,-4,l);
        }
        r=d*u;f=q+(1-u)*.4;
        sweep(H,f,4,l,r*.6,e*(aw?2:1),r,0,s*w*(aw?3:1.8));
        D.line(g,4,l,r,0,w*.54,L,f);
        if(aw&&v!==2)cut(L,.83*f,r-21,e*2,r,0,r-18,e);
      }
      g.restore();
    }
  }else if(m==='flare'){

    u=sat((h-.62)/.38);r=(8+20*sat(h*4))*(1-u*u)+36*S(z*pi*.5);
    for(i=0;i<(aw?4:3);i++){
      a=i*tau/(aw?4:3)+(v?.25:14*t);
      q=v?sat((t-.25-i*(aw?.14:.18))/.17):1;
      at(r*q*C(a),r*q*S(a)*.66,a+(v?0:pi/2-u*pi));
      w=11+k*7;cut(H,q,w,0,2,6,-12,3,-8,0,-24,-5,-6,-4,0,-7);
      sweep(L,q,-16,-5,0,4,w,0,9);g.restore();
    }
    if(aw&&u){D.glow(g,0,0,23*u,H,1-z);D.spark(g,0,0,(5+u*10)*(1-z),L,u);}
  }else if(m==='flock'){

    if(v===1||(v===7&&aw)){
      y=-12-10*sat(t*3);r=9+3*k;
      g.beginPath();g.arc(0,y,r,0,tau);end(L,aw?.94:.8);
      if(!aw){g.beginPath();g.arc(4,y-3,r*.86,0,tau);end(B,.98);}
    }
    if(v===4)for(i=0;i<4;i++)D.line(g,-11,5-2*i,14,-3-2*i,1,L,.8);
    if(aw&&(v===6||v===3)){
      at(0,-5,-pi/2);for(s=-1;s<=1;s+=2)wing(s,-.5+.44*S(t*17),.88,0);g.restore();
    }
    for(i=0;i<n;i++){
      s=i%2?-1:1;x=list[i].x-p.x;y=list[i].y-p.y;
      u=sat(t/(v===7?.36:v===1?.32:v===3?.34:v===6?.35:aw?.29:.2));
      a=aim+i*2.4+t*(v===3?13:8);r=(1-k)*u*(h<1?10:10-8*sat(z*3));
      q=x*u+r*C(a);b=y*u-22*S(pi*u)+r*S(a)-(aw?26*z:-9*z);
      if(u<1||(v===3&&!z)||v===4)sweep(H,.86-z,0,0,q*.54+s*8,b*.5-21,q,b,s*(v===3?11:5));
      at(q,b,(v===7||v===1?16*t:Math.atan2(y,x)+s*1.3*z));
      if(v===0){
        cut(H,1,-14,4,-4,-4,9,0,-4,5,-1,2);cut(L,1,-10,3,9,0,-3,2);
      }else if(v===1){
        sweep(H,1,-9,-6,16,0,-9,6,10);sweep(L,1,-9,-6,18,0,-9,6,3);
      }else if(v===2){
        cut(B,1,10,0,-5,-9,-2,0,-5,9);cut(H,1,8,0,-4,-7,1,0,-4,7);
        D.spark(g,4,0,4,L,1);
      }else if(v===3){
        for(j=0;j<(aw&&h>.8?5:2);j++){
          g.rotate(tau/5);cut(L,1,-4,0,5,-3,10+3*k,0,4,2);
        }
      }else if(v===4||v===6){
        D.spark(g,0,0,8,L,1);
        for(j=0;j<3;j++)D.line(g,-9,j*3-3,-16-4*S(t*31+j),j*3-3,1,H,1);
      }else if(v===5){
        for(j=0;j<3;j++)sweep(j===1?L:H,1,j*5-9,-10,j*5+3,0,j*5-9,10,6);
      }else{
        cut(L,1,-7,-5,7,-5,7,5,-7,5);cut(H,1,-4,0,0,-3,4,0,0,3);
      }
      if(aw&&z){
        w=7+5*S(30*t+i);cut(L,1,-13,-w,0,0,-13,w,-6,0);
      }
      g.restore();
    }
  }else if(m==='thunder'){

    u=sat(h*1.55);q=v?1:u*(1-sat(z*1.55));x=dx*q;y=dy*q-(v?0:17*S(q*pi));
    if(!v){
      at(x,y,t*(aw?26:18));cut(L,1,-2,-5,2,-5,1,14,-2,14);
      cut(B,1,-10,-10,9,-10,10,0,-9,1);cut(H,1,-9,-9,8,-9,7,-2,-7,0);
      cut(L,1,-9,-10,-5,-10,-6,0,-9,0);g.restore();
    }
    for(i=0;i<(aw?3:1);i++){
      a=v?x+(i-1)*10+13*C(t*12+i):0;b=v?y-43:0;
      if(v)sweep(H,1-z,x-15,b+i*5,x-2,b-14,x+15,b+4,12);
      for(j=1;j<=5;j++){
        q=j/5;r=(v?x:x*q)+S(pi*q)*10*S(31*t+4*j+i*2);e=v?y-43+43*q:y*q;
        D.line(g,a,b,r,e,3,H,1-z);D.line(g,a,b,r,e,1,L,1-z);a=r;b=e;
      }
    }
  }else if(m==='crags'){

    q=v?sat((h-.69)/.31):sat((h-.34)/.66);
    for(i=0;i<(aw?6:5);i++){
      s=i%2?-1:1;a=t*9+tau*i/6;r=21*(1-q*q)+z*24;
      x=dx+(v?(aw?s*r:r*C(a)):7*(i-(aw?2.5:2)));
      u=v||aw?q:sat(q*1.6-i*.15);y=dy-((v&&aw?10:26)+8*S(a))*sat(t*12)*(1-u*u);
      if(v&&aw)y=dy+7-(2-(i>>1))*10*sat(t*3);
      sweep(H,.8-z,x,y,x-s*7,y-11,x,y-21,s*7);
      rock(x,y,v&&aw?s*.36:a,(v&&aw?1.56:1.05)*(1-z*.5));
    }
  }
  g.restore();
});
})(DS.direction);

(function(A){
'use strict';

var rhythm={
  guanyu:[[.4,.78],[.38,.6,.98]], zhaoyun:[[.3,.55],[.28,.48,.85]],
  spartacus:[[.56,.8,1.24],[.56,.78,1,1.5]], baram:[[.38,.58,.98],[.4,.56,.72,1.35]],
  shuri:[[.3,.6],[.3,.5,.86]], gambit:[[.14,.34],[.14,.3,.52]],
  kaido:[[.42,.82],[.4,.62,1]], sabo:[[.34,.47,.6,1],[.34,.47,.6,1.16]],
  stark:[[.36,.64],[.34,.56,.92]], edward:[[.44,.64,1.14],[.44,.6,.76,1.4]],
  renji:[[.3,.62],[.32,.58,.95]]
};
A.register('pike',{
  guanyu:    ['wyrm',0,'flight'],
  zhaoyun:   ['vanguard',0,'rush'],
  leonidas:  ['phalanx',0,'buff'],
  zhangfei:  ['rupture',0,'field'],
  xiangyu:   ['rupture',1,'strike'],
  achilles:  ['riposte',0,'rush'],
  gwonyul:   ['hammer',0,'field'],
  hector:    ['phalanx',1,'counter'],
  lancelot:  ['auger',0,'rush'],
  spartacus: ['hammer',1,'avatar'],
  baram:     ['pierce',0,'strike'],
  tanjiru:   ['auger',1,'rush'],
  rokki:     ['retinue',0,'summon'],
  akua:      ['shoal',0,'flight'],
  mbaku:     ['rupture',2,'strike'],
  shuri:     ['pierce',1,'channel'],
  gambit:    ['riposte',2,'flight'],
  kaido:     ['rupture',3,'strike'],
  sabo:      ['riposte',3,'strike'],
  stark:     ['pierce',2,'strike'],
  byakuya:   ['retinue',1,'summon'],
  edward:    ['hammer',2,'avatar'],
  erwin:     ['vanguard',1,'rush'],
  jinwoo:    ['retinue',2,'summon'],
  bam:       ['pierce',3,'channel'],
  hyunsu:    ['rupture',4,'field'],
  robin:     ['pierce',4,'strike'],
  mando:     ['rupture',5,'strike'],
  frodo:     ['retinue',3,'summon','#268fed','#c8fcff'],
  okoye:     ['vanguard',2,'rush'],
  oberyn:    ['wyrm',2,'rush'],
  katakuri:  ['hammer',3,'trap'],
  maul:      ['auger',2,'rush'],
  renji:     ['wyrm',1,'channel'],
  orm:       ['shoal',1,'field'],
  endorsi:   ['vanguard',3,'rush'],
  saturn:    ['phalanx',2,'counter'],
  polnareff: ['riposte',1,'strike'],
  nightking: ['retinue',4,'summon']
},function(g,p,D){
  var pi=Math.PI,tau=pi*2,C=Math.cos,S=Math.sin,abs=Math.abs,sat=D.sat;
  var v=p.v,m=p.aw,H=p.hue,L=p.light,B='#151732',W='#fffcf1';
  var t=p.t,u=p.h,z=p.tail,k=p.pulse,d=p.len,dx=p.tx-p.x,dy=p.ty-p.y;
  var i,b,n,a,h,w,r,x,y,f,o,l,e,c,j=0,q=u,s=1,last=true,R=rhythm[p.id];
  if(R){
    R=R[m?1:0];
    while(j<R.length-1&&t>R[j]+.034)j++;
    b=j?R[j-1]+.034:0;q=sat((t-b)/(R[j]-b));last=j===R.length-1;s=j%2?-1:1;
  }
  function at(x,y,a){g.save();g.translate(x,y);g.rotate(a);}
  function cut(c,o){
    var alpha=g.globalAlpha;
    g.globalAlpha*=sat(o);g.fillStyle=c;g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var i=4;i<arguments.length;i+=2)g.lineTo(arguments[i],arguments[i+1]);
    g.closePath();g.fill();g.globalAlpha=alpha;
  }
  function bow(c,x,y,a,b,r,h,f,l){
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(a,b,r,h);g.quadraticCurveTo(f,l,x,y);g.fillStyle=c;g.fill();
  }
  function point(x,y,a,r){
    at(x,y,a);g.scale(r,r);
    cut(B,1,-16,-1.6,-9,-2,-11,-5,2,0,-11,5,-9,2,-16,1.6);
    cut(H,1,-16,-.8,-8,-1,-9,-4,1,0,-9,3,-8,1,-16,.8);
    cut(L,1,1,0,-9,-4,-6,-1,-12,0);g.restore();
  }
  function guard(x,y,a,r){
    at(x,y,a);g.scale(r,r);
    cut(B,1,-9,-7,0,-11,9,-7,8,4,0,12,-8,4);
    cut(L,1,-8,-6,0,-10,8,-6,7,3,0,10,-7,3);
    cut(H,1,-6,-5,0,-8,6,-5,5,2,0,8,-5,2);
    cut(W,.96,-5,-2,0,-6,5,-2,1,-3,0,5,-1,-3);g.restore();
  }
  at(p.x,p.y,0);
  if(p.mode==='phalanx'){

    f=v?u*u:sat(u*1.4);h=v?sat(5*(u-.8)+z):sat((u-.48)*2);
    if(v===2){
      at(9,9-20*(1-f),-.85*(1-f));D.line(g,0,0,0,-38,2,L,1);
      bow(H,-3,-31,-5,-50,20,-26,7,-36);bow(L,0,-37,10,-40,20,-26,10,-36);g.restore();
    }
    for(i=-1;i<=1;i++){
      x=i*(24-10*f+7*z);y=(i?4:9)+14*(1-f)-6*z;
      if(v===1){
        bow(H,x+8,7,x-16,-12*f,x+4,-23*f,x-6,-10*f);
        bow(L,x-3,-9*f,x-4,-25*f,x+8,-15*f,x,-20*f);
      }
      at(x,y,i*.4*(1-f));a=-pi*.5+i*(m?1:.65);
      r=6+(m?15:10)*S(pi*sat(.82*h+.55*z));
      if(m){b=a+(i?i:-1)*(.64-.36*h);point((r+2)*C(b),(r+2)*S(b),b,.85);}
      point(r*C(a),r*S(a),a,.95);guard(0,0,0,.65+.2*f-.12*abs(i));g.restore();
    }
  }else if(p.mode==='vanguard'){

    g.rotate(p.a);f=q*q*(2-q);x=d*f+10*z;n=v===2&&m?1:0;
    for(i=-n;i<=n;i++){
      y=i*(15-8*f)+s*5*S(pi*q);r=x-abs(i)*10;
      bow(H,r-35,y+4,r-20,y-6,r,y,r-22,y+1);
      point(r+7,y,0,i?.8:1.15);
      if(v===2)guard(r-9,y,.32,i?.46:.68);
    }
    if(!v||v===3){
      at(x-10,y,0);
      for(i=-1;i<=1;i+=2){
        h=i*(9+7*S(pi*q)+8*z);
        bow(v?H:W,4,0,-11,h*1.7,-23,h,-13,h*.55);
        if(m)bow(L,4,1,-8,h*1.25,-25,h*.45,-15,h*.77);
      }
      if(!v)cut(W,1,-9,5,-6,-6,-9,-13,-2,-9,6,-5,8,0,5,2,-1,-1,-3,6);
      else guard(-2,0,pi*.5,.83);g.restore();
    }
  }else if(p.mode==='auger'){

    g.rotate(p.a);x=d*u*(2-u)+z*12;
    for(i=-1;i<=1;i+=2){
      y=i*(m?11:8);a=v===2?(u*(m?3:2)+z)*pi+i*pi/2:i*(.45-u);
      bow(H,x,0,x-12,y*2,x-37,y*.7,x-15,y*.8);
      at(x,0,a);
      if(v===2){
        bow(H,19,0,15,-19,-3,-21,19,-18);
        cut(H,1,0,-3,16,-3,22,0,16,3,0,3);cut(W,1,4,-1,20,0,4,1);
      }else if(v){
        bow(L,-15,y,5,2*y,9,-y,-1,y);cut(H,1,-13,y,-3,0,-6,y,-2,y*1.7);
      }else point(6,y*(1-u),0,1.4);
      g.restore();
      if(m||!v)for(b=1;b<=4;b++){
        f=sat((u+z-.14*b)*4);r=d*b/5;h=y*f;
        if(f)cut(L,1-f*.64,r-6,h,r,0,r+7,-h,r+1,-h*.25);
      }
    }
  }else if(p.mode==='wyrm'){

    g.rotate(p.a);f=sat(q*1.18-.18);x=d*f*f+9*z;
    if(!v&&!last){
      at(0,0,s*(q*4-3));D.line(g,-7,0,16,0,2,L,1);
      bow(H,10,0,38,2,23,-27,22,-3);bow(L,17,-3,34,-6,23,-27,36,-4);
      g.restore();cut(L,q*q,12,-3,x,0,7,4);
    }else{
      e=v===1&&last&&m;if(e)x*=.33;
      if(v===2){at(0,0,u*tau*(m?2:1));point(12,0,0,1.35);g.restore();}
      for(i=0;i<7;i++){
        r=i/7;y=S(10*r-t*18)*S(pi*r)*(v===2?13:8)*(1-.65*f);
        at(x*r,y,.45*C(10*r-t*18));w=4+x/8;
        cut(v===1?L:H,.92,-3,0,w*.3,-4,w,-2,w+3,1,w*.5,4);
        cut(v===1?B:L,.94,-1,-8,1,-1,w,-2,w*.4,-4);g.restore();
      }
      at(x,0,0);h=e?7:2+4*S(q*pi);
      for(i=-1;i<=1;i+=2){
        g.save();g.scale(1,i);cut(H,1,-13,-13,-3,-8,9,-h-3,13,-h,-1,-h,-7,1);
        cut(L,1,-13,-13,2,-h-3,11,-h,7,-h,5,2-h,-2,-h);g.restore();
      }
      cut(B,1,-6,-7,2,-5,-1,-3);D.spark(g,-2,-5,2,W,1);
      if(e){r=d*f+8*z-x;cut(H,1,0,-4,r,-6,r,6,0,4);cut(W,1,0,-1,r,-3,r,3,0,1);}
      if(m&&v!==1)for(i=-1;i<=1;i+=2)bow(L,5,0,-18,i*20,-34,i*7,-24,i*9);
      g.restore();
    }
  }else if(p.mode==='pierce'){

    g.rotate(p.a);e=m&&last;f=q*q;x=d*f+8*z;
    if(v===1||v===2){
      n=e?2:1;
      for(i=0;i<n;i++){
        h=(i?-s:s)*(1-f);at(-4*k,8*h,(v===2?1.8:.6)*h);
        if(v===1){
          cut(B,1,-6,-6,10,-4,12,0,10,4,-6,6,-10,0);
          cut(H,1,-6,-4,9,-3,5,0,10,3,-6,4,-8,0);cut(L,1,-1,0,14,-2,11,2);
        }else{
          D.line(g,-6,0,18,0,2,L,1);bow(H,10,-3,25,0,21,13,16,10);
          bow(L,11,6,19,15,25,11,19,19);
        }
        g.restore();
      }
      if(v===1){cut(H,.88,8,-2,x,-5,x+7,0,x,5,8,2);cut(W,1,9,0,x,-2,x+4,0,x,2);}
      else for(i=0;i<6;i++){
        b=x*i/6;h=(i%2?-1:1)*(3+10*z);
        cut(B,.9,b,0,b+3,h,b+x/6,0,b+3,h*.4);cut(L,.97,b,0,b+2,h,b+x/6,0,b+4,h);
      }
    }else{
      w=v===4?5:v===3?1.5:3;D.line(g,-4,0,x,0,w+1.5,B,1);D.line(g,-4,0,x,0,w,H,1);
      if(v===4)for(i=0;i<6;i++)D.line(g,i*x/5,-3,i*x/5,3,2,L,1);
      else point(x+5,0,0,v===3?.9:1.35);
      if(!v||m)for(i=1;i<8;i++){
        b=d*i/8;h=(i%2?1:-1)*(5+(e?7:2)*S(pi*f));r=sat((f+z-i/8)*6);
        bow(i%2?L:H,b,1,b+7,h,b+16*r,h*(1-r*.8),b+3,h*.35);
      }
      if(!v&&e)for(i=-1;i<=1;i+=2)bow(L,d,i*(1+14*z),d-15,i*11,d+7*z,i*19,d+3,i*10);
    }
  }else if(p.mode==='shoal'){
    g.rotate(p.a);x=d*u*(2-u)+10*z;
    D.line(g,x-30,0,x,0,2,L,1);
    for(i=-1;i<=1;i++){bow(H,x-17,0,x-10,9*i,x,6*i,x-11,3*i);point(x+(i?0:5),i*6,0,.72);}
    for(i=0;i<(m?5:3);i++){
      b=sat(u*1.5-i*.13+z);if(!b)continue;r=x-i*6;h=(i%2?1:-1)*(6+6*S(t*17+i));
      if(!v){
        at(r-11,h,.4*S(t*18+i));cut(H,1,-9,-4,-3,0,0,-4,8,0,1,4,-3,1,-9,4,-7,0);
        cut(L,1,-6,1,8,0,1,3);cut(B,1,3,-2,5,-1,3,0);g.restore();
      }else{
        at(d*(i+1)/(m?5:3),0,-p.a);h=b*(1-.65*z)*(14+(m?14:4)*S(pi*b));
        bow(H,-7,3,5,-h,11,-h,2,-h*.3);bow(L,-5,4,-1,-h-7,10,-h,-2,-h*.65);
        if(m)bow(W,6,-h,16,-h-3,14,4-h,11,-h);g.restore();
      }
    }
  }else if(p.mode==='riposte'){
    if(v>=2)for(l=-1;l<=1;l++)bow(l?H:L,-6,l*3,-13,l*12,9+6*k,l*8,-8,l*4+4);
    if(v<2){

      n=m?6:5;f=u*n;j=Math.min(n-1,Math.floor(f));q=f-j;g.rotate(p.a);
      for(i=Math.max(0,j-2);i<=j;i++){
        h=(i%2?-1:1)*(8+i);b=i===j?sat(q*1.6):1;
        at(d,0,-Math.atan2(h,d+5));g.globalAlpha*=1-.39*(j-i);
        w=Math.sqrt((d+5)*(d+5)+h*h);x=-w*(1-b)+6-12*z;
        cut(H,.8,-w,-3,x,0,-w,3,-w+5,0);D.line(g,-w,0,x,0,v?1:2,L,1);
        if(v)bow(L,x-22,-7,x-10,0,x-22,7,x-17,0);
        else point(x,0,0,.94);
        if(m&&j===n-1)cut(W,1,x,0,x-12,-2,x+11,0,x-14,2);
        g.restore();
      }
    }else for(i=0;i<Math.min(3,p.targets.length);i++){
      c=p.targets[i];r=c.x-p.x;h=c.y-p.y;b=i-1;f=q*q;
      x=r*f+14*b*S(pi*q);y=h*f-(m&&last?32:10)*S(pi*q);
      bow(H,0,0,x*.5+10*b,y*.5-16,x,y,x*.5+10*b,y*.5-9);
      at(x,y,s*(q*3+z)+(v===2?b:pi*.5));
      if(v===2){
        w=(m&&last?1.6:1)*(.4+.6*abs(C(q*6)));g.scale(w,1);
        cut(L,1,-5,-8,5,-8,5,8,-5,8);cut(H,1,-4,-7,4,-7,4,7,-4,7);cut(W,1,0,-5,3,0,0,5,-3,0);
      }else for(l=-1;l<=1;l++){
        b=l*(m&&last?9:5);bow(H,-15,b-9,12,b-3,12,b+8,2,b-2);bow(L,-8,b-6,11,b-4,12,b+8,9,b-2);
      }
      g.restore();
    }
  }else if(p.mode==='hammer'){

    if(!v||v===3){
      for(i=0;i<3;i++){
        var eta=t-p.fall-(p.times&&p.times[i]||0);
        if(eta<-.25){

          x=(i-1)*12;y=-8*sat(t*5)-3*S(t*10+i);
          cut(B,1,x-6,y,x,y-7,x+6,y,x,y+4);
          cut(v?L:H,1,x-5,y,x,y-6,x+4,y,x,y+2);
          continue;
        }
        q=sat(1+eta/.25);f=sat(eta*3);if(!q||f===1)continue;
        x=dx*q+(i-1)*12;y=dy*q-29*S(q*pi)-14*S(f*pi)-(1-q)*(8+3*S(t*10+i));
        at(x,y,v?0:q*4+f*3);g.scale(1+f*(v?1:.2),1-f*(v?.86:.5));
        if(!v){cut(B,1,-8,-4,0,-9,8,-3,6,6,-4,8,-9,1);cut(H,1,-7,-3,0,-8,7,-3,0,3,-6,5);cut(L,1,-7,-3,0,-8,5,-4,-1,-5);}
        else{bow(L,-9,4,-3,-20,9,4,2,12);for(b=-1;b<=1;b++)bow(H,b*5-2,0,b*5,-5,b*5+2,1,b*5,6);}
        g.restore();
        if(m&&f)for(s=-1;s<=1;s+=2)bow(v?L:H,x,dy+6,x+s*16,dy-15*f,x+s*21*f,dy+8,x+s*11,dy);
      }
    }else{
      if(v===2&&!last)for(i=-2;i<=2;i++){
        x=i*10;h=(12+7*j)*q*q;cut(H,1,x-6,6,x+i*3,-h,x+6,6);cut(L,1,x-5,6,x+i*3,-h,x,3);
      }
      for(i=-1;i<=1;i+=2){
        f=last?q*q:sat(q*1.33);x=i*(last?11:18);
        y=last?-34+37*f:!j?14-32*f:-14;
        if(!last)x*=v===2?1-f*.64:i===s?1-1.88*f:1;
        at(x,y,last?i*.27:i*(1-f)*pi*.5);g.scale(m?1.23:1,m?1.23:1);
        cut(B,1,-7,-18,6,-18,10,-3,8,7,-7,8,-10,2);
        cut(H,1,-5,-15,4,-15,8,-2,6,6,-6,6,-9,0);
        for(l=-1;l<=1;l++)cut(L,1,5*l-2,0,5*l+2,-1,5*l+2,5,5*l-1,6);
        cut(W,1,-8,1,-4,-6,3,-4,1,-1,-4,-2);g.restore();
      }
    }
  }else if(p.mode==='rupture'){
    h=q*q;f=sat(1.45*h+z);
    if(v===1||v===2||v===3||v===5){
      at(0,0,v===5||!last?s*tau*h:pi*.5-2*(1-h));D.line(g,-16,0,20,0,3,B,1);D.line(g,-16,0,21,0,1.5,L,1);
      if(v===2||v===3){cut(H,1,3,-4,17,-6,21,0,17,6,3,4);for(i=0;i<3;i++)cut(L,1,4+i*4,-4,8+i*4,-8,8+i*4,4);}
      else point(24,0,0,1);
      g.restore();
    }
    n=v===4?6:m?8:5;
    for(i=0;i<n;i++){
      a=v===4?i*.36+(m?4:2.5)*h-2.4:i*tau/n+(v===5?tau*h*(m?2:1):.35*s);
      at(0,3,a);r=8+17*f+9*z;w=4+(i%2?4:0)+6*k;
      if(m&&i%2)r-=v===2?9*S(pi*q):7*(1-z);
      if(v===4){bow(H,4,0,r,-6,r+7-i*2,10,r-5,1);bow(L,3,0,r+1,-5,r+6-i*2,10,r-1,-2);g.restore();continue;}
      if(!v||v===5){
        bow(H,r-w,-12,r+14,0,r-5,12,r,0);bow(L,r-w,-12,r+10,0,r-2,7,r+5,0);
        if(m)bow(W,r-6,-8,r+2,0,r-9,7,r-3,0);
      }else{
        cut(B,1,4,0,r-8,-w,r+4,0,r-6,w*.6);cut(H,1,5,0,r-8,-w,r+3,0,r-12,1);
        cut(L,1,r-10,-w,r+3,0,r-5,-2);if(m)cut(L,.92,r+3,0,r+7,-5,r+9,2);
      }
      g.restore();
    }
  }else if(p.mode==='retinue'){

    n=m?3:2;f=sat((u-.65)*2.85);h=f*(2-f);
    for(i=0;i<n;i++){
      a=tau*(i/n+u*(m?2:1));r=7+10*u+z*5;
      x=r*C(a);y=r*S(a)*.63+3;
      if(v===2){x=(i%2?1:-1)*(14-30*u)*(1-h)+x*h;y=(18-29*u)*(1-h)+y*h;}
      if(v===3){x*=2-u;y-=S(pi*u)*12;}
      at(x,y,a+pi/2+(pi-tau*i/n)*h);g.scale(.65+.45*f,1);
      bow(H,-13,0,-20,18,-2,22,-15,15);
      if(!v)guard(-3,0,pi*.5,.72);
      if(v===1)for(b=-1;b<=1;b++)bow(b?H:L,-7,0,0,b*14,12,b*8,2,b*3);
      if(v===4)for(b=-1;b<=1;b+=2)cut(L,1,-8,0,-2,8*b,1,3*b,8,0);
      if(v===2)cut(B,1,-14,0,1,-6,13,0,-2,5,-3,2,-6,6);
      point(12+7*z,0,0,1.2);D.line(g,-14,0,1,0,1.4,L,1);g.restore();
    }
  }
  g.restore();
});
})(DS.direction);

(function(A){
'use strict';

A.register('cav',{
  gwanggaeto:  ['squadron',0,'field'],
  napoleon:    ['carriage',0,'flight'],
  alexander:   ['breach',0,'strike'],
  gwakjaeu:    ['parry',0,'counter'],
  lubu:        ['breach',1,'rush'],
  hannibal:    ['reversal',0,'rush'],
  gangkamchan: ['breaker',0,'field'],
  ondal:       ['squadron',2,'rush'],
  donquixote:  ['breach',2,'rush'],
  mulan:       ['breaker',1,'field'],
  dalma:       ['breaker',2,'rush'],
  taku:        ['carriage',1,'rush'],
  skat:        ['stride',0,'rush'],
  jjangi:      ['bugle',0,'rush'],
  cassie:      ['stride',1,'strike'],
  dpool:       ['ricochet',0,'rush'],
  walker:      ['bulwark',0,'rush'],
  minato:      ['ricochet',1,'rush'],
  maitogai:    ['stride',2,'strike'],
  buggy:       ['carriage',2,'flight'],
  zenitsu:     ['reversal',2,'rush'],
  yoruichi:    ['ricochet',2,'rush'],
  denji:       ['bulwark',1,'rush'],
  hani:        ['stride',3,'rush'],
  rak:         ['breach',3,'rush'],
  kiyoung:     ['stride',4,'flight'],
  flash:       ['ricochet',3,'rush'],
  woody:       ['squadron',3,'rush'],
  donkey:      ['bugle',1,'rush'],
  eomer:       ['squadron',1,'summon'],
  drogo:       ['breach',4,'strike'],
  valkyrie:    ['squadron',4,'flight'],
  mumen:       ['bulwark',2,'rush'],
  iida:        ['stride',5,'rush'],
  quicksilver: ['ricochet',4,'rush'],
  dash:        ['breaker',3,'rush'],
  jessie:      ['bugle',2,'rush'],
  grievous:    ['parry',1,'counter'],
  kakashi:     ['reversal',1,'rush']
},function(g,p,D){
  var m=p.mode,v=p.v,A=p.aw,H=p.hue,L=p.light,B='#18203d';
  var S=Math.sin,C=Math.cos,P=Math.PI,T=P*2,abs=Math.abs,sat=D.sat;
  var h=p.h,t=p.t,z=p.tail,k=p.pulse,d=p.len,b=p.beat,ls=p.targets,dx=p.tx-p.x,dy=p.ty-p.y;
  var e=z*(2-z),go=h*(1.54-.54*h),x=d*go,y=0,j,i,u,r,w,q,a,s,n;
  function put(x,y,a){g.save();g.translate(x,y);g.rotate(a);}
  function ink(c,alpha){
    var prev=g.globalAlpha;g.globalAlpha*=sat(alpha);g.fillStyle=c;g.fill();g.globalAlpha=prev;
  }
  function plate(c,alpha){
    g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var i=4;i<arguments.length;i+=2)g.lineTo(arguments[i],arguments[i+1]);
    ink(c,alpha);
  }
  function bow(c,alpha,x,y,i,j,X,Y,w){
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(i,j,X,Y);
    var n=w/(Math.sqrt((X-x)*(X-x)+(Y-y)*(Y-y))||1);
    g.quadraticCurveTo(i+(Y-y)*n,j-(X-x)*n,x,y);ink(c,alpha);
  }
  function wheel(x,y,r,a){
    put(x,y,a);
    D.ring(g,0,0,r,3,B,.92);D.ring(g,0,0,r,1.6,H,1);
    for(var i=0;i<3;i++){
      g.rotate(P/3);plate(L,.94,-r,0,0,-1.5,r,0,0,1.5);
    }
    g.restore();
  }
  function steed(x,y,a,r,step){
    put(x,y,a);g.scale(r,r);
    var f=4*S(step),s=3*C(step);
    bow(H,.85,-5,0,-15,2,-25,4+s,-7);
    plate(B,.9,-10,-2,1,-4,5,-10,12,-11,16,-5,13,-3,9,-5,6,3,-6,4);
    for(var j=-1;j<=1;j+=2){
      plate(j<0?H:L,1,2,1,7,2,10+j*f,5,12+j*f+s,9,8+j*f,7);
      plate(j<0?H:L,1,-4,0,-8,2,-9+j*s,5,-14+j*s-f,8,-9+j*s,8,-3,4);
    }
    plate(H,1,-12,2,-6,-3,2,-3,6,-10,9,-13,10,-10,14,-6,13,-4,8,-7,5,2,-5,3);
    plate(L,1,-11,-6,4,-8,8,-10,4,-5,1,1,-3,-2,-15,-2,0,-5);
    if(v===4)plate(L,.96,3,-3,-13,-17+s,-10,-11,-19,-12+s,-12,-6,-21,-7,-12,-2);
    g.restore();
  }

  put(p.x,p.y,0);
  if(m==='squadron'){
    if(v<2){
      n=v?3:4;
      q=sat((h-.62)/.38);
      if(!q){
        r=8+10*h+5*k;
        for(s=-1;s<=1;s+=2){
          put(s*r,-6-s*2,-s*.26);g.scale(s,1);
          if(v)bow(L,.98,-7,3,12,6,8,-12,13);
          else plate(H,.96,-4,15,-6,-7,-3,-7,-3,-3,1,-3,1,-8,5,-8,3,12);
          g.restore();
        }
      }
      if(v&&C(p.a)<0)g.scale(-1,1);
      for(i=0;i<n;i++){
        a=v?(i-1)*.45*(1-q):i*P/2+(A?P*.25*q:0);
        u=v?(t-(i===0?.38:i===1?(A?.54:.6):.7))/.24:(t-(A?.34+.16*i:.3+.18*i))/.2;
        if(!A&&i>=2)u=2;
        if(!q&&abs(u)>1)continue;
        put(0,v?(i-1)*(9+6*(1-q)):0,a);g.globalAlpha*=q?1:sat(2-2*abs(u));
        x=q?-21+33*q*q+22*e-(A?9*abs(i-1)*S(P*q):0):u*22;
        steed(x,-9*S(P*q),.33*S(T*q),v?.87:.72,t*25+i);
        if(k)plate(L,k,x-12,10,x,6,x+15,11,x,9);
        g.restore();
      }
    }else{
      n=v===4&&A?3:1;
      for(i=0;i<n;i++){
        s=i===0?0:i===1?-1:1;
        u=sat(go-.11*abs(s)*S(P*h));r=S(u*P);
        x=dx*u+12*e*C(p.a)-s*12*S(p.a);
        y=dy*u+12*e*S(p.a)+s*12*C(p.a)-(v===4?24:v===3?8:A?18:12)*r;
        put(x,y,-.28*C(P*u)+(v===3?.25*S(22*t):0));g.scale(C(p.a)<0?-1:1,1);
        steed(0,0,0,s?.72:1.06,31*t);
        if(A&&!s&&v===2)plate(L,.92,-22,-6,-2,-8,17,-6,25,-4,-22,-5);
        if(v===3)bow(L,.93,-9,-5,12,-32,17,A?10*S(t*24):3,6+4*e);
        g.restore();
      }
    }
  }else if(m==='carriage'){

    u=v===1?go:sat(h*2.9);s=C(p.a)<0?-1:1;
    x=v===1?dx*go-13*S(P*h)*S(p.a):s*(5-9*S(P*u));
    y=v===1?dy*go+13*S(P*h)*C(p.a):0;
    if(v!==2){
      put(x,y,v===1?-.55*s*S(T*h):0);g.scale(s,1);
      plate(B,1,-15,-5,13,-6,10,3,-10,4);plate(H,1,-16,-7,11,-6,8,0,-9,1);
      if(!v){
        put(-4,-5,-.64-.24*S(P*u));
        plate(B,1,-5,-4,15,-4,15,-6,19,-6,19,5,-6,4);
        plate(L,.97,-4,-3,18,-4,18,-2,-5,0);g.restore();
      }
      wheel(-8,3,6,t*19);wheel(8,3,5,t*23);g.restore();
      if(v===1){
        plate(L,1,-5+x,y-15,5+x,y-15,x+3,y-6,x-3,y-6);
        plate('#45bff1',1,x-4,y-13,x+4,y-13,x+2,y-8,x-2,y-8);
        for(i=-1;i<=1;i+=2)bow(A?L:H,.9,x,y+i*6,x-dx*.32,y-dy*.32+i*16,x-dx*.45-i*5,y-dy*.45+i*9,A?8:4);
      }
    }
    if(v!==1){
      u=v===0?sat((h-.17)/.83):h;n=A?(v===2?5:3):1;
      for(i=0;i<n;i++){
        s=i-(n-1)/2;r=S(P*u);
        x=dx*u+s*(r*11+e*10);y=dy*u-(v===2?19*abs(S(T*u)):32*r)+abs(s)*5*r;
        put(x,y,u*8+s);g.scale(n===1||!s?1:.65,n===1||!s?1:.65);
        plate(B,.94,-8,0,-5,-7,4,-8,8,-2,7,5,0,8,-6,5);
        plate(H,1,-7,-1,-4,-6,3,-7,6,-3,4,1,0,4,-5,3);
        bow(L,1,-6,-1,-4,-7,4,-6,-5);
        if(v===2)plate(L,1,-2,-6,4,-16,2,-10,7,-10,0,-5);
        g.restore();
      }
      if(z)for(i=-1;i<=1;i+=2)bow(L,1-z,dx,dy,dx+15*i,dy-22*e,dx+28*i*e,dy+2,i*14);
    }
  }else if(m==='ricochet'){

    n=Math.min(4,ls.length)||1;
    var ox=0,oy=0,seq=v===1||v===2;
    for(i=0;i<n;i++){
      var target=ls[i],X=target?target.x-p.x:dx,Y=target?target.y-p.y:dy;
      q=seq?(i===0?h*(v===1?(A?5:3.08):(A?4.36:3.5)):b<i-1?0:b>=i?1:1-k):go*n-i;
      u=sat(q);s=i%2?1:-1;
      if(!u&&i)break;
      x=ox+(X-ox)*u;y=oy+(Y-oy)*u;
      w=(v===4?25:v===1?-13:v===3?6:16)*s;
      bow(H,.74-.35*e,ox,oy,(ox+x)*.5+w*u,(oy+y)*.5-w*u,x,y,9*s);
      bow(L,.94-.35*e,ox,oy,(ox+x)*.5+w*u,(oy+y)*.5-w*u,x,y,3*s);
      a=Math.atan2(Y-oy,X-ox)+s*(.86+v*.3);
      put(x,y,a+(v===4?8*h:0));r=7+6*(u===1?k:1)+4*e;
      if(v===4)wheel(0,0,r*.7,t*5);
      else if(v===3)plate(L,1,-13,-6,4,-3,1,0,14,6,-5,2,-2,-1);
      else for(j=0;j<(v===2?3:v===0?2:1);j++){
        if(v===0)g.rotate(P/2);
        bow(L,1,-r,-4+j*4,r*.2,j*4+6,r,4*j-5,7);
      }
      g.restore();ox=X;oy=Y;
    }
    if(A&&h>.67){
      u=sat((h-.67)*3.03);r=(1-u)*21+6;
      put(x*(1-e),y*(1-e),t*19);
      for(i=0;i<3;i++){g.rotate(T/3);bow(L,.96,-r,0,-r,-r*1.6,r*.75,-r*.7,-9);}
      g.restore();
    }
  }else{
    g.rotate(p.a);
    if(m==='parry'){

      n=v||A?4:3;
      for(i=0;i<n;i++){
        s=A&&i%2?-1:1;
        a=T*i/n+s*((v?8:4)*go-1.2*e);r=11+9*S(P*h)+6*S(P*z);
        put(0,0,a);g.scale(1,s);
        bow(H,.78,-r,-r,1,-1.65*r,r,1,14);
        put(r,0,-.65+1.6*e);
        if(v){
          plate(B,1,-2,9,-2,-14,0,-18,3,-13,2,9);
          plate(L,1,-1,3,-1,-12,0,-18,2,-12,1,3);
          plate(H,1,-5,3,5,2,4,5,-4,5);
        }else{
          plate(H,1,-3,9,-8,-10,-1,-6,4,-14,8,4,3,9);
          bow(L,.97,-7,-10,7,0,3,9,6);
        }
        if(z)D.spark(g,4,1,5*S(P*z),L,1);
        g.restore();g.restore();
      }
    }else if(m==='bulwark'){

      q=sat((h-.72)*3.6+e);x=(x+7)*(1-e)+e*10+(A?6*S(P*q):0);
      if(v===1||v===2){
        put(x,0,A?t*17+e*3:t*17);
        if(v===2){wheel(-7,0,7,t*9);wheel(7,0,7,t*9);D.line(g,-7,0,7,0,2,L,1);}
        else for(i=0;i<9;i++){g.rotate(T/9);plate(H,1,3,-2,14,-8,11,1,4,5);}
        g.restore();
      }
      for(s=-1;s<=1;s+=2){
        put(x-(A?3:0),s*(1-q)*9,s*(1-q)*.74);g.scale(1,s);
        plate(B,.96,-3,0,6,-2,3,12,-7,18,-6,10);
        plate(H,1,-2,1,5,0,2,11,-6,16,0,8);
        plate(L,1,3,0,6,0,2,12,-7,17,1,10);
        if(A)bow(L,.96,3,1,14,13,-14,18,-6);
        g.restore();
      }
    }else if(m==='breach'){
      if(!v&&!A){
        r=19-11*sat(h*1.75);q=sat((h-.76)*4.2+e);
        for(s=-1;s<=1;s+=2){
          put(d+s*q*18,0,s*(.65+q));g.scale(1,s);
          bow(H,1,-r,0,0,-r*2.3,r,0,10);bow(L,.95,r,0,0,r*2.3,-r,0,6);
          g.restore();
        }
      }
      n=!v&&A?3:1;
      for(i=0;i<n;i++){
        u=n===3&&h<.62?sat((t-i*.18)/.36):v?go:sat((h-.6)/.4);
        if(n===3&&h<.62&&i!==Math.min(2,Math.max(0,b+1))&&b!==i)continue;
        a=v===4?P*(1-u)-1.4*e:v===2?1.6-2.8*u:n===3?(i-1)*(.6-.45*u):-.7*(1-u);
        x=d*u+15*e-(1-u)*7+(!v&&A?6*k:0);y=v===4?-18*S(P*u):n===3?(i-1)*16*(1-u):0;
        put(x,y,a+(A?e*1.25:0));
        D.line(g,-26,0,6,0,3,B,1);D.line(g,-26,0,5,0,1.3,L,1);
        if(v===4||v===1){
          bow(H,1,-11,-11,25,-4,6,13,-18);bow(L,1,-11,-11,25,-4,6,13,-6);
        }
        if(v!==4){
          r=v===2?8:v===3?6:4;
          plate(H,1,-12,0,-5,-r,17,v===2?-5:0,-6,r,-5,2);
          plate(L,1,-8,-2,-5,-r,17,v===2?-5:0,-3,0);
        }
        if(A||v===3)plate(L,.84,-9,-3,-31,-9,-23,-3,-35,1,-12,1);
        g.restore();
      }
    }else if(m==='reversal'){

      u=sat(h*1.56);q=sat((h-.64)/.36);s=v===1?-1:1;
      x=v===2?d*go+18*e:(d+21)*u-21*q-10*e;y=v===2?0:21*s*S(P*u);
      n=v===2&&A?6:3;
      for(i=0;i<n;i++){
        r=i%2?1:-1;
        put(x-i*3,y+r*(i*2)*(1-e),v===2?r*(A?.16+u*.53:.27):i*.12+P*q);
        plate(H,.83,-30,r*6,-8,-5,-12,2,10,-1,-19,8,-15,1);
        plate(L,1,-24,r*4,-9,-4,-15,3,9,0,-18,6,-12,-1);
        g.restore();
      }
      if(v!==2&&q)for(i=-1;i<=1;i+=2){
        put(d,0,i*(1-q)*(A?3.1:1.4));g.scale(1,i);
        plate(A?L:H,q,-16,16,-9,6,-2,11,3,v?3:8,12,7,16,15,8,12,0,15);
        g.restore();
      }
    }else if(m==='breaker'){
      n=A?3:2;
      for(i=0;i<n;i++){
        u=v<2?(i===0?sat(t/(v?.15:.2)):sat((h-.21)/.79)):go;
        x=d*u+19*e-i*8;s=i%2?-1:1;
        put(x,0,A&&i===2?-1.4*(1-u):0);g.scale(1,A&&i===2?-1:s);
        if(v===1){
          r=i===0?6:13;
          plate(H,.91,-24,6,-12,-3,-6,-r,7,-7,14,2,5,8);
          plate(i?L:'#ff7b30',1,-23,5,-6,-r,8,-7,14,2,1,-3,-6,3,-9,-2);
        }else if(v===2){
          bow(i?H:L,.94,-9,-16,25,0,-9,16,A?-20:-11);
        }else{
          r=v===3?7:14;
          bow(H,.93,-25,3,12,-r*2,10,4,-20);
          bow(v===3?'#9effff':L,1,-18,-3,9,-r*1.55,13,0,-8);
          bow(L,.97,12,-1,4,10,2,1,-5);
        }
        g.restore();
      }
    }else if(m==='stride'){

      n=v<2?4:v===5?2:3;
      for(i=n-1;i>=0;i--){
        u=sat(h-.105*i);s=i%2?-1:1;
        r=v<2?.26+(v||A?1.48:.43)*sat((u-.67)*4):1-.18*i;
        x=d*u+(v===4?17:8)*e;y=v===5?s*5:v===2?-17*S(P*u):s*6*S(P*u);
        put(x,y,v===4?T*u:v===5?0:s*(1-u)*.86);g.scale(r*(A?1+.53*S(P*u):1),r);
        if(A||v===5)plate(H,.77,-5,-4,-31-i*2,-2,-16,0,-29,4,-6,4);
        plate(B,.94,-11,-4,-4,-4,2,-6,9,-5,13,0,9,6,1,6,-5,3,-11,4);
        plate(H,1,-10,-3,-5,-3,-1,0,1,-5,8,-4,12,0,8,5,3,5,-4,2,-10,3);
        plate(L,1,2,-4,8,-3,11,0,6,-1,2,2);
        g.restore();
      }
    }else if(m==='bugle'){
      y=v===0?8*S(T*h):v===2?-7*S(P*h):0;
      put(x+9*e,y,(v===0?.44:.2)*S(22*t)+(A?.55*S(T*h):0));
      plate(B,1,-15,-2,-4,-4,7,-12,7,12,-5,4,-15,2);
      plate(H,1,-14,-1,-5,-3,6,-10,6,10,-4,3,-14,2);
      plate(L,1,4,-11,8,-13,8,13,4,11);
      for(i=0;i<(A?4:2);i++){
        u=(t*2+i*.28)%1;r=8+u*(v===1?17:12);
        bow(i%2?L:H,1-u,7+u*13,-r,12+u*26,0,7+u*13,r,-9);
      }
      if(A&&v===0)plate(L,1,8,-3,33,0,8,3);
      g.restore();
    }
  }
  g.restore();
});
})(DS.direction);





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = {}, G = {}, M = {}, T = {}, ALIAS = {}, errs = [];
var LIM = { dur: 0.35, d: 0.16, s: 1.5, n: 8, all: 90, busy: 45, few: 10 };      // 조각 하나의 길이 · 늦게 시작 · 크기 · 낱개 수 · 화면의 조각 수 · 이보다 많으면 덧조각을 뺀다 · 이보다 많으면 튀는 것의 수를 줄인다
var HF = DS.HITFX = { K: K, G: G, M: M, T: T, ALIAS: ALIAS, LIM: LIM, errs: errs, off: false, stat: { peak: 0, ms: 0, n: 0 } };
var PI = Math.PI, TAU = PI * 2, RAD = PI / 180, INK = '#1b1626', P2 = typeof Path2D !== 'undefined' ? Path2D : null;
function hs(i, s) { var x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); }
function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
function eo(f) { f = 1 - f; return 1 - f * f; }      // 빠르게 가다 멎는다
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function bad(who, why) { if (errs.length < 60) errs.push((who || '?') + ': ' + why); }
function shade(c, k) { var m = /^#([0-9a-f]{6})$/i.exec(c), n, f; if (!m) return c; n = parseInt(m[1], 16); f = function (v) { return Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); }; return '#' + ((1 << 24) + (f(n >> 16 & 255) << 16) + (f(n >> 8 & 255) << 8) + f(n & 255)).toString(16).slice(1); }
function pal(c) { if (!c) return null; if (typeof c === 'string') return [c, shade(c, -0.4), '#ffffff']; return [c[0], c[1] || shade(c[0], -0.4), c[2] || '#ffffff']; }



var N = 10, CO = new Float64Array(N + 1), SI = new Float64Array(N + 1), TH = new Float64Array(N + 1), INKA = 0.5;
(function () { for (var j = 0; j <= N; j++) TH[j] = Math.pow(Math.sin(PI * Math.pow(j / N, 1.5)), 0.75) || 0; })();
function band(g, r, w, k0, k1, e, col) {
  var j, q; g.beginPath(); q = r - TH[0] * w * k0 + e; g.moveTo(CO[0] * q, SI[0] * q);
  for (j = 1; j <= N; j++) { q = r - TH[j] * w * k0 + e * (j === N ? 0.5 : 1); g.lineTo(CO[j] * q, SI[j] * q); }
  for (j = N; j >= 0; j--) { q = r - TH[j] * w * k1 - e; g.lineTo(CO[j] * q, SI[j] * q); }
  g.closePath(); g.fillStyle = col; g.fill();
}
function cres(g, r, w, t, h, p, al) {
  if (Math.abs(h - t) < 0.06) return; var j, a;
  for (j = 0; j <= N; j++) { a = t + (h - t) * j / N; CO[j] = Math.cos(a); SI[j] = Math.sin(a); }
  al = al == null ? 1 : al;
  g.globalAlpha = al * INKA; band(g, r, w, 0, 1, 0.6, INK);
  g.globalAlpha = al; band(g, r, w, 0, 1, 0, p.c1); band(g, r, w, 0, 0.66, 0, p.c0); band(g, r, w, 0.04, 0.3, 0, p.c2);
  if (p.e) band(g, r + 0.9, w * 0.3, 0, 1, 0, p.e);
}

function blade(g, x0, x1, w, p, al) {
  var L = x1 - x0, m; if (Math.abs(L) < 0.8) return; m = x0 + L * 0.68; al = al == null ? 1 : al;
  function d(a, b, h, c) { g.beginPath(); g.moveTo(a, 0); g.lineTo(m, -h); g.lineTo(b, 0); g.lineTo(m, h); g.closePath(); g.fillStyle = c; g.fill(); }
  if (!p.few) { g.globalAlpha = al * INKA; d(x0 - 1, x1 + 1, w * 0.5 + 0.75, INK); }
  g.globalAlpha = al; if (p.e) d(x0, x1 + 0.6, w * 0.5 + 0.45, p.e); d(x0, x1, w * 0.5, p.c0); d(x0 + L * 0.3, x1, w * 0.2, p.c2);
}
function dot(g, x, y, r, c) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = c; g.fill(); }
function ell(g, x, y, rx, ry, lw, c) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.lineWidth = lw; g.strokeStyle = c; g.stroke(); }

function ink2(g, lw, c, al) { g.lineCap = g.lineJoin = 'round'; g.globalAlpha = al * INKA; g.lineWidth = lw + 1.3; g.strokeStyle = INK; g.stroke(); g.globalAlpha = al; g.lineWidth = lw; g.strokeStyle = c; g.stroke(); }

function pop(g, x, y, r, c, c2, n, rot) {
  n = n || 4; var i, a, q; g.beginPath();
  for (i = 0; i < n * 2; i++) { a = i * PI / n + (rot || 0); q = i % 2 ? r * 0.3 : r * (i % 4 ? 0.72 : 1); if (i) g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); else g.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  g.closePath(); g.fillStyle = c; g.fill(); if (r > 2) dot(g, x, y, r * 0.27, c2);
}

function trail(g, x, L, w, c, al) { if (L < 1) return; g.globalAlpha = al; g.beginPath(); g.moveTo(x - L, 0); g.lineTo(x, -w * 0.5); g.lineTo(x, w * 0.5); g.closePath(); g.fillStyle = c; g.fill(); }

var GL = {}, gln = 0;
function glow(g, x, y, r, c, al) {
  var cv = GL[c], q, m; if (!cv) { if (gln > 60) { GL = {}; gln = 0; } gln++; cv = GL[c] = document.createElement('canvas'); cv.width = cv.height = 96; q = cv.getContext('2d'); m = q.createRadialGradient(48, 48, 2, 48, 48, 47); m.addColorStop(0, c); m.addColorStop(0.35, c + '88'); m.addColorStop(1, c + '00'); q.fillStyle = m; q.fillRect(0, 0, 96, 96); }
  g.globalAlpha = al; g.drawImage(cv, x - r, y - r, r * 2, r * 2);
}



HF.glyph = function (name, L) {
  var out = { f: [], ink: null, src: L }, i, r; G[name] = out; if (!P2) return HF;
  out.ink = new P2();
  for (i = 0; i + 1 < L.length; i += 2) { r = String(L[i]).split(':'); var q = new P2(L[i + 1]); out.f.push([r[0], q, +r[1] || 0]); out.ink.addPath(q); }
  return HF;
};
function roleC(p, r) { return r === 'a' ? p.c0 : r === 'b' ? p.c1 : r === 'c' ? p.c2 : r === 'k' ? INK : r; }

var BK = {}, bkA = 0, FS = 5, SZ = [0.35, 0.5, 0.7, 1, 1.4];
function boxOf(q, p) {      // 그림이 실제로 차지하는 자리 (한 번만 잰다)
  var c = document.createElement('canvas'), g, d, x, y, a = 32, b = 32, m = 32, n = 32; c.width = c.height = 64; g = c.getContext('2d', { willReadFrequently: true }); g.translate(32, 32); g.scale(1.6, 1.6); vec(g, q, p); d = g.getImageData(0, 0, 64, 64).data;
  for (y = 0; y < 64; y++) for (x = 0; x < 64; x++) if (d[(y * 64 + x) * 4 + 3] > 8) { if (x < a) a = x; if (x > m) m = x; if (y < b) b = y; if (y > n) n = y; }
  return [(a - 33) / 1.6, (b - 33) / 1.6, (m - a + 3) / 1.6, (n - b + 3) / 1.6];
}
function vec(g, q, p) {
  var i, L; g.lineJoin = g.lineCap = 'round'; g.globalAlpha = 0.62; g.lineWidth = 1.5; g.strokeStyle = INK; g.stroke(q.ink); g.globalAlpha = 1; if (p.e) { g.lineWidth = 0.9; g.strokeStyle = p.e; g.stroke(q.ink); }
  for (i = 0; i < q.f.length; i++) { L = q.f[i]; if (L[2]) { g.lineWidth = L[2]; g.strokeStyle = roleC(p, L[0]); g.stroke(L[1]); } else { g.fillStyle = roleC(p, L[0]); g.fill(L[1]); } }
}
function gly(g, name, x, y, rot, s, p, al) {
  var q = G[name], i = 0, k, c, h, b, z; if (!q || !q.ink || s <= 0.05) return; b = q.box || (q.box = boxOf(q, p)); while (i < 4 && SZ[i] < s * 0.9) i++;
  k = name + i + p.c0 + p.c1 + p.c2 + (p.e || '') + FS; c = BK[k];
  if (!c) { z = SZ[i] * FS; if (bkA > 3e6) { BK = {}; bkA = 0; } c = BK[k] = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(b[2] * z)); c.height = Math.max(1, Math.ceil(b[3] * z)); bkA += c.width * c.height; h = c.getContext('2d'); h.scale(z, z); h.translate(-b[0], -b[1]); vec(h, q, p); HF.stat.bake = (HF.stat.bake || 0) + 1; }
  g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(s, s); g.globalAlpha = al == null ? 1 : al; g.imageSmoothingEnabled = s > 0.6; g.drawImage(c, b[0], b[1], b[2], b[3]); g.restore();
}
function circ(x, y, r) { return 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 0 ' + r * 2 + ' 0a' + r + ' ' + r + ' 0 1 0 ' + -r * 2 + ' 0Z'; }
function starP(n, R, r, rot) { var s = '', i, a, q; for (i = 0; i < n * 2; i++) { a = i * PI / n - PI / 2 + (rot || 0); q = i % 2 ? r : R; s += (i ? 'L' : 'M') + (Math.cos(a) * q).toFixed(2) + ' ' + (Math.sin(a) * q).toFixed(2); } return s + 'Z'; }
var GL0 = {

  fist: ['b', 'M-7.4-1.8L-3.6-2.4L-3.6 2.4L-7.4 1.9Z', 'a', 'M-4-1.6Q-3.8-3.6-1.4-3.7L1.6-3.9Q3.2-4 3.4-2.8Q4.8-2.5 4.6-1.2Q5.5-.4 4.7 .6Q5.1 1.9 3.9 2.4Q3.7 3.6 2 3.5L-2 3.3Q-4 3-4 1.4Z', 'b:0.6', 'M3.4-2.7L1-2.4M4.6-1L1.2-.8M4.6 .8L1.2 .8M-2.8-.6Q-.6-1.8 .6 .2Q.4 2-1.6 1.6'],
  foot: ['a', 'M-7-2.4L-1.6-3.2L-.6-.4L4-.6Q5.8 0 5.6 2.4L-2.6 2.6Q-4.4 1.6-7 1.4Z', 'b', 'M-2.8 2.2L5.6 2L5.4 3.6L-2.6 3.7Z'],
  palm: ['a', 'M-2.6 4.6L-3.2-.6L-3.6-3.4Q-2.6-4.6-1.8-3.2L-1.5-1.6L-1.5-5.4Q-.5-6.5.3-5.4L.4-1.8L1-5Q2.1-5.8 2.5-4.6L2-1.2L3.2-3Q4.3-3.3 4.3-2L2.9 1.6L1.9 4.6Z', 'b:0.6', 'M-1.6 1.2Q.4 2.4 2 .8'],
  paw: ['a', 'M-3.4 1.4Q-3-2 0-2Q3-2 3.4 1.4Q3 4 0 3.6Q-3 4-3.4 1.4Z' + circ(-3.4, -2.8, 1.3) + circ(-1.1, -4.4, 1.3) + circ(1.5, -4.3, 1.3) + circ(3.7, -2.6, 1.3), 'c', circ(0, 1.2, 1.6)],
  hand: ['a', 'M-7-1.6Q-3-2.4-1-1.8L2.8-4.6Q4.4-5 4-3.6L1.8-1.4L5.8-2.2Q7.2-1.8 6-.8L2.4 .1L6 1.2Q6.8 2.2 5.2 2.2L1.8 1.6L3.4 3.8Q3.2 5 2 4.2L-1 2.2Q-4 2.6-7 1.6Z'],
  eye: ['c', 'M-5.6 0Q0-5 5.6 0Q0 5-5.6 0Z', 'a', circ(0, 0, 2.3), 'b', circ(0, 0, 1)],
  fang: ['a', 'M-1.6-3.6L1.6-3.6Q1.4 1 0 4.4Q-1.4 1-1.6-3.6Z'],

  sword: ['b', 'M-9-.9L-4-.9L-4 .9L-9 .9Z', 'b', 'M-4.6-2.6L-3.2-2.6L-3.2 2.6L-4.6 2.6Z', 'a', 'M-3.4-1.4L5.4-1.2L8 0L5.4 1.2L-3.4 1.4Z', 'c:0.6', 'M-3 0L6 0'],
  katana: ['b', 'M-9.4-.7L-4-.8L-4 .8L-9.4 .9Z', 'a', 'M-4-1Q2-1.7 8-3.4Q6.4-.2-4 .9Z', 'c:0.5', 'M-3.4 .1Q3-.4 7-2.6'],
  bigsword: ['b', 'M-10-.9L-5-.9L-5 .9L-10 .9Z', 'a', 'M-5-3L6-3L9 .6L6.4 3L-5 3Z', 'c:0.7', 'M-4 2.1L6 2.1'],
  knife: ['b', 'M-5.4-1L-1-1L-1 1L-5.4 1Z', 'a', 'M-1-1.4L3.6-1.2Q5.8-.6 6.8 .9L-1 1.2Z', 'c:0.5', 'M-.4 .5L5 .4'],
  kunai: ['b:1', circ(-5.4, 0, 1.2), 'b', 'M-4.2-.6L-.8-.6L-.8 .6L-4.2 .6Z', 'a', 'M-.8 0L1.2-2L6.6 0L1.2 2Z', 'c:0.5', 'M.4 0L5.4 0'],
  spear: ['b', 'M-13-.7L2-.7L2 .7L-13 .7Z', 'a', 'M1.6-2.1L8 0L1.6 2.1L2.8 0Z'],
  halberd: ['b', 'M-12-.7L3-.7L3 .7L-12 .7Z', 'a', 'M2-1L8 0L2 1ZM-2.4 .6L2 .6Q3.4 3 2.4 6Q-2 6-3.6 3.4Z', 'c:0.6', 'M2 5.4Q-1.6 5.2-3 3.4'],
  trident: ['b', 'M-13-.6L1-.6L1 .6L-13 .6Z', 'a:1.2', 'M1 0L8 0M6-3.6Q0-3.4 .6 0Q0 3.4 6 3.6'],
  axe: ['b', 'M-11-.8L3-.8L3 .8L-11 .8Z', 'a', 'M-2.4 .4L2.6 .4Q5.4 3.6 4.6 6.6Q0 8-3.8 5.6Q-1.8 3-2.4 .4Z', 'c:0.7', 'M4.2 6Q0 7.2-3 5.2'],
  hammer: ['b', 'M-11-.8L0-.8L0 .8L-11 .8Z', 'a', 'M-1.6-4.6L4.4-4.6L4.4 4.6L-1.6 4.6Z', 'c', 'M-1.6-4.6L4.4-4.6L4.4-3.2L-1.6-3.2Z', 'b:0.7', 'M-1.6-2.6L4.4-2.6M-1.6 2.8L4.4 2.8'],
  club: ['a', 'M-10-.7Q-4-1 2-2.8Q7-3.4 7 0Q7 3.4 2 2.8Q-4 1-10 .7Z', 'b', circ(3, -1.1, 0.7) + circ(5, 0.7, 0.7) + circ(1.6, 1, 0.7)],
  mace: ['b', 'M-10-.7L0-.7L0 .7L-10 .7Z', 'a', circ(2.4, 0, 3) + 'M2.4-5L3.4-2.6L1.4-2.6ZM2.4 5L3.4 2.6L1.4 2.6ZM7.4 0L5 1L5-1Z', 'c', circ(1.6, -1, 0.9)],
  staff: ['a', 'M-13-.8L9-.8L9 .8L-13 .8Z', 'b', 'M6-1.2L9.4-1.2L9.4 1.2L6 1.2ZM-13-1.2L-10-1.2L-10 1.2L-13 1.2Z'],
  scythe: ['b', 'M-12-.6L3-.6L3 .6L-12 .6Z', 'a', 'M2-1Q6 1 5.4 8Q3.6 3.4-1 1.4Z', 'c:0.5', 'M4.8 6.6Q4.6 2.6 2-.2'],
  hook: ['a:1.4', 'M-5 0L-.4 0Q4.4 0 4.4-2.8Q4-5.4 1.4-4.6', 'c', 'M.2-5.2L2.8-5.6L2-3.4Z'],
  ball: ['a', circ(0, 0, 3.4) + starP(8, 5.6, 3), 'c', circ(-1, -1.2, 1)],
  wrench: ['a', 'M-9-1L2-1Q3-3.6 6-3.2L4.2-.9L4.2 .9L6 3.2Q3 3.6 2 1L-9 1Z'],
  broom: ['b', 'M-13-.6L-1-.6L-1 .6L-13 .6Z', 'a', 'M-1-1.4L6-3.8L6.6 3.8L-1 1.4Z', 'b:0.5', 'M1-1L6-2M1 0L6.4 0M1 1L6.4 2'],
  pan: ['b', 'M-9-.7L-2-.7L-2 .7L-9 .7Z', 'a', circ(2, 0, 4), 'b:0.7', circ(2, 0, 2.8)],
  umbrella: ['b:0.9', 'M-11 0L7 0', 'a', 'M7 0Q1-6-3-5.4Q-1.6-2.8-3 0Q-1.6 2.8-3 5.4Q1 6 7 0Z', 'c:0.5', 'M7 0L-3 0M6-.6Q1-3-2.4-3'],
  shield: ['a', 'M0-6.6A3.4 6.6 0 1 1-.01-6.6Z', 'b:0.9', 'M0-4.6A2.2 4.6 0 1 1-.01-4.6Z', 'c', 'M.4-1.7A1 1.7 0 1 1 .39-1.7Z'],
  saw: ['a', starP(12, 5.8, 4.4), 'b', circ(0, 0, 2.2), 'c', circ(0, 0, 0.9)],
  gear: ['a', starP(8, 5, 3.7, 0.2), 'b', circ(0, 0, 1.6)],

  shuri: ['a', starP(4, 5.8, 1.8), 'b', circ(0, 0, 1)],
  star: ['a', starP(5, 5.2, 2.2), 'c:0.5', 'M-1.6-.8L0-3.6L1.4-1'],
  disc: ['a', circ(0, 0, 5), 'b:1.2', circ(0, 0, 3.2), 'c', circ(0, 0, 1.3)],
  hoop: ['a:1.8', circ(0, 0, 4.4), 'c:0.6', circ(0, 0, 4.4)],
  card: ['a', 'M-2.6-3.8L2.6-3.8L2.6 3.8L-2.6 3.8Z', 'b', 'M0-2L1.5 0L0 2L-1.5 0Z'],
  page: ['a', 'M-3.4-4.2L3-4.5L3.5 4L-3 4.4Z', 'b:0.5', 'M-2-2.4L2-2.6M-1.9-.6L2.1-.8M-1.8 1.2L1.2 1'],
  charm: ['a', 'M-1.9-5L1.9-5L1.9 5L-1.9 5Z', 'b:0.7', 'M0-3.8L0-2.4M-1-1.8L1-1.2L-1 0L1 1L0 3.4'],
  book: ['b', 'M-5-3.6L5-3.6L5 4L-5 4Z', 'a', 'M-4.4-4L0-3L0 3.2L-4.4 2.6ZM4.4-4L0-3L0 3.2L4.4 2.6Z', 'b:0.4', 'M-3.4-2L-1-1.6M-3.4-.4L-1 0M3.4-2L1-1.6M3.4-.4L1 0'],
  coin: ['a', circ(0, 0, 3.6), 'b:0.7', circ(0, 0, 2.3), 'c:0.6', 'M-2.4-1.6Q-1.6-2.8-.4-3'],
  rock: ['a', 'M-4.4-1L-2-4.2L2.4-3.8L4.8-.4L3 3.6L-1.6 4.2L-4.6 2Z', 'b', 'M-4.6 2L-1 1L3 3.6L-1.6 4.2Z', 'c:0.6', 'M-3.4-1.2L-1.6-3.2L1-3'],
  bomb: ['a', circ(-0.4, 0.6, 4), 'b:0.8', 'M1.8-2.8Q3.4-5 5-4', 'c', starP(4, 1.8, 0.6).replace(/^M/, 'M') , 'c', circ(-2, -1, 0.9)],
  potion: ['a', 'M-1.2-1.6L1.2-1.6L3.4 2.4Q3 4.4 0 4.4Q-3 4.4-3.4 2.4Z', 'c', 'M-1.2-4L1.2-4L1.2-1.4L-1.2-1.4Z', 'b', 'M-1.6-4.8L1.6-4.8L1.6-3.8L-1.6-3.8Z'],
  bone: ['a', 'M-3.6-1Q-4.4-2.8-5.6-1.8Q-6.4-.8-5.2 0Q-6.4 .8-5.6 1.8Q-4.4 2.8-3.6 1L3.6 1Q4.4 2.8 5.6 1.8Q6.4 .8 5.2 0Q6.4-.8 5.6-1.8Q4.4-2.8 3.6-1Z'],
  skull: ['a', 'M-4-1Q-4-5 0-5Q4-5 4-1Q4 1.4 2.4 2L2.4 4.4L-2.4 4.4L-2.4 2Q-4 1.4-4-1Z', 'k', circ(-1.6, -0.8, 1.1) + circ(1.6, -0.8, 1.1)],
  tile: ['a', 'M-3-2.2L3-2.2L3 2.2L-3 2.2Z', 'b', 'M-3 2.2L3 2.2L3 3.4L-3 3.4Z'],
  cube: ['a', 'M0-4.4L4-2.2L0 0L-4-2.2Z', 'b', 'M-4-2.2L0 0L0 4.6L-4 2.4Z', 'c', 'M4-2.2L0 0L0 4.6L4 2.4Z'],
  carrot: ['a', 'M-3-1.8Q2-2 6.4 0Q2 2-3 1.8Z', '#6ab04a:0.9', 'M-3 0L-6-2M-3 0L-6.4 0M-3 0L-6 2'],
  candy: ['a', circ(0, 0, 2.8), 'b', 'M-2.6 0L-5.4-2.2L-5.4 2.2ZM2.6 0L5.4-2.2L5.4 2.2Z', 'c:0.7', 'M-1.6-1.4Q0-.2 1.4 1.6'],
  rocket: ['a', 'M-3.6-1.7L3-1.7L6 0L3 1.7L-3.6 1.7Z', 'b', 'M-3.6-1.7L-5.6-3.2L-2-1.7ZM-3.6 1.7L-5.6 3.2L-2 1.7Z', 'c', circ(1.6, 0, 0.8)],

  flame: ['a', 'M0 5Q-4.6 4-3.8 0Q-3.4-1.6-1.6-2.6Q-1.6-5 .6-7Q.6-4.4 2.4-2.6Q4.8 0 3.8 2.6Q3 5 0 5Z', 'c', 'M0 4Q-2 3.4-1.7 1.2Q-1-.2 .2-1.8Q1.8 .6 1.8 2Q1.6 3.8 0 4Z'],
  shard: ['a', 'M-4.6 0L-1.4-1.9L6-.2L-1.2 1.9Z', 'c', 'M-3 0L-1-1L4.6-.2Z'],
  snow: ['c:0.9', 'M0-4.6L0 4.6M-4-2.3L4 2.3M-4 2.3L4-2.3', 'a:0.7', 'M-1.4-4L0-2.6L1.4-4M-1.4 4L0 2.6L1.4 4M-4-.4L-2.4-1.4M4 .4L2.4 1.4'],
  drop: ['a', 'M0-4.6Q3.4 0 3 1.6Q2.4 4 0 4Q-2.4 4-3 1.6Q-3.4 0 0-4.6Z', 'c', circ(-1, 1.2, 0.8)],
  petal: ['a', 'M-3.6 0Q-1-3.2 3-2.2L2.4-.2L3.6 1.2Q0 3.2-3.6 0Z', 'b:0.4', 'M-2.6 0L1.4-.4'],
  leaf: ['a', 'M-4.6 0Q-1-3.6 4.6 0Q-1 3.6-4.6 0Z', 'b:0.6', 'M-5.6 0L3 0'],
  feather: ['a', 'M-5 .6Q-2-3 5.4-1.6Q3 2.4-3 1.8Z', 'b:0.6', 'M-6.4 1.4L4.4-1.2', 'c:0.5', 'M-2-.8L0-1.8'],
  bat: ['a', 'M0 1.6Q-1.4-.6-2.8 .8Q-4-.8-6.6 .2Q-4.8-3.4-1.4-1.6L-1-3L0-2L1-3L1.4-1.6Q4.8-3.4 6.6 .2Q4-.8 2.8 .8Q1.4-.6 0 1.6Z', 'c', circ(-0.6, -1.1, 0.35) + circ(0.6, -1.1, 0.35)],
  bird: ['a', 'M-5.4-3Q-1.6-2.6 0 0Q1.6-2.6 5.4-3Q3 1.2 .6 2L0 3.4L-.6 2Q-3 1.2-5.4-3Z'],
  bug: ['a', 'M-2.6 0Q-2-2 .6-1.8Q3.2-1.4 3.2 0Q3.2 1.4 .6 1.8Q-2 2-2.6 0Z', 'c', 'M-.4-1.4Q-4-5-4.6-2.4Q-3.6-.8-.4-1.4ZM1-1.4Q2-5.4 3.8-4Q4-2 1-1.4Z'],
  butterfly: ['a', 'M0-.6Q-3.6-5.4-5.4-3Q-5.6 0-1 .6Q-4 1.4-3 3.6Q-1 4.4 0 1.4Q1 4.4 3 3.6Q4 1.4 1 .6Q5.6 0 5.4-3Q3.6-5.4 0-.6Z', 'k:0.8', 'M0-1.6L0 2.4', 'c', circ(-3.2, -2.2, 0.8) + circ(3.2, -2.2, 0.8)],
  fish: ['a', 'M-2.4 0Q1-3.6 5.4 0Q1 3.6-2.4 0L-5.6-2.4L-5.6 2.4Z', 'k', circ(3.2, -0.5, 0.5), 'c:0.5', 'M-.6 1.2Q1.4 2 3 1'],
  heart: ['a', 'M0 4.4Q-5.6 .6-4.4-2.6Q-2.4-5 0-2Q2.4-5 4.4-2.6Q5.6 .6 0 4.4Z', 'c', circ(-2.2, -1.8, 0.8)],
  moon: ['a', 'M1.6-5.4A5.4 5.4 0 1 0 1.6 5.4A4.4 4.4 0 0 1 1.6-5.4Z'],
  note: ['a', circ(-1.6, 3, 1.9) + 'M-.6 3L-.6-5L3.6-3.4L3.6-.8L.7-2L.7 3Z'],
  bubble: ['c:0.8', circ(0, 0, 3.2), 'a:0.8', 'M-1.8-1Q-1.2-2.2 0-2.2'],
  cloud: ['a', 'M-5 2.4Q-6.4-.4-3.6-1Q-3-4 .2-3.2Q3-4.4 4 -1.2Q6.6-.6 5.2 2.4Z'],
  thorn: ['a', 'M-2.4 3.4Q-1-.6 .4-7Q1.6-.6 2.6 3.4Z', 'c', 'M.4-5.4Q.2-.6 0 3.2L-1.4 3.2Q-.4-.6 .4-5.4Z'],
  flash: ['a', 'M1.6-6.4L-3 .8L-.4 .8L-1.8 6.4L3.2-1.2L.6-1.2Z'],
  bell: ['a', 'M-4 2.6Q-2.6 1-2.6-1.4Q-2.4-4.6 0-4.6Q2.4-4.6 2.6-1.4Q2.6 1 4 2.6Z', 'b', circ(0, 3.6, 1.1), 'c:0.6', 'M-1.4-1Q-1.3-3 0-3.4'],
  web: ['a:0.6', 'M-7 0L7 0M-3.6-6L3.6 6M-3.6 6L3.6-6M-4.6 0L-2.4-4L2.4-4L4.6 0L2.4 4L-2.4 4ZM-2.3 0L-1.2-2L1.2-2L2.3 0L1.2 2L-1.2 2Z']
};
Object.keys(GL0).forEach(function (k) { HF.glyph(k, GL0[k]); });




HF.kind = function (name, d) { d.o = d.o || {}; d.fr = d.fr || 'dir'; d.at = d.fly ? 'u' : d.at || 't'; d.dur = d.dur || 0.2; d.hit = d.hit == null ? (d.fly ? 0.95 : 0.3) : d.hit; d.L = d.L == null ? 1 : d.L; K[name] = d; return HF; };
HF.alias = function (name, of, o, why) { ALIAS[name] = [of, o || {}, why || '']; return HF; };
var kd = HF.kind, al = HF.alias;
function sweep(f) { var h = eo(Math.min(1, f * 2.3)), t = f > 0.34 ? (f - 0.34) / 0.66 : 0; return [t * t * (3 - 2 * t), h]; }
kd('slash', { dur: 0.19, o: { r: 10, w: 3.6, arc: 150, a: 0 }, why: '초승달 베기', draw: function (g, p, f, o) {
  var q = sweep(f), A = o.arc * RAD, h; g.translate(-o.r * 0.55, 0); g.rotate(o.a * RAD);
  if (o.glow) glow(g, o.r * 0.7, 0, o.r, p.c0, 0.4 * (1 - f)); cres(g, o.r, o.w * (1 - q[0] * 0.35), -A / 2 + A * q[0], h = -A / 2 + A * q[1], p);
  if (o.g && f < 0.6) gly(g, o.g, Math.cos(h) * (o.r - 3), Math.sin(h) * (o.r - 3), h, 0.75 * o.gs || 0.75, p, 1); } });
kd('cut', { dur: 0.17, hit: 0.25, o: { len: 26, w: 2.6, a: -38 }, why: '곧게 한 줄 긋기', draw: function (g, p, f, o) {
  var q = sweep(f); g.rotate(o.a * RAD); if (o.glow) glow(g, 0, 0, o.len * 0.42, p.c0, 0.42 * (1 - f)); blade(g, -o.len / 2 + o.len * q[0], -o.len / 2 + o.len * q[1], o.w, p); } });
kd('cross', { dur: 0.24, hit: 0.25, o: { len: 24, w: 2.4, a: 40 }, why: '엇갈려 두 번 긋기', draw: function (g, p, f, o) {
  for (var i = 0; i < 2; i++) { var q = f * 1.5 - i * 0.42; if (q <= 0 || q >= 1) continue; q = sweep(q); g.save(); g.rotate((i ? -o.a : o.a) * RAD); blade(g, -o.len / 2 + o.len * q[0], -o.len / 2 + o.len * q[1], o.w, p); g.restore(); } } });
kd('stab', { dur: 0.17, hit: 0.3, o: { len: 20, w: 3, a: 0 }, why: '곧은 찌르기 (먼 칸도 닿는다)', draw: function (g, p, f, o) {
  var L = Math.max(o.len, p.L + 1), h = eo(Math.min(1, f * 3)), t = f > 0.35 ? (f - 0.35) / 0.65 : 0; g.rotate(o.a * RAD);
  blade(g, -L + 5 + L * t * 0.95, -L + 5 + L * h, o.w * (1 - t * 0.5), p); if (o.g && f < 0.55) gly(g, o.g, -4 + 5 * h, 0, 0, o.gs || 0.8, p, 1);
  if (f > 0.22) { var q = (f - 0.22) / 0.78; g.globalAlpha = 1 - q; g.beginPath(); g.moveTo(1 - q * 2, -2 - q * 5); g.lineTo(5 + q * 2, 0); g.lineTo(1 - q * 2, 2 + q * 5); g.lineWidth = 1; g.strokeStyle = p.c2; g.stroke(); } } });
kd('flurry', { dur: 0.3, hit: 0.18, o: { n: 4, len: 17, w: 2.2, gap: 3.4 }, why: '잇달아 찌르기', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * (1 + (o.n - 1) * 0.42) - i * 0.42, y = (i % 2 ? 1 : -1) * (Math.floor((i + 1) / 2)) * o.gap, L; if (q <= 0 || q >= 1) continue; L = Math.max(o.len, p.L); g.save(); g.translate(0, y); g.rotate(-y * 0.03); blade(g, -L + 5 + L * (q > 0.4 ? (q - 0.4) / 0.6 : 0), -L + 6 + L * eo(Math.min(1, q * 2.6)), o.w, p); g.restore(); } } });
kd('fist', { dur: 0.18, hit: 0.35, o: { g: 'fist', gs: 0.85, rch: 11 }, why: '주먹 하나 (g 로 다른 것도)', draw: function (g, p, f, o) {
  var q = eo(Math.min(1, f / 0.42)), b = f > 0.5 ? (f - 0.5) / 0.5 : 0, x = -o.rch * (1 - q) - b * 4, i;
  for (i = -1; i < 2; i++) { g.save(); g.translate(0, i * 2.8); trail(g, x - 4, (9 - Math.abs(i) * 3) * (1 - b), 1.7, i ? p.c1 : p.c0, 0.8 * (1 - b)); g.restore(); }
  if (f > 0.3 && f < 0.85) { g.globalAlpha = 1; pop(g, x + 5, 0, 3 + (f - 0.3) * 13, p.c2, p.c0, 4, 0.4); } gly(g, o.g, x, 0, 0, o.gs * (0.85 + 0.25 * q), p, 1 - b * b); } });
kd('rush', { dur: 0.32, hit: 0.15, o: { n: 5, g: 'fist', gs: 0.62, sp: 6 }, why: '연타 (주먹 · 발 · 무엇이든)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * (1 + (o.n - 1) * 0.3) - i * 0.3, y, x; if (q <= 0 || q >= 1) continue; y = (hs(i, p.sd) - 0.5) * 2 * o.sp; if (i % 2 === (y > 0 ? 1 : 0)) y = -y; x = -11 + 12 * eo(Math.min(1, q * 2)); g.save(); g.translate(0, y); trail(g, x - 3, 8 * (1 - q), 2.4, p.c1, 0.75); if (q > 0.4) { g.globalAlpha = 1; pop(g, x + 4, 0, 2 + q * 3, p.c2, p.c0, 4, i); } gly(g, o.g, x, 0, y * -0.04, o.gs, p, q > 0.6 ? (1 - q) / 0.4 : 1); g.restore(); } } });
kd('palm', { dur: 0.22, hit: 0.35, o: { g: 'palm', gs: 1, n: 3, r: 9 }, why: '손바닥과 밀려가는 기운', draw: function (g, p, f, o) {
  var q = eo(Math.min(1, f / 0.4)), i, u, r; for (i = 0; i < o.n; i++) { u = (f - 0.2 - i * 0.13) / 0.55; if (u <= 0 || u >= 1) continue; r = 3 + o.r * u; g.beginPath(); g.ellipse(-2 + u * 7, 0, r * 0.42, r, 0, -PI * 0.42, PI * 0.42); ink2(g, 1.8 * (1 - u) + 0.4, i % 2 ? p.c2 : p.c0, 1 - u * 0.6); }
  gly(g, o.g, -9 + 8 * q, 0, 0, o.gs * (0.7 + 0.3 * q), p, f > 0.55 ? (1 - f) / 0.45 : 1); } });
kd('claw', { dur: 0.2, hit: 0.25, o: { n: 3, r: 15, w: 2.4, gap: 4, a: -20 }, why: '할퀴기 (줄 셋)', draw: function (g, p, f, o) {
  var i, q; g.rotate(o.a * RAD); for (i = 0; i < o.n; i++) { q = cl(f * 1.25 - i * 0.07, 0, 1); if (q <= 0 || q >= 1) continue; q = sweep(q); g.save(); g.translate(-o.r + 1 + (i - (o.n - 1) / 2) * o.gap, (i - (o.n - 1) / 2) * 1.2); cres(g, o.r, o.w, -0.62 + 1.24 * q[0], -0.62 + 1.24 * q[1], p); g.restore(); } } });
kd('swing', { dur: 0.22, hit: 0.32, o: { g: 'club', gs: 1, r: 11, w: 4, arc: 165, a: 0 }, why: '무엇이든 크게 휘두르기 (g)', draw: function (g, p, f, o) {
  var q = sweep(f), A = o.arc * RAD, h = -A / 2 + A * q[1]; g.translate(-o.r * 0.7, 0); g.rotate(o.a * RAD);
  cres(g, o.r + 2, o.w * (1 - q[0] * 0.4), -A / 2 + A * q[0], h - 0.1, p, 0.85); gly(g, o.g, Math.cos(h) * (o.r - 2), Math.sin(h) * (o.r - 2), h, o.gs, p, f > 0.45 ? cl((0.78 - f) / 0.33, 0, 1) : 1); } });
kd('smash', { fr: 'up', dur: 0.25, hit: 0.36, o: { g: 'hammer', gs: 1, h: 13 }, why: '위에서 내려찍기 (g)', draw: function (g, p, f, o) {
  var q = Math.min(1, f / 0.38), e = q * q, x = -9 + 8 * e, y = -o.h + (o.h + 1) * e, r = -1.9 + 2.3 * e, u;
  if (q > 0.25 && f < 0.7) { g.save(); g.translate(-9, 2); cres(g, o.h + 1, 4 * (1 - f), -1.7 + (f > 0.4 ? (f - 0.4) * 3 : 0), -1.75 + 1.7 * e, p, 0.8); g.restore(); }
  if (f > 0.36) { u = (f - 0.36) / 0.64; g.beginPath(); g.ellipse(1, 7, 3 + 9 * eo(u), 1.2 + 3 * eo(u), 0, 0, TAU); ink2(g, 1.6 * (1 - u) + 0.3, p.c0, 1 - u); }
  gly(g, o.g, x, y, r, o.gs, p, f > 0.7 ? (1 - f) / 0.3 : 1); } });
kd('rise', { fr: 'up', dur: 0.2, hit: 0.35, o: { r: 11, w: 4 }, why: '아래에서 올려베기', draw: function (g, p, f, o) {
  var q = sweep(f), h = 1.5 - 2.7 * q[1]; g.translate(-o.r * 0.5, 0); if (o.glow) glow(g, o.r * 0.6, 0, o.r, p.c0, 0.4 * (1 - f)); g.scale(1, -1); cres(g, o.r, o.w * (1 - q[0] * 0.4), -1.5 + 2.7 * q[0], -h, p); if (o.g && f < 0.65) gly(g, o.g, Math.cos(-h) * o.r, Math.sin(-h) * o.r, -h + 1.2, o.gs || 0.9, p, 1); } });
kd('whip', { dur: 0.25, hit: 0.42, o: { amp: 8, w: 1.7, g: '' }, why: '채찍 (g: 끝에 다는 것)', draw: function (g, p, f, o) {
  var q = f < 0.42 ? eo(f / 0.42) : 1 - Math.pow((f - 0.42) / 0.58, 1.6), L = (p.L + 1) * q, A = o.amp * (f < 0.42 ? 1 - f / 0.42 : (f - 0.42) * 1.2), x0 = -p.L + 3; if (L < 3) return;
  g.beginPath(); g.moveTo(x0, 1); g.bezierCurveTo(x0 + L * 0.35, -A * 1.6, x0 + L * 0.65, A * 1.7, x0 + L - 3, 0); ink2(g, o.w, p.c0, 1); g.lineWidth = o.w * 0.35; g.strokeStyle = p.c2; g.stroke();
  if (o.g) gly(g, o.g, x0 + L - 1, 0, 0, o.gs || 0.8, p, 1); if (f > 0.34 && f < 0.72) { g.globalAlpha = 1; pop(g, 1, 0, 2.5 + (f - 0.34) * 14, p.c2, p.c0, 4, 0.5); } } });
kd('chain', { dur: 0.28, hit: 0.4, o: { g: 'ball', gs: 0.9, w: 1.5 }, why: '사슬 끝에 단 것 (g)', draw: function (g, p, f, o) {
  var q = f < 0.4 ? eo(f / 0.4) : 1 - Math.pow((f - 0.4) / 0.6, 1.5), L = (p.L - 3) * q, x0 = -p.L + 3, y = Math.sin(f * 14) * (1 - q) * 6;
  g.beginPath(); g.moveTo(x0, 0); g.quadraticCurveTo(x0 + L / 2, y, x0 + L, 0); g.globalAlpha = 1; g.lineCap = 'butt'; g.lineWidth = o.w + 1.6; g.strokeStyle = INK; g.stroke(); g.lineWidth = o.w + 0.5; g.strokeStyle = p.c1; g.stroke(); g.setLineDash([2.2, 1.5]); g.strokeStyle = p.c0; g.stroke(); g.setLineDash([]);
  gly(g, o.g, x0 + L, 0, f * (o.spin || 0), o.gs, p, 1); if (f > 0.34 && f < 0.7) { g.globalAlpha = 1; pop(g, x0 + L + 4, 0, 2 + (f - 0.34) * 14, p.c2, p.c0, 4, 0.5); } } });
kd('saw', { dur: 0.28, hit: 0.15, o: { g: 'saw', gs: 1.1, n: 6, spin: 30 }, why: '도는 톱과 튀는 불똥', draw: function (g, p, f, o) {
  var x = -6 + 6 * eo(Math.min(1, f * 2)), i, u, a; for (i = 0; i < o.n; i++) { u = (f * 2.2 + i / o.n) % 1; a = 2.2 + hs(i, p.sd) * 1.1; g.save(); g.translate(x + 2, 2); g.rotate(a); blade(g, 3 + u * 11, 6 + u * 13, 1.2 * (1 - u), p, 1 - u * 0.5); g.restore(); }
  gly(g, o.g, x, 0, p.t * o.spin, o.gs, p, f > 0.75 ? (1 - f) / 0.25 : 1); } });
kd('bash', { dur: 0.2, hit: 0.35, o: { g: 'shield', gs: 1.05, rch: 9 }, why: '방패 밀치기', draw: function (g, p, f, o) {
  var q = eo(Math.min(1, f / 0.4)), x = -o.rch * (1 - q) - 2, u = (f - 0.3) / 0.7; if (u > 0) { g.beginPath(); g.ellipse(x + 2 + u * 7, 0, 3 + u * 3, 6 + u * 7, 0, -1.2, 1.2); ink2(g, 2.4 * (1 - u) + 0.3, p.c2, 1 - u); }
  gly(g, o.g, x, 0, 0, o.gs, p, f > 0.65 ? (1 - f) / 0.35 : 1); } });
kd('bite', { fr: 'up', dur: 0.22, hit: 0.42, o: { r: 9, n: 4 }, why: '위아래 이빨로 물기', draw: function (g, p, f, o) {
  var q = f < 0.42 ? f / 0.42 : 1, op = (1 - q * q) * 9 + (f > 0.6 ? (f - 0.6) * 8 : 0), i, k, x, w = o.r * 2 / o.n, a = f > 0.7 ? (1 - f) / 0.3 : 1;
  for (k = -1; k < 2; k += 2) { g.beginPath(); g.moveTo(-o.r, k * (op + 3)); g.quadraticCurveTo(0, k * (op + 6.5), o.r, k * (op + 3)); for (i = o.n; i > 0; i--) { x = -o.r + i * w; g.lineTo(x, k * (op + 2.4 + (1 - Math.pow(x / o.r, 2)))); g.lineTo(x - w / 2, k * (op - 1.8)); } g.lineTo(-o.r, k * (op + 2.4)); g.closePath(); g.lineJoin = 'miter'; g.globalAlpha = a; g.lineWidth = 1.7; g.strokeStyle = p.c1; g.stroke(); g.fillStyle = p.c2; g.fill(); g.beginPath(); g.moveTo(-o.r, k * (op + 3)); g.quadraticCurveTo(0, k * (op + 6.5), o.r, k * (op + 3)); g.lineWidth = 1.7; g.strokeStyle = p.c0; g.stroke(); } } });
kd('spin', { fr: 'up', at: 'u', dur: 0.26, hit: 0.3, o: { r: 15, w: 4, n: 2 }, why: '제자리에서 한 바퀴 돌며 베기', draw: function (g, p, f, o) {
  var i, h = f * 7.4, L = 2.1 * Math.sin(Math.min(1, f * 1.15) * PI); g.translate(0, 3); g.scale(1, 0.62); for (i = 0; i < o.n; i++) cres(g, o.r, o.w, h + i * TAU / o.n - L, h + i * TAU / o.n, p, f > 0.75 ? (1 - f) / 0.25 : 1); } });
kd('dash', { dur: 0.2, hit: 0.25, o: { n: 3, gap: 4, over: 12, w: 2.4 }, why: '꿰뚫고 지나가는 줄기 (빠른 이)', draw: function (g, p, f, o) {
  var i, y, L = p.L + o.over, q; for (i = 0; i < o.n; i++) { q = cl(f * 1.2 - (i ? 0.1 : 0), 0, 1); if (q <= 0 || q >= 1) continue; y = i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) * o.gap : 0; g.save(); g.translate(-p.L + 4, y); blade(g, L * (q > 0.3 ? (q - 0.3) / 0.7 : 0), L * eo(Math.min(1, q * 2.4)) - (i ? 5 : 0), i ? o.w * 0.5 : o.w, p); g.restore(); } } });
kd('grip', { fr: 'up', dur: 0.28, hit: 0.5, o: { r: 9, n: 3 }, why: '보이지 않는 힘으로 조이기', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * 1.5 - i * 0.18, 0, 1), r; if (q <= 0 || q >= 1) continue; r = 2.5 + o.r * (1 - q * q); g.beginPath(); g.ellipse(0, 1, r, r * 0.72, i * 0.5 - 0.4, q * 2 + i * 2.1, q * 2 + i * 2.1 + 3.4); g.lineCap = 'round'; g.globalAlpha = 0.45 + q * 0.55; g.lineWidth = 1.7; g.strokeStyle = i % 2 ? p.c2 : i ? p.c1 : p.c0; g.stroke(); } glow(g, 0, 0, 9, p.c0, 0.5 * Math.sin(f * PI)); } });
kd('blast', { fr: 'up', dur: 0.26, hit: 0.1, o: { r: 11, n: 7 }, why: '그 자리에서 터지기', draw: function (g, p, f, o) {
  var r = o.r * eo(Math.min(1, f * 1.3)), i, a, q = 1 - f * f; g.globalAlpha = 0.8 * q; g.beginPath(); for (i = 0; i < o.n; i++) { a = i / o.n * TAU + p.sd; g.moveTo(Math.cos(a) * r * 0.75 + 4.6 * (1 - f * 0.7), Math.sin(a) * r * 0.62); g.arc(Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.62, 4.6 * (1 - f * 0.7), 0, TAU); } g.fillStyle = p.c1; g.fill(); g.globalAlpha = q * INKA; pop(g, 0, 0, r + 1.6, INK, INK, 6, p.sd); g.globalAlpha = q; pop(g, 0, 0, r, p.c0, p.c2, 6, p.sd); if (f < 0.45) pop(g, 0, 0, r * 0.62, p.c2, p.c2, 5, p.sd + 1); } });
kd('pillar', { fr: 'up', dur: 0.26, hit: 0.25, o: { h: 26, w: 7 }, why: '빛 · 물 · 불 기둥', draw: function (g, p, f, o) {
  var h = o.h * eo(Math.min(1, f * 2.6)), w = o.w * (1 - f * f) * 0.5, b = 8, i, k; for (i = 0; i < 3; i++) { k = [1, 0.66, 0.3][i]; g.globalAlpha = [0.55, 0.85, 1][i] * (1 - f * 0.5); g.beginPath(); g.moveTo(-w * k, b); g.quadraticCurveTo(-w * k * 1.2, b - h * 0.6, 0, b - h * (i ? 0.95 : 1)); g.quadraticCurveTo(w * k * 1.2, b - h * 0.6, w * k, b); g.closePath(); g.fillStyle = [p.c1, p.c0, p.c2][i]; g.fill(); }
  g.globalAlpha = 1 - f; ell(g, 0, b, 3 + o.w * f, 1.2 + 2.4 * f, 1.2, p.c0); } });
kd('spike', { fr: 'up', dur: 0.28, hit: 0.3, o: { n: 3, g: 'thorn', gs: 1.05, gap: 5 }, why: '땅에서 솟는 가시 (g)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * 1.25 - i * 0.09, 0, 1), k = q < 0.35 ? eo(q / 0.35) : 1, a = q > 0.7 ? (1 - q) / 0.3 : 1, x = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * o.gap; if (q <= 0) continue; g.save(); g.translate(x, 8); g.rotate(x * 0.045); g.scale(1, k); gly(g, o.g, 0, -3.4, 0, o.gs * (i ? 0.8 : 1), p, a); g.restore(); } } });
kd('bind', { fr: 'up', dur: 0.3, hit: 0.35, o: { n: 3, r: 7.5, w: 1.2 }, why: '줄이 몸을 감아 조이기', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * 1.4 - i * 0.12, 0, 1), r; if (q <= 0 || q >= 1) continue; r = o.r * (1.6 - 0.7 * eo(Math.min(1, q * 1.8))); g.beginPath(); g.ellipse(0, -3 + i * 4, r, r * 0.34, (i - 1) * 0.16, -1 + q * 3, -1 + q * 3 + 5); ink2(g, o.w, i % 2 ? p.c2 : p.c0, q > 0.7 ? (1 - q) / 0.3 : 1); } } });
kd('glitch', { dur: 0.2, hit: 0.25, o: { n: 5, len: 22, a: -30 }, why: '끊긴 듯 어긋난 조각 베기', draw: function (g, p, f, o) {
  var i, st = Math.floor(f * 5), h; g.rotate(o.a * RAD); for (i = 0; i < o.n; i++) { h = hs(i, p.sd + st); if (h < f * 0.55) continue; g.globalAlpha = INKA; g.fillStyle = INK; var x = -o.len / 2 + o.len * i / o.n, y = (hs(i + 9, p.sd + st) - 0.5) * 6, w = o.len / o.n + 1; g.fillRect(x - 0.5, y - 1.7, w + 1, 3.4); g.globalAlpha = 1; g.fillStyle = i % 3 ? p.c0 : p.c2; g.fillRect(x, y - 1.1, w, 2.2); g.fillStyle = p.c1; g.fillRect(x + 1.2, y + 1.6, w * 0.6, 0.8); } } });

kd('arrow', { fly: 1, dur: 0.11, o: { len: 10, n: 1, gap: 4, w: 2.4, g: '', wood: '#a8754a' }, why: '화살', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.16) - i * 0.16, 0, 1), x = 5 + (p.L - 5) * q, y = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * o.gap * (1 - q * 0.6), L = o.len; if (q <= 0 || (q >= 1 && o.n > 1)) continue; g.save(); g.translate(0, y);
    trail(g, x - 2, Math.min(x - 4, 17), o.w, p.c0, 0.6); g.globalAlpha = 1; g.beginPath(); g.moveTo(x - L, 0); g.lineTo(x, 0); ink2(g, 0.9, o.wood, 1); if (o.g) gly(g, o.g, x, 0, 0, o.gs || 0.8, p, 1); else { g.beginPath(); g.moveTo(x + 3, 0); g.lineTo(x - 1.6, -1.8); g.lineTo(x - 0.4, 0); g.lineTo(x - 1.6, 1.8); g.closePath(); ink2(g, 0.4, p.c1, 1); g.fillStyle = p.c2; g.fill(); }
    if (p.e) dot(g, x, 0, 1.6, p.e); g.beginPath(); g.moveTo(x - L, 0); g.lineTo(x - L - 2.4, -1.9); g.lineTo(x - L + 1.6, -1.1); g.lineTo(x - L + 2.4, 0); g.lineTo(x - L + 1.6, 1.1); g.lineTo(x - L - 2.4, 1.9); g.closePath(); g.fillStyle = p.c0; g.fill(); g.restore(); } } });
kd('bullet', { fly: 1, dur: 0.13, hit: 0.5, o: { n: 1, w: 1.5, len: 13, gap: 1.6, muz: 5.5 }, why: '총알과 총구의 불', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * (1 + (o.n - 1) * 0.5) - i * 0.5, x, y; if (q <= 0 || q >= 1) continue; y = (i ? (i % 2 ? 1 : -1) : 0) * o.gap; g.save(); g.translate(0, y); if (q < 0.55) { g.globalAlpha = 1; g.save(); g.translate(8, 0); g.scale(1.3, 0.8); pop(g, 1, 0, o.muz * (1 - q), p.c0, p.c2, 5, i); g.restore(); } x = 9 + (p.L - 7) * Math.min(1, q * 2); if (q < 0.6) blade(g, Math.max(8, x - o.len), x, o.w, p); g.restore(); } } });
kd('throw', { fly: 1, dur: 0.12, o: { g: 'rock', gs: 0.9, h: 0, spin: 0, tr: 12, w: 3, n: 1, gap: 4 }, why: '무엇이든 던지기 (g · h 포물선 · spin 돌기)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.18) - i * 0.18, 0, 1), x = 5 + (p.L - 5) * q, y = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * o.gap * (1 - q * 0.5) - Math.sin(q * PI) * o.h * p.uy; if (q <= 0 || (q >= 1 && o.n > 1)) continue; g.save(); g.translate(0, y); if (o.h) g.rotate(-Math.cos(q * PI) * o.h * 0.03 * p.uy); trail(g, x, Math.min(x - 4, o.tr), o.w, p.c0, 0.5); g.restore(); gly(g, o.g, x, y, o.spin * f + (o.rot || 0) * RAD, o.gs, p, 1); } } });
kd('disc', { fly: 1, dur: 0.3, hit: 0.42, o: { g: 'disc', gs: 0.9, h: 6, spin: 22 }, why: '갔다가 돌아오는 원반 (g)', draw: function (g, p, f, o) {
  var q = f < 0.42 ? f / 0.42 : 1 - (f - 0.42) / 0.58, b = f < 0.42 ? -1 : 1, i, L = Math.max(p.L, 24); for (i = 2; i >= 0; i--) { var u = cl(f - i * 0.05, 0, 1), v = u < 0.42 ? u / 0.42 : 1 - (u - 0.42) / 0.58, x = 5 + (L - 5) * v, y = b * Math.sin(v * PI) * o.h; if (i) { g.globalAlpha = 0.4 / i; dot(g, x, y, 3 * o.gs, p.c0); } else gly(g, o.g, x, y, f * o.spin, o.gs, p, 1); } } });
kd('beam', { fly: 1, dur: 0.2, hit: 0.3, o: { w: 4, n: 1, gap: 2.6, y: 0 }, why: '곧은 빛줄기 (n:2 면 두 눈에서)', draw: function (g, p, f, o) {
  var x1 = 6 + (p.L - 5) * eo(Math.min(1, f * 3.4)), w = o.w * (f < 0.3 ? 1 : 1 - (f - 0.3) / 0.7), i, k, y; if (w <= 0.1) return; for (k = 0; k < o.n; k++) { y = o.n > 1 ? (k - (o.n - 1) / 2) * o.gap : 0; for (i = 0; i < 3; i++) { g.globalAlpha = [0.5, 0.95, 1][i]; g.beginPath(); g.moveTo(6, y * 0.6); g.lineTo(x1, y); g.lineCap = 'round'; g.lineWidth = w * [1.5, 1, 0.42][i]; g.strokeStyle = [p.c1, p.c0, p.c2][i]; g.stroke(); } } glow(g, 6, 0, o.w * 1.5, p.c0, 0.6 * (1 - f)); if (x1 > p.L - 2) { g.globalAlpha = 1; pop(g, p.L, 0, 3 + w * 1.3, p.c2, p.c0, 5, f * 4); } } });
kd('orb', { fly: 1, dur: 0.14, o: { r: 3.2, h: 0, n: 1, gap: 5, tr: 15 }, why: '마법알 (빛 꼬리)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.2) - i * 0.2, 0, 1), x = 5 + (p.L - 5) * q, y = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * Math.sin(q * PI) * o.gap - Math.sin(q * PI) * o.h * p.uy; if (q <= 0 || (q >= 1 && o.n > 1)) continue; g.save(); g.translate(0, y); trail(g, x, Math.min(x - 3, o.tr), o.r * 1.9, p.c1, 0.55); trail(g, x, Math.min(x - 3, o.tr * 0.6), o.r * 1.1, p.c0, 0.8); glow(g, x, 0, o.r * 2.3, p.c0, 0.55); g.globalAlpha = 1; dot(g, x, 0, o.r, p.c1); dot(g, x, 0, o.r * 0.8, p.c0); dot(g, x + o.r * 0.15, -o.r * 0.15, o.r * 0.42, p.c2); if (p.e) ell(g, x, 0, o.r, o.r, 0.7, p.e); g.restore(); } } });
kd('fire', { fly: 1, dur: 0.14, o: { gs: 0.85, tr: 14 }, why: '불덩이', draw: function (g, p, f, o) {
  var x = 5 + (p.L - 5) * f, i; glow(g, x, 0, 9 * o.gs, p.c0, 0.6); for (i = 3; i > 0; i--) { g.globalAlpha = 0.75 - i * 0.18; dot(g, x - i * 3.4, Math.sin(p.t * 50 + i * 2) * 1.5, (3.6 - i * 0.7) * o.gs, i > 1 ? p.c1 : p.c0); } gly(g, 'flame', x, 0, PI / 2 + Math.sin(p.t * 60) * 0.12, o.gs, p, 1); } });
kd('zap', { fly: 1, dur: 0.18, hit: 0.2, o: { w: 2.2, jit: 4.5, n: 1 }, why: '번개 줄기', draw: function (g, p, f, o) {
  var k, i, m = Math.max(4, Math.round(p.L / 7)), jt = o.jit * Math.min(1, p.L / 28), st = p.calm ? 0 : Math.floor(f * 3), y; for (k = 0; k < o.n; k++) { g.beginPath(); g.moveTo(5, 0); for (i = 1; i < m; i++) { y = (i % 2 ? 1 : -1) * jt * (0.35 + hs(i + k * 7, p.sd + st) * 0.8); g.lineTo(5 + (p.L - 5) * i / m, y + (k ? (k % 2 ? 3 : -3) : 0)); } g.lineTo(p.L, 0); g.lineJoin = 'miter'; g.globalAlpha = (1 - f * f) * 0.9; g.lineWidth = o.w * (k ? 0.6 : 1) + 1; g.strokeStyle = p.c1; g.stroke(); g.lineWidth = o.w * (k ? 0.6 : 1); g.strokeStyle = p.c0; g.stroke(); g.lineWidth = o.w * 0.36; g.strokeStyle = p.c2; g.stroke(); } g.globalAlpha = 1 - f; pop(g, p.L, 0, 5, p.c2, p.c0, 5, p.sd + st); } });
kd('water', { fly: 1, dur: 0.22, hit: 0.4, o: { w: 4.6, amp: 2.4 }, why: '물줄기', draw: function (g, p, f, o) {
  var h = eo(Math.min(1, f * 2.4)), t = f > 0.42 ? (f - 0.42) / 0.58 : 0, i, k, x, y, n = 9, a = 5 + (p.L - 5) * t, b = 5 + (p.L - 4) * h, w; if (b - a < 1) return;
  for (k = 0; k < 3; k++) { g.beginPath(); for (i = 0; i <= n; i++) { x = a + (b - a) * i / n; w = o.w * 0.5 * [1.25, 0.9, 0.3][k] * Math.sin(PI * (0.12 + 0.8 * i / n)); y = Math.sin(x * 0.42 - p.t * 40) * o.amp * (1 - t); if (i) g.lineTo(x, y - w); else g.moveTo(x, y - w); } for (i = n; i >= 0; i--) { x = a + (b - a) * i / n; w = o.w * 0.5 * [1.25, 0.9, 0.3][k] * Math.sin(PI * (0.12 + 0.8 * i / n)); g.lineTo(x, Math.sin(x * 0.42 - p.t * 40) * o.amp * (1 - t) + w); } g.closePath(); g.globalAlpha = k ? 1 : 0.85; g.fillStyle = [p.c1, p.c0, p.c2][k]; g.fill(); } } });
kd('gust', { fly: 1, dur: 0.15, o: { r: 8, w: 3.2, n: 1 }, why: '날아가는 바람 칼날', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.25) - i * 0.25, 0, 1); if (q <= 0 || (q >= 1 && o.n > 1)) continue; g.save(); g.translate(5 + (p.L - 5) * q - o.r * 0.8, 0); cres(g, o.r * (0.6 + 0.4 * q), o.w, -1.1, 1.1, p, 0.95); g.restore(); } } });
kd('pulse', { fly: 1, dur: 0.24, hit: 0.5, o: { n: 3, r: 7, w: 1.6 }, why: '퍼져 가는 소리 · 기운의 고리', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * 1.5 - i * 0.2, r; if (q <= 0 || q >= 1) continue; r = 2 + o.r * q; g.beginPath(); g.ellipse(5 + (p.L - 4) * eo(q), 0, r * 0.5, r, 0, -1.25, 1.25); ink2(g, o.w * (1.2 - q), i % 2 ? p.c2 : p.c0, 1 - q * q); } } });
kd('thread', { fly: 1, dur: 0.24, hit: 0.3, o: { n: 5, fan: 13, w: 0.7 }, why: '여러 가닥의 실', draw: function (g, p, f, o) {
  var h = eo(Math.min(1, f * 3)), i, y, a = f > 0.55 ? (1 - f) / 0.45 : 1; for (i = 0; i < o.n; i++) { y = (o.n > 1 ? i / (o.n - 1) - 0.5 : 0) * o.fan; g.beginPath(); g.moveTo(5, 0); g.quadraticCurveTo(5 + p.L * 0.5 * h, y * 1.3 * (1 - f), 5 + p.L * h, y * h); ink2(g, o.w, i % 2 ? p.c2 : p.c0, a); if (f > 0.25 && f < 0.75) { var u = cl((f - 0.25) * 2.2 - i * 0.07, 0, 1); dot(g, 5 + p.L * h * u, y * u, 0.9, p.c2); } } } });
kd('web', { fly: 1, dur: 0.26, hit: 0.34, o: { gs: 1, w: 1 }, why: '거미줄 (날아가 펼쳐진다)', draw: function (g, p, f, o) {
  var h = Math.min(1, f / 0.34), x = 6 + (p.L - 6) * h, a = f > 0.6 ? (1 - f) / 0.4 : 1; g.beginPath(); g.moveTo(5, 0); g.quadraticCurveTo(5 + (x - 5) * 0.5, 2.6 * Math.sin(f * 20), x, 0); ink2(g, o.w, p.c0, a * (f > 0.5 ? 0.6 : 1)); gly(g, 'web', x, 0, 0.3, o.gs * (0.3 + 0.75 * eo(cl((f - 0.24) / 0.3, 0, 1))), p, a); } });
kd('swarm', { fly: 1, dur: 0.24, hit: 0.62, o: { g: 'bat', n: 5, gs: 0.5, amp: 6 }, why: '작은 것들의 떼 (g)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * 1.5 - i * 0.5 / o.n, 0, 1), x, y; if (q <= 0 || q >= 1) continue; x = 4 + (p.L - 2) * q; y = Math.sin(q * 5 + i * 2.4) * o.amp * Math.sin(q * PI) + (hs(i, p.sd) - 0.5) * 5; gly(g, o.g, x, y, Math.sin(p.t * 40 + i) * 0.25, o.gs * (0.8 + 0.4 * hs(i + 4, p.sd)), p, q > 0.85 ? (1 - q) / 0.15 : 1); } } });
kd('drop', { fr: 'up', dur: 0.22, hit: 0.5, o: { g: 'rock', gs: 1.1, h: 30, n: 1, gap: 7, lean: 6, spin: 0, rot: 90, tr: 1 }, why: '하늘에서 떨어지기 (g)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.16) - i * 0.16, 0, 1), e = Math.min(1, q / 0.5), x = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * o.gap, u; e = e * e; if (q <= 0 || q >= 1) continue; u = q > 0.5 ? (q - 0.5) / 0.5 : 0; g.save(); g.translate(x - o.lean * (1 - e), 3 - o.h * (1 - e)); if (!u && o.tr) { g.save(); g.rotate(Math.atan2(o.h, o.lean)); trail(g, 0, 12, 4 * o.gs, p.c0, 0.55); g.restore(); } gly(g, o.g, 0, 0, o.rot * RAD + o.spin * f, o.gs, p, 1 - u); g.restore(); } } });
kd('wave', { fly: 1, dur: 0.26, hit: 0.6, o: { g: 'thorn', gs: 0.85, n: 5 }, why: '땅을 타고 솟아 가는 줄 (g)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * 1.7 - i * 0.7 / o.n, k, x = 7 + (p.L - 7) * (i + 1) / o.n; if (q <= 0 || q >= 1) continue; k = q < 0.3 ? eo(q / 0.3) : 1; g.save(); g.translate(x, 0); g.scale(1, p.up * p.flip); g.rotate(-p.a); g.translate(0, 6); g.scale(1, k); gly(g, o.g, 0, -3, (hs(i, p.sd) - 0.5) * 0.5, o.gs * (0.6 + 0.45 * (i + 1) / o.n), p, q > 0.6 ? (1 - q) / 0.4 : 1); g.restore(); } } });

al('wide', 'slash', { r: 13, w: 4.8, arc: 190, dur: 0.22 }, '넓은 베기'); al('nick', 'slash', { r: 7.5, w: 2.4, arc: 120, dur: 0.15 }, '좁고 빠른 베기'); al('axe', 'swing', { g: 'axe' }, '도끼'); al('scythe', 'swing', { g: 'scythe', arc: 190 }, '낫');
al('kick', 'swing', { g: 'foot', gs: 0.8, r: 9, w: 3.4, arc: 140, dur: 0.19 }, '돌려차기'); al('stomp', 'smash', { g: 'foot', h: 15 }, '밟기'); al('jab', 'fist', { gs: 0.8, dur: 0.14 }, '짧은 주먹'); al('front', 'fist', { g: 'foot' }, '앞차기');
al('shuriken', 'throw', { g: 'shuri', spin: 16, gs: 0.8 }, '수리검'); al('knife', 'throw', { g: 'knife', gs: 0.95 }, '던진 칼'); al('card', 'throw', { g: 'card', spin: 9, w: 2 }, '카드'); al('note', 'throw', { g: 'note', h: 5, tr: 0, dur: 0.16 }, '음표'); al('page', 'throw', { g: 'page', spin: 5, h: 3, tr: 8 }, '책장'); al('charm', 'throw', { g: 'charm', rot: 90, w: 2.6 }, '부적');
al('ice', 'throw', { g: 'shard', gs: 0.95, w: 2.6 }, '얼음 조각'); al('hand', 'throw', { g: 'hand', gs: 1, w: 7, tr: 24, dur: 0.16 }, '그림자 손'); al('bomb', 'throw', { g: 'bomb', h: 9, spin: 5, dur: 0.16, tr: 0 }, '폭탄 던지기'); al('spear', 'throw', { g: 'spear', gs: 0.8, tr: 18 }, '던진 창'); al('coin', 'throw', { g: 'coin', gs: 0.7, spin: 20 }, '동전'); al('eyebeam', 'beam', { n: 2, w: 1.8, gap: 3 }, '두 눈의 빛');



HF.mark = function (name, d) { d.dur = d.dur || 0.3; d.n = d.n || 5; d.s = d.s || 0.5; M[name] = d; return HF; };
var mk = HF.mark;
mk('spark', { n: 5, dur: 0.2, why: '불똥', fn: function (g, p, f, o) { var i, a, u; for (i = 0; i < o.n; i++) { a = p.la + (i / (o.n - 1 || 1) - 0.5) * 2.7 + (hs(i, p.sd) - 0.5) * 0.4; u = 4 + eo(f) * (6 + hs(i + 3, p.sd) * 9) * o.sp; g.save(); g.rotate(a); blade(g, u, u + (3 + hs(i + 6, p.sd) * 6) * (1 - f * 0.8), 1.35 * (1 - f * 0.5), p); g.restore(); } } });
mk('pow', { n: 5, dur: 0.18, why: '크게 튀는 별', fn: function (g, p, f, o) { g.globalAlpha = INKA * (1 - f); pop(g, 0, 0, (5 + 7 * eo(f)) * o.sp + 1.4, INK, INK, o.n, p.sd); g.globalAlpha = 1 - f * f; pop(g, 0, 0, (5 + 7 * eo(f)) * o.sp, p.c0, p.c2, o.n, p.sd); } });
mk('ring', { n: 1, dur: 0.22, why: '퍼지는 고리', fn: function (g, p, f, o) { for (var i = 0; i < o.n; i++) { var u = cl(f * (1 + i * 0.3) - i * 0.25, 0, 1); if (u <= 0 || u >= 1) continue; g.beginPath(); g.arc(0, 0, (3 + 9 * eo(u)) * o.sp, 0, TAU); ink2(g, 1.8 * (1 - u) + 0.3, i % 2 ? p.c2 : p.c0, 1 - u); } } });
mk('slit', { n: 1, dur: 0.24, why: '베인 자리의 가는 빛', fn: function (g, p, f, o) { g.rotate(p.la - 0.7); blade(g, -9 * o.sp * (1 - f * 0.3), 9 * o.sp * (1 - f * 0.3), 1.8 * (1 - f), p); } });
mk('smoke', { n: 5, dur: 0.33, why: '연기', fn: function (g, p, f, o) { var i, a; g.globalAlpha = 0.62 * (1 - f); g.beginPath(); for (i = 0; i < o.n; i++) { a = hs(i, p.sd) * TAU; var r = (2 + 3 * eo(f)) * (0.7 + hs(i + 5, p.sd) * 0.6) * o.sp, x = Math.cos(a) * 7 * eo(f) * o.sp, y = Math.sin(a) * 4 * eo(f) - f * 5; g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); } g.fillStyle = p.c0; g.fill(); } });
mk('ink', { n: 6, dur: 0.32, why: '먹물 자국', fn: function (g, p, f, o) { var i, a, u; g.globalAlpha = f > 0.6 ? (1 - f) / 0.4 : 0.95; g.beginPath(); for (i = 0; i < o.n; i++) { a = p.la + (hs(i, p.sd) - 0.5) * 3.4; u = (i ? 3 + hs(i + 2, p.sd) * 9 : 0) * eo(Math.min(1, f * 2.2)) * o.sp; var r = (i ? 0.9 + hs(i + 7, p.sd) * 1.3 : 2.8 * eo(Math.min(1, f * 3))) * (1 - f * 0.55) * o.sp; g.moveTo(Math.cos(a) * u + r, Math.sin(a) * u); g.arc(Math.cos(a) * u, Math.sin(a) * u + f * 2, r, 0, TAU); } g.fillStyle = p.c1; g.fill(); } });
mk('crack', { n: 5, dur: 0.35, L: 0, why: '금 가는 땅', fn: function (g, p, f, o) { var i, k, a, r, h = eo(Math.min(1, f * 3)); g.translate(0, 8); g.scale(1, 0.55); g.beginPath(); for (i = 0; i < o.n; i++) { a = (i + hs(i, p.sd) * 0.6) / o.n * TAU; g.moveTo(Math.cos(a) * 2, Math.sin(a) * 2); for (k = 1; k < 4; k++) { r = k * (3 + hs(i + k, p.sd) * 1.8) * h * o.sp; g.lineTo(Math.cos(a + (k % 2 ? 0.28 : -0.22)) * r, Math.sin(a + (k % 2 ? 0.28 : -0.22)) * r); } } g.lineCap = g.lineJoin = 'round'; g.globalAlpha = f > 0.6 ? (1 - f) / 0.4 : 1; g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.8; g.strokeStyle = p.c0; g.stroke(); } });
[['drop', 'drop', 'burst', 6, 0.42, 26, '물방울', ['#6fb8ff', '#2a6ac0', '#eafaff']], ['frost', 'shard', 'burst', 5, 0.55, 4, '얼음 조각', ['#a8e4ff', '#4a98d8', '#ffffff']], ['snow', 'snow', 'fall', 4, 0.5, 0, '눈송이', ['#d8f4ff', '#8ac8f0', '#ffffff']],
  ['petal', 'petal', 'fall', 5, 0.62, 0, '꽃잎', ['#ffb3cf', '#d8628f', '#fff0f6']], ['leaf', 'leaf', 'fall', 5, 0.55, 0, '나뭇잎', ['#8ccf5a', '#3f7a34', '#e8ffc0']], ['feather', 'feather', 'fall', 4, 0.62, 0, '깃털'], ['star', 'star', 'ring', 5, 0.4, 0, '별'], ['shard', 'shard', 'burst', 6, 0.5, 12, '빛 조각'],
  ['chip', 'rock', 'burst', 5, 0.3, 34, '돌 부스러기', ['#b8a68c', '#6a5a4a', '#e8dcc4']], ['flame', 'flame', 'rise', 4, 0.5, 0, '불꽃', ['#ff8a2a', '#c8321e', '#ffe27a']], ['ember', 'drop', 'rise', 5, 0.26, 0, '불티', ['#ffb03a', '#d8481e', '#fff0a0']], ['bubble', 'bubble', 'rise', 5, 0.5, 0, '거품', ['#9fdcff', '#4a9ad0', '#ffffff']],
  ['note', 'note', 'rise', 3, 0.55, 0, '음표'], ['heart', 'heart', 'rise', 3, 0.5, 0, '하트', ['#ff7aa0', '#c8325a', '#ffe0ea']], ['coin', 'coin', 'burst', 5, 0.42, 40, '동전', ['#ffd24a', '#b8801e', '#fff6c0']], ['page', 'page', 'fall', 4, 0.45, 0, '흩어지는 책장'], ['card', 'card', 'burst', 4, 0.5, 14, '흩어지는 카드'],
  ['bat', 'bat', 'rise', 4, 0.5, 0, '박쥐'], ['butterfly', 'butterfly', 'rise', 3, 0.5, 0, '나비'], ['flash', 'flash', 'ring', 4, 0.42, 0, '작은 번개', ['#ffe76a', '#e09a1e', '#ffffff']], ['gear', 'gear', 'burst', 4, 0.42, 34, '톱니', ['#d8a45a', '#7a5030', '#fff0c8']], ['skull', 'skull', 'rise', 2, 0.5, 0, '해골'], ['cube', 'cube', 'burst', 5, 0.42, 24, '네모 조각'], ['bone', 'bone', 'burst', 4, 0.42, 30, '뼈 조각', ['#f0e8d4', '#a89a80', '#ffffff']]
].forEach(function (q) { mk(q[0], { g: q[1], m: q[2], n: q[3], s: q[4], gr: q[5], why: q[6], c: q[7] || null, dur: q[2] === 'burst' || q[2] === 'ring' ? 0.27 : 0.34 }); });
function markDraw(g, p, f, o) {
  var d = p.K, i, a, u, x, y, r, k = f < 0.18 ? f / 0.18 : f > 0.6 ? (1 - f) / 0.4 : 1, s, h;
  if (d.fn) { d.fn(g, p, f, o); return; }
  for (i = 0; i < o.n; i++) { h = hs(i, p.sd); r = 0; s = o.gs * (0.75 + hs(i + 11, p.sd) * 0.5);
    if (d.m === 'burst') { a = p.la + (i / (o.n - 1 || 1) - 0.5) * 2.8 + (h - 0.5) * 0.5; u = (2 + eo(Math.min(1, f * 1.25)) * (7 + hs(i + 3, p.sd) * 7)) * o.sp; x = Math.cos(a) * u; y = Math.sin(a) * u + (d.gr || 0) * f * f * 0.5 - (d.gr ? 5 * f : 0); r = d.gr > 20 ? h * 6 + f * 7 : a; if (d.g === 'drop') r = a + PI / 2 + f; }
    else if (d.m === 'fall') { x = (h - 0.5) * 20 * o.sp + Math.sin(f * 5 + i * 2) * 2.4; y = -9 + hs(i + 3, p.sd) * 7 + f * 13; r = Math.sin(f * 6 + i) * 1.1 + i; }
    else if (d.m === 'rise') { x = (i / (o.n - 1 || 1) - 0.5) * 15 * o.sp + Math.sin(f * 6 + i * 2.1) * 1.8; y = 5 - (h * 4) - eo(f) * (9 + hs(i + 3, p.sd) * 5); r = Math.sin(f * 5 + i) * 0.3; }
    else if (d.m === 'ring') { a = i / o.n * TAU + p.sd; u = (3 + 9 * eo(f)) * o.sp; x = Math.cos(a) * u; y = Math.sin(a) * u * 0.8; r = f * 3 + i; }
    else { x = 0; y = 0; r = o.rot || 0; s *= 0.6 + 0.5 * eo(f); }
    gly(g, o.g || d.g, x, y, r, s * k, p, 1);
  }
}



function isP(x) { return typeof x === 'string' || (Array.isArray(x) && typeof x[0] === 'string' && (x.length === 1 || (x.length === 2 && x[1] && typeof x[1] === 'object' && !Array.isArray(x[1])))); }
function listP(x) { return x == null || x === '' ? [] : isP(x) ? [x] : Array.isArray(x) ? x : []; }
function piece(x, who, P0, S0, mark) {
  var n = typeof x === 'string' ? x : x[0], o = (typeof x === 'string' ? null : x[1]) || {}, q = {}, k, b, d, few = null, al0 = !mark && own(ALIAS, n) ? ALIAS[n] : null, src = mark ? M : K;
  if (al0) { for (k in al0[1]) q[k] = al0[1][k]; n = al0[0]; }
  if (!own(src, n)) { if (!mark && own(M, n)) return piece(x, who, P0, S0, true); bad(who, '모르는 ' + (mark ? '맞는 자리' : '도구') + ' ' + n); return null; }
  d = src[n]; for (k in o) q[k] = o[k]; b = {}; for (k in d.o) b[k] = d.o[k]; for (k in q) b[k] = q[k];
  if (mark) { b.n = b.n == null ? d.n : b.n; b.sp = b.sp == null ? 1 : b.sp; b.gs = b.gs == null ? d.s : b.gs; }
  if (b.g && !own(G, b.g)) { bad(who, '모르는 그림 ' + b.g); b.g = ''; }
  if (b.n > LIM.n) { bad(who, n + ' n ' + b.n + ' > ' + LIM.n); b.n = LIM.n; }
  var dur = +b.dur || d.dur, dl = +b.d || 0, s = (+b.s || 1) * S0;
  if (dur > LIM.dur + 1e-6 || dl > LIM.d + 1e-6 || s > LIM.s + 1e-6) bad(who, n + ' 너무 길거나 크다 (dur ' + dur + ' d ' + dl + ' s ' + s.toFixed(2) + ')');
  if (mark && b.n > 3) { few = {}; for (k in b) few[k] = b[k]; few.n = Math.ceil(b.n * 0.45); }      // 붐빌 때의 수
  return { K: d, k: n, o: b, few: few, mark: !!mark, dur: cl(dur, 0.06, LIM.dur), d: cl(dl, 0, LIM.d), s: cl(s, 0.4, LIM.s), c: pal(o.c || q.c) || (mark && d.c) || P0, x: +b.x || 0, y: +b.y || 0, flip: b.flip ? -1 : 1 };
}
function build(D, aw, who) {
  var A = aw && D.aw ? D.aw : {}, P0 = pal(A.c || D.c) || ['#fff0a0', '#d89a3a', '#ffffff'], S0 = +(A.s || D.s) || 1, H = A.hits || D.hits, out = { steps: [], crit: null }, i;
  function steps(st) {
    var o = st && !Array.isArray(st) && typeof st === 'object' ? st : { fx: st }, P = pal(o.c) || P0, S = { p: [], body: o.body || A.body || D.body || '', snd: o.snd || A.snd || D.snd || '', strike: o.strike || A.strike || D.strike || '', at: 0.05, fly: false }, L = listP(o.fx).concat(listP(A.add)), m = o.hit != null ? o.hit : A.hit != null ? A.hit : D.hit != null ? D.hit : 'spark', r, j;
    for (j = 0; j < L.length; j++) { r = piece(L[j], who, P, S0); if (r) S.p.push(r); }
    if (S.p.length) { r = S.p[0]; S.at = r.d + (r.mark ? 0.02 : r.dur * r.K.hit); S.fly = !!r.K.fly; S.body = S.body || (S.fly ? 'back' : 'lean'); }
    S.body = S.body || 'lean'; L = listP(m); for (j = 0; j < L.length; j++) { r = piece(L[j], who, P, S0, true); if (r) S.p.push(r); }
    if (BODY.indexOf(S.body) < 0) { bad(who, '모르는 몸짓 ' + S.body); S.body = 'lean'; }
    return S;
  }
  if (!Array.isArray(H) || !H.length) { bad(who, 'hits 가 없다'); H = ['slash']; }
  for (i = 0; i < H.length && i < 5; i++) out.steps.push(steps(H[i]));
  out.crit = listP(A.crit || D.crit || [['ring', { sp: 1.2 }], ['spark', { n: 7, sp: 1.3 }]]).map(function (x) { return piece(x, who, P0, S0, own(M, typeof x === 'string' ? x : x[0])); }).filter(Boolean);
  return out;
}
var BODY = ['lean', 'dash', 'hop', 'back', 'still', 'float', 'spin', 'low', 'pull', 'rapid'], built = {}, basics = {};
HF.BODY = BODY;
HF.set = function (id, d) { if (own(T, id)) bad(id, '표가 두 번 있다'); T[id] = d; delete built[id]; delete built[id + '!']; return HF; };
function table(id, aw) { var k = id + (aw ? '!' : ''); return built[k] || (built[k] = build(T[id], aw, id)); }
HF.check = function () { errs.length = 0; Object.keys(T).forEach(function (id) { if (DS.WI && !own(DS.WI, id)) bad(id, '위인 표에 없는 id'); build(T[id], false, id); if (T[id].aw) build(T[id], true, id + ' 각성'); }); Object.keys(BAS).forEach(function (k) { build(BAS[k], false, k); }); return errs.slice(); };

HF.twins = function (cls) { var q = {}; (DS.WI_LIST || []).forEach(function (w) { if ((cls && w.cls !== cls) || !own(T, w.id)) return; var k = table(w.id, false).steps.map(function (s) { return s.p[0] ? s.p[0].k + (s.p[0].o.g || '') : ''; }).join(' '); (q[k] || (q[k] = [])).push(w.id); }); return Object.keys(q).filter(function (k) { return q[k].length > 1; }).map(function (k) { return q[k].join(' = ') + ' (' + k + ')'; }); };
HF.missing = function (cls) { return (DS.WI_LIST || []).filter(function (w) { return (!cls || w.cls === cls) && !own(T, w.id); }).map(function (w) { return w.id; }); };


var CLS = {
  inf: { c: ['#dce8ff', '#5b8fd6', '#ffffff'], hit: 'spark', end: [['bash', { c: ['#7ba6e6', '#33538f', '#ffffff'] }], ['nick', { a: -20 }]] },
  cav: { c: ['#ffd76a', '#b8742a', '#fffbe0'], hit: ['spark', ['smoke', { c: '#cbb58c', n: 4 }]], end: [['dash', { over: 14 }]], body: 'dash' },
  fly: { c: ['#bff0ff', '#4a94d0', '#ffffff'], hit: [['feather', { c: ['#ffffff', '#9fc8e8', '#ffffff'] }]], end: [['rise', { r: 13 }]], body: 'hop' },
  mar: { c: ['#7fd4ff', '#2468b0', '#f2fdff'], hit: 'drop', end: [['wide', {}], ['water', { w: 3 }]] },
  pike: { c: ['#d8f0c8', '#4f8a5a', '#ffffff'], hit: 'spark', end: [['flurry', { n: 3 }]] },
  arc: { c: ['#ffe08a', '#a8742a', '#ffffff'], hit: [['spark', { n: 4 }]], end: [['arrow', { n: 3 }]] },
  cle: { c: ['#ffb45a', '#c4541e', '#fff6d0'], hit: 'pow', end: [['kick', {}]] },
  mon: { c: ['#fff0a8', '#d8a03a', '#ffffff'], hit: [['star', { n: 4 }]], end: [['pillar', { h: 22 }]] },
  mag: { c: ['#b894ff', '#5a3ab8', '#ffffff'], hit: 'shard', end: [['zap', { c: ['#ffe76a', '#c88a1e', '#ffffff'] }]] },
  sha: { c: ['#a86ae0', '#3a1f5c', '#f0dcff'], hit: 'ink', end: [['hand', {}]] }
};
var NEAR = {
  'sword.A': [['slash', { a: -14 }], ['slash', { flip: 1, a: -14 }]], 'sword.B': [['stab', { w: 2.2 }], ['cut', { a: -52 }]], 'lance.A': [['stab', {}], ['slash', { r: 12, w: 2.8, arc: 120 }]], 'lance.B': [['swing', { g: 'halberd', gs: 0.85 }], ['stab', { g: 'halberd', gs: 0.7 }]],
  'bow.A': [['arrow', {}], ['arrow', {}]], 'bow.B': [['arrow', { len: 6, w: 1.6 }], ['arrow', { len: 6, w: 1.6 }]], 'wand.A': [['swing', { g: 'mace', gs: 0.85 }], ['smash', { g: 'mace', gs: 0.9 }]], 'wand.B': [['swing', { g: 'mace', gs: 0.7, r: 9 }], ['orb', { r: 2.6 }]],
  'staff.A': [['swing', { g: 'staff', gs: 0.75 }], ['smash', { g: 'staff', gs: 0.75 }]], 'staff.B': [['swing', { g: 'staff', gs: 0.75 }], ['palm', { n: 2 }]], 'fist.A': [['fist', {}], ['fist', { flip: 1, y: -3 }]], 'fist.B': [['palm', {}], ['nick', { flip: 1 }]]
};
var FAR = { 'sword.A': [['knife', {}], ['gust', {}]], 'sword.B': [['knife', { n: 2 }], ['knife', {}]], 'lance.A': [['spear', {}], ['spear', {}]], 'lance.B': [['spear', {}], ['axe', {}]], 'bow.A': [['arrow', {}], ['arrow', {}]], 'bow.B': [['arrow', { len: 6, w: 1.6 }], ['arrow', { len: 6, w: 1.6, n: 2 }]],
  'wand.A': [['orb', { r: 2.8 }], ['orb', { r: 2.8 }]], 'wand.B': [['orb', { r: 2.6, h: 4 }], ['orb', { r: 2.6, h: -4 }]], 'staff.A': [['orb', {}], ['fire', { c: ['#ff9a3c', '#c8321e', '#fff0a0'] }]], 'staff.B': [['orb', { h: 5 }], ['ice', { c: ['#a8e4ff', '#4a98d8', '#ffffff'], n: 2 }]], 'fist.A': [['pulse', {}], ['orb', {}]], 'fist.B': [['pulse', {}], ['gust', {}]] };
var DEFW = { inf: 'sword.A', cav: 'lance.A', fly: 'lance.A', mar: 'lance.A', pike: 'lance.A', arc: 'bow.A', cle: 'fist.A', mon: 'wand.A', mag: 'staff.A', sha: 'staff.A' };
function clsOf(c) { var C = DS.CLASSES && DS.CLASSES[c]; if (CLS[c]) return c; c = C && (C.rise || C.up || C.base) || ({ bm: 'cav', tm: 'arc', mm: 'mag' })[c] || (C && C.kind === 'mage' ? 'mag' : C && C.kind === 'arc' ? 'arc' : 'inf'); return CLS[c] ? c : 'inf'; }
function basicCls(cls, w, kind) {
  cls = clsOf(cls); w = NEAR[w] ? w : DEFW[cls]; var key = 'c:' + cls + ':' + w + ':' + kind, C = CLS[cls], far = kind === 'arrow' || kind === 'bolt', b, end;
  if (basics[key]) return basics[key]; b = (far ? FAR : NEAR)[w];
  if (cls === 'sha' && w.slice(0, 5) === 'staff') b = [['orb', { r: 2.8 }], ['swarm', { g: 'bat', n: 4 }]];
  end = far && !/^(arc|mag|sha)$/.test(cls) ? [b[0], ['orb', { r: 2.4 }]] : cls === 'arc' && w.slice(0, 3) !== 'bow' ? [[b[0][0], { n: 3 }]] : cls === 'fly' && w.slice(0, 3) === 'bow' ? [['arrow', { n: 2 }]] : C.end;
  return (basics[key] = build({ c: C.c, hit: C.hit, body: far ? '' : C.body, hits: [b[0], b[1], { fx: end, hit: C.hit }] }, false, key));
}

var BAS = {
  m_griffin: { c: ['#ffe9b0', '#a8743a', '#ffffff'], hits: ['claw', ['claw', { flip: 1 }], ['bite', { r: 6, n: 2 }]], hit: [['feather', { c: ['#f4e4c0', '#a87a44', '#fff'] }]], body: 'hop' }, m_merman: { c: CLS.mar.c, hits: [['stab', { g: 'trident', gs: 0.7 }], ['swing', { g: 'trident', gs: 0.75 }]], hit: 'drop' },
  m_sister: { c: CLS.mon.c, hits: [['swing', { g: 'mace', gs: 0.7 }], ['orb', { r: 2.4 }]], hit: [['star', { n: 4 }]] }, m_templar: { c: ['#f6f2dc', '#c8963a', '#ffffff'], hits: [['slash', { glow: 1 }], ['bash', {}], ['smash', { g: 'mace' }]], hit: 'spark' },
  m_spirit: { c: ['#b8b0a0', '#5e564c', '#f0ead8'], hits: [['fist', { gs: 1.2 }], ['smash', { g: 'rock', gs: 1.2 }]], hit: ['chip', 'crack'] }, m_skeleton: { c: ['#f0e8d4', '#8a7e68', '#ffffff'], hits: [['swing', { g: 'bone', gs: 0.9 }], ['nick', { flip: 1 }]], hit: [['bone', { n: 3 }]] },
  m2_ogre: { c: ['#c8925a', '#6a4228', '#ffe6b0'], s: 1.2, hits: [['swing', { g: 'club' }], ['smash', { g: 'club' }]], hit: ['pow', 'crack'] }, m2_wyvern: { c: ['#9ad87a', '#3a7a4a', '#f4ffd0'], s: 1.2, hits: ['claw', 'bite', ['fire', { c: ['#ff9a3c', '#c8321e', '#fff0a0'] }]], hit: 'shard' },
  m2_ballista: { c: ['#ffdc8a', '#8a5a2a', '#ffffff'], hits: [['arrow', { len: 15, w: 4, s: 1.2 }]], hit: ['pow', 'chip'] }, m2_abbess: { c: CLS.mon.c, s: 1.1, hits: [['orb', { h: 6 }], ['pillar', {}]], hit: 'star' },

  'dusk:melee': { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['nick', ['nick', { flip: 1 }], ['slash', { a: -30 }]], hit: 'ink' }, 'dusk:thrust': { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['stab', ['stab', { a: 8 }], ['slash', { r: 11 }]], hit: 'ink' }, 'dusk:arrow': { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['arrow', { wood: '#3a2f58' }]], hit: [['ink', { n: 4 }]] }, 'dusk:bolt': { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['orb', ['hand', { gs: 0.8 }]], hit: 'ink' },

  'star:melee': { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: [['nick', {}], ['cut', { a: 40 }], ['swing', { g: 'star', gs: 0.9 }]], hit: 'star' }, 'star:thrust': { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: ['stab', ['stab', { g: 'star', gs: 0.7 }]], hit: 'star' }, 'star:arrow': { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: [['throw', { g: 'star', spin: 9, gs: 0.8 }]], hit: 'star' }, 'star:bolt': { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: [['throw', { g: 'star', spin: 9, gs: 0.8, h: 5 }], ['drop', { g: 'star', gs: 0.9 }]], hit: 'star' },

  'echo:melee': { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: ['glitch', ['glitch', { a: 34 }]], hit: [['cube', { n: 4, gs: 0.3 }]] }, 'echo:thrust': { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: [['glitch', { a: 0, len: 26, n: 6 }]], hit: [['cube', { n: 4, gs: 0.3 }]] }, 'echo:arrow': { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: [['arrow', { wood: '#7ab8c0' }]], hit: [['cube', { n: 4, gs: 0.3 }]] }, 'echo:bolt': { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: ['pulse', ['throw', { g: 'cube', gs: 0.7, spin: 4 }]], hit: [['cube', { n: 4, gs: 0.3 }]] },

  'gear:melee': { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: [['swing', { g: 'wrench', gs: 0.9 }], ['fist', { g: 'gear', gs: 1 }], ['saw', { n: 5 }]], hit: [['spark', { n: 5 }], ['smoke', { c: '#d8d8dc', n: 4 }]] }, 'gear:thrust': { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: ['stab', 'saw'], hit: ['spark', 'gear'] }, 'gear:arrow': { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: ['bullet'], hit: 'gear' }, 'gear:bolt': { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: [['throw', { g: 'gear', spin: 14 }]], hit: 'spark' },

  'dough:melee': { c: ['#fbe6bc', '#c08a4a', '#ffffff'], hits: [['fist', { g: 'cloud', gs: 0.9 }], ['smash', { g: 'club', gs: 0.95 }]], hit: [['smoke', { c: '#fff4dc', n: 6 }]] }, 'dough:thrust': { c: ['#fbe6bc', '#c08a4a', '#ffffff'], hits: [['stab', { w: 4 }]], hit: [['smoke', { c: '#fff4dc', n: 6 }]] }, 'dough:arrow': { c: ['#d8b078', '#7a5230', '#fff0d0'], hits: [['throw', { g: 'rock', h: 9, spin: 7, dur: 0.15 }]], hit: [['smoke', { c: '#fff4dc', n: 5 }], 'chip'] }, 'dough:bolt': { c: ['#ffb84a', '#b85a1e', '#fff6c0'], hits: [['orb', { h: 6 }], 'fire'], hit: 'ember' },

  'knight:melee': { c: ['#eef4ff', '#8096c0', '#ffffff'], hits: ['slash', ['slash', { flip: 1 }], ['smash', { g: 'sword' }]], hit: 'spark' }, 'knight:thrust': { c: ['#eef4ff', '#8096c0', '#ffffff'], hits: ['stab', ['dash', { n: 1 }]], hit: 'spark' }, 'knight:arrow': { c: ['#eef4ff', '#8096c0', '#ffffff'], hits: [['arrow', { len: 7 }]], hit: [['spark', { n: 4 }]] }, 'knight:bolt': { c: ['#eef4ff', '#8096c0', '#ffffff'], hits: ['orb'], hit: 'shard' },

  'stone:melee': { c: ['#c4b298', '#6a5a48', '#f4e8d0'], hits: [['fist', { gs: 0.95 }], ['smash', { g: 'rock', gs: 1.05 }]], hit: ['chip', 'crack'] }, 'stone:thrust': { c: ['#d09a6a', '#7a4a30', '#ffe6c8'], hits: ['stab', ['swing', { g: 'spear', gs: 0.8 }]], hit: 'chip' }, 'stone:arrow': { c: ['#c4b298', '#6a5a48', '#f4e8d0'], hits: [['throw', { g: 'rock', h: 8, spin: 8 }]], hit: 'chip' }, 'stone:bolt': { c: ['#c4b298', '#6a5a48', '#f4e8d0'], hits: [['wave', {}]], hit: 'chip' },

  'wet:melee': { c: ['#7ad0e8', '#1f6a90', '#eafcff'], hits: ['wide', ['whip', { w: 3, amp: 10 }]], hit: 'drop' }, 'wet:bolt': { c: ['#7ad0e8', '#1f6a90', '#eafcff'], hits: ['water', 'orb'], hit: 'drop' },
  'ice:melee': { c: ['#b8ecff', '#4a90c8', '#ffffff'], hits: ['claw', ['spike', { g: 'thorn' }]], hit: 'frost' }, 'ice:bolt': { c: ['#b8ecff', '#4a90c8', '#ffffff'], hits: ['ice'], hit: 'frost' }, 'fire:melee': { c: ['#ff9a3c', '#b8281e', '#fff0a0'], hits: ['claw', ['wide', { glow: 1 }]], hit: 'flame' }, 'fire:bolt': { c: ['#ff9a3c', '#b8281e', '#fff0a0'], hits: ['fire'], hit: 'flame' },

  wolf: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['bite', 'claw'], hit: 'ink', body: 'hop' }, hellhound: { c: ['#c86aa0', '#3a1c38', '#ffd08a'], hits: ['bite', 'claw'], hit: ['ink', 'ember'], body: 'hop' }, imp: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['swarm', { g: 'bat', n: 4 }]], hit: 'ink' }, leech: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['bite', { r: 6, n: 3 }]], hit: 'ink' },
  slime: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['fist', { g: 'drop', gs: 0.9 }]], hit: 'ink', body: 'hop' }, bigSlime: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], s: 1.2, hits: [['smash', { g: 'drop', gs: 1.2 }]], hit: 'ink', body: 'hop' }, shade: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['dash', { n: 1 }], 'cross'], hit: 'ink', body: 'dash' }, spireEye: { c: ['#a892ff', '#2c2348', '#ffe08a'], hits: [['beam', { w: 2.4 }]], hit: 'ink' }, gobShaman: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['pulse'], hit: 'ink' },
  orc: { c: ['#f0d890', '#8a6a34', '#fffbe0'], hits: [['swing', { g: 'club' }], ['smash', { g: 'club' }]], hit: ['spark', ['leaf', { n: 3, c: ['#e8cc70', '#a0803a', '#fff'] }]] }, scorpion: { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: ['claw', ['whip', { g: 'thorn', gs: 0.7 }]], hit: 'gear' }, iceGolem: { c: ['#dff4ff', '#5a8ab0', '#ffffff'], hits: [['swing', { g: 'pan', gs: 1.05 }]], hit: 'snow' }, iceThorn: { c: ['#b8ecff', '#4a90c8', '#ffffff'], hits: ['spike'], hit: 'frost' }, toad: { c: ['#e89a7a', '#8a3a3a', '#ffe0c8'], hits: [['whip', { w: 2.8, amp: 4 }]], hit: 'gear' }, crab: { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: [['bite', { r: 7, n: 2 }]], hit: 'gear' }, salamander: { c: ['#ff9a3c', '#4a3a3a', '#fff0a0'], hits: ['claw', 'fire'], hit: 'ember' }, magma: { c: ['#ff9a3c', '#b8281e', '#fff0a0'], hits: ['fist', ['smash', { g: 'rock' }]], hit: 'ember' }, boar: { c: ['#d8d8dc', '#6e5a50', '#ffffff'], hits: ['dash'], hit: [['smoke', { n: 6 }]], body: 'dash' }, stormcaller: { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: ['zap'], hit: 'flash' }, gust: { c: ['#dff6ee', '#7ab0b8', '#ffffff'], hits: ['gust'], hit: 'star' }, spring: { c: ['#8fe0ff', '#4a6ad0', '#ffffff'], hits: ['water'], hit: ['drop', 'star'] }, harpy: { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: ['claw', ['cut', { a: 35 }]], hit: 'star', body: 'hop' }, banshee: { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: ['pulse', ['note', { h: 4 }]], hit: [['cube', { n: 4, gs: 0.3 }]] }, mimic: { c: ['#f0c888', '#8a5228', '#ffffff'], hits: ['bite'], hit: [['smoke', { c: '#fff4dc', n: 6 }]] }, goldSlime: { c: ['#ffe48a', '#c08a2a', '#ffffff'], hits: [['fist', { g: 'star' }]], hit: 'coin', body: 'hop' }, darkPriest: { c: ['#ffc83a', '#a8641a', '#fff6c0'], hits: [['throw', { g: 'drop', rot: 90, h: 6 }]], hit: ['ember', ['ink', { c: ['#ffc83a', '#c8821e', '#fff'], n: 4 }]] },
  duskking: { c: ['#6a5890', '#120c20', '#e8dcff'], s: 1.1, hits: [['wide', {}], ['wide', { flip: 1 }], ['smash', { g: 'bigsword', gs: 1.1 }]], hit: [['ink', { n: 8, sp: 1.3 }], 'crack'] }, herald: { c: ['#a08ad8', '#2a1c46', '#ffffff'], s: 1.05, hits: ['slash', ['slash', { flip: 1 }], 'cross'], hit: ['ink', 'spark'] },
  shewolf: { c: ['#6f8fe0', '#1c2448', '#f0f4ff'], hits: ['bite', 'claw'], hit: 'ink', body: 'hop' }, fb_dawn: { c: ['#8f6ad0', '#2a1838', '#fff0d0'], hits: ['bite', 'claw'], hit: 'ink', body: 'hop' }, heron: { c: ['#ffffff', '#8ab0c8', '#ffffff'], hits: [['gust', {}], 'wide'], hit: 'feather' }, tormak: { c: ['#f0dcb0', '#9a5a2a', '#ffffff'], hits: [['dash', { n: 2 }], ['rise', { r: 13 }]], hit: ['pow', ['smoke', { c: '#d8a870' }]], body: 'dash' }, pippin: { c: ['#ffe08a', '#4a5a8a', '#ffffff'], hits: [['throw', { g: 'feather', gs: 0.9 }], ['swarm', { g: 'bird', n: 4 }]], hit: 'coin' },
  twinsnake: { c: ['#7ad0e8', '#7a4a30', '#ffffff'], hits: ['bite', ['bite', { x: 2, y: -3 }], 'water'], hit: 'drop' }, volko: { c: ['#d8a45a', '#2f4a78', '#fff0c8'], hits: [['chain', { g: 'hook' }], ['swing', { g: 'wrench' }]], hit: ['drop', 'spark'] }, basil: { c: ['#e8b45a', '#2f6a4a', '#fff4d0'], hits: ['bite', 'dash'], hit: [['smoke', { n: 5, c: '#d8d8dc' }], 'gear'] }, shara: { c: ['#ff8a5a', '#8a1f28', '#ffe08a'], hits: ['claw', ['whip', { g: 'thorn', w: 2.6 }]], hit: 'gear' }, belmar: { c: ['#9ff0ee', '#3a5a6a', '#ffffff'], hits: ['pulse', ['throw', { g: 'gear', spin: 12 }]], hit: [['cube', { n: 4, gs: 0.3 }]] },
  gatekeeper: { c: ['#7ac8e8', '#b84a28', '#ffffff'], hits: [['swing', { g: 'club' }], ['smash', { g: 'club' }]], hit: ['pow', ['cube', { n: 4, gs: 0.3 }]] }, ilva: { c: ['#ffffff', '#8aa0d8', '#ffe48a'], hits: [['throw', { g: 'feather', n: 3 }], ['gust', { n: 2 }]], hit: ['feather', ['star', { n: 3 }]] }, kardan: { c: ['#ff9a3c', '#5a3a30', '#fff0a0'], hits: [['swing', { g: 'hammer' }], ['smash', { g: 'hammer' }]], hit: ['ember', 'spark'] }, swarm: { c: ['#d8485a', '#2a2430', '#dff4ff'], hits: [['swarm', { g: 'bug', n: 6 }], 'bite'], hit: [['ink', { n: 4 }]] }, roen: { c: ['#ffd84a', '#b8801e', '#ffffff'], hits: [['swing', { g: 'leaf', gs: 1.4 }], ['gust', {}]], hit: [['leaf', { c: ['#ffd84a', '#b8801e', '#fff6c0'] }]] },
  morga: { c: ['#9ad86a', '#6a4a2a', '#f4ffd0'], hits: [['swing', { g: 'staff', gs: 0.8 }], ['spike', { n: 3 }]], hit: 'leaf' }, bonewyrm: { c: ['#f0e8d4', '#7a8a90', '#ffffff'], hits: ['bite', ['throw', { g: 'bone', spin: 14 }]], hit: 'bone' }, apostle: { c: ['#ffb84a', '#b85a1e', '#fff6c0'], hits: ['fire', ['smash', { g: 'club', gs: 0.95 }]], hit: 'ember' }, glacia: { c: ['#b8ecff', '#2f6ab8', '#ffffff'], hits: ['claw', 'bite', ['ice', { n: 3 }]], hit: 'frost' }, ignar: { c: ['#ff9a3c', '#b8281e', '#fff0a0'], hits: ['claw', 'bite', 'fire'], hit: 'flame' }, chime: { c: ['#d8c8a0', '#4a6a80', '#ffffff'], hits: ['pulse', ['pulse', { n: 4, r: 9 }]], hit: 'ring' }, sluice: { c: ['#7ab8e8', '#2f4a88', '#ffffff'], hits: [['swing', { g: 'wrench' }], 'water'], hit: 'drop' },
  fb_windy: { c: ['#e0a860', '#8a3a28', '#fff0c8'], hits: [['dash', { n: 3 }], ['rise', { r: 13 }]], hit: [['smoke', { n: 6, c: '#e8e8ec' }]], body: 'dash' }, fb_coast: { c: ['#7ad0c8', '#1f5a58', '#eafcff'], hits: ['dash', 'water'], hit: ['drop', 'gear'] }, fb_isle: { c: ['#ffe08a', '#4a7a4a', '#ffffff'], hits: [['beam', { w: 3.4 }], ['smash', { g: 'rock' }]], hit: 'chip' }, fb_desert: { c: ['#d8d8dc', '#8a2f28', '#ffffff'], hits: ['saw', ['stab', { w: 5 }]], hit: ['spark', 'chip'] }, fb_spire: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['bite', 'dash'], hit: 'ink' }, fb_ash: { c: ['#e88a3a', '#2a262c', '#ffe0a0'], hits: ['fist', ['smash', { g: 'rock' }]], hit: ['ember', 'chip'] }, fb_mire: { c: ['#5a6ad0', '#1c1838', '#ffffff'], hits: ['bite', 'wide'], hit: 'ink' }, fb_end: { c: ['#e87a3a', '#3a3438', '#ffe08a'], hits: ['claw', 'fire'], hit: [['feather', { c: ['#5a5458', '#2a2428', '#ffb060'] }], 'ember'] }, fb_beyond: { c: ['#ffffff', '#4a9ab8', '#ffffff'], hits: ['claw', ['fist', { g: 'cloud', gs: 1.1 }]], hit: 'snow' }, fb_starfall: { c: ['#ffe48a', '#4a3a98', '#ffffff'], hits: ['bite', ['drop', { g: 'star' }]], hit: 'star' },
  pitWorm: { c: ['#e0a090', '#7a4a40', '#ffffff'], hits: ['bite', ['whip', { w: 4, amp: 5 }]], hit: 'chip' }, warden: { c: ['#c4b298', '#5a6a48', '#f4e8d0'], hits: [['bite', { r: 8 }], ['smash', { g: 'rock' }]], hit: ['chip', 'crack'] }, sandworm: { c: ['#d8a45a', '#5a4a40', '#fff0c8'], hits: ['bite', 'dash'], hit: [['smoke', { n: 5, c: '#d8d8dc' }]] },
  dawn: { c: ['#ffe9a8', '#e8a83a', '#ffffff'], hits: [['orb', {}], ['orb', { h: 5 }], ['beam', {}]], hit: ['star'] }, kim: { c: ['#ffe48a', '#b8742a', '#ffffff'], hits: [['slash', { glow: 1 }], ['slash', { flip: 1 }], ['wide', { glow: 1 }]], hit: 'spark' }
};
HF.BAS = BAS;
var MERC = { m_sword: 'inf', m_lancer: 'cav', m_pike: 'pike', m_archer: 'arc' }, GRP = {};
(function () {
  var q = { dusk: 'slime goblin gobArcher wolf darkMage imp demon gargoyle bigSlime gobShaman shade hellhound gobRider leech spireEye nameless fb_dawn shewolf fb_spire pc_gobK pc_gobL pc_duskK pc_duskL pc_bloodK pc_bloodL fb_end fb_beyond', star: 'harpy stormcaller frostWisp gust spring goldSlime orbel nuri fb_starfall pc_gemK pc_gemL king ilva', echo: 'skeleton skelArcher ghost mummy skelGuard banshee boneCaller sandMage mistFake pc_tombK pc_tombL belmar gatekeeper bonewyrm',
    gear: 'scorpion iceGolem sandworm toad boar crab iceThorn ashGiant salamander basil sluice fb_windy fb_coast fb_desert fb_ash volko chime shara kardan', dough: 'darkPriest boomer cultist rockOrc magma emberSeer mimic grok apostle', knight: 'darkKnight soldier archer pirate orc hagen tormak roen', stone: 'golem lizard warden tombbeast bargan keeper pitGolem pitWorm pitTitan fb_stone fb_isle pc_sandK pippin', wet: 'mire fb_mire pc_wetK pc_wetL twinsnake pc_rotK swarm pc_rotL morga heron', ice: 'glacia pc_iceK pc_iceL', fire: 'ignar pc_lavaK pc_lavaL' };
  Object.keys(q).forEach(function (g) { q[g].split(' ').forEach(function (t) { GRP[t] = g; }); });
})();
function bas(k) { return own(BAS, k) ? basics[k] || (basics[k] = build(BAS[k], false, k)) : null; }

HF.who = function (u) {
  var o, S; if (!u) return null; if (u.wiShow && DS.WI && own(DS.WI, u.wiShow)) return [u.wiShow, !!u.wiShowA];
  if ((u.side === 'ally' || u.arSide) && (u.ch != null || u.mid != null || u.bear) && DS.unitDress) { try { o = DS.unitDress(u); } catch (x) { o = null; } if (o && o.wi) return [o.wi, !!o.wa]; }
  S = u.ult && DS.SKILLS && DS.SKILLS[u.ult]; return S && S.wi && DS.WI && own(DS.WI, S.wi) ? [S.wi, !!S.wa] : null;
};
function gearOf(u) { var id = u.gearW, S = DS.G && DS.G.save, c, g; if (id === undefined && u.ch != null && S && S.chars && (c = S.chars[u.ch])) id = c.w; try { g = id && DS.gear ? DS.gear(id) : null; } catch (x) { g = null; } return g ? g.cat + '.' + g.line : ''; }
HF.of = function (u) {
  var w = HF.who(u), t = u.type, k = u.atkKind || 'melee', g, r; if (k === 'slash') k = 'melee';
  if (w && own(T, w[0])) return table(w[0], w[1]);
  if (u.pro === 'kim' || t === 'king0') return bas('kim'); if (u.fin === 'dawn') return bas('dawn');
  if (w) return basicCls(DS.WI[w[0]].cls, gearOf(u), k);
  if (MERC[t] && !u.cls) return basicCls(MERC[t], '', k); if ((r = bas(t))) return r;
  if (u.cls) return basicCls(u.cls, gearOf(u), k);
  g = GRP[t] || (DS.BOSSES && DS.BOSSES[t] && GRP[DS.BOSSES[t].like]) || (/undead/.test((u.tags || []).join()) ? 'echo' : 'dusk'); if (u.dtype === 'magic' && k === 'melee' && bas(g + ':bolt') && u.rng && u.rng[1] > 1) k = 'bolt';
  return bas(g + ':' + k) || bas(g + ':melee') || bas('dusk:melee');
};


var S = HF.set;
S('musashi', { c: ['#e6edff', '#4f64a8', '#ffffff'], snd: 'blade', hit: 'slit', hits: [['slash', { a: -22, w: 3 }], ['slash', { a: -22, w: 3, flip: 1 }], [['cross', { len: 28 }], ['ring', { d: 0.06 }]]], body: 'low',
  aw: { c: ['#fff4cc', '#b8862e', '#ffffff'], add: [['cut', { a: 0, len: 32, w: 1.6, d: 0.06 }]] }, crit: [['cross', { a: 65, len: 30 }], 'spark'] });      // 두 칼을 번갈아, 막타는 두 칼을 엇갈려. 각성: 가로로 한 줄이 더 남는다
S('stibu', { c: ['#e05a5a', '#2f5fb8', '#ffffff'], hit: 'spark', hits: [['bash', { g: 'disc', gs: 1 }], ['fist', { c: ['#c8402f', '#6e2a24', '#fff'] }], ['disc', { gs: 1 }]], snd: 'coin', crit: [['ring', { n: 2, sp: 1.3 }], 'pow'], aw: { s: 1.15 } });      // 둥근 방패로 밀고, 막타는 던졌다가 되받는다
S('zenitsu', { c: ['#ffe14a', '#e0861e', '#ffffff'], snd: 'zap', body: 'dash', hit: [['flash', { n: 3 }]], hits: [['dash', { n: 1 }], ['cut', { a: -10, len: 32 }], [['dash', { n: 3 }], ['zap', { d: 0.04, jit: 6 }]]], aw: { c: ['#ffe98a', '#d8481e', '#ffffff'], add: [['zap', { n: 2, d: 0.03 }]] }, crit: ['ring', ['flash', { n: 6 }]] });      // 눈 깜짝할 사이에 지나간 줄 하나
S('toni', { c: ['#a8ecff', '#2f86d8', '#ffffff'], snd: 'laser', body: 'float', hit: 'spark', hits: [['beam', { w: 3 }], ['fist', { c: ['#d8402f', '#c8962e', '#fff'] }], [['beam', { w: 5.5 }], ['ring', { d: 0.07 }]]], aw: { c: ['#fff0b0', '#e08a2e', '#ffffff'], add: [['bullet', { n: 2, d: 0.05, gap: 5 }]] }, crit: [['blast', { r: 9 }]] });      // 손바닥의 빛, 쇠주먹, 센 빛
S('jinbe', { c: ['#7fc4ff', '#1f5aa8', '#f0fbff'], snd: 'water', hit: 'drop', hits: [['fist', { c: ['#6f9fe0', '#2f3f78', '#fff'] }], ['palm', { c: ['#6f9fe0', '#cfeaff', '#fff'] }], [['fist', { c: ['#6f9fe0', '#2f3f78', '#fff'] }], ['water', { w: 5, d: 0.07 }]]], strike: 'Fist', aw: { add: [['ring', { n: 2, c: ['#bfe8ff', '#1f5aa8', '#fff'] }]] }, crit: [['pillar', { h: 24, w: 9 }], ['drop', { n: 8, sp: 1.3 }]] });      // 물을 때리는 주먹: 주먹이 멎은 뒤에 물이 간다
S('guanyu', { c: ['#a4f0b4', '#1f7f56', '#f6ffe8'], snd: 'heavy', body: 'pull', hit: [['leaf', { n: 3, c: ['#a4f0b4', '#1f7f56', '#fff'] }], 'spark'], hits: [['swing', { g: 'halberd', c: ['#cfe8dc', '#2f7f5a', '#fff'] }], ['rise', { r: 13, w: 4.6 }], [['wide', { r: 14 }], ['crack', {}]]], aw: { c: ['#c8ffb0', '#0f8f5e', '#ffffff'], s: 1.12 }, crit: [['smash', { g: 'halberd', gs: 1.1 }]] });      // 무거운 언월도: 크게 돌리고, 올려 치고, 넓게 벤다
S('riza', { c: ['#ffe8a0', '#e08a3a', '#ffffff'], snd: 'gun', body: 'back', hit: [['spark', { n: 4 }]], hits: ['bullet', 'bullet', ['bullet', { n: 2, dur: 0.18 }]], aw: { add: [['ring', { n: 2, sp: 0.8, c: ['#8ab0f0', '#2f4a86', '#fff'] }]] }, crit: [['ring', { sp: 0.9, n: 2 }], ['pow', { sp: 0.8 }]] });      // 소총: 짧은 불꽃과 곧은 줄
S('luffy', { c: ['#f6bd92', '#c8402f', '#ffffff'], snd: 'rubber', strike: 'Fist', body: 'rapid', hit: 'pow', hits: [['whip', { g: 'fist', gs: 0.85, w: 3, amp: 3 }], ['whip', { g: 'fist', gs: 0.85, w: 3, amp: -4, y: -2 }], ['rush', { n: 6 }]], aw: { c: ['#ffffff', '#c87ad8', '#fff0b0'], s: 1.12, add: [['smoke', { c: '#ffffff', n: 5 }]] }, crit: [['fist', { gs: 1.4 }], 'ring'] });      // 늘어나는 팔 끝의 주먹
S('pito', { c: ['#f4f8ff', '#8fa4d0', '#ffffff'], snd: 'whip', strike: 'Fist', body: 'hop', hit: [['spark', { n: 4 }]], hits: ['web', ['kick', { c: ['#d8302f', '#2f4aa0', '#fff'] }], [['thread', { n: 3, fan: 9 }], ['fist', { c: ['#d8302f', '#2f4aa0', '#fff'], d: 0.05 }]]], aw: { add: [['web', { gs: 1.25, d: 0.04 }]] }, crit: [['bind', { w: 0.8 }], 'pow'] });      // 거미줄을 쏘고, 매달려 차고, 당겨서 친다
S('dokja', { c: ['#fbf3dc', '#54548a', '#ffffff'], snd: 'paper', body: 'lean', hit: [['page', { n: 3 }]], hits: [['swing', { g: 'book', gs: 0.8, r: 9 }], ['page', { n: 3 }], [['cut', { a: -30, len: 28, c: ['#dfe6ff', '#54548a', '#fff'] }], ['page', { d: 0.04, n: 2 }]]], aw: { c: ['#fff0b8', '#7a5ad8', '#ffffff'], add: [['star', { n: 4 }]] }, crit: [['cross', { len: 28, c: ['#dfe6ff', '#54548a', '#fff'] }], ['page', { n: 6 }]] });      // 읽던 책과 날리는 책장
S('elssa', { c: ['#bdeeff', '#4a94dc', '#ffffff'], snd: 'ice', body: 'float', hit: [['frost', { n: 4 }], ['snow', { n: 3 }]], hits: [['ice', {}], ['ice', { n: 3 }], [['wave', { g: 'thorn', n: 5 }], ['snow', { n: 5, d: 0.1 }]]], aw: { c: ['#e4faff', '#7a8cf0', '#ffffff'], add: [['spike', { n: 3, d: 0.08 }]] }, crit: [['spike', { n: 5, gs: 1.1 }], ['frost', { n: 7, sp: 1.3 }]] });      // 얼음 조각, 막타는 땅에서 얼음이 솟아 간다
S('doflamingo', { c: ['#ffd6e8', '#d0468c', '#ffffff'], snd: 'whip', body: 'still', hit: ['slit', ['feather', { n: 2, c: ['#ff9ac8', '#c83a80', '#fff'] }]], hits: [['thread', { n: 5 }], ['cut', { a: 55, len: 28, w: 1.4 }], [['bind', { n: 4, w: 0.9 }], ['thread', { n: 3, fan: 16 }]]], aw: { c: ['#ffffff', '#ff5aa0', '#ffe0ee'], add: [['cut', { a: -50, len: 30, w: 1.2, d: 0.06 }]] }, crit: [['cross', { w: 1.5, len: 30 }], 'ring'] });      // 손끝의 실: 당기고, 베고, 묶는다


HF.pose = function (l, out) {
  var t = l.t, b = l.body, q, x = 0, y = 0, pk = 0.32;
  function hump(p) { var k = t < p ? t / p : (1 - t) / (1 - p); return k * k * (3 - 2 * k); }
  switch (b) {
    case 'dash': x = 9 * hump(0.26); break; case 'hop': x = 5 * hump(0.45); y = -20 * t * (1 - t) * (t < 0.5 ? 1.15 : 0.7); break; case 'back': x = -2 * hump(0.2); break;
    case 'still': break; case 'float': x = 0.8 * hump(0.4); y = -3 * hump(0.4); break; case 'spin': x = 3 * hump(0.4) + Math.cos(t * TAU) * 1.4 - 1.4 * (1 - t); y = Math.sin(t * TAU) * 1.6; break;
    case 'low': x = 6 * hump(0.3); y = 1.4 * hump(0.3); break; case 'pull': x = t < 0.22 ? -2.4 * Math.sin(t / 0.22 * PI * 0.5) : -2.4 + 8.4 * hump(0.45); if (t > 0.6) x *= (1 - t) / 0.4; break;
    case 'rapid': q = Math.sin(t * PI); x = 3.5 * q + Math.sin(t * 25) * 1.3 * q; break; default: x = 4 * hump(pk);
  }
  if (l.heavy) x *= 1.18; x -= 4 * Math.sin(t * PI); out.ox = x * l.dx; out.oy = x * l.dy + y; return out;
};


HF.SND = {};
if (DS.Audio && DS.Audio.def) (function () {

  function d(n, lv, why, fn) { HF.SND[n] = why; DS.Audio.def('hf_' + n, function (tone, noise, a, now) {
    if (!a || !a.live || !DS.battleVoice) return fn(tone, noise);

    fn(function (f0, f1, dur, type, vol, when) { DS.battleVoice(tone(f0, f1, dur, type, vol, when), now + (when || 0) + dur + 0.03); },
      function (dur, vol, freq, q, when, type) { DS.battleVoice(noise(dur, vol, freq, q, when, type), now + (when || 0) + dur + 0.03); });
  }, lv); }
  d('gun', 1.43, '총', function (t, n) { n(0.05, 0.24, 1700, 0.5); n(0.12, 0.12, 420, 0.6, 0.01, 'lowpass'); t(210, 60, 0.07, 'square', 0.06); });
  d('laser', 1.73, '광선총 · 빛줄기', function (t) { t(1700, 420, 0.13, 'sawtooth', 0.04); t(880, 260, 0.13, 'sine', 0.05); });
  d('blade', 3.2, '맑은 칼', function (t, n) { n(0.07, 0.12, 4600, 1.6); t(2100, 1700, 0.13, 'triangle', 0.028, 0.02); });
  d('heavy', 1.18, '무거운 날 · 망치', function (t, n) { n(0.14, 0.2, 300, 0.7, 0.02, 'lowpass'); t(130, 52, 0.17, 'triangle', 0.1, 0.02); });
  d('rubber', 1.97, '고무 · 튕김', function (t) { t(160, 520, 0.08, 'triangle', 0.07); t(520, 190, 0.09, 'sine', 0.06, 0.08); });
  d('whip', 2.88, '채찍', function (t, n) { n(0.08, 0.06, 2400, 0.8); n(0.03, 0.24, 5200, 0.7, 0.08); });
  d('chain', 4.94, '사슬', function (t, n) { [0, 0.035, 0.07].forEach(function (x, i) { n(0.025, 0.12, 3800 + i * 500, 2, x); t(1500 - i * 160, 1400 - i * 160, 0.04, 'square', 0.014, x); }); });
  d('saw', 2.14, '톱', function (t, n) { t(150, 230, 0.2, 'sawtooth', 0.045); n(0.18, 0.08, 3200, 1.2); });
  d('fire', 3.21, '불', function (t, n) { n(0.2, 0.14, 700, 0.5, 0, 'lowpass'); n(0.08, 0.07, 2200, 0.8); });
  d('ice', 3.32, '얼음', function (t, n) { n(0.05, 0.1, 5600, 2); t(1980, 1480, 0.09, 'triangle', 0.035); t(2640, 2200, 0.07, 'sine', 0.02, 0.04); });
  d('zap', 2.33, '번개', function (t, n) { n(0.06, 0.18, 3000, 0.6); t(1500, 260, 0.08, 'sawtooth', 0.04); });
  d('water', 2.23, '물', function (t, n) { n(0.16, 0.12, 1300, 1.1); t(360, 720, 0.09, 'sine', 0.045, 0.03); });
  d('wind', 3.32, '바람', function (t, n) { n(0.16, 0.12, 1900, 1.2); n(0.1, 0.05, 3600, 1.4, 0.05); });
  d('dark', 2.46, '어둠', function (t, n) { t(190, 95, 0.2, 'sawtooth', 0.045); n(0.16, 0.06, 500, 0.6, 0, 'lowpass'); });
  d('holy', 1.65, '맑은 종 · 빛', function (t) { t(1046, 1046, 0.18, 'sine', 0.045); t(1568, 1568, 0.16, 'sine', 0.03, 0.03); });
  d('note', 2.11, '악기', function (t) { t(659, 659, 0.14, 'triangle', 0.055); t(988, 988, 0.12, 'triangle', 0.04, 0.05); });
  d('paper', 4.47, '종이 · 카드', function (t, n) { n(0.05, 0.13, 3600, 1.4); n(0.04, 0.08, 5200, 1.2, 0.04); });
  d('coin', 3.99, '동전 · 작은 쇠', function (t) { t(1976, 1976, 0.05, 'square', 0.025); t(2637, 2637, 0.1, 'triangle', 0.035, 0.04); });
  d('mind', 0.85, '보이지 않는 힘', function (t) { t(300, 620, 0.18, 'sine', 0.06); t(306, 636, 0.18, 'sine', 0.05); });
  d('boom', 1.09, '작은 폭발', function (t, n) { n(0.18, 0.22, 380, 0.5, 0.04, 'lowpass'); t(150, 48, 0.15, 'square', 0.06, 0.04); });
  d('roar', 2.02, '짐승', function (t, n) { t(150, 92, 0.16, 'sawtooth', 0.06); n(0.12, 0.08, 620, 0.7); });
  d('wood', 2, '나무 · 봉', function (t, n) { t(420, 250, 0.06, 'triangle', 0.09); n(0.04, 0.1, 1100, 1.2); });
  d('pop', 2.1, '통 · 가벼운 것', function (t) { t(480, 980, 0.06, 'sine', 0.07); });
})();


if (typeof document === 'undefined' || !DS.View) return;
var V = DS.View.prototype, seed = 0;
function pace(v) { return 1 + ((v.spdV || 1) - 1) * 0.35; }      // 배속에서는 조금만 빨라진다 (두 배로 줄이면 눈에 남지 않는다)
function on() { return !HF.off && DS.ART === 'new' && !!P2; }      // 옛 픽셀 그림 설정은 예전 평타 그대로
function push(view, r, A, d0, few) {
  var L = view.hfx, p = view.hfFree.pop() || {}, a = A.a, o = few && r.few || r.o, k = r.K, dir = !r.mark && k.fr === 'dir';
  p.K = k; p.k = r.k; p.o = o; p.mark = r.mark; p.few = !!few; p.t = -(r.d + d0); p.dur = r.dur; p.s = Math.min(LIM.s, r.s * A.big); p.c0 = r.c[0]; p.c1 = r.c[1]; p.c2 = r.c[2]; p.e = A.e; p.a = a; p.L = A.L; p.la = A.la; p.calm = view.calmN;
  p.fly = !!k.fly; p.dir = dir; p.up = A.sx < 0 ? -1 : 1; p.flip = r.flip; p.uy = 1; p.x = p.fly || k.at === 'u' ? A.x0 : A.x1; p.y = p.fly || k.at === 'u' ? A.y0 : A.y1; p.dx = r.x; p.dy = r.y; p.A = A; p.v = p.fly ? 0.94 : 1; p.sd = (seed = (seed + 1) % 97) + 0.5; p.lay = r.mark ? (k.L == null ? 1 : k.L) : k.L;
  L.push(p); if (L.length > HF.stat.peak) HF.stat.peak = L.length;
}

V.hfAtk = function (e, v, u, ec, ux, uy) {
  if (!on()) return false; if (!this.hfx) { this.hfx = []; this.hfFree = []; }
  var t = this.time, D, S, A, i, r, n = 0, L = this.hfx, m = this.strikeMix, me = e.id === this.sel, lite = this.lite, busy = L.length > LIM.busy && !me, crowd = L.length > LIM.few && !me, nm = 0, x0, y0, x1, y1, dx, dy;
  if (!v.hfD || t - v.hfT > 1) { v.hfD = HF.of(u); v.hfT = t; } D = v.hfD; if (!D) return false;
  v.hfN = v.hfL && t - v.hfL < 3 ? (v.hfN + 1) % D.steps.length : 0; v.hfL = t; S = D.steps[v.hfN];
  x0 = ux * 16 + 8; y0 = uy * 16 + 6; x1 = e.tx * 16 + 8; y1 = e.ty * 16 + 6; dx = x1 - x0; dy = y1 - y0; if (!dx && !dy) dx = u.face < 0 ? -16 : 16;
  A = { x0: x0, y0: y0, x1: x1, y1: y1, a: Math.atan2(dy, dx), L: Math.max(8, Math.sqrt(dx * dx + dy * dy)), sx: dx || (u.face < 0 ? -1 : 1), la: Math.atan2(dy, Math.abs(dx)), e: u.enh > 0 && ec !== '#ffffff' ? ec : null, big: u.big ? 1.2 : 1, id: e.id, tid: e.tid, t: t, at: S.at, D: D };
  if (L.length < LIM.all) for (i = 0; i < S.p.length; i++) { r = S.p[i];
    if (n && (busy || (lite && (r.mark ? r.k === 'crack' : n > 1)) || (crowd && r.mark && nm))) continue;
    push(this, r, A, r.mark ? S.at : 0, r.mark && crowd); n++; if (r.mark) nm++; }
  this.hfA = A; v.lunge.body = S.body;
  if (S.fly) this.projs.push({ x0: x0, y0: y0, x1: x1, y1: y1, t: 0, dur: Math.max(0.05, S.at) * (this.spdV || 1) / pace(this), hf: 1 });      // 보이지 않는 짐: impact.js 의 방패가 닿는 때를 읽는다
  if (m) { m.hf = S.snd ? 'hf_' + S.snd : null; if (S.strike) m.kind = S.strike; } else this.sfx(S.snd && HF.SND[S.snd] ? 'hf_' + S.snd : e.kind === 'arrow' ? 'arrow' : e.kind === 'bolt' ? 'magic' : e.kind === 'thrust' ? 'slash' : 'punch');
  return true;
};

V.hfHit = function (e, v) {
  var A = this.hfA, L = this.hfx, i, C; if (!A || A.tid !== e.id || (e.by && A.id !== e.by) || A.t !== this.time) return;
  v.cutAt = this.time; if (!e.crit || A.crit) return; A.crit = true;
  for (i = 0; i < L.length; i++) if (L[i].A === A) L[i].s *= 1.2;
  if (this.lite || (L.length > LIM.busy / 2 && e.by !== this.sel)) return; C = A.D.crit; for (i = 0; i < C.length; i++) push(this, C[i], A, A.at);
};
V.hfMiss = function (e) { var A = this.hfA, L = this.hfx, i; if (!A || A.tid !== e.id || A.t !== this.time) return; for (i = L.length - 1; i >= 0; i--) if (L[i].A === A && L[i].mark) { this.hfFree.push(L[i]); L.splice(i, 1); } };
V.hfDraw = function (g, dt, lay) {
  var L = this.hfx, i, n = 0, p, f, s, L0; if (!L || !L.length) return; dt *= pace(this); if (lay) FS = cl(Math.round(g.getTransform().a), 2, 10);
  g.save();
  for (i = 0; i < L.length; i++) { p = L[i];
    if (dt) { p.t += dt; if (p.t >= p.dur) { p.A = null; if (this.hfFree.length < 90) this.hfFree.push(p); continue; } L[n++] = p; }
    if (p.t < 0 || p.lay !== lay) continue; f = p.t / p.dur; s = p.s; g.save(); g.translate(p.x, p.y);
    if (p.dir) { g.rotate(p.a); g.scale(s, s * p.up * p.flip); p.uy = Math.abs(Math.cos(p.a)) * p.flip; } else g.scale(p.up * s, s);
    g.translate(p.dx, p.dy); L0 = p.L; p.L = L0 / s;      // 크기를 바꿔도 거리는 그대로
    try { if (p.mark) markDraw(g, p, f, p.o); else p.K.draw(g, p, f, p.o); } catch (x) { HF.lastErr = p.k + ': ' + x; HF.nerr = (HF.nerr || 0) + 1; if (DS.loopErr) DS.loopErr(x, 'hitfx:' + p.k); p.t = p.dur; }
    p.L = L0; g.restore();
  }
  if (dt) L.length = n; g.restore(); g.globalAlpha = 1;
};
})();




(function () { 'use strict'; var X = DS.HITFX; if (!X || !X.set) return; var S = X.set;

X.glyph('inf_flag', ['b:1.4', 'M-12 0L5 0', 'a', 'M5-6L-2-5L0-2.4L-2 .2L5 .2Z']);


S('kimyusin', { c: ['#f0d070', '#a8303a', '#fff8e0'], snd: 'blade', body: 'dash', hit: 'spark',
  hits: [['cut', { a: -30, len: 24 }], ['nick', { a: 22 }], [['dash', { n: 2, over: 10 }], ['pow', { d: 0.05 }]]],
  aw: { c: ['#ffe8a0', '#c8402a', '#ffffff'], add: [['ring', { d: 0.06 }]] }, crit: [['dash', { n: 3, over: 14 }], 'spark'] });      // 말 탄 듯 곧게 베고 달려 꿰뚫는다 (필살기의 돌진을 막타에 줄여서)
S('jeanne', { c: ['#fff2c0', '#4a78c8', '#ffffff'], snd: 'holy', hit: 'shard',
  hits: [['swing', { g: 'inf_flag', gs: 1, arc: 140 }], ['stab', { len: 18, w: 2.6 }], [['swing', { g: 'inf_flag', gs: 1.15, arc: 200, a: 20 }], ['star', { n: 4, d: 0.05 }]]],
  aw: { c: ['#fff8d8', '#d8a83a', '#ffffff'] }, crit: [['ring', { n: 2 }], ['shard', { n: 6 }]] });      // 깃발을 휘두르고 칼로 찌른다. 막타는 깃발을 크게 한 바퀴
S('gyebaek', { c: ['#f0b8a8', '#7a1e1e', '#ffffff'], snd: 'heavy', body: 'pull', hit: 'slit',
  hits: [['wide', { a: -10, w: 4 }], ['wide', { a: -10, w: 4, flip: 1 }], [['spin', { r: 12, w: 3.6 }], ['chip', { d: 0.05 }]]],
  aw: { c: ['#ffd0c0', '#a8201e', '#ffffff'], add: [['nick', { a: 60, d: 0.07 }]] }, crit: [['spin', { r: 12, n: 1, w: 4 }], ['crack', {}]] });      // 물러설 곳 없는 넓은 베기, 막타는 둘레를 한 바퀴
S('liubei', { c: ['#d8ff9a', '#2a6a2a', '#fffbe0'], snd: 'blade', hit: [['leaf', { n: 2 }]],
  hits: [['cut', { a: -30, len: 22, w: 2.8 }], ['nick', { a: 30, flip: 1, w: 3.2 }], [['cross', { len: 24, w: 2.8 }], ['leaf', { n: 4, d: 0.05 }]]],
  aw: { c: ['#e8ffc8', '#c8a040', '#ffffff'] }, crit: [['cross', { len: 26, a: 60 }], ['leaf', { n: 6, sp: 1.3 }]] });      // 쌍고검을 가볍게 번갈아, 막타는 엇갈려. 짚신 장수의 풀잎
S('caesar', { c: ['#ffcf70', '#a8202a', '#ffffff'], snd: 'heavy', body: 'dash', hit: 'spark',
  hits: [['stab', { len: 16, g: 'sword' }], ['bash', { g: 'shield', gs: 0.9 }], [['dash', { n: 1, over: 16, w: 3 }], ['coin', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff0a0', '#c8302a', '#ffffff'], add: [['pow', { d: 0.06 }]] }, crit: [['dash', { n: 2, over: 18 }], ['coin', { n: 5 }]] });      // 짧은 칼로 찌르고 방패로 밀친다. 막타는 앞으로 내달린다
S('cheokjungyeong', { c: ['#d8dce8', '#3a3a48', '#ffffff'], snd: 'heavy', body: 'dash', hit: 'chip',
  hits: [['nick', { a: -40, w: 3 }], ['dash', { n: 1, over: 10, w: 3 }], [['spin', { r: 12, n: 1, w: 3 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#f0f4ff', '#5a5a74', '#ffd070'] }, crit: [['spin', { r: 12, n: 2 }], ['chip', { n: 6, sp: 1.3 }]] });      // 혼자 뛰어들어 짧게 끊고, 막타는 둘레를 모두 벤다
S('arthur', { c: ['#fff0a0', '#c8962e', '#ffffff'], snd: 'holy', hit: 'shard',
  hits: [['slash', { a: -25, glow: 1 }], ['cut', { a: 0, len: 28, glow: 1 }], [['rise', { r: 13, w: 4 }], ['pillar', { h: 20, w: 5, d: 0.06 }]]],
  aw: { c: ['#fffad8', '#e0b040', '#ffffff'], add: [['star', { n: 3, d: 0.05 }]] }, crit: [['pillar', { h: 26, w: 6 }], ['shard', { n: 6 }]] });      // 빛나는 성검: 두 번 긋고 막타에 작은 빛기둥


S('tanjiro', { c: ['#8fd8ff', '#2a6ab8', '#ffffff'], snd: 'water', hit: 'drop',
  hits: [['slash', { a: -20, r: 11 }], ['rise', { r: 11 }], [['wide', { r: 12 }], ['water', { w: 4, d: 0.04 }]]],
  aw: { c: ['#ffb060', '#c8401e', '#fff4c0'], hit: 'flame', snd: 'fire' }, crit: [['wide', { r: 14, a: 10 }], ['drop', { n: 6 }]] });      // 물결 같은 베기. 각성하면 불의 춤으로 바뀐다
S('jonsnow', { c: ['#d8f0ff', '#3a5a80', '#ffffff'], snd: 'ice', hit: 'snow',
  hits: [['cut', { a: -45, len: 26, w: 3 }], ['cut', { a: 45, len: 26, w: 3, flip: 1 }], [['wide', { r: 13, w: 4 }], ['frost', { n: 4, d: 0.05 }]]],
  aw: { c: ['#eef8ff', '#5a7aa8', '#ffffff'], add: [['snow', { n: 3, d: 0.06 }]] }, crit: [['wide', { r: 14, w: 5 }], ['frost', { n: 6 }]] });      // 두 손으로 쥔 긴 칼을 비스듬히 두 번, 막타는 눈보라 섞어 넓게
S('gandal', { c: ['#e0e8f0', '#4a5a4a', '#ffffff'], snd: 'blade', hit: 'spark',
  hits: [['cut', { a: -25, len: 24 }], ['rise', { r: 12 }], [['wide', { r: 13 }], ['ring', { d: 0.05 }]]],
  aw: { c: ['#f0f8ff', '#3a6a5a', '#ffffff'], add: [['shard', { n: 3, d: 0.06 }]] }, crit: [['wide', { r: 14, a: -20 }], ['ring', { n: 2 }]] });      // 떠돌이 순찰자의 단정한 칼
S('brienne', { c: ['#c8d8f0', '#3a4a66', '#ffffff'], snd: 'heavy', hit: 'spark',
  hits: [['stab', { len: 20, w: 3.2 }], ['wide', { r: 12, w: 3.6 }], [['bash', { g: 'shield', gs: 1.1 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#e8f0ff', '#c8303a', '#ffffff'], add: [['nick', { a: -50, d: 0.07 }]] }, crit: [['bash', { g: 'shield', gs: 1.2, rch: 8 }], ['crack', {}]] });      // 긴 칼로 찌르고 휘두르고, 막타는 방패를 박는다
S('luke', { c: ['#7aff8a', '#1a6a2a', '#e8ffe8'], snd: 'laser', hit: 'slit',
  hits: [['slash', { a: -25, glow: 1, w: 3 }], ['slash', { a: -25, glow: 1, w: 3, flip: 1 }], [['cut', { a: 0, len: 30, glow: 1, w: 3 }], ['shard', { n: 3, d: 0.05 }]]],
  aw: { c: ['#c8fff0', '#2a8a6a', '#ffffff'], add: [['pulse', { n: 2, r: 7, d: 0.05 }]] }, crit: [['cut', { a: -60, len: 30, glow: 1 }], ['slit', {}]] });      // 초록 빛 칼을 오가며 긋고, 막타는 곧게. 각성하면 포스의 고리
S('boromir', { c: ['#e8cca0', '#7a2a2a', '#ffffff'], snd: 'heavy', hit: 'spark',
  hits: [['cut', { a: -20, w: 3.4, len: 22 }], ['bash', { g: 'shield', gs: 1 }], [['wide', { r: 13, w: 4 }], ['pulse', { n: 2, r: 8, d: 0.05 }]]],
  aw: { c: ['#fff0d0', '#a8302a', '#ffffff'] }, crit: [['wide', { r: 14, a: 15 }], ['pulse', { n: 3, r: 9 }]] });      // 칼과 둥근 방패, 막타에 뿔나팔의 울림
S('gamora', { c: ['#7ad88a', '#1a4a2a', '#f4f8ff'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['dash', { n: 1, over: 8, w: 2 }], ['cross', { len: 22 }], [['cut', { a: -60, len: 30, w: 2 }], ['slit', { d: 0.05 }]]],
  aw: { c: ['#a8f0b4', '#c83a6a', '#ffffff'] }, crit: [['cross', { len: 28, a: 50 }], ['slit', {}]] });      // 그림자처럼 미끄러져 들어가 접는 칼을 엇갈린다
S('puss', { c: ['#ffe08a', '#a85a1a', '#ffffff'], snd: 'blade', body: 'hop', hit: 'star',
  hits: [['stab', { len: 16, w: 2 }], ['flurry', { n: 3, len: 14 }], [['stab', { len: 22, w: 2.2 }], ['feather', { n: 3, d: 0.05, c: ['#f0ece0', '#a89a80', '#ffffff'] }]]],
  aw: { c: ['#fff4c0', '#c8302a', '#ffffff'] }, crit: [['flurry', { n: 5, len: 16 }], ['star', { n: 5 }]] });      // 가는 칼로 톡톡 찌르고, 막타는 깃털을 날리며 길게


S('soro', { c: ['#b8f0c0', '#2f7f56', '#ffffff'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['slash', { a: -20 }], ['slash', { a: -20, flip: 1 }], [['claw', { n: 3, r: 12, a: 0 }], ['cut', { a: 0, d: 0.06 }]]],
  aw: { c: ['#e0c8ff', '#4a2a78', '#ffffff'], add: [['cut', { a: 25, len: 30, d: 0.05 }]] }, crit: [['claw', { n: 3, a: 10, r: 13 }], 'slit'] });      // 세 칼: 막타에 줄이 셋
S('bucky', { c: ['#d8dce8', '#3a3a48', '#ffffff'], strike: 'Fist', hit: 'pow',
  hits: [['jab', {}], ['fist', { g: 'fist', gs: 1 }], [['fist', { gs: 1.2, rch: 6 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#f0f4ff', '#5a6a8a', '#ffffff'], add: [['spark', { n: 4, d: 0.05 }]] }, crit: [['fist', { gs: 1.2, rch: 8 }], ['pow', {}]] });      // 쇠팔: 짧게 끊어 치고 막타는 땅이 갈라지게
S('redg', { c: ['#e0443c', '#5a1c1c', '#fff0e8'], strike: 'Fist', snd: 'heavy', body: 'dash', hit: 'pow',
  hits: [['front', {}], ['jab', { gs: 1 }], [['stomp', {}], ['crack', { d: 0.05 }]]],
  aw: { c: ['#ff6a5a', '#7a2a1e', '#ffffff'] }, crit: [['stomp', { s: 1.1 }], ['chip', { n: 6 }]] });      // 배로 밀고 들어가는 사람: 앞차기, 짧은 주먹, 쿵 밟기
S('wolvie', { c: ['#e8eef8', '#c89a1e', '#ffffff'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['claw', { n: 3, a: -20 }], ['claw', { n: 3, a: 20, flip: 1 }], [['cross', { len: 24, w: 3 }], ['claw', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#e0b020', '#fff8c0'] }, crit: [['claw', { n: 3, r: 13, a: 0 }], ['slit', {}]] });      // 세 갈래 발톱을 번갈아, 막타는 엇갈려 긋는다
S('mihawk', { c: ['#8a8a9a', '#101018', '#9af0c0'], snd: 'heavy', body: 'still', hit: 'slit',
  hits: [['wide', { r: 13, w: 3 }], ['cut', { a: 0, len: 30, w: 2 }], [['wide', { r: 14, w: 5, a: 0 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#6a6a7a', '#16161e', '#c0ffd8'] }, crit: [['cut', { a: -90, len: 32, w: 3 }], ['crack', {}]] });      // 검은 큰 칼 하나. 움직이지 않고 한 줄이면 된다 (치명타는 수직으로)
S('trunks', { c: ['#d8c8ff', '#6a4ab8', '#ffffff'], snd: 'blade', hit: 'spark',
  hits: [['slash', { a: -30 }], ['flurry', { n: 4, len: 16 }], [['cross', { len: 26 }], ['blast', { r: 10, d: 0.06 }]]],
  aw: { c: ['#fff0a0', '#d8a020', '#ffffff'] }, crit: [['cross', { len: 28, a: 30 }], ['blast', { r: 12 }]] });      // 잘게 썰고 나서 꼭 한 방 쏜다
S('himmel', { c: ['#bfe0ff', '#3a6ab8', '#ffffff'], snd: 'blade', hit: [['petal', { n: 3, c: ['#d8e8ff', '#7a9ad8', '#ffffff'] }]],
  hits: [['slash', { a: -15, r: 11 }], ['stab', { len: 18, w: 2.6 }], [['wide', { r: 13 }], ['petal', { n: 5, d: 0.05, c: ['#d8e8ff', '#7a9ad8', '#ffffff'] }]]],
  aw: { c: ['#e8f4ff', '#5a8ae0', '#ffffff'] }, crit: [['wide', { r: 14, a: -10 }], ['petal', { n: 7, sp: 1.3 }]] });      // 용사의 검과 꽃잎 (꽃밭을 좋아한 사람)
S('ichigo', { c: ['#f4f0e8', '#22222c', '#7ad8ff'], snd: 'heavy', hit: 'slit',
  hits: [['swing', { g: 'bigsword', gs: 1 }], ['gust', { r: 8 }], [['slash', { r: 14, w: 5, glow: 1 }], ['gust', { r: 10, d: 0.05 }]]],
  aw: { c: ['#3a3a48', '#101018', '#ff5a5a'] }, crit: [['gust', { r: 12, n: 2 }], ['slit', {}]] });      // 제 키만 한 칼을 휘두르고 초승달 칼바람을 띄운다. 각성은 검은 달
S('giyu', { c: ['#9ad0ff', '#2a4a8a', '#ffffff'], snd: 'water', body: 'still', hit: 'drop',
  hits: [['cut', { a: -10, len: 28, w: 2 }], ['slash', { a: 10, r: 12, w: 2.4 }], [['wide', { r: 13, w: 2 }], ['ring', { n: 2, d: 0.05 }]]],
  aw: { c: ['#c8e8ff', '#8a2a3a', '#ffffff'] }, crit: [['wide', { r: 14, w: 2.4, a: 0 }], ['ring', { n: 3 }]] });      // 잔잔한 물: 얇고 고요한 줄, 막타는 물 위의 고리
S('rengoku', { c: ['#ffd04a', '#d8401e', '#fff6d0'], snd: 'fire', hit: 'flame',
  hits: [['slash', { a: -30, w: 4 }], ['rise', { r: 12, w: 4 }], [['spin', { r: 12, w: 4 }], ['ember', { n: 6, d: 0.05 }]]],
  aw: { c: ['#ffe88a', '#e0601e', '#ffffff'] }, crit: [['spin', { r: 12, n: 1, w: 5 }], ['flame', { n: 6 }]] });      // 불길을 두른 굵은 칼, 막타는 불이 한 바퀴
S('junghyuk', { c: ['#f7c75b', '#16161e', '#fff1b6'], snd: 'blade', body: 'dash', hit: 'shard',
  hits: [['cut', { a: -60, len: 30, w: 2.4 }], ['dash', { n: 1, over: 12 }], [['cross', { len: 28, w: 3 }], ['shard', { n: 4, d: 0.05 }]]],
  aw: { c: ['#fff0b0', '#2a2a36', '#ffffff'] }, crit: [['cross', { len: 30, a: 70 }], ['shard', { n: 6 }]] });      // 수없이 되풀이한 한 칼: 비스듬히 긋고 꿰뚫고 엇갈린다
S('igris', { c: ['#e0443c', '#5a1c1c', '#ffd0c8'], snd: 'heavy', hit: 'slit',
  hits: [['smash', { g: 'bigsword', gs: 0.9 }], ['wide', { r: 12, w: 3.6 }], [['smash', { g: 'bigsword', gs: 1, h: 15 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#b08aff', '#3a2a5a', '#ffffff'] }, crit: [['smash', { g: 'bigsword', gs: 1.05, h: 16 }], ['crack', {}]] });      // 붉은 기사의 큰 칼을 내리찍는다. 각성하면 그림자 빛
S('hooni', { c: ['#fff8ea', '#3f6fd0', '#ffffff'], strike: 'Fist', body: 'hop', hit: 'pow',
  hits: [['kick', {}], ['jab', {}], [['fist', { gs: 1.2, c: ['#6a9aff', '#27447a', '#ffffff'] }], ['pow', { d: 0.05 }]]],
  aw: { c: ['#ffffff', '#e0443c', '#ffffff'] }, crit: [['fist', { gs: 1.2, rch: 8, c: ['#6a9aff', '#27447a', '#ffffff'] }], ['ring', {}]] });      // 태권도 발차기와 주먹, 막타는 쇠 사람의 파란 주먹
S('batman', { c: ['#9a9aaa', '#16161e', '#f7c75b'], strike: 'Fist', body: 'low', hit: 'smoke',
  hits: [['throw', { g: 'bat', gs: 0.9, h: 4, spin: 1 }], ['fist', {}], [['kick', {}], ['smoke', { n: 4, d: 0.05 }]]],
  aw: { c: ['#7a7a8a', '#0e0e14', '#ffe07a'] }, crit: [['kick', { s: 1.1 }], ['smoke', { n: 6 }]] });      // 박쥐 꼴 표창을 던지고 다가가 치고, 연기 속에서 돌려찬다
S('wonder', { c: ['#f7c75b', '#c8302a', '#ffffff'], snd: 'whip', hit: 'shard',
  hits: [['whip', { amp: 6 }], ['cut', { a: -30, len: 24 }], [['bind', { n: 3 }], ['shard', { n: 4, d: 0.05 }]]],
  aw: { c: ['#fff0a0', '#2f5fb8', '#ffffff'] }, crit: [['bind', { n: 3, r: 11 }], ['ring', { n: 2 }]] });      // 빛나는 올가미를 휘두르고 칼로 벤다. 막타는 올가미로 감는다
S('gimli', { c: ['#d8dce8', '#8a4a2a', '#ffffff'], snd: 'heavy', hit: 'chip',
  hits: [['axe', { a: -20 }], ['stomp', {}], [['smash', { g: 'axe', gs: 1.1 }], ['chip', { n: 5, d: 0.05 }]]],
  aw: { c: ['#f0f4ff', '#c8642a', '#ffffff'] }, crit: [['smash', { g: 'axe', gs: 1.2, h: 16 }], ['crack', {}]] });      // 도끼를 휘두르고 짧은 다리로 쿵, 막타는 도끼를 내리찍는다
S('seongdol', { c: ['#d8c8a0', '#6a5a3a', '#fff8e0'], snd: 'heavy', hit: 'chip',
  hits: [['stomp', {}], ['bash', { g: 'shield', gs: 1 }], [['smash', { g: 'rock', gs: 1.1 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#f0e0b8', '#8a6a3a', '#ffffff'] }, crit: [['smash', { g: 'rock', gs: 1.2, h: 16 }], ['chip', { n: 6 }]] });      // 돌문 같은 사람: 밟고 밀치고, 막타에 바위를 내린다


S('shanks', { c: ['#ff6a6a', '#5a1018', '#ffffff'], snd: 'blade', hit: 'spark',
  hits: [['nick', { a: -20 }], ['wide', { r: 12 }], [['wide', { r: 14, w: 4 }], ['ring', { n: 2, d: 0.05, c: ['#e0303a', '#1c1c24', '#ffffff'] }]]],
  aw: { c: ['#ff8a8a', '#1c1c24', '#ffffff'], add: [['pulse', { n: 2, r: 8, d: 0.05 }]] }, crit: [['ring', { n: 3, sp: 1.4 }], ['flash', { n: 3 }]] });      // 한 팔의 휜 칼, 막타에 패기의 고리
S('sasuke', { c: ['#7ac8ff', '#1a3a8a', '#ffffff'], snd: 'zap', hit: 'flash',
  hits: [['zap', { jit: 4, w: 2 }], ['cut', { a: -30, len: 24 }], [['stab', { len: 18, c: ['#a8e0ff', '#1a3a8a', '#ffffff'] }], ['flash', { n: 4, d: 0.05 }]]],
  aw: { c: ['#d0b0ff', '#5a3a8a', '#ffffff'] }, crit: [['zap', { n: 2, jit: 6 }], ['ring', {}]] });      // 손의 번개, 칼, 번개 실은 찌르기
S('yoriichi', { c: ['#ff7a4a', '#7a1010', '#fff0b0'], snd: 'fire', hit: 'ember',
  hits: [['wide', { r: 12, arc: 200 }], ['cut', { a: 0, len: 26, glow: 1 }], [['spin', { r: 11, n: 2, w: 2.6 }], ['ember', { n: 5, d: 0.05 }]]],
  aw: { c: ['#ffb070', '#a8201a', '#ffffff'], add: [['star', { n: 3, d: 0.06, c: ['#fff0b0', '#ff8a2a', '#ffffff'] }]] }, crit: [['ring', { n: 3, sp: 1.2, c: ['#fff0b0', '#ff7a2a', '#ffffff'] }], ['star', { n: 5, c: ['#fff0b0', '#ff7a2a', '#ffffff'] }]] });      // 해가 그리는 둥근 칼길, 막타는 해의 고리
S('yuta', { c: ['#ece8f0', '#3a2a5a', '#b8a0ff'], snd: 'dark', hit: 'smoke',
  hits: [['cut', { a: -35, len: 24 }], ['hand', { gs: 1 }], [['grip', { r: 10 }], ['smoke', { n: 4, d: 0.05, c: '#d8d4dc' }]]],
  aw: { c: ['#ffffff', '#5a3a8a', '#9aa0ff'] }, crit: [['grip', { r: 12, n: 3 }], ['ring', { n: 2 }]] });      // 칼 한 번, 등 뒤의 하얀 손이 한 번, 막타는 그 손이 움켜쥔다
S('chahaein', { c: ['#ffd8f0', '#b84a7a', '#ffffff'], snd: 'blade', body: 'spin', hit: [['petal', { n: 2, c: ['#ffc0dc', '#c85a8a', '#ffffff'] }]],
  hits: [['nick', { a: -15 }], ['spin', { r: 11, n: 1 }], [['flurry', { n: 4, len: 18 }], ['petal', { n: 5, d: 0.05, c: ['#ffc0dc', '#c85a8a', '#ffffff'] }]]],
  aw: { c: ['#fff0f8', '#d8608a', '#ffffff'] }, crit: [['flurry', { n: 5, len: 20 }], ['petal', { n: 7, c: ['#ffc0dc', '#c85a8a', '#ffffff'] }]] });      // 검무: 돌며 베고, 막타는 꽃잎 속 찌르기
})();




(function () {
'use strict';
var HF = DS.HITFX; if (!HF || !HF.set) return;
var S = HF.set;

HF.glyph('cav_arakh', ['b:1.2', 'M-11 0L-4 0', 'a', 'M-4-.8Q2-1.6 4.6-5.6Q6.6-1 3.6 2.6Q.6 1.4-4 .8Z', 'c:0.5', 'M-2.6-.2Q2-1 4.2-4.4']);
HF.glyph('cav_shoe', ['a', 'M-6-1.6Q-6-3.4-3.6-3.4L1-3.4Q2.6-1.4 5.4-1Q6.6 0 5.8 2L-5.4 2Q-6.4 1-6-1.6Z', 'c:0.6', 'M-5 1.2L5.2 1.2']);


S('gwanggaeto', { c: ['#ffd86a', '#a8582a', '#fffbe8'], snd: 'heavy', body: 'lean', hit: [['chip', { n: 3 }]],
  hits: [['wide', { r: 12, w: 4, a: -15 }], ['stab', { g: 'spear', len: 22 }], [['stomp', {}], ['crack', { d: 0.05 }]]],
  aw: { c: ['#fff0a0', '#c8402f', '#ffffff'], add: [['ring', { n: 2, d: 0.05 }]] }, crit: [['ring', { n: 2, sp: 1.3 }], ['chip', { n: 6 }]] });      // 넓게 쓸고, 찌르고, 말발굽으로 땅을 넓힌다
S('napoleon', { c: ['#ffcf7a', '#2f4a8a', '#ffffff'], snd: 'gun', body: 'back', hit: 'smoke',
  hits: [['bullet', { w: 2.4, muz: 7.5, len: 15 }], ['cut', { a: -24, len: 22, c: ['#e8ecf4', '#2f4a8a', '#fff'] }], [['bomb', { h: 10 }], ['blast', { r: 9, d: 0.12 }]]],
  aw: { c: ['#ffe8a0', '#1f2f6a', '#ffffff'], add: [['smoke', { n: 3, d: 0.06 }]] }, crit: [['blast', { r: 12 }], ['smoke', { n: 5 }]] });      // 총, 군도, 막타는 작은 포탄
S('alexander', { c: ['#f2e2a8', '#8a2a2a', '#ffffff'], snd: 'blade', body: 'dash', hit: 'slit',
  hits: [['stab', { g: 'spear', len: 24, w: 3.4 }], ['rise', { r: 11 }], [['stab', { g: 'spear', len: 28, w: 3.6 }], ['slit', { d: 0.05 }]]],
  aw: { c: ['#fff2b8', '#a8202a', '#ffffff'], add: [['cut', { a: -45, len: 24, d: 0.06 }]] }, crit: [['cut', { a: -45, len: 30, w: 3.4 }], 'crack'] });      // 창끝으로 파고들고, 치명타는 매듭을 베는 한 줄
S('gwakjaeu', { c: ['#ff6a5a', '#8a1c1c', '#fff0e8'], snd: 'blade', body: 'low', hit: [['slit', {}], ['smoke', { n: 2, c: ['#ff9a8a', '#a8302a', '#fff'] }]],
  hits: [['slash', { a: -10, r: 10 }], ['nick', { a: 30, flip: 1 }], [['spin', { r: 13, n: 2 }], ['smoke', { n: 3, c: ['#ff9a8a', '#a8302a', '#fff'], d: 0.06 }]]],
  aw: { c: ['#ff8a6a', '#6a0c14', '#ffffff'], add: [['nick', { a: -40, d: 0.07 }]] }, crit: [['cross', { len: 26 }], 'ring'] });      // 붉은 옷자락이 돌면서 벤다
S('lubu', { c: ['#ff7a3a', '#7a1414', '#ffe8c0'], snd: 'heavy', body: 'pull', hit: [['spark', { n: 4 }]],
  hits: [['axe', { g: 'halberd', r: 13 }], ['stab', { g: 'halberd', len: 24 }], [['wide', { r: 14, w: 4.4 }], ['crack', { d: 0.04 }]]],
  aw: { c: ['#ffa04a', '#5a0a0a', '#ffffff'], s: 1.1 }, crit: [['smash', { g: 'halberd', gs: 1.15 }], 'ring'] });      // 방천화극: 휘두르고, 찌르고, 가장 넓게
S('gangkamchan', { c: ['#8fd8ff', '#1f5a9a', '#ffffff'], snd: 'water', hit: 'drop',
  hits: [['cut', { a: -30, len: 24, c: ['#e0f0ff', '#1f5a9a', '#fff'] }], ['water', { w: 4 }], [['wave', { g: 'drop', n: 5 }], ['drop', { n: 5, d: 0.08 }]]],
  aw: { add: [['ring', { n: 2, c: ['#bfe8ff', '#1f5a9a', '#fff'] }]] }, crit: [['pillar', { h: 24, w: 8 }], ['drop', { n: 8, sp: 1.3 }]] });      // 칼 한 줄, 물길, 막타는 땅을 타고 쓸려 가는 물
S('ondal', { c: ['#d8c08a', '#5a4a2a', '#fffbe8'], snd: 'wood', hit: [['chip', { n: 3 }]],
  hits: [['swing', { g: 'club', r: 11 }], ['stab', { g: 'spear', len: 20, c: ['#e8dcc0', '#5a4a2a', '#fff'] }], [['smash', { g: 'club' }], ['chip', { n: 4, d: 0.05 }]]],
  aw: { c: ['#ffe0a0', '#6a3a1a', '#ffffff'], add: [['star', { n: 2, d: 0.06 }]] }, crit: [['smash', { g: 'rock', gs: 1.1 }], ['chip', { n: 6 }]] });      // 산에서 쓰던 몽둥이로 서툴지만 세게
S('mulan', { c: ['#ff9a5a', '#3a5aa8', '#ffffff'], snd: 'blade', hit: [['snow', { n: 3 }]],
  hits: [['nick', { a: -15, c: ['#e8ecf4', '#3a5aa8', '#fff'] }], ['arrow', { c: ['#ffb05a', '#c84a1a', '#fff'] }], [['cut', { a: 20, len: 26 }], ['snow', { n: 5, d: 0.08 }]]],
  aw: { c: ['#ffc07a', '#2a3a8a', '#ffffff'], add: [['snow', { n: 3, d: 0.05 }]] }, crit: [['drop', { g: 'snow', n: 4, gs: 1 }], ['snow', { n: 7, sp: 1.3 }]] });      // 칼, 불화살, 막타에 눈이 흩날린다
S('dalma', { c: ['#d8e8ff', '#3a5aa8', '#ffffff'], snd: 'wind', hit: [['shard', { n: 3 }]],
  hits: [['slash', { a: -30, r: 11, g: 'moon' }], ['stab', { g: 'spear', len: 22, c: ['#e8f0ff', '#3a5aa8', '#fff'] }], [['rise', { r: 12 }], ['star', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff6c8', '#4a5ac8', '#ffffff'], add: [['star', { n: 2, d: 0.06 }]] }, crit: [['wide', { r: 14, g: 'moon' }], ['shard', { n: 6 }]] });      // 반달 꼴 베기, 달빛 창


S('hannibal', { c: ['#bfe6ff', '#3a5ab8', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'dash', hit: [['flash', { n: 2 }]],
  hits: [['claw', { n: 3, a: 15 }], ['zap', { n: 1, jit: 4 }], [['dash', { n: 2 }], ['claw', { n: 3, a: -15, flip: 1, d: 0.05 }]]],
  aw: { c: ['#e0f4ff', '#6a8af0', '#ffffff'], add: [['zap', { n: 1, d: 0.04 }]] }, crit: [['zap', { n: 3, jit: 6 }], ['flash', { n: 5 }]] });      // 손톱처럼 세운 손과 파란 번개
S('donquixote', { c: ['#ffe86a', '#4a3a1a', '#ffffff'], snd: 'heavy', body: 'lean', hit: 'slit',
  hits: [['wide', { r: 13, w: 4.6, a: 10 }], ['smash', { g: 'bigsword' }], [['slash', { r: 14, w: 5, a: -25 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#fff4a0', '#2a1a0a', '#ffffff'], s: 1.12 }, crit: [['wide', { r: 14, w: 5.4 }], ['ring', { n: 2 }]] });      // 이 빠진 칼로 그냥 벤다. 노란 기운
S('taku', { c: ['#f4f4ee', '#2a2a34', '#7ad0ff'], snd: 'wind', body: 'dash', hit: [['smoke', { n: 3, c: ['#e8e8e0', '#8a8a94', '#fff'] }]],
  hits: [['dash', { n: 2, w: 2 }], ['gust', { r: 8 }], [['dash', { n: 3, over: 8 }], ['drop', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ffffff', '#16161e', '#9ae0ff'], add: [['smoke', { n: 2, d: 0.05 }]] }, crit: [['gust', { r: 11, n: 2 }], ['smoke', { n: 5 }]] });      // 흰 그림자처럼 미끄러져 지나간다. 컵의 물 한 방울
S('skat', { c: ['#ff5a4a', '#2a2a34', '#d8f0ff'], snd: 'pop', strike: 'Fist', hit: 'pow',
  hits: [['swarm', { g: 'bug', n: 5, gs: 0.7 }], ['fist', { gs: 0.6 }], [['fist', { gs: 1.2 }], ['pow', { d: 0.04 }]]],
  aw: { c: ['#ff7a5a', '#1a1a24', '#ffffff'], add: [['swarm', { g: 'bug', n: 3, gs: 0.6, d: 0.05 }]] }, crit: [['stomp', { s: 1.15 }], ['pow', { n: 5 }]] });      // 개미 떼, 작은 주먹, 갑자기 커진 주먹
S('jjangi', { c: ['#ffd84a', '#d8342c', '#ffffff'], snd: 'pop', strike: 'Fist', body: 'hop', hit: [['star', { n: 2 }]],
  hits: [['jab', { gs: 0.7 }], ['kick', { r: 9 }], [['beam', { w: 3, c: ['#ffe86a', '#d8342c', '#fff'] }], ['star', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ffe86a', '#2a3aa8', '#ffffff'], add: [['star', { n: 2, d: 0.05 }]] }, crit: [['beam', { w: 4.6 }], ['star', { n: 5 }]] });      // 작은 주먹, 엉덩이 치기, 액션 가면 빔
S('cassie', { c: ['#c8a0ff', '#5a2a8a', '#ffffff'], snd: 'pop', strike: 'Fist', hit: 'pow',
  hits: [['fist', { gs: 0.7, c: ['#d8b8ff', '#5a2a8a', '#fff'] }], ['kick', { r: 10 }], [['stomp', { s: 1.1 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#e0c8ff', '#7a2aa8', '#ffffff'], s: 1.12 }, crit: [['stomp', { s: 1.2 }], ['pow', { n: 5 }]] });      // 작게 치다가 막타에 커져서 밟는다
S('dpool', { c: ['#ff4a4a', '#2a1a1a', '#ffffff'], snd: 'blade', hit: 'slit',
  hits: [['cross', { len: 22, w: 2.2 }], ['bullet', { n: 2, gap: 4 }], [['slash', { a: -30, r: 12 }], ['pow', { d: 0.06 }]]],
  aw: { c: ['#ff6a5a', '#1a0a0a', '#ffffff'], add: [['heart', { n: 2, d: 0.07 }]] }, crit: [['cross', { len: 30, w: 3 }], ['pow', { n: 4 }]] });      // 두 칼, 권총 둘, 넓게 한 번
S('walker', { c: ['#e0e4f0', '#2a2a3a', '#a8b0c4'], snd: 'coin', strike: 'Fist', hit: 'spark',
  hits: [['bash', { g: 'shield', gs: 1 }], ['fist', { c: ['#c8ccd8', '#2a2a3a', '#fff'] }], [['bash', { g: 'shield', gs: 1.15, rch: 8 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#f0f2fa', '#1a1a2a', '#c8ccd8'], add: [['spark', { n: 3, d: 0.05 }]] }, crit: [['smash', { g: 'shield', gs: 1.1 }], 'ring'] });      // 모서리 있는 방패로 민다
S('minato', { c: ['#ffe86a', '#2f4fa8', '#ffffff'], snd: 'wind', hit: [['flash', { n: 2 }]],
  hits: [['throw', { g: 'kunai', spin: 0 }], ['nick', { a: 10 }], [['dash', { n: 2 }], ['flash', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff4a0', '#c8322c', '#ffffff'], add: [['throw', { g: 'kunai', spin: 0, d: 0.04 }]] }, crit: [['dash', { n: 3, over: 10 }], ['flash', { n: 5 }]] });      // 표식 단 칼을 던지고 그 자리로 번쩍
S('maitogai', { c: ['#4aa85a', '#1f4a2a', '#ffb070'], snd: 'wind', strike: 'Fist', body: 'hop', hit: 'pow',
  hits: [['front', { g: 'foot' }], ['kick', { r: 11 }], [['front', { g: 'foot', gs: 1.15 }], ['ring', { d: 0.05 }]]],
  aw: { c: ['#ff7a5a', '#a8201a', '#ffe0c0'], add: [['flame', { n: 2, d: 0.05 }]] }, crit: [['kick', { r: 14, w: 4.6 }], ['pow', { n: 5 }]] });      // 날아 차기, 돌려차기. 각성은 붉은 김
S('buggy', { c: ['#ff5a5a', '#3f8fd8', '#ffffff'], snd: 'pop', hit: 'smoke',
  hits: [['knife', { n: 3, gap: 3 }], ['hand', {}], [['bomb', { h: 10 }], ['blast', { r: 10, d: 0.1 }]]],
  aw: { c: ['#ff7a7a', '#1f5ab8', '#ffffff'], add: [['knife', { n: 1, d: 0.06 }]] }, crit: [['blast', { r: 12 }], ['smoke', { n: 5 }]] });      // 칼 셋, 떨어져 날아가는 손, 막타는 버기 폭탄
S('yoruichi', { c: ['#d8b0ff', '#5a3a8a', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'dash', hit: [['flash', { n: 2, c: ['#e8d0ff', '#5a3a8a', '#fff'] }]],
  hits: [['kick', { r: 10 }], ['dash', { n: 2, c: ['#c8a0ff', '#3a2a6a', '#fff'] }], [['palm', { n: 2 }], ['zap', { n: 2, d: 0.04 }]]],
  aw: { c: ['#f0dcff', '#e8862a', '#ffffff'], add: [['zap', { n: 1, d: 0.03 }]] }, crit: [['palm', { n: 3, r: 12 }], ['flash', { n: 5 }]] });      // 발차기와 순보, 막타는 번개 두른 손바닥
S('denji', { c: ['#ff8a3a', '#5a2a1a', '#ffffff'], snd: 'saw', hit: [['spark', { n: 5 }]],
  hits: [['saw', { gs: 0.9 }], ['cut', { a: -40, len: 24 }], [['saw', { gs: 1.15 }], ['spark', { n: 5, d: 0.04 }]]],
  aw: { c: ['#ffa05a', '#3a0a0a', '#ffffff'], s: 1.1 }, crit: [['saw', { gs: 1.2, n: 2 }], ['spark', { n: 8, sp: 1.3 }]] });      // 머리와 팔의 전기톱
S('hani', { c: ['#ff5a5a', '#2a2a3a', '#ffffff'], snd: 'wind', strike: 'Fist', body: 'dash', hit: 'pow',
  hits: [['dash', { n: 2, c: ['#ff7a6a', '#8a1c1c', '#fff'] }], ['kick', { r: 10 }], [['stomp', {}], ['pow', { d: 0.04 }]]],
  aw: { c: ['#ff7a5a', '#1a1a2a', '#ffffff'], add: [['smoke', { n: 2, d: 0.05 }]] }, crit: [['stomp', { s: 1.15 }], ['pow', { n: 5 }]] });      // 달려 들어 차고, 마지막 바퀴처럼 구른다
S('rak', { c: ['#6ad86a', '#1f5a2a', '#ffffff'], snd: 'roar', hit: [['chip', { n: 3 }]],
  hits: [['bite', { r: 9, n: 5 }], ['stab', { g: 'spear', len: 22, c: ['#d8e8c8', '#1f5a2a', '#fff'] }], [['flurry', { n: 4 }], ['chip', { n: 4, d: 0.05 }]]],
  aw: { c: ['#8af08a', '#0f3a1a', '#ffffff'], s: 1.1 }, crit: [['bite', { r: 12, n: 6 }], ['chip', { n: 6 }]] });      // 악어 이빨, 창, 마구 찌르기
S('kiyoung', { c: ['#5a5a6a', '#16161e', '#ffe46a'], snd: 'pop', strike: 'Fist', hit: 'pow',
  hits: [['throw', { g: 'cav_shoe', spin: 1, h: 6 }], ['jab', { gs: 0.7, c: ['#f2d6b0', '#8a6a4a', '#fff'] }], [['kick', { r: 10 }], ['pow', { d: 0.05 }]]],
  aw: { c: ['#6a6a7a', '#101018', '#fff07a'], add: [['star', { n: 2, d: 0.06 }]] }, crit: [['throw', { g: 'cav_shoe', gs: 1.2, spin: 2 }], ['pow', { n: 5 }]] });      // 고무신 한 짝이 날아간다
S('flash', { c: ['#ffe45c', '#c8322c', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'rapid', hit: [['flash', { n: 3 }]],
  hits: [['rush', { n: 6, gs: 0.7 }], ['zap', { jit: 5, c: ['#fff6a0', '#c8322c', '#fff'] }], [['dash', { n: 3, c: ['#ff6a4a', '#8a1414', '#fff'] }], ['flash', { n: 4, d: 0.04 }]]],
  aw: { c: ['#fff6a0', '#a81414', '#ffffff'], add: [['zap', { n: 1, d: 0.03 }]] }, crit: [['rush', { n: 8, gs: 0.9 }], ['flash', { n: 6 }]] });      // 보이지 않는 주먹 연타와 붉은 번개
S('woody', { c: ['#f2c84a', '#7a4a2c', '#ffffff'], snd: 'whip', hit: [['star', { n: 2 }]],
  hits: [['whip', { g: 'hoop', amp: 6, w: 1.6 }], ['bind', { n: 2, w: 1 }], [['fist', { gs: 0.8, c: ['#f2d6b0', '#7a4a2c', '#fff'] }], ['star', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffe07a', '#5a2a14', '#ffffff'], add: [['star', { n: 2, d: 0.05 }]] }, crit: [['bind', { n: 3 }], ['star', { n: 5 }]] });      // 올가미를 던져 감고 주먹
S('donkey', { c: ['#c8c8d0', '#5a5a68', '#ffffff'], snd: 'roar', strike: 'Fist', hit: [['note', { n: 2 }]],
  hits: [['kick', { r: 10, g: 'foot' }], ['bite', { r: 8, n: 4 }], [['stomp', {}], ['note', { n: 3, d: 0.05 }]]],
  aw: { c: ['#e0e0e8', '#3a3a48', '#fff6c0'], add: [['note', { n: 2, d: 0.06 }]] }, crit: [['kick', { r: 13, g: 'foot' }], ['pow', { n: 4 }]] });      // 뒷발로 차고, 물고, 떠든다


S('eomer', { c: ['#c8f0a0', '#3f6a3a', '#ffffff'], snd: 'heavy', body: 'lean', hit: [['spark', { n: 3 }]],
  hits: [['stab', { g: 'halberd', len: 24, c: ['#e8f0d8', '#3f6a3a', '#fff'] }], ['wide', { r: 12, a: -10 }], [['stab', { g: 'halberd', len: 28 }], ['pulse', { n: 2, d: 0.06 }]]],
  aw: { c: ['#e0ffc0', '#2a5a2a', '#fffbe0'], add: [['pulse', { n: 1, d: 0.05 }]] }, crit: [['pulse', { n: 3, r: 10 }], ['ring', { n: 2 }]] });      // 긴 창, 넓게 한 번, 막타에 뿔피리 소리
S('drogo', { c: ['#e8ecf4', '#6a4a30', '#f2cc5c'], snd: 'blade', body: 'pull', hit: 'slit',
  hits: [['swing', { g: 'cav_arakh', r: 11 }], ['rise', { r: 12, w: 3.6 }], [['swing', { g: 'cav_arakh', r: 13, a: 20 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#ffffff', '#a8302c', '#f2cc5c'], add: [['spark', { n: 3, c: ['#f2cc5c', '#8a6a1a', '#fff8d8'], d: 0.06 }]] }, crit: [['rise', { r: 14, w: 4.6 }], 'crack'] });      // 초승달 칼을 아래에서 위로. 각성은 방울 소리
S('valkyrie', { c: ['#e8f0ff', '#5a6a9a', '#ffffff'], snd: 'blade', hit: [['feather', { n: 2 }]],
  hits: [['cut', { a: -50, len: 28, w: 3 }], ['slash', { a: 10, r: 11 }], [['cut', { a: -80, len: 30, w: 3.6 }], ['feather', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffffff', '#4a8ad8', '#e0f2ff'], add: [['feather', { n: 2, d: 0.05 }]] }, crit: [['cross', { len: 28, w: 3 }], ['feather', { n: 6 }]] });      // 긴 칼, 막타는 하늘에서 내리꽂고 흰 깃털
S('mumen', { c: ['#f4f0e8', '#3a4a44', '#e8862a'], snd: 'coin', strike: 'Fist', hit: 'pow',
  hits: [['jab', { gs: 0.8 }], ['jab', { gs: 0.8, y: -3, c: ['#e8862a', '#5a2a0a', '#fff'] }], [['disc', { g: 'hoop', gs: 1.1 }], ['pow', { d: 0.06 }]]],
  aw: { c: ['#ffffff', '#26302c', '#ff9a3a'], add: [['star', { n: 1, d: 0.06 }]] }, crit: [['disc', { g: 'hoop', gs: 1.2 }], ['pow', { n: 4 }]] });      // 힘없는 주먹 둘, 막타는 자전거 바퀴
S('iida', { c: ['#e8ecf0', '#3f6fd0', '#7ac8f8'], snd: 'wind', strike: 'Fist', body: 'dash', hit: [['flame', { n: 2, c: ['#9ad8ff', '#3f6fd0', '#fff'] }]],
  hits: [['front', { g: 'foot', c: ['#e8ecf0', '#3f6fd0', '#fff'] }], ['cut', { a: 0, len: 30, w: 2 }], [['dash', { n: 2, over: 10, c: ['#7ac8f8', '#1f4aa8', '#fff'] }], ['flame', { n: 3, c: ['#9ad8ff', '#3f6fd0', '#fff'], d: 0.05 }]]],
  aw: { c: ['#ffffff', '#1f4aa8', '#bfe8ff'], add: [['flame', { n: 2, c: ['#bfe8ff', '#3f6fd0', '#fff'], d: 0.04 }]] }, crit: [['front', { g: 'foot', gs: 1.15 }], ['ring', { n: 2 }]] });      // 엔진 발차기, 자로 그은 한 줄, 파란 불꽃
S('quicksilver', { c: ['#d8dce4', '#5a6a8a', '#bfe4ff'], snd: 'wind', strike: 'Fist', body: 'rapid', hit: [['star', { n: 2, c: ['#e8f0ff', '#5a6a8a', '#fff'] }]],
  hits: [['jab', { gs: 0.7 }], ['rush', { n: 7, sp: 1.4, gs: 0.6 }], [['dash', { n: 3, c: ['#e8ecf4', '#5a6a8a', '#fff'] }], ['bubble', { n: 3, d: 0.06 }]]],
  aw: { c: ['#f0f4fa', '#3a4a6a', '#d8f0ff'], add: [['note', { n: 1, d: 0.06 }]] }, crit: [['rush', { n: 8, sp: 1.6, gs: 0.7 }], ['star', { n: 5 }]] });      // 은빛 주먹이 한꺼번에. 각성은 음표 하나
S('dash', { c: ['#ff5a4a', '#8a1c1c', '#ffe46a'], snd: 'wind', strike: 'Fist', body: 'rapid', hit: 'pow',
  hits: [['rush', { n: 6, gs: 0.6, sp: 0.8 }], ['front', { g: 'foot', c: ['#3a3a48', '#16161e', '#fff'] }], [['dash', { n: 2, c: ['#ff7a5a', '#8a1c1c', '#fff'] }], ['drop', { n: 4, d: 0.05 }]]],
  aw: { c: ['#ff7a5a', '#5a0a0a', '#fff07a'], add: [['drop', { n: 2, d: 0.04 }]] }, crit: [['rush', { n: 8, gs: 0.7 }], ['pow', { n: 5 }]] });      // 작은 주먹 연타, 앞차기, 물을 튀기며 지나간다
S('jessie', { c: ['#c8322c', '#5a0a14', '#f2c84a'], snd: 'note', hit: [['note', { n: 2 }]],
  hits: [['pulse', { n: 3, r: 6 }], ['kick', { r: 10, c: ['#f4f0e8', '#7a4a2c', '#fff'] }], [['whip', { g: 'hoop', amp: -6 }], ['note', { n: 3, d: 0.05 }]]],
  aw: { c: ['#e8423a', '#3a0a10', '#ffe07a'], add: [['star', { n: 1, d: 0.05 }]] }, crit: [['pulse', { n: 3, r: 10 }], ['note', { n: 6 }]] });      // 요들 소리 고리, 박차기, 막타는 올가미
S('grievous', { c: ['#7ac8f8', '#3a3a48', '#e8f8ff'], snd: 'laser', hit: 'slit',
  hits: [['cross', { len: 24, w: 2.4, c: ['#7ae08a', '#2a4a3a', '#efffef'] }], ['spin', { r: 12, n: 2 }], [['spin', { r: 13, n: 4 }], ['cross', { len: 26, a: 60, d: 0.05 }]]],
  aw: { c: ['#9ad8ff', '#2a2a38', '#ffffff'], add: [['nick', { a: 40, d: 0.06, c: ['#7ae08a', '#2a4a3a', '#fff'] }]] }, crit: [['spin', { r: 12, n: 4, w: 2.8 }], ['slit', { n: 3 }]] });      // 초록과 파란 광선검, 네 팔이 돈다
S('kakashi', { c: ['#cfeaff', '#2a3448', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'dash', hit: [['flash', { n: 2 }]],
  hits: [['stab', { g: 'flash', len: 18, w: 3 }], ['throw', { g: 'kunai', spin: 0, c: ['#b8bcc4', '#2a3448', '#fff'] }], [['dash', { n: 1, c: ['#cfeaff', '#2a3448', '#fff'] }], ['bite', { r: 8, n: 4, c: ['#c8a070', '#6a4e34', '#fff'], d: 0.05 }]]],
  aw: { c: ['#e0d0ff', '#4a2a8a', '#ffffff'], add: [['zap', { n: 1, d: 0.04, c: ['#c8a8ff', '#4a2a8a', '#fff'] }]] }, crit: [['stab', { g: 'flash', len: 24, w: 4 }], ['flash', { n: 6 }]] });      // 번개 손 찌르기, 쿠나이, 막타는 닌자견이 문다
})();




(function () { 'use strict'; var H = DS.HITFX; if (!H || !H.set) return; var S = H.set;

S('davinci', { c: ['#e8c890', '#7a5230', '#fff6dc'], snd: 'pop', body: 'float', hit: 'smoke',
  hits: [['bomb', { gs: 0.8 }], ['throw', { g: 'gear', spin: 1, gs: 0.8 }], [['drop', { g: 'bomb', h: 22, gs: 0.9 }], ['blast', { r: 8, d: 0.08 }]]],
  aw: { c: ['#ffe0a0', '#8a4a20', '#ffffff'], add: [['ember', { n: 3 }]] }, crit: [['blast', { r: 10 }], 'chip'] });      // 날틀에서 떨어뜨리는 작은 폭탄, 톱니
S('icarus', { c: ['#ffb060', '#c84a1a', '#fff0c8'], snd: 'boom', body: 'dash', strike: 'Fist', hit: 'ember',
  hits: [['blast', { r: 7 }], ['palm', { g: 'palm', n: 2 }], [['blast', { r: 9 }], ['blast', { r: 6, x: 6, d: 0.06 }]]],
  aw: { c: ['#ffd080', '#e0401a', '#ffffff'], add: [['smoke', { n: 3 }]] }, crit: [['blast', { r: 12 }], 'pow'] });      // 손바닥 폭발, 터지고 또 터지기
S('honggildong', { c: ['#c8d8f8', '#2a3a6a', '#ffffff'], snd: 'blade', body: 'dash', hit: 'slit',
  hits: [['nick', { a: -30 }], ['cut', { a: 30 }], [['dash', { n: 2 }], ['slit', { n: 2 }]]],
  aw: { c: ['#e8e0ff', '#4a2a7a', '#ffffff'], add: [['leaf', { n: 3 }]] }, crit: [['cross', { len: 22 }]] });      // 번쩍 베고 사라지는 의적
S('daenerys', { c: ['#ff8a4a', '#a81c1c', '#fff0b0'], snd: 'fire', body: 'float', hit: 'ember',
  hits: [['fire', { gs: 0.9 }], ['fire', { gs: 0.8, y: -3 }], [['fire', { gs: 1.1 }], ['flame', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffc060', '#c8201c', '#ffffff'], s: 1.08 }, crit: [['pillar', { h: 22, w: 7, c: ['#ff8a4a', '#a81c1c', '#fff0b0'] }]] });      // 용의 불덩이
S('peterpan', { c: ['#9ae07a', '#2f6a2a', '#ffffff'], snd: 'blade', body: 'hop', hit: 'star',
  hits: [['nick', { a: -35, r: 9 }], ['stab', { len: 14, g: 'knife' }], [['stab', { len: 16, g: 'knife' }], ['star', { n: 4, d: 0.05 }]]],
  aw: { c: ['#c8ff9a', '#2f7a3a', '#fff6c0'], add: [['star', { n: 2, c: ['#fff6a0', '#d8a83a', '#ffffff'] }]] }, crit: [['spin', { r: 12, n: 2 }]] });      // 작은 칼과 요정 가루
S('thor', { c: ['#bfe4ff', '#3a5a9a', '#ffffff'], snd: 'zap', body: 'pull', hit: 'flash',
  hits: [['throw', { g: 'hammer', spin: 1, gs: 0.9 }], ['zap', { jit: 4 }], [['smash', { g: 'hammer' }], ['flash', { n: 3, d: 0.06 }]]],
  aw: { c: ['#e8f4ff', '#4a6ad8', '#fff6a0'], add: [['zap', { w: 1, d: 0.05 }]] }, crit: [['smash', { g: 'hammer', gs: 1.15 }], 'crack'] });      // 던지고 돌아오는 망치, 번개
S('jeongpyeonggu', { c: ['#d8b878', '#6a4a2a', '#fff2d0'], snd: 'wood', body: 'float', hit: 'chip',
  hits: [['drop', { g: 'rock', gs: 0.8, h: 22 }], ['throw', { g: 'rock', gs: 0.75, spin: 1 }], [['drop', { g: 'rock', n: 2, gap: 6, gs: 0.85, c: ['#d8b878', '#6a4a2a', '#fff2d0'] }], ['chip', { n: 4 }]]],
  aw: { c: ['#f0d090', '#7a5226', '#ffffff'], add: [['smoke', { n: 2 }]] }, crit: [['drop', { g: 'rock', gs: 1.1, h: 28, c: ['#d8b878', '#6a4a2a', '#fff2d0'] }], 'crack'] });      // 비거에서 떨어뜨리는 돌
S('seonnyeo', { c: ['#ffc8e0', '#a8507a', '#ffffff'], snd: 'wind', body: 'float', hit: 'petal',
  hits: [['gust', { r: 7 }], ['wide', { r: 11, w: 2.4, a: 20 }], [['gust', { n: 2 }], ['petal', { n: 5 }]]],
  aw: { c: ['#fff0f8', '#c86a9a', '#ffffff'], add: [['feather', { n: 2 }]] }, crit: [['pulse', { n: 2, r: 8 }]] });      // 날개옷 소매의 바람
S('aladdin', { c: ['#ffd870', '#6a3aa8', '#fff8d0'], snd: 'blade', body: 'dash', hit: 'coin',
  hits: [['slash', { a: -30, r: 10, glow: 1 }], ['orb', { r: 3, c: ['#8fd0ff', '#2f5fb8', '#ffffff'] }], [['spin', { r: 12 }], ['smoke', { n: 3, c: '#c8a8f0' }]]],
  aw: { c: ['#fff0a0', '#8a4ad8', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['orb', { r: 4, c: ['#8fd0ff', '#2f5fb8', '#ffffff'] }], 'ring'] });      // 굽은 칼과 지니의 빛
S('earhart', { c: ['#ff5a4a', '#8a1c1c', '#ffe0d0'], snd: 'wind', body: 'back', hit: 'feather',
  hits: [['throw', { g: 'feather', n: 2, gap: 4, gs: 0.85 }], ['nick', { a: 25 }], [['throw', { g: 'feather', n: 3, gap: 4 }], ['feather', { n: 4 }]]],
  aw: { c: ['#ff8a6a', '#a81c1c', '#ffffff'], add: [['gust', { r: 6, d: 0.05 }]] }, crit: [['dash', { n: 3 }]] });      // 붉은 깃털을 쏘고, 깃털 칼로 벤다
S('narae', { c: ['#ff9cc0', '#6a2a5a', '#fff2f8'], snd: 'dark', body: 'dash', hit: 'feather',
  hits: [['dash', { n: 2, w: 2 }], ['throw', { g: 'feather', gs: 0.8, c: ['#5a2a5a', '#2a1230', '#ff9cc0'] }], [['claw', { n: 2 }], ['smoke', { n: 3, c: '#6a2a5a' }]]],
  aw: { c: ['#ffc8dc', '#8a3a7a', '#ffffff'], add: [['bat', { n: 2 }]] }, crit: [['cross', { len: 20 }]] });      // 그림자로 스쳐 가는 심부름꾼
S('ribawi', { c: ['#dfe6ee', '#3a5a48', '#ffffff'], snd: 'blade', body: 'spin', hit: 'slit',
  hits: [['spin', { r: 12, n: 2 }], ['nick', { a: 20, w: 2.8 }], [['cross', { len: 24 }], ['slit', { n: 2 }]]],
  aw: { c: ['#ffffff', '#2a4a38', '#d8ffe8'], add: [['cut', { a: -10, len: 20, d: 0.06 }]] }, crit: [['spin', { r: 14, n: 3 }]] });      // 줄을 감고 도는 회전 베기
S('sera', { c: ['#ffe070', '#d8342c', '#ffffff'], snd: 'holy', body: 'float', hit: 'heart',
  hits: [['disc', { g: 'hoop', gs: 0.85 }], ['orb', { r: 3, c: ['#ffb8d8', '#c84a8a', '#ffffff'] }], [['disc', { g: 'hoop', gs: 1 }], ['star', { n: 4 }]]],
  aw: { c: ['#fff4b0', '#3f6fd0', '#ffffff'], add: [['heart', { n: 2 }]] }, crit: [['pulse', { n: 3, r: 8, c: ['#ffe070', '#d8342c', '#ffffff'] }]] });      // 던졌다 돌아오는 머리띠
S('sam', { c: ['#f4f4f8', '#3a4a8a', '#ffffff'], snd: 'wind', body: 'dash', hit: 'feather',
  hits: [['bash', { g: 'shield', gs: 0.85 }], ['wide', { r: 12, w: 3, a: -15 }], [['disc', { g: 'shield', gs: 0.9 }], ['ring', { d: 0.07 }]]],
  aw: { c: ['#ffffff', '#c8322c', '#e8f0ff'], add: [['feather', { n: 2, c: ['#f4f4f8', '#3a4a8a', '#ffffff'] }]] }, crit: [['bash', { g: 'shield', gs: 1.1 }], 'pow'] });      // 방패 밀치기와 날개 끝
S('joaquin', { c: ['#a8e8a0', '#2f6a3a', '#ffffff'], snd: 'laser', body: 'back', hit: 'spark',
  hits: [['swarm', { g: 'bird', n: 3, gs: 0.7 }], ['bullet', { n: 2, gap: 4 }], [['swarm', { g: 'bird', n: 5, gs: 0.75 }], ['spark', { n: 5 }]]],
  aw: { c: ['#d0ffc8', '#c8322c', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['beam', { w: 3 }], 'ring'] });      // 작은 정찰기 떼
S('johnny', { c: ['#ffd04a', '#e0501a', '#fffbe0'], snd: 'fire', body: 'float', hit: 'flame',
  hits: [['beam', { w: 4 }], ['fire', { gs: 0.7 }], [['beam', { w: 5 }], ['ember', { n: 5 }]]],
  aw: { c: ['#fff0a0', '#ff6a1a', '#ffffff'], s: 1.1 }, crit: [['pillar', { h: 22, w: 7 }], 'ember'] });      // 손끝에서 뿜는 불줄기
S('vegeta', { c: ['#bfe0ff', '#2f4fa8', '#ffffff'], snd: 'zap', body: 'pull', strike: 'Fist', hit: 'spark',
  hits: [['orb', { r: 3.2 }], ['fist', { c: ['#f4f0e8', '#2f4fa8', '#ffffff'] }], [['beam', { w: 6 }], ['blast', { r: 8, d: 0.07 }]]],
  aw: { c: ['#fff0a0', '#d8a020', '#ffffff'], add: [['flash', { n: 2 }]] }, crit: [['blast', { r: 11 }]] });      // 기 알갱이, 주먹, 한 방 빛
S('frieza', { c: ['#e8a0ff', '#6a2a8a', '#ffffff'], snd: 'laser', body: 'still', hit: 'shard',
  hits: [['beam', { w: 1.6 }], ['whip', { w: 2.6, amp: 6, c: ['#f4f0e8', '#7a4fa8', '#ffffff'] }], [['beam', { w: 1.8, n: 2, gap: 3 }], ['blast', { r: 7, d: 0.08 }]]],
  aw: { c: ['#ffe070', '#a86a1a', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['orb', { r: 4 }], 'blast'] });      // 손가락 끝의 가는 빛, 꼬리 채찍
S('ochako', { c: ['#ffb8cc', '#a8506a', '#ffffff'], snd: 'pop', body: 'float', hit: 'chip',
  hits: [['palm', { g: 'palm', n: 1 }], ['throw', { g: 'rock', gs: 0.8, h: 6 }], [['drop', { g: 'rock', n: 3, gap: 5, gs: 0.75, c: ['#ffb8cc', '#a8506a', '#ffffff'] }], ['chip', { n: 4 }]]],
  aw: { c: ['#ffd8e4', '#c84a7a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['drop', { g: 'rock', gs: 1.1, c: ['#ffb8cc', '#a8506a', '#ffffff'] }], 'crack'] });      // 손끝으로 띄우고 떨어뜨리기
S('mikasa', { c: ['#e6ecf2', '#8a2a2a', '#ffffff'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['wide', { r: 12, w: 3, a: -10 }], ['rise', { r: 11 }], [['dash', { n: 2, w: 2.4 }], ['slit', { n: 2 }]]],
  aw: { c: ['#ffffff', '#c8322c', '#ffe8e8'], add: [['cut', { a: 15, len: 18, d: 0.06 }]] }, crit: [['cross', { len: 26 }]] });      // 낮게 파고드는 두 칼
S('hitsugaya', { c: ['#bff0ff', '#2f7ab0', '#ffffff'], snd: 'ice', body: 'float', hit: 'frost',
  hits: [['ice', { gs: 0.9 }], ['slash', { a: -20, r: 10, glow: 1 }], [['spike', { g: 'shard', n: 3, gs: 0.85 }], ['frost', { n: 4 }]]],
  aw: { c: ['#e8fbff', '#4a9ad8', '#ffffff'], add: [['snow', { n: 3 }]] }, crit: [['spike', { g: 'shard', n: 3, gs: 1.1 }]] });      // 얼음 조각과 칼끝의 서리
S('mustang', { c: ['#ffa040', '#a8301a', '#fff4c8'], snd: 'fire', body: 'still', hit: 'flame',
  hits: [['wave', { g: 'flame', n: 4, gs: 0.8 }], ['blast', { r: 7 }], [['wave', { g: 'flame', n: 6, gs: 0.85 }], ['ember', { n: 4 }]]],
  aw: { c: ['#ffd070', '#c8401a', '#ffffff'], add: [['spark', { n: 3 }]] }, crit: [['pillar', { h: 20, w: 6 }]] });      // 손가락을 튕기면 땅을 타고 번지는 불
S('pororo', { c: ['#8fc0ff', '#27447a', '#ffffff'], snd: 'pop', body: 'hop', hit: 'snow',
  hits: [['throw', { g: 'snow', gs: 0.8, h: 7 }], ['stomp', { }], [['drop', { g: 'snow', gs: 0.9, h: 20 }], ['snow', { n: 5 }]]],
  aw: { c: ['#c8e0ff', '#3f6fd0', '#fff6a0'], add: [['star', { n: 2 }]] }, crit: [['drop', { g: 'snow', gs: 1.15, h: 26 }], 'pow'] });      // 눈덩이와 서툰 착지
S('douner', { c: ['#ffe45c', '#a85a2c', '#ffffff'], snd: 'note', body: 'float', hit: 'note',
  hits: [['note', { gs: 0.85 }], ['pulse', { n: 2, r: 6 }], [['note', { n: 3, gap: 4 }], ['star', { n: 3 }]]],
  aw: { c: ['#fff6a0', '#c8322c', '#ffffff'], add: [['note', { n: 2 }]] }, crit: [['pulse', { n: 3, r: 9 }]] });      // 바이올린 음표
S('beru', { c: ['#8fc8ff', '#2a2a40', '#ffffff'], snd: 'roar', body: 'dash', hit: 'slit',
  hits: [['claw', { n: 3, r: 9 }], ['bite', { r: 8 }], [['pulse', { n: 3, r: 8 }], ['claw', { n: 3, d: 0.06 }]]],
  aw: { c: ['#b8ffb0', '#2a2a40', '#ffffff'], add: [['shard', { n: 3 }]] }, crit: [['claw', { n: 4, r: 11 }]] });      // 개미 임금의 손톱과 포효
S('superman', { c: ['#ff6a4a', '#2f4fa8', '#fff0e0'], snd: 'laser', body: 'float', strike: 'Fist', hit: 'ember',
  hits: [['eyebeam', { w: 3 }], ['fist', { c: ['#2f4fa8', '#c8322c', '#ffffff'] }], [['fist', { gs: 1.05, c: ['#2f4fa8', '#c8322c', '#ffffff'] }], ['eyebeam', { w: 2.4, d: 0.06 }]]],
  aw: { c: ['#ffd070', '#2f4fa8', '#ffffff'], add: [['gust', { r: 6 }]] }, crit: [['fist', { gs: 1.2, c: ['#2f4fa8', '#c8322c', '#ffffff'] }], 'ring'] });      // 두 눈의 붉은 빛
S('buzz', { c: ['#ff5a5a', '#7a4fa8', '#ffffff'], snd: 'laser', body: 'back', hit: 'spark',
  hits: [['beam', { w: 2.2 }], ['palm', { g: 'hand', n: 1, c: ['#f4f0e8', '#3f8a4a', '#ffffff'] }], [['beam', { w: 3, n: 2, gap: 3 }], ['spark', { n: 4 }]]],
  aw: { c: ['#ff9a9a', '#3f8a4a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['beam', { w: 4 }], 'ring'] });      // 손목의 빨간 광선
S('tinker', { c: ['#fff6a0', '#3f8a4a', '#ffffff'], snd: 'holy', body: 'float', hit: 'star',
  hits: [['swarm', { g: 'star', n: 4, gs: 0.55 }], ['orb', { r: 2.4 }], [['swarm', { g: 'star', n: 6, gs: 0.6 }], ['star', { n: 5 }]]],
  aw: { c: ['#ffffd8', '#7ac45a', '#ffffff'], add: [['butterfly', { n: 2 }]] }, crit: [['pulse', { n: 2, r: 8 }], 'star'] });      // 반짝이는 가루

S('carol', { c: ['#ffd84a', '#c8322c', '#fffbe0'], snd: 'laser', body: 'float', strike: 'Fist', hit: 'star',
  hits: [['fist', { c: ['#ffd84a', '#c8322c', '#ffffff'] }], ['beam', { w: 3.5, c: ['#ffe98a', '#d8a020', '#ffffff'] }], [['beam', { w: 5, c: ['#ffe98a', '#d8a020', '#ffffff'] }], ['star', { n: 4 }]]],
  aw: { c: ['#fff6c8', '#e0a020', '#ffffff'], add: [['shard', { n: 3 }]] }, crit: [['blast', { r: 10, c: ['#ffd84a', '#c8322c', '#ffffff'] }], 'star'] });      // 별빛 주먹, 주먹에서 나가는 빛
S('storm', { c: ['#e8f6ff', '#3a3a58', '#fff6a0'], snd: 'zap', body: 'float', hit: 'flash',
  hits: [['zap', { w: 1.6, jit: 5 }], ['gust', { r: 8, c: ['#bfe4ff', '#3a3a58', '#ffffff'] }], [['zap', { n: 2, w: 1.8 }], ['flash', { n: 3 }]]],
  aw: { c: ['#ffffff', '#2a2a48', '#bfe4ff'], add: [['drop', { n: 2 }]] }, crit: [['zap', { n: 3, w: 2.4 }], 'crack'] });      // 손끝의 번개와 바람
S('kara', { c: ['#8ab8ff', '#c8322c', '#ffffff'], snd: 'wind', body: 'dash', strike: 'Fist', hit: 'pow',
  hits: [['dash', { n: 1, w: 3 }], ['fist', { c: ['#2f6fe0', '#c8322c', '#ffffff'] }], [['fist', { gs: 1.05, c: ['#2f6fe0', '#c8322c', '#ffffff'] }], ['frost', { n: 3 }]]],
  aw: { c: ['#bfd8ff', '#c8322c', '#ffffff'], add: [['eyebeam', { w: 2, c: ['#ff6a4a', '#a81c1c', '#ffffff'] }]] }, crit: [['fist', { gs: 1.2, c: ['#2f6fe0', '#c8322c', '#ffffff'] }], 'crack'] });      // 곧장 날아든 주먹, 막타에 얼리는 입김
S('marco', { c: ['#4ad8ff', '#1f5aa8', '#f2e05a'], snd: 'fire', body: 'hop', hit: [['ember', { n: 3, c: ['#4ad8ff', '#1f5aa8', '#ffffff'] }]],
  hits: [['kick', { c: ['#8ae8ff', '#1f5aa8', '#ffffff'] }], ['fire', { gs: 0.75, c: ['#4ad8ff', '#1f5aa8', '#f2e05a'] }], [['kick', { r: 12 }], ['feather', { n: 3, c: ['#4ad8ff', '#1f5aa8', '#ffffff'] }]]],
  aw: { c: ['#8ae8ff', '#2f7ad8', '#f2e05a'], s: 1.08 }, crit: [['pulse', { n: 2, r: 9 }], 'feather'] });      // 푸른 불꽃 발차기
S('boba', { c: ['#ff9a3a', '#4a6b52', '#fff2c8'], snd: 'gun', body: 'back', hit: 'spark',
  hits: [['bullet', { n: 1, muz: 3 }], ['fire', { gs: 0.65 }], [['throw', { g: 'rocket', gs: 0.8, h: 4 }], ['blast', { r: 8, d: 0.08 }]]],
  aw: { c: ['#ffc87a', '#2a3a2e', '#ffffff'], add: [['smoke', { n: 2 }]] }, crit: [['throw', { g: 'rocket', gs: 1, h: 4 }], 'blast'] });      // 블래스터, 손목 불, 손목 로켓
S('tatsumaki', { c: ['#7af08a', '#1f6a3a', '#e8ffe8'], snd: 'mind', body: 'still', hit: 'chip',
  hits: [['grip', { r: 8 }], ['throw', { g: 'rock', gs: 0.7, spin: 1, h: 10 }], [['grip', { r: 11, n: 3 }], ['chip', { n: 5 }]]],
  aw: { c: ['#b8ffc8', '#2f8a48', '#ffffff'], add: [['ring', { n: 1, c: ['#7af08a', '#1f6a3a', '#ffffff'] }]] }, crit: [['spin', { r: 13, n: 3 }], 'chip'] });      // 손가락 하나로 조이고 비튼다
S('hange', { c: ['#e6ecf2', '#6a4a2c', '#ffffff'], snd: 'blade', body: 'dash', hit: [['slit', {}], ['page', { n: 1 }]],
  hits: [['cut', { a: -30, w: 2.4 }], ['whip', { w: 1.2, amp: 4, c: ['#c9d2e4', '#3a3a48', '#ffffff'] }], [['spear', { gs: 0.85, c: ['#c9d2e4', '#4a4a58', '#ffb45a'] }], ['blast', { r: 7, d: 0.1, c: ['#ffb45a', '#c8401a', '#ffffff'] }]]],
  aw: { c: ['#ffffff', '#3f6b42', '#e8ffe8'], add: [['smoke', { n: 2 }]] }, crit: [['spear', { gs: 1, c: ['#c9d2e4', '#4a4a58', '#ffb45a'] }], ['blast', { r: 10, c: ['#ffb45a', '#c8401a', '#ffffff'] }]] });      // 칼, 줄, 막타에 늦게 터지는 뇌창
S('kaitokid', { c: ['#ffffff', '#c8322c', '#3a6fd0'], snd: 'paper', body: 'float', hit: 'card',
  hits: [['card', { gs: 0.85 }], ['bullet', { n: 1, muz: 1.6, c: ['#ffffff', '#3a6fd0', '#ffffff'] }], [['card', { n: 3, gap: 4 }], ['smoke', { n: 3, c: '#e8e8e8' }]]],
  aw: { c: ['#fff6c8', '#c8322c', '#3a6fd0'], add: [['feather', { n: 2, c: ['#ffffff', '#c8c8c4', '#ffffff'] }]] }, crit: [['card', { n: 4, gap: 3 }], 'smoke'] });      // 카드 총과 연기
S('gohan', { c: ['#f2e05a', '#6a4a9a', '#ffffff'], snd: 'zap', body: 'lean', strike: 'Fist', hit: 'pow',
  hits: [['fist', { c: ['#f0c8a0', '#6a4a9a', '#ffffff'] }], ['kick', { c: ['#c8a8f0', '#4a2f6a', '#ffffff'] }], [['beam', { w: 6 }], ['ring', { d: 0.07 }]]],
  aw: { c: ['#e8f8ff', '#9fe8ff', '#ffffff'], add: [['flash', { n: 2 }]] }, crit: [['beam', { w: 7 }], 'blast'] });      // 도복의 주먹과 발, 막타에 노란 빛줄기
S('ulquiorra', { c: ['#4ad86a', '#0e2a16', '#d8ffe0'], snd: 'dark', body: 'still', hit: 'shard',
  hits: [['beam', { w: 2.6 }], ['jab', { c: ['#eef0ec', '#3a3a48', '#ffffff'] }], [['spear', { gs: 0.9 }], ['flash', { n: 3, d: 0.05 }]]],
  aw: { c: ['#9affb0', '#16161e', '#ffffff'], add: [['bat', { n: 2 }]] }, crit: [['beam', { w: 4.5 }], ['spear', { gs: 1 }]] });      // 손끝의 초록 빛, 막타에 번개 창
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.HITFX || !DS.HITFX.set) return;
var S = DS.HITFX.set, G = DS.HITFX.glyph;

G('mar_oar', ['b', 'M-13-.6L1-.6L1 .6L-13 .6Z', 'a', 'M1-1.2L7-2.6Q8.6 0 7 2.6L1 1.2Z', 'c:0.5', 'M2 0L7 0']);
G('mar_jitte', ['b', 'M-12-.8L-6-.8L-6 .8L-12 .8Z', 'a', 'M-6-1L7-.8L7 .8L-6 1Z', 'a:1', 'M-3 0L-3-4L1-4']);
G('mar_spat', ['b', 'M-12-.6L-1-.6L-1 .6L-12 .6Z', 'a', 'M-1-3L6-3.4L6 3.4L-1 3Z', 'b:0.6', 'M1-1.6L5-1.6M1 0L5 0M1 1.6L5 1.6']);
G('mar_same', ['b', 'M-12-1L-5-1L-5 1L-12 1Z', 'c:0.6', 'M-11-1L-10 1M-9-1L-8 1M-7-1L-6 1', 'a', 'M-5-3L5-3.6Q9 0 5 3.6L-5 3Z', 'b:0.5', 'M-3-3L-2-1.6M0-3.2L1-1.8M3-3.4L4-2M-3 3L-2 1.6M0 3.2L1 1.8M3 3.4L4 2']);
G('mar_harp', ['b:0.8', 'M-13 0L3 0', 'a', 'M3-2.6L8 0L3 2.6Z', 'a:0.8', 'M3-2.6L1-4M3 2.6L1 4']);
var W = '#ffffff';



S('yisunsin', { c: ['#cfe0ff', '#1c3566', W], snd: 'heavy', body: 'lean', hit: 'drop', hits: [['cut', { a: -42, len: 26, w: 2.8 }], ['bullet', { muz: 4.5, len: 12 }], [['wide', { r: 13, a: -15 }], ['bubble', { n: 5 }]]],
  aw: { c: ['#e4eeff', '#2f4a9a', '#ffe9a0'], add: [['ring', { n: 2, c: ['#ffe9a0', '#c8962e', W] }]] }, crit: [['bomb', { h: 8 }], ['blast', { r: 9 }]] });      // 판옥선의 포

S('jangbogo', { c: ['#ffd77a', '#7a4a1c', W], snd: 'coin', hit: [['coin', { n: 3 }]], hits: [['nick', { a: -28, r: 9 }], ['coin', { n: 2 }], [['slash', { a: 10, r: 12 }], ['coin', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffe8a0', '#9a5a1c', W], add: [['ring', { n: 1 }]] }, crit: [['spin', { r: 13 }], ['coin', { n: 5 }]] });

S('wanggeon', { c: ['#e8c45a', '#2f5a3a', W], snd: 'blade', body: 'dash', hit: 'spark', hits: [['rise', { r: 11, w: 3.6 }], ['stab', { len: 22 }], [['dash', { n: 2 }], ['water', { w: 4, d: 0.05 }]]],
  aw: { c: ['#ffe080', '#1f6a4a', W], add: [['ring', { n: 2 }]] }, crit: [['wide', { r: 14 }], ['bubble', { n: 5 }]] });

S('anyongbok', { c: ['#7ac4f0', '#1c3a66', W], snd: 'wood', strike: 'Fist', hit: 'drop', hits: [['swing', { g: 'mar_oar', gs: 1 }], ['water', { w: 4 }], [['smash', { g: 'mar_oar', gs: 1.05 }], ['bubble', { n: 4 }]]],
  aw: { c: ['#a8e0ff', '#1c4a8a', W], add: [['water', { w: 3, d: 0.05 }]] }, crit: [['pillar', { h: 22, w: 7 }], ['bubble', { n: 6 }]] });

S('blackbeard', { c: ['#6a6a78', '#16161e', '#ffb04a'], snd: 'gun', hit: [['smoke', { n: 3 }]], hits: [['slash', { a: -30, w: 4.4, r: 11 }], ['bullet', { muz: 4 }], [['bullet', { n: 2, gap: 4 }], ['smoke', { n: 4 }]]],
  aw: { c: ['#7a6a7a', '#16161e', '#ff6a2a'], add: [['ember', { n: 3 }]] }, crit: [['cross', { len: 26, w: 3 }], ['blast', { r: 9 }]] });

S('haesol', { c: ['#ff7a6a', '#8a1c2a', W], snd: 'water', body: 'lean', hit: 'drop', hits: [['slash', { a: 30, r: 10, w: 3, flip: 1 }], ['water', { w: 3.6, amp: 3 }], [['cross', { len: 24 }], ['bubble', { n: 5, d: 0.05 }]]],
  aw: { c: ['#ffa08a', '#a81c2a', '#fff0d8'], add: [['bubble', { n: 3 }]] }, crit: [['wave', { g: 'drop', n: 5, c: ['#8ad8ff', '#1c4a8a', W] }], ['bubble', { n: 6 }]] });



S('nelson', { c: ['#c8a8ff', '#4a2a78', W], snd: 'heavy', body: 'still', hit: 'chip', hits: [['nick', { a: -8, r: 9, w: 2.4 }], ['cut', { a: 82, len: 26, w: 2.2 }], [['drop', { g: 'rock', gs: 0.9, n: 2, gap: 6 }], ['crack', {}]]],
  aw: { c: ['#dcc4ff', '#5a2a9a', W], add: [['ring', { n: 2, c: ['#b08aff', '#3a1c6a', W] }]] }, crit: [['drop', { g: 'rock', gs: 1.1, n: 3 }], ['crack', {}]] });

S('zhenghe', { c: ['#ffb45a', '#c8601e', W], snd: 'zap', body: 'back', hit: [['flash', { n: 2 }]], hits: [['swing', { g: 'staff', gs: 0.9, r: 10 }], ['orb', { r: 3, h: 4, c: ['#bfe8ff', '#3a7ab8', W] }], [['zap', { jit: 5 }], ['flash', { n: 3 }]]],
  aw: { c: ['#ffc87a', '#d8601e', '#fff8d0'], add: [['zap', { n: 1, d: 0.04 }]] }, crit: [['zap', { n: 3 }], ['ring', {}]] });

S('hook', { c: ['#f0f0f4', '#5a5a68', W], snd: 'wind', hit: [['smoke', { n: 3 }]], hits: [['whip', { amp: 7, w: 3.4 }], ['swing', { g: 'mar_jitte', gs: 1 }], [['bind', { n: 3, w: 1.2 }], ['smash', { g: 'mar_jitte', gs: 1, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#3a3a48', '#d8d8e0'], add: [['smoke', { n: 4 }]] }, crit: [['grip', { r: 10 }], ['smoke', { n: 6 }]] });

S('sindbad', { c: ['#c8f0ff', '#3a7ab8', W], snd: 'ice', hit: 'frost', hits: [['fist', { c: ['#c8f0ff', '#3a7ab8', W] }], ['ice', { n: 2 }], [['spike', { n: 3, g: 'shard' }], ['frost', { n: 4 }]]],
  aw: { c: ['#e8faff', '#2f5aa8', W], add: [['snow', { n: 3 }]] }, crit: [['spike', { n: 5, g: 'shard', gs: 1.1 }], ['snow', { n: 6 }]] });

S('popeye', { c: ['#7ad8ff', '#2f5fb8', W], snd: 'boom', strike: 'Fist', hit: 'pow', hits: [['fist', { gs: 1.05, rch: 4 }], ['jab', { c: ['#c9d2e4', '#4a5468', W] }], [['fist', { gs: 1.1 }], ['beam', { w: 4, d: 0.06 }]]],
  aw: { c: ['#a8e8ff', '#1f4aa8', '#fff0a0'], add: [['spark', { n: 3 }]] }, crit: [['beam', { w: 6 }], ['blast', { r: 9 }]] });

S('nupi', { c: ['#f4e4c8', '#2f4aa0', W], snd: 'boom', strike: 'Fist', hit: 'pow', hits: [['jab', { gs: 0.95 }], ['throw', { g: 'ball', gs: 0.9, h: 7, c: ['#5a5a66', '#22222c', W] }], [['fist', { gs: 1.2 }], ['crack', {}]]],
  aw: { c: ['#fff0d8', '#1f3a90', W], add: [['ring', { n: 1 }]] }, crit: [['fist', { gs: 1.2 }], ['pow', { n: 6 }]] });

S('akainu', { c: ['#ff6a2a', '#8a1c1a', '#ffe08a'], snd: 'fire', strike: 'Fist', hit: [['ember', { n: 4 }]], hits: [['fist', { c: ['#ff6a2a', '#5a1a1a', '#ffe08a'], gs: 1 }], ['fire', { gs: 0.9 }], [['palm', { n: 2, r: 9 }], ['flame', { n: 4 }]]],
  aw: { c: ['#ff8a3a', '#6a0f0f', '#fff0a0'], add: [['flame', { n: 2 }]] }, crit: [['pillar', { h: 22, w: 7, c: ['#ff8a3a', '#8a1c1a', '#ffe08a'] }], ['ember', { n: 6 }]] });

S('koby', { c: ['#ffb0c8', '#2f4aa0', W], body: 'dash', strike: 'Fist', hit: 'pow', hits: [['flurry', { n: 3, len: 14, w: 2 }], ['kick', { r: 10 }], [['dash', { n: 2, w: 2 }], ['fist', { d: 0.05 }]]],
  aw: { c: ['#ffd0e0', '#1f3a90', W], add: [['pulse', { n: 1 }]] }, crit: [['fist', { gs: 1.15 }], ['ring', { n: 2 }]] });



S('hunk', { c: ['#7ac45a', '#2f6a2a', W], snd: 'roar', strike: 'Fist', body: 'hop', hit: 'chip', hits: [['smash', { g: 'fist', gs: 1.1, h: 12 }], ['fist', { c: ['#7ac45a', '#2f6a2a', W] }], [['stomp', { r: 12 }], ['crack', {}]]],
  aw: { c: ['#9ad86a', '#1f5a1f', W], add: [['chip', { n: 3 }]] }, crit: [['smash', { g: 'fist', gs: 1.2, h: 14 }], ['crack', {}]] });

S('ppopa', { c: ['#ffe45c', '#a8801c', W], snd: 'pop', body: 'hop', hit: [['bubble', { n: 3 }]], hits: [['swing', { g: 'mar_spat', gs: 0.95, r: 10 }], ['orb', { r: 3.2, c: ['#d8f4ff', '#5aa8d8', W] }], [['smash', { g: 'mar_spat', gs: 1 }], ['bubble', { n: 5 }]]],
  aw: { c: ['#fff07a', '#c8901c', W], add: [['bubble', { n: 2 }]] }, crit: [['blast', { r: 8, c: ['#d8f4ff', '#5aa8d8', W] }], ['bubble', { n: 7 }]] });

S('namor', { c: ['#3ad0b8', '#16405a', W], snd: 'water', body: 'float', hit: 'drop', hits: [['stab', { g: 'spear', len: 22, w: 2.6 }], ['flurry', { n: 3, len: 18 }], [['dash', { n: 2 }], ['water', { w: 4.4, d: 0.05 }]]],
  aw: { c: ['#6ae8d0', '#0f4a6a', W], add: [['bubble', { n: 3 }]] }, crit: [['flurry', { n: 5, len: 20 }], ['bubble', { n: 6 }]] });

S('namora', { c: ['#7ae0e8', '#1a6a7a', W], snd: 'water', body: 'back', hit: [['bubble', { n: 3 }], ['bubble', { n: 2 }]], hits: [['water', { w: 4.6, amp: 5 }], ['nick', { a: 20, r: 9 }], [['throw', { g: 'drop', gs: 1, h: 8 }], ['pillar', { h: 18, w: 6, d: 0.06 }]]],
  aw: { c: ['#a8f0f4', '#0f5a6a', W], add: [['bubble', { n: 2 }]] }, crit: [['throw', { g: 'drop', gs: 1.2, h: 11 }], ['bubble', { n: 6 }]] });

S('thing', { c: ['#e8862a', '#7a3a1a', '#ffe0a0'], snd: 'heavy', strike: 'Fist', hit: [['chip', { n: 4 }]], hits: [['jab', { c: ['#e8862a', '#7a3a1a', '#ffe0a0'], gs: 1 }], ['fist', { c: ['#e8862a', '#7a3a1a', '#ffe0a0'], gs: 1.1 }], [['bash', { g: 'fist', gs: 1.1 }], ['chip', { n: 5 }]]],
  aw: { c: ['#ff9a3a', '#6a2a0f', '#fff0c0'], add: [['crack', {}]] }, crit: [['fist', { gs: 1.2 }], ['crack', {}]] });

S('alphonse', { c: ['#c9d2e4', '#4a5468', W], snd: 'heavy', strike: 'Fist', hit: 'spark', hits: [['bash', { g: 'fist', gs: 0.95, rch: 3 }], ['spike', { n: 2, g: 'thorn', c: ['#b8a888', '#5a4a3a', W] }], [['fist', { gs: 1.1 }], ['spike', { n: 3, g: 'thorn', c: ['#b8a888', '#5a4a3a', W], d: 0.05 }]]],
  aw: { c: ['#e0e6f4', '#3a4458', '#ffd0a0'], add: [['flash', { n: 2, c: ['#9ad8ff', '#2f6ab8', W] }]] }, crit: [['spike', { n: 5, g: 'thorn', gs: 1.1 }], ['chip', { n: 5 }]] });

S('todo', { c: ['#a88ae8', '#2a1c4a', W], snd: 'pop', strike: 'Fist', hit: 'pow', hits: [['pulse', { n: 2, r: 6 }], ['fist', { c: ['#e8b890', '#4a3a6a', W] }], [['fist', { gs: 1.1, c: ['#22222c', '#a82a3a', '#ff6a6a'] }], ['flash', { n: 3, c: ['#22222c', '#d8343c', W] }]]],
  aw: { c: ['#c0a8ff', '#1a0f3a', W], add: [['pulse', { n: 1, d: 0.04 }]] }, crit: [['blast', { r: 9, c: ['#22222c', '#d8343c', W] }], ['flash', { n: 5, c: ['#22222c', '#d8343c', W] }]] });

S('panda', { c: ['#f4f0e8', '#22222c', W], snd: 'roar', strike: 'Fist', body: 'hop', hit: 'pow', hits: [['palm', { g: 'paw', n: 1 }], ['fist', { g: 'paw', gs: 0.9, c: ['#22222c', '#5a5a66', W] }], [['rush', { g: 'paw', n: 4, gs: 0.8 }], ['pow', { n: 3 }]]],
  aw: { c: ['#ffffff', '#16161e', '#ffe0a0'], add: [['ring', { n: 1 }]] }, crit: [['smash', { g: 'paw', gs: 1.15 }], ['crack', {}]] });

S('gildong', { c: ['#d8b070', '#7a4a2c', W], snd: 'wood', strike: 'Fist', hit: [['smoke', { n: 3, c: ['#d8c8a8', '#8a7a5a', W] }]], hits: [['swing', { g: 'broom', gs: 1, a: -10 }], ['swing', { g: 'broom', gs: 1, a: 20, flip: 1 }], [['smash', { g: 'broom', gs: 1.05 }], ['smoke', { n: 4, c: ['#d8c8a8', '#8a7a5a', W] }]]],
  aw: { c: ['#ffe08a', '#8a5a2c', W], add: [['pulse', { n: 1, c: ['#ffe08a', '#8a5a2c', W] }]] }, crit: [['spin', { r: 13 }], ['smoke', { n: 6 }]] });

S('crong', { c: ['#a8f07a', '#1f5a2a', '#f2e08a'], snd: 'pop', body: 'hop', hit: 'star', hits: [['kick', { r: 9, c: ['#a8f07a', '#1f5a2a', '#f2e08a'] }], ['throw', { g: 'rock', gs: 0.7, h: 6 }], [['stomp', { r: 10 }], ['star', { n: 3 }]]],
  aw: { c: ['#b0f07a', '#2f6a2a', '#fff0a0'], add: [['star', { n: 2 }]] }, crit: [['throw', { g: 'rock', gs: 1, h: 10 }], ['chip', { n: 5 }]] });

S('dooly', { c: ['#8fdcff', '#2f6fa8', '#ffe45c'], snd: 'pop', body: 'hop', hit: [['star', { n: 2, c: ['#ffe45c', '#c8901c', W] }], 'drop'], hits: [['throw', { g: 'star', gs: 0.8, h: 5, c: ['#ffe45c', '#c8901c', W] }], ['water', { w: 3.6, amp: 4 }], [['orb', { r: 3.4, n: 2, gap: 4 }], ['frost', { n: 3 }]]],
  aw: { c: ['#c0ecff', '#1f5a98', '#fff07a'], add: [['star', { n: 2 }]] }, crit: [['drop', { g: 'drop', n: 3, gs: 1 }], ['frost', { n: 5 }]] });

S('shrek', { c: ['#c8e05a', '#2a3a0a', W], snd: 'roar', strike: 'Fist', hit: [['leaf', { n: 3, c: ['#8aa83a', '#3a4a1a', W] }]], hits: [['palm', { n: 1, r: 9, c: ['#c8e05a', '#2a3a0a', '#fff8c0'] }], ['pulse', { n: 3, r: 7, c: ['#e8e8a0', '#4a5a1a', W] }], [['stomp', { r: 12 }], ['smoke', { n: 4, c: ['#8a7a4a', '#4a3a1a', W] }]]],
  aw: { c: ['#c0e06a', '#3a4a0f', W], add: [['leaf', { n: 2 }]] }, crit: [['smash', { g: 'fist', gs: 1.15 }], ['crack', {}]] });

S('incredible', { c: ['#e0443c', '#22222c', '#ffe45c'], snd: 'heavy', strike: 'Fist', body: 'pull', hit: 'pow', hits: [['fist', { gs: 1.05, c: ['#e0443c', '#22222c', '#ffe45c'] }], ['throw', { g: 'rock', gs: 1, h: 9 }], [['stomp', { r: 13 }], ['crack', {}]]],
  aw: { c: ['#ff6a4a', '#16161e', '#fff07a'], add: [['pow', { n: 2 }]] }, crit: [['smash', { g: 'fist', gs: 1.2 }], ['crack', {}]] });

S('chewie', { c: ['#ff7a5a', '#5a3a1c', '#fff0d8'], snd: 'laser', body: 'back', hit: 'spark', hits: [['bullet', { len: 16, w: 3.2, muz: 4, c: ['#ff4a2a', '#7a1a0a', '#fff0d8'] }], ['claw', { n: 2, c: ['#c88a4a', '#5a3a1c', W] }], [['bullet', { n: 2, gap: 5, len: 16, w: 3 }], ['blast', { r: 7 }]]],
  aw: { c: ['#ffa07a', '#6a3a1c', W], add: [['spark', { n: 3 }]] }, crit: [['beam', { w: 5 }], ['blast', { r: 9 }]] });



S('kizaru', { c: ['#fff6a0', '#a88a2c', W], snd: 'laser', body: 'dash', hit: [['star', { n: 3, c: ['#fff6a0', '#c8a82c', W] }]], hits: [['kick', { r: 10, c: ['#fff6a0', '#a88a2c', W] }], ['beam', { w: 2.6 }], [['orb', { n: 3, gap: 4, r: 2.6 }], ['star', { n: 4 }]]],
  aw: { c: ['#ffffff', '#c8a82c', '#fff6a0'], add: [['cut', { a: -40, len: 28, w: 2, d: 0.05 }]] }, crit: [['drop', { g: 'star', n: 3, gs: 0.9 }], ['star', { n: 6 }]] });

S('sengoku', { c: ['#f2c84a', '#8a6a1c', '#fffbe0'], snd: 'holy', strike: 'Fist', body: 'still', hit: 'ring', hits: [['palm', { n: 2, r: 9 }], ['jab', { c: ['#f2c84a', '#8a6a1c', W] }], [['palm', { n: 3, r: 12 }], ['ring', { n: 2 }]]],
  aw: { c: ['#ffe27a', '#a8801c', W], add: [['shard', { n: 3 }]] }, crit: [['pulse', { n: 3, r: 9 }], ['shard', { n: 6 }]] });

S('kisame', { c: ['#8aa0b8', '#1c3a5a', '#d8f6ff'], snd: 'heavy', body: 'pull', hit: 'drop', hits: [['swing', { g: 'mar_same', gs: 1.1, r: 11 }], ['smash', { g: 'mar_same', gs: 1.1 }], [['bite', { r: 9, n: 5, c: ['#5ab4e8', '#1c4a7a', W] }], ['water', { w: 4.4, d: 0.05 }]]],
  aw: { c: ['#a8c4e0', '#16304a', W], add: [['bubble', { n: 3 }]] }, crit: [['bite', { r: 11, n: 6, c: ['#5ab4e8', '#1c4a7a', W] }], ['bubble', { n: 6 }]] });

S('attuma', { c: ['#e8dcc0', '#1a3a4a', '#7ad8e8'], snd: 'heavy', body: 'lean', hit: [['bubble', { n: 2 }], 'chip'], hits: [['wide', { r: 12, w: 4, a: -20 }], ['axe', { r: 11, a: 30 }], [['wide', { r: 13, a: 15, flip: 1 }], ['water', { w: 4, d: 0.05 }]]],
  aw: { c: ['#f4ecd8', '#0f2a3a', '#a8f0ff'], add: [['bubble', { n: 2 }]] }, crit: [['wave', { g: 'drop', n: 5 }], ['bubble', { n: 6 }]] });

S('blackmanta', { c: ['#ff4a4a', '#22222c', '#ffd0c8'], snd: 'laser', body: 'back', hit: 'spark', hits: [['whip', { g: 'mar_harp', amp: 3, w: 1.4, c: ['#8a8a9a', '#22222c', W] }], ['eyebeam', { w: 2.6 }], [['whip', { g: 'mar_harp', amp: -3, w: 1.4, c: ['#8a8a9a', '#22222c', W] }], ['eyebeam', { w: 3.4, d: 0.05 }]]],
  aw: { c: ['#ff7a6a', '#16161e', W], add: [['ring', { n: 1 }]] }, crit: [['eyebeam', { w: 5 }], ['blast', { r: 8 }]] });

S('captainhook', { c: ['#d8404a', '#5a1a2a', '#e0c8ff'], snd: 'blade', hit: 'slit', hits: [['swing', { g: 'hook', gs: 1, r: 10, c: ['#c9d2e4', '#5a1a2a', W] }], ['bullet', { muz: 3.5, c: ['#e0c8ff', '#7a4aa8', W] }], [['claw', { n: 1, r: 11, w: 3 }], ['smoke', { n: 4, c: ['#c8a8ff', '#5a3a8a', W] }]]],
  aw: { c: ['#ff5a5a', '#4a0f1a', '#fff0a0'], add: [['spark', { n: 2 }]] }, crit: [['bomb', { h: 9 }], ['blast', { r: 9, c: ['#c8a8ff', '#5a3a8a', W] }]] });

S('tsuyu', { c: ['#ff8aa8', '#2a5a3a', W], snd: 'whip', body: 'hop', hit: 'drop', hits: [['whip', { amp: 5, w: 2.6 }], ['front', { c: ['#4a9a5a', '#2a5a3a', W] }], [['whip', { amp: -6, w: 3 }], ['bubble', { n: 4 }]]],
  aw: { c: ['#ffa8c0', '#1f4a2a', '#d8f6ff'], add: [['bubble', { n: 2 }]] }, crit: [['whip', { amp: 8, w: 3.4 }], ['leaf', { n: 4, c: ['#7ac45a', '#2a5a3a', W] }]] });

S('reiner', { c: ['#f2e8c8', '#8a6a4a', W], snd: 'heavy', strike: 'Fist', body: 'dash', hit: [['chip', { n: 3 }]], hits: [['bash', { g: 'shield', gs: 0.9, rch: 4, c: ['#e8dcc0', '#8a7a5a', W] }], ['fist', { c: ['#f2d6b0', '#8a6a4a', W] }], [['bash', { g: 'shield', gs: 1.1, c: ['#e8dcc0', '#8a7a5a', W] }], ['crack', {}]]],
  aw: { c: ['#ffffff', '#6a5a3a', '#f2e8c8'], add: [['smoke', { n: 2, c: ['#f4f0e8', '#a89a7a', W] }]] }, crit: [['bash', { g: 'shield', gs: 1.2 }], ['crack', {}]] });

S('colossus', { c: ['#d8e0ec', '#5a6474', '#c8102e'], snd: 'coin', strike: 'Fist', hit: 'spark', hits: [['fist', { gs: 1.1, c: ['#d8e0ec', '#5a6474', W] }], ['smash', { g: 'fist', gs: 1, c: ['#d8e0ec', '#5a6474', W] }], [['throw', { g: 'ball', gs: 1, h: 10, c: ['#c8102e', '#f2c84a', W] }], ['pow', { n: 3 }]]],
  aw: { c: ['#f0f4fa', '#4a5464', '#c8102e'], add: [['shard', { n: 2 }]] }, crit: [['fist', { gs: 1.2 }], ['crack', {}]] });

S('hagrid', { c: ['#f08ab8', '#6a4a2c', '#ffe0f0'], snd: 'wood', strike: 'Fist', body: 'lean', hit: [['star', { n: 3, c: ['#ffb0d8', '#c8608a', W] }]], hits: [['swing', { g: 'umbrella', gs: 1.05, r: 11 }], ['orb', { r: 2.8, c: ['#ffb0d8', '#c8608a', W] }], [['smash', { g: 'umbrella', gs: 1.1 }], ['star', { n: 4 }]]],
  aw: { c: ['#ffa8d0', '#5a3a1c', W], add: [['coin', { n: 2 }]] }, crit: [['fist', { gs: 1.2, c: ['#e8b090', '#6a4a2c', W] }], ['coin', { n: 5 }]] });
})();




(function () { 'use strict'; var H = DS.HITFX; if (!H || !H.set) return; var S = H.set;
var GOLD = ['#ffe08a', '#a8742a', '#fffbe8'], POI = ['#9af07a', '#2f6a2a', '#eaffd8'], FIRE = ['#ffb048', '#b8402a', '#fff4c8'], ICE = ['#c8f0ff', '#2a5a8a', '#ffffff'];


S('zhaoyun', { c: ['#e4ecff', '#26407e', '#ffffff'], snd: 'blade', body: 'dash', hit: 'slit',
  hits: [['stab', { g: 'spear', len: 22, w: 3.4, glow: 1 }], ['stab', { a: -14, len: 20, w: 3.2, glow: 1 }], [['dash', { n: 3, over: 6 }], ['stab', { len: 26, w: 3.4, d: 0.05 }]]],
  aw: { c: ['#fff6d8', '#5a7ac8', '#ffffff'], add: [['ring', { n: 2, sp: 0.8 }]] }, crit: [['pow', { n: 4 }]] });

S('leonidas', { c: ['#e8c070', '#8a2a24', '#fff6d8'], snd: 'heavy', body: 'lean', hit: 'chip',
  hits: [['bash', { g: 'shield', gs: 0.85 }], ['stab', { g: 'spear', len: 18, a: 8 }], [['bash', { gs: 0.95, rch: 6 }], ['stab', { len: 22, d: 0.06 }]]],
  aw: { add: [['spark', { n: 3, c: ['#ffe0a0', '#a8202a', '#fff'] }]] }, crit: [['crack', { n: 4 }]] });

S('zhangfei', { c: ['#d0d0e0', '#2a2a36', '#ffffff'], snd: 'roar', body: 'pull', hit: 'crack',
  hits: [['whip', { g: 'spear', amp: 5, w: 2.4 }], ['pulse', { n: 2, r: 8 }], [['stab', { len: 24, w: 4 }], ['pulse', { n: 3, r: 9, d: 0.04 }]]],
  aw: { c: ['#f0e0c0', '#3a2a22', '#ffffff'], add: [['chip', { n: 3 }]] }, crit: [['pow', { n: 5 }]] });

S('xiangyu', { c: ['#ff8a6a', '#2a1a24', '#ffe0d0'], snd: 'heavy', body: 'low', hit: 'chip',
  hits: [['smash', { g: 'halberd', h: 12 }], ['wide', { r: 13, a: 10, w: 4.4 }], [['smash', { g: 'halberd', h: 14, gs: 1.1 }], ['crack', { n: 4 }]]],
  aw: { add: [['ember', { n: 3 }]] }, crit: [['crack', { n: 6 }]] });

S('achilles', { c: ['#ffe08a', '#a8282e', '#ffffff'], snd: 'blade', body: 'rapid', hit: 'spark',
  hits: [['flurry', { n: 3, len: 18 }], ['stab', { g: 'spear', a: -8, len: 20 }], [['flurry', { n: 5, len: 20 }], ['star', { n: 2 }]]],
  aw: { c: ['#fff0b0', '#c8282e', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['pow', { n: 4 }]] });

S('gwonyul', { c: ['#c8d0e8', '#2f4f8a', '#ffffff'], snd: 'wood', body: 'lean', hit: 'chip',
  hits: [['throw', { g: 'rock', gs: 0.9, h: 6 }], ['stab', { g: 'spear', len: 18, c: ['#dfe6f0', '#2f4f8a', '#fff'] }], [['drop', { g: 'rock', gs: 1, n: 2, gap: 6 }], ['chip', { n: 4 }]]],
  aw: { add: [['ring', { n: 2, c: ['#e0443c', '#7a1a1a', '#fff'] }]] }, crit: [['crack', { n: 4 }]] });


S('hector', { c: ['#f4f0e4', '#8a7a5a', '#ffffff'], snd: 'boom', body: 'pull', hit: 'crack',
  hits: [['axe', { g: 'halberd', r: 12 }], ['palm', { n: 2, r: 9 }], [['fist', { gs: 0.95, y: 3 }], ['crack', { n: 5 }], ['pulse', { n: 2, r: 10, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#b8a070', '#fff8e0'], add: [['shard', { n: 3 }]] }, crit: [['blast', { r: 11 }]] });

S('lancelot', { c: ['#a8b8e8', '#1a1d2e', '#ffffff'], snd: 'blade', body: 'dash', hit: 'slit',
  hits: [['nick', { a: -30, w: 3.4, glow: 1 }], ['stab', { g: 'spear', len: 24, w: 2.6 }], [['dash', { n: 2, over: 6 }], ['cut', { a: 20, len: 24 }]]],
  aw: { c: ['#e0e8ff', '#3a2a5a', '#ffffff'], add: [['smoke', { n: 2 }]] }, crit: [['slit', { n: 3 }]] });

S('spartacus', { c: ['#d8e8e0', '#3a6a4a', '#ffffff'], snd: 'blade', body: 'hop', hit: 'slit',
  hits: [['cross', { len: 22 }], ['slash', { a: 20, flip: 1 }], [['fist', { gs: 0.95, y: 3, c: ['#f0c8a0', '#8a5a3a', '#fff'] }], ['crack', { n: 4 }]]],
  aw: { add: [['ember', { n: 3, c: ['#ffd080', '#c84a2a', '#fff'] }]] }, crit: [['pow', { n: 4 }]] });

S('baram', { c: ['#c8f08a', '#315345', '#ffffff'], snd: 'wind', body: 'lean', hit: 'leaf',
  hits: [['gust', { r: 7 }], ['stab', { g: 'spear', len: 20, c: ['#e0f0d0', '#315345', '#fff'] }], [['cut', { a: 0, len: 28 }], ['leaf', { n: 5 }]]],
  aw: { c: ['#ffe890', '#3a6a3a', '#ffffff'], add: [['petal', { n: 2 }]] }, crit: [['leaf', { n: 6, sp: 1.2 }]] });

S('tanjiru', { c: ['#a8c8f0', '#3a4a6a', '#ffffff'], snd: 'roar', body: 'low', hit: 'slit',
  hits: [['claw', { n: 2, a: -20 }], ['cross', { len: 20, a: 30 }], [['dash', { n: 2, over: 8 }], ['claw', { n: 3, a: 10, d: 0.05 }]]],
  aw: { add: [['chip', { n: 3 }]] }, crit: [['pow', { n: 5 }]] });

S('rokki', { c: ['#9ae8a0', '#1f4a2a', '#f7c75b'], snd: 'mind', body: 'still', hit: 'shard',
  hits: [['knife', { n: 2, gap: 4 }], ['stab', { g: 'spear', len: 18, c: GOLD }], [['orb', { r: 3, n: 2 }], ['knife', { n: 2, d: 0.05 }]]],
  aw: { c: ['#c8ffb0', '#2a5a2a', '#ffe08a'], add: [['smoke', { n: 2 }]] }, crit: [['shard', { n: 5 }]] });

S('akua', { c: ['#ffb05a', '#2f7a5a', '#ffffff'], snd: 'water', body: 'lean', hit: 'drop',
  hits: [['stab', { g: 'trident', len: 22 }], ['water', { w: 4 }], [['stab', { g: 'trident', len: 26 }], ['bubble', { n: 4 }]]],
  aw: { c: ['#ffd070', '#2f8a6a', '#ffffff'], add: [['bubble', { n: 2 }]] }, crit: [['drop', { n: 6 }]] });

S('mbaku', { c: ['#d8b080', '#3a2d26', '#fff4e0'], snd: 'wood', body: 'pull', hit: 'chip',
  hits: [['swing', { g: 'staff', r: 10 }], ['smash', { g: 'staff', h: 12 }], [['stomp', {}], ['pulse', { n: 2, r: 8 }]]],
  aw: { add: [['snow', { n: 2 }]] }, crit: [['crack', { n: 4 }]] });

S('shuri', { c: ['#a8d8ff', '#3a2a5a', '#ffffff'], snd: 'laser', body: 'back', hit: 'flash',
  hits: [['beam', { w: 3 }], ['palm', { n: 2, r: 8 }], [['blast', { r: 8, y: 3 }], ['flash', { n: 3 }]]],
  aw: { c: ['#d0b8ff', '#22222c', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['ring', { n: 3 }]] });

S('gambit', { c: ['#ff8ad0', '#6a1a4a', '#ffffff'], snd: 'paper', body: 'back', hit: 'card',
  hits: [['card', { n: 2, gap: 4 }], ['swing', { g: 'staff', r: 10, c: ['#c8a070', '#4a2a1a', '#fff'] }], [['card', { n: 3 }], ['blast', { r: 7, y: 3, d: 0.06 }]]],
  aw: { add: [['ember', { n: 2, c: ['#ff8ad0', '#6a1a4a', '#fff'] }]] }, crit: [['blast', { r: 10 }]] });

S('kaido', { c: ['#c8a8ff', '#3a2a5a', '#ffe86a'], snd: 'heavy', body: 'pull', hit: 'flash',
  hits: [['swing', { g: 'club', r: 12 }], ['zap', { n: 2 }], [['smash', { g: 'club', h: 14, gs: 1.1 }], ['flash', { n: 3 }]]],
  aw: { c: ['#ffb048', '#5a2a3a', '#ffe86a'], add: [['flame', { n: 2 }]] }, crit: [['crack', { n: 5 }]] });

S('sabo', { c: FIRE, snd: 'fire', strike: 'Fist', body: 'lean', hit: 'ember',
  hits: [['claw', { n: 3, a: -10 }], ['fire', { gs: 1 }], [['fist', { gs: 1.1 }], ['flame', { n: 4 }]]],
  aw: { c: ['#ffd060', '#2f4fa8', '#fff8d8'], add: [['flame', { n: 2 }]] }, crit: [['blast', { r: 10 }]] });

S('stark', { c: ['#ff9a7a', '#5a1a1a', '#ffffff'], snd: 'heavy', body: 'low', hit: 'chip',
  hits: [['axe', { g: 'axe', r: 11 }], ['rise', { r: 11, w: 4 }], [['smash', { g: 'axe', h: 13 }], ['crack', { n: 4 }]]],
  aw: { c: ['#ffc070', '#7a2a1a', '#ffffff'], add: [['spark', { n: 3 }]] }, crit: [['pow', { n: 5 }]] });

S('byakuya', { c: ['#ffc8e0', '#22222c', '#ffffff'], snd: 'blade', body: 'still', hit: 'petal',
  hits: [['swarm', { g: 'petal', n: 5, gs: 0.8 }], ['cut', { a: -20, len: 24 }], [['swarm', { g: 'petal', n: 7, gs: 0.9 }], ['petal', { n: 5 }]]],
  aw: { add: [['slit', { n: 2 }]] }, crit: [['petal', { n: 8, sp: 1.2 }]] });

S('edward', { c: ['#ff8a6a', '#22222c', '#f7e08a'], snd: 'heavy', strike: 'Fist', body: 'lean', hit: 'chip',
  hits: [['jab', { c: ['#dfe6f0', '#5a6478', '#fff'] }], ['spike', { n: 2, g: 'thorn', c: ['#c8b8a0', '#5a4a3a', '#fff'] }], [['spike', { n: 4, g: 'thorn', c: ['#c8b8a0', '#5a4a3a', '#fff'] }], ['flash', { n: 3, c: ['#a8e0ff', '#2a5a8a', '#fff'] }]]],
  aw: { add: [['flash', { n: 2, c: ['#a8e0ff', '#2a5a8a', '#fff'] }]] }, crit: [['chip', { n: 6 }]] });

S('erwin', { c: ['#e8f0d0', '#4a6b52', '#ffffff'], snd: 'blade', body: 'dash', hit: ['slit', ['feather', { n: 2, c: ['#f4f0e8', '#4a6b52', '#fff'] }]],
  hits: [['slash', { a: -30 }], ['slash', { a: 30, flip: 1 }], [['dash', { n: 2, over: 6 }], ['cross', { len: 22, d: 0.05 }]]],
  aw: { c: ['#fff0c8', '#4a6b52', '#ffffff'], add: [['feather', { n: 2 }]] }, crit: [['slit', { n: 3 }]] });

S('jinwoo', { c: ['#b08aff', '#14141f', '#ffffff'], snd: 'dark', body: 'dash', hit: [['smoke', { n: 2, gs: 0.8 }]],
  hits: [['nick', { a: -40 }], ['knife', { n: 2, gap: 3, c: ['#d0b8ff', '#22183a', '#fff'] }], [['dash', { n: 3 }], ['cross', { len: 20, d: 0.05 }]]],
  aw: { c: ['#d0b8ff', '#22183a', '#ffffff'], add: [['smoke', { n: 3, c: ['#7a5ad8', '#14141f', '#fff'] }]] }, crit: [['shard', { n: 4 }]] });

S('bam', { c: ['#e8f0ff', '#2a2a3a', '#8ac8ff'], snd: 'mind', body: 'lean', hit: 'shard',
  hits: [['stab', { len: 24, w: 1.6, glow: 1 }], ['pulse', { n: 2, r: 7 }], [['beam', { w: 3 }], ['shard', { n: 3 }]]],
  aw: { c: ['#a8e0ff', '#1a1a2a', '#ffffff'], add: [['petal', { n: 2, c: ['#8ac8ff', '#2a4a8a', '#fff'] }]] }, crit: [['shard', { n: 4 }]] });

S('hyunsu', { c: ['#c8a8ff', '#22222c', '#ffffff'], snd: 'roar', body: 'lean', hit: 'slit',
  hits: [['claw', { n: 3, a: 20, r: 10 }], ['wide', { r: 12, a: -10 }], [['spin', { r: 13 }], ['feather', { n: 3, c: ['#3a3a48', '#14141f', '#c8a8ff'] }]]],
  aw: { add: [['smoke', { n: 2 }]] }, crit: [['slit', { n: 3 }]] });

S('robin', { c: ['#ffd84a', '#c8322c', '#ffffff'], snd: 'wood', body: 'hop', hit: 'pow',
  hits: [['stab', { g: 'staff', len: 20 }], ['kick', {}], [['swing', { g: 'staff', r: 11 }], ['pow', { n: 3 }]]],
  aw: { add: [['star', { n: 2 }]] }, crit: [['pow', { n: 5 }]] });

S('mando', { c: ['#dfe6f0', '#5a6478', '#ffffff'], snd: 'coin', body: 'lean', hit: 'spark',
  hits: [['swing', { g: 'spear', r: 11 }], ['bullet', { n: 1 }], [['smash', { g: 'spear', h: 12 }], ['spark', { n: 4 }]]],
  aw: { add: [['ring', { n: 2, c: ['#c8d0e0', '#5a6478', '#fff'] }]] }, crit: [['spark', { n: 6 }]] });

S('frodo', { c: ['#a8d8ff', '#3f6a3a', '#ffffff'], snd: 'blade', body: 'lean', hit: 'star',
  hits: [['nick', { a: -20, glow: 1 }], ['stab', { g: 'sword', len: 16 }], [['cut', { a: -40, glow: 1 }], ['star', { n: 2 }]]],
  aw: { c: ['#d8f0ff', '#3f6a3a', '#fff8c8'], add: [['ring', { n: 2, c: GOLD }]] }, crit: [['star', { n: 4 }]] });


S('okoye', { c: ['#ff8a6a', '#6e1a1e', '#f7e08a'], snd: 'blade', body: 'dash', hit: 'spark',
  hits: [['stab', { g: 'spear', len: 24, w: 2.8 }], ['rise', { r: 11 }], [['stab', { g: 'spear', len: 26 }], ['ring', { n: 2, c: GOLD }]]],
  aw: { add: [['shard', { n: 2, c: ['#b8a8ff', '#4a3a8a', '#fff'] }]] }, crit: [['spark', { n: 5, c: GOLD }]] });

S('oberyn', { c: ['#f0d060', '#7a4a1a', '#ffffff'], snd: 'blade', body: 'spin', hit: ['slit', ['bubble', { n: 2, c: POI }]],
  hits: [['spin', { r: 11, n: 2 }], ['stab', { g: 'spear', len: 22, c: POI }], [['flurry', { n: 3, c: POI }], ['bubble', { n: 3, c: POI }]]],
  aw: { add: [['bubble', { n: 2, c: POI }]] }, crit: [['bubble', { n: 5, c: POI }]] });

S('katakuri', { c: ['#f4f0e8', '#a8323a', '#ffffff'], snd: 'rubber', strike: 'Fist', body: 'still', hit: 'smoke',
  hits: [['fist', { gs: 1.1 }], ['stab', { g: 'trident', len: 22, c: ['#c8c8d8', '#3a3a48', '#fff'] }], [['drop', { g: 'fist', gs: 1, n: 2, gap: 6 }], ['smoke', { n: 3 }]]],
  aw: { add: [['ring', { n: 2, c: ['#ff5a5a', '#7a1a1a', '#fff'] }]] }, crit: [['smoke', { n: 5 }]] });

S('maul', { c: ['#ff5a4a', '#5a1010', '#ffe0d8'], snd: 'laser', body: 'spin', hit: 'slit',
  hits: [['spin', { r: 12, n: 2, w: 2.6 }], ['cut', { a: 30, glow: 1 }], [['cross', { len: 24, glow: 1 }], ['spin', { r: 14, d: 0.05 }]]],
  aw: { c: ['#ff7a6a', '#3a0808', '#ffffff'], add: [['ember', { n: 2 }]] }, crit: [['slit', { n: 4 }]] });

S('renji', { c: ['#e8e8f0', '#c8322c', '#ffffff'], snd: 'chain', body: 'pull', hit: 'slit',
  hits: [['whip', { g: 'sword', amp: 6, w: 2.2 }], ['cut', { a: -20, len: 24 }], [['chain', { g: 'skull', gs: 0.75, y: 3 }], ['bone', { n: 3 }]]],
  aw: { c: ['#f0e4c8', '#c8322c', '#ffffff'], add: [['bone', { n: 2 }]] }, crit: [['bone', { n: 5 }]] });

S('orm', { c: ['#8ae0f8', '#1e3a6a', '#ffffff'], snd: 'water', body: 'lean', hit: 'drop',
  hits: [['swing', { g: 'trident', r: 11 }], ['water', { w: 3.6, amp: 3 }], [['pillar', { h: 22, w: 6 }], ['bubble', { n: 3 }]]],
  aw: { c: ['#c8f0ff', '#2a4a8a', '#ffffff'], add: [['drop', { n: 2 }]] }, crit: [['drop', { n: 6 }]] });

S('endorsi', { c: ['#a8d8ff', '#4a3a8a', '#ffffff'], snd: 'wind', strike: 'Fist', body: 'dash', hit: 'star',
  hits: [['front', {}], ['kick', {}], [['dash', { n: 3, over: 6 }], ['star', { n: 3 }]]],
  aw: { c: ['#c8f0ff', '#7a5ab8', '#ffffff'], add: [['ring', { n: 2 }]] }, crit: [['star', { n: 5 }]] });

S('saturn', { c: ['#d8c8ff', '#3a1e5a', '#ffffff'], snd: 'mind', body: 'still', hit: 'shard',
  hits: [['scythe', { g: 'scythe', r: 11 }], ['pulse', { n: 2, r: 8 }], [['scythe', { g: 'scythe', r: 13, flip: 1 }], ['ring', { n: 2, sp: 0.8 }]]],
  aw: { c: ['#e8d8ff', '#4a2a7a', '#ffffff'], add: [['feather', { n: 2, c: ['#e8d8ff', '#6a4a9a', '#fff'] }]] }, crit: [['shard', { n: 4 }]] });

S('polnareff', { c: ['#e8ecf8', '#5a6078', '#c8b8f0'], snd: 'blade', body: 'rapid', hit: 'spark',
  hits: [['flurry', { n: 4, len: 20, w: 1.6 }], ['stab', { g: 'sword', len: 22, w: 1.6 }], [['rush', { g: 'sword', n: 5, gs: 0.8 }], ['star', { n: 3 }]]],
  aw: { add: [['shard', { n: 2 }]] }, crit: [['star', { n: 5 }]] });

S('nightking', { c: ICE, snd: 'ice', body: 'still', hit: 'frost',
  hits: [['stab', { g: 'spear', len: 22, c: ['#e0f8ff', '#3a5a7a', '#fff'] }], ['ice', {}], [['spike', { g: 'shard', n: 3 }], ['frost', { n: 4 }]]],
  aw: { c: ['#e0f8ff', '#1e2a40', '#5ac8ff'], add: [['snow', { n: 2 }]] }, crit: [['frost', { n: 6 }]] });
})();




(function () { 'use strict'; var S = DS.HITFX && DS.HITFX.set; if (!S) return;
var W = '#ffffff';


S('genghis', { c: ['#cfe0f0', '#3a5a8a', W], snd: 'wind', body: 'back', hit: [['feather', { n: 2 }]],
  hits: [['arrow', { n: 2, gap: 3 }], [['gust', { r: 6 }], ['arrow', { n: 2, gap: 3, d: 0.04, y: -3 }]], [['arrow', { n: 3, gap: 3 }], ['gust', { r: 7, d: 0.05 }]]],
  aw: { c: ['#a8d0ff', '#2a4a8a', W], add: [['gust', { r: 5, d: 0.04 }]] }, crit: [['ring', {}], ['feather', { n: 4 }]] });

S('robinhood', { c: ['#a8e080', '#2f6a2a', W], body: 'back', hit: [['leaf', { n: 2 }]],
  hits: [['arrow', { len: 12, wood: '#8a5a2a' }], [['arrow', { len: 12, wood: '#8a5a2a', g: 'leaf', gs: 0.6, y: -3 }], ['leaf', { n: 2, d: 0.05 }]], [['arrow', { len: 14, w: 2 }], ['arrow', { len: 8, d: 0.06, y: -5 }]]],
  aw: { c: ['#d8f0a0', '#3a7a2a', W], add: [['leaf', { n: 2, d: 0.05 }]] }, crit: [['coin', { n: 3 }]] });

S('jangyeongsil', { c: ['#ffb070', '#c84a2a', '#fff0d0'], snd: 'fire', body: 'back', hit: [['ember', { n: 3 }]],
  hits: [['throw', { g: 'rocket', gs: 0.7, h: 4, tr: 1 }], ['throw', { g: 'rocket', gs: 0.7, h: 8, n: 2, gap: 3, tr: 1 }], [['drop', { g: 'rocket', gs: 0.7, n: 3, gap: 5, h: 24 }], ['ember', { n: 4, d: 0.1 }]]],
  aw: { c: ['#ffd890', '#e06a2a', W], add: [['smoke', { d: 0.1 }]] }, crit: [['blast', { r: 9 }]] });

S('jumong', { c: ['#fff0c0', '#b8862a', W], body: 'back', hit: [['shard', { n: 2 }]],
  hits: [['arrow', { len: 16, w: 2 }], ['arrow', { len: 16, w: 2, y: -3 }], [['dash', { n: 1, over: 14, w: 2 }], ['arrow', { len: 20, d: 0.03 }]]],
  aw: { c: ['#ffe070', '#c08a1a', W], add: [['star', { n: 2 }]] }, crit: [['ring', {}], ['star', { n: 3 }]] });

S('choemuseon', { c: ['#ff9a4a', '#8a3a1a', '#ffe0a0'], snd: 'boom', body: 'back', hit: [['smoke', {}], ['ember', { n: 2 }]],
  hits: [['bomb', { h: 8 }], ['throw', { g: 'flame', gs: 0.8, h: 6 }], [['bomb', { h: 14, n: 2, gap: 4 }], ['blast', { r: 9, d: 0.12 }]]],
  aw: { c: ['#ffc060', '#a84a1a', W], add: [['ember', { n: 2, d: 0.08 }]] }, crit: [['crack', {}]] });

S('yangmanchun', { c: ['#ffc8a0', '#a8322c', W], body: 'still', hit: [['chip', { n: 3 }]],
  hits: [['arrow', { len: 11, w: 1.8, wood: '#5a3a2a' }], ['arrow', { len: 11, w: 1.8, wood: '#5a3a2a', flip: 1 }], [['drop', { g: 'rock', gs: 0.8, h: 24 }], ['chip', { n: 4, d: 0.08 }]]],
  aw: { c: ['#ffe0b0', '#c84a2a', W], add: [['chip', { n: 2, d: 0.06 }]] }, crit: [['ring', {}], ['pow', {}]] });


S('legolas', { c: ['#e0f4d8', '#4a7a5a', W], body: 'rapid', hit: [['leaf', { n: 2, c: ['#c8f0a0', '#4a7a3a', W] }]],
  hits: [['arrow', { n: 2, gap: 2, len: 9 }], ['arrow', { n: 3, gap: 2, len: 9 }], [['cross', { len: 16, w: 2, c: ['#e8f0f0', '#4a6a6a', W] }], ['arrow', { n: 3, gap: 2, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#6a9a7a', '#e8fff0'], add: [['shard', { n: 2 }]] }, crit: [['ring', {}], ['leaf', { n: 4 }]] });

S('link', { c: ['#9adcff', '#2a6a9a', W], body: 'back', hit: [['cube', { n: 3 }]],
  hits: [['arrow', { g: 'shard', gs: 0.6 }], ['arrow', { len: 12, y: -3 }], [['arrow', { len: 14 }], ['ring', { d: 0.06 }]]],
  aw: { c: ['#c8f4ff', '#3a8a6a', W], add: [['cube', { n: 2, d: 0.06 }]] }, crit: [['cube', { n: 5, sp: 1.2 }]] });

S('nol', { c: ['#ff8a5a', '#a83a2a', '#ffe0b0'], snd: 'fire', body: 'back', hit: [['flame', { n: 2 }]],
  hits: [['arrow', { g: 'flame', gs: 0.7 }], ['arrow', { g: 'flame', gs: 0.7, flip: 1, y: -2 }], [['fire', {}], ['ember', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffb070', '#c8402a', W], add: [['ember', { n: 2, d: 0.06 }]] }, crit: [['blast', { r: 8 }]] });

S('youngi', { c: ['#ffd8a8', '#e8862a', W], snd: 'mind', body: 'still', hit: [['flash', { n: 2 }]],
  hits: [['eyebeam', { w: 1.8 }], ['pulse', { n: 2, r: 6 }], [['eyebeam', { w: 3 }], ['ring', { d: 0.05 }]]],
  aw: { c: ['#ffe8c0', '#d8424a', W], add: [['petal', { n: 2 }]] }, crit: [['pulse', { n: 3, r: 9 }]] });

S('klintu', { c: ['#c8a8f0', '#4a2a78', W], body: 'back', hit: 'spark',
  hits: [['arrow', { len: 11 }], ['arrow', { n: 2, gap: 3 }], [['arrow', { len: 12, g: 'bomb', gs: 0.5 }], ['blast', { r: 7, d: 0.06 }]]],
  aw: { c: ['#ffb070', '#7a2a58', W], add: [['ember', { n: 2, d: 0.06 }]] }, crit: [['ring', {}], ['spark', { n: 6 }]] });

S('kate', { c: ['#e0b0ff', '#6a2a98', W], body: 'hop', hit: [['star', { n: 2 }]],
  hits: [['arrow', { len: 9, w: 1.4 }], ['arrow', { len: 9, w: 1.4, y: -4, g: 'star', gs: 0.6 }], [['arrow', { n: 3, gap: 3, len: 9 }], ['spark', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffd0f0', '#8a3aa8', W], add: [['star', { n: 2 }]] }, crit: [['heart', { n: 3 }]] });

S('cyclops', { c: ['#ff6a5a', '#8a1a2a', '#ffd0c0'], snd: 'laser', body: 'still', hit: 'pow',
  hits: [['beam', { w: 4 }], ['eyebeam', { w: 2 }], [['beam', { w: 6 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#ff9a6a', '#a8202a', W], add: [['pow', { d: 0.05 }]] }, crit: [['blast', { r: 8 }]] });

S('odysseus', { c: ['#a8f0a0', '#3a6a3a', W], body: 'back', hit: [['smoke', {}]],
  hits: [['orb', { r: 2.6, h: 10 }], ['cut', { a: -30, len: 18, c: ['#d8e0e8', '#5a6a7a', W] }], [['pillar', { h: 22, w: 5 }], ['smoke', { d: 0.06 }]]],
  aw: { c: ['#f0d080', '#8a6a2a', W], add: [['spark', { n: 2 }]] }, crit: [['ring', {}], ['smoke', { n: 3 }]] });

S('williamtell', { c: ['#e8f4ff', '#4a7ac8', W], snd: 'holy', body: 'still', hit: [['shard', { n: 3 }]],
  hits: [['beam', { w: 1.8 }], ['thread', { n: 3, fan: 6 }], [['beam', { w: 3, n: 3, gap: 3 }], ['shard', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#6a90e0', '#dfefff'], add: [['star', { n: 2 }]] }, crit: [['ring', {}], ['star', { n: 4 }]] });


S('gonan', { c: ['#c8d8ff', '#2a3a8a', W], snd: 'pop', body: 'back', hit: [['star', { n: 2 }]],
  hits: [['knife', { gs: 0.7, h: 2 }], ['knife', { gs: 0.7, h: 2, flip: 1 }], [['throw', { g: 'ball', gs: 0.9, h: 4, spin: 1 }], ['pow', { d: 0.1 }]]],
  aw: { c: ['#ffe080', '#2a3a8a', W], add: [['pow', { d: 0.08 }]] }, crit: [['ring', {}], ['star', { n: 4 }]] });

S('yelena', { c: ['#ffe070', '#3a3a48', W], snd: 'zap', body: 'back', hit: [['flash', { n: 2 }]],
  hits: [['zap', { w: 1.4, jit: 3 }], ['knife', { gs: 0.7 }], [['zap', { w: 2, n: 2 }], ['flash', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff0a0', '#5a3a6a', W], add: [['spark', { n: 2 }]] }, crit: [['zap', { w: 2.4, n: 3 }]] });

S('usopp', { c: ['#c8f080', '#5a8a2a', W], snd: 'pop', body: 'back', hit: [['leaf', { n: 2, c: ['#a8e070', '#4a7a2a', W] }]],
  hits: [['throw', { g: 'star', gs: 0.6, h: 3 }], ['throw', { g: 'leaf', gs: 0.7, h: 5 }], [['throw', { g: 'bomb', gs: 0.7, h: 8 }], ['smoke', { d: 0.12 }]]],
  aw: { c: ['#ffb060', '#a8502a', W], add: [['ember', { n: 2, d: 0.08 }]] }, crit: [['blast', { r: 8 }]] });

S('krillin', { c: ['#ffe8a0', '#e8862a', W], snd: 'saw', body: 'back', hit: 'slit',
  hits: [['disc', { gs: 0.8, h: 4 }], ['orb', { r: 2.6 }], [['disc', { gs: 1, h: -6 }], ['slit', { d: 0.08 }]]],
  aw: { c: ['#fff4c0', '#f0a040', W], add: [['slit', { d: 0.06 }]] }, crit: [['saw', { gs: 0.8 }]] });

S('fern', { c: ['#d0b0ff', '#5a3a9a', W], snd: 'laser', body: 'rapid', hit: [['shard', { n: 2, c: ['#e8d8ff', '#5a3a9a', W] }]],
  hits: [['orb', { r: 2.2, n: 2, gap: 2 }], ['beam', { w: 1.6, n: 2, gap: 3 }], [['orb', { r: 2.6, n: 4, gap: 2 }], ['shard', { n: 3 }]]],
  aw: { c: ['#ffb0d0', '#8a3a7a', W], add: [['star', { n: 1 }]] }, crit: [['ring', {}], ['shard', { n: 5 }]] });

S('nobara', { c: ['#ffb07a', '#a84a2a', W], snd: 'coin', body: 'lean', hit: 'spark',
  hits: [['knife', { n: 3, gap: 3, gs: 0.45 }], ['smash', { g: 'hammer', gs: 0.8, h: 10 }], [['knife', { n: 2, gs: 0.5 }], ['blast', { r: 7, d: 0.08 }]]],
  aw: { c: ['#ff8a8a', '#5a1a3a', '#ffe0e0'], add: [['flash', { n: 2 }]] }, crit: [['crack', {}], ['blast', { r: 8 }]] });

S('aki', { c: ['#ffd090', '#c86a2a', W], snd: 'roar', body: 'lean', hit: 'slit',
  hits: [['bite', { r: 7, dur: 0.12 }], ['cut', { a: -30, len: 22, c: ['#dce4f0', '#3a3a4a', W] }], [['bite', { r: 8, n: 6, dur: 0.12 }], ['slit', { d: 0.05 }]]],
  aw: { c: ['#ffe8c0', '#3a3a5a', W], add: [['smoke', { d: 0.06 }]] }, crit: [['claw', { n: 3 }]] });

S('inumaki', { c: ['#e8ecff', '#5a5a98', W], snd: 'mind', body: 'still', hit: [['flash', { n: 2, c: ['#e8ecff', '#5a5a98', W] }]],
  hits: [['pulse', { n: 2, r: 6 }], ['pulse', { n: 3, r: 7 }], [['pulse', { n: 4, r: 8, w: 2 }], ['crack', { d: 0.06 }]]],
  aw: { c: ['#ffe0f0', '#8a4a8a', W], add: [['ring', { d: 0.05 }]] }, crit: [['grip', { r: 9 }]] });

S('khun', { c: ['#a8e8ff', '#2a5ab0', W], snd: 'zap', body: 'back', hit: [['flash', { n: 2 }]],
  hits: [['throw', { g: 'cube', gs: 0.7, h: 10 }], ['beam', { w: 2, c: ['#e0f8ff', '#2a5ab0', W] }], [['drop', { g: 'cube', gs: 0.8, h: 22 }], ['zap', { d: 0.08, w: 1.4 }]]],
  aw: { c: ['#d0f4ff', '#3a6ad0', W], add: [['cube', { n: 2 }]] }, crit: [['cube', { n: 4 }]] });

S('huidong', { c: ['#fff0a0', '#e8862a', W], snd: 'pop', body: 'hop', hit: [['star', { n: 2, c: ['#ffe060', '#e8862a', W] }]],
  hits: [['throw', { g: 'potion', gs: 0.7, h: 8 }], ['throw', { g: 'candy', gs: 0.7, h: 6 }], [['bite', { r: 6, dur: 0.12 }], ['pow', { d: 0.05 }]]],
  aw: { c: ['#ffd0e0', '#e8604a', W], add: [['drop', { n: 2 }]] }, crit: [['bite', { r: 7, n: 8, dur: 0.12 }]] });

S('goni', { c: ['#ff7a6a', '#22222c', W], snd: 'paper', body: 'back', hit: [['card', { n: 2 }]],
  hits: [['card', {}], ['card', { n: 2, gap: 3 }], [['card', { n: 3, gap: 3, spin: 1 }], ['slit', { d: 0.06 }]]],
  aw: { c: ['#ffe080', '#22222c', W], add: [['card', { n: 1 }]] }, crit: [['card', { n: 5, sp: 1.2 }]] });

S('judy', { c: ['#ffb060', '#2f4fa8', W], snd: 'pop', body: 'hop', hit: 'pow',
  hits: [['throw', { g: 'carrot', gs: 0.8, h: 4 }], ['front', { g: 'foot', gs: 0.8, c: ['#c8c8d0', '#5a5a68', W] }], [['throw', { g: 'carrot', gs: 0.9, h: 2 }], ['pulse', { n: 2, d: 0.06 }]]],
  aw: { c: ['#ffd090', '#3a6ad0', W], add: [['star', { n: 2 }]] }, crit: [['ring', {}], ['star', { n: 3 }]] });

S('catwoman', { c: ['#d8d0f0', '#2a2238', W], snd: 'whip', body: 'low', hit: 'slit',
  hits: [['whip', { amp: 6 }], ['claw', { n: 3 }], [['whip', { amp: -8 }], ['coin', { n: 2, d: 0.06 }]]],
  aw: { c: ['#b8f0ff', '#2a2238', W], add: [['shard', { n: 2 }]] }, crit: [['claw', { n: 4 }], ['coin', { n: 3 }]] });

S('nick', { c: ['#ffb0a0', '#3f8a4a', W], snd: 'ice', body: 'back', hit: [['frost', { n: 2 }]],
  hits: [['ice', { gs: 0.7 }], ['throw', { g: 'candy', gs: 0.7, h: 4, c: ['#ff6a5a', '#a8302a', W] }], [['ice', { n: 2 }], ['coin', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ffd0b0', '#2a5a3a', W], add: [['coin', { n: 1 }]] }, crit: [['frost', { n: 5 }]] });


S('hansolo', { c: ['#ff6a5a', '#a8202a', '#ffd0c8'], snd: 'laser', body: 'back', hit: 'spark',
  hits: [['bullet', { muz: 1.2 }], ['fist', { c: ['#eac6a4', '#6a4a30', W] }], [['bullet', { n: 3, dur: 0.2 }], ['smoke', { d: 0.08 }]]],
  aw: { c: ['#ff9a7a', '#7a1a2a', W], add: [['smoke', { d: 0.1 }]] }, crit: [['ring', {}], ['spark', { n: 6 }]] });

S('sasha', { c: ['#e0c080', '#3e6a3a', W], body: 'back', hit: [['feather', { n: 2, c: ['#e8e0cc', '#6a5a3a', W] }]],
  hits: [['arrow', { n: 2, gap: 3, wood: '#9a6a3a' }], ['knife', { gs: 0.6, h: 2, c: ['#d8dce4', '#4a5a6a', W] }], [['arrow', { n: 3, gap: 3, wood: '#9a6a3a' }], ['leaf', { n: 3, d: 0.06 }]]],
  aw: { c: ['#f0d090', '#2e5a2a', W], add: [['leaf', { n: 2 }]] }, crit: [['bite', { r: 6, dur: 0.1 }], ['leaf', { n: 3 }]] });

S('quill', { c: ['#7ad0ff', '#a8342a', W], snd: 'laser', body: 'float', hit: 'spark',
  hits: [['bullet', { n: 2, muz: 0.8 }], ['note', {}], [['bullet', { n: 4 }], ['note', { n: 2, d: 0.05 }]]],
  aw: { c: ['#a8e8ff', '#c84a3a', W], add: [['note', { n: 1, d: 0.05 }]] }, crit: [['star', { n: 4 }]] });

S('rocket', { c: ['#ffa040', '#3a3a48', '#fff0c0'], snd: 'boom', body: 'back', hit: [['smoke', {}]],
  hits: [['bullet', { w: 2.6, muz: 1.4 }], ['bomb', { h: 10 }], [['beam', { w: 5 }], ['blast', { r: 10, d: 0.06 }]]],
  aw: { c: ['#7ad0ff', '#3a3a48', W], add: [['spark', { n: 2 }]] }, crit: [['blast', { r: 11 }]] });

S('greenarrow', { c: ['#9aff7a', '#1e4a26', W], body: 'back', hit: 'spark',
  hits: [['arrow', { len: 11, wood: '#5a4028' }], ['arrow', { g: 'web', gs: 0.7 }], [['arrow', { g: 'fist', gs: 0.8 }], ['pow', { d: 0.06 }]]],
  aw: { c: ['#c8ffb0', '#1e4a26', W], add: [['leaf', { n: 2 }]] }, crit: [['web', { gs: 0.9 }]] });

S('akai', { c: ['#e0e8ff', '#4a5a7a', W], snd: 'gun', body: 'still', hit: [['shard', { n: 2, c: ['#e0e8ff', '#4a5a7a', W] }]],
  hits: [['bullet', { len: 16, w: 1.4, muz: 0.6 }], ['bullet', { len: 16, w: 1.4, muz: 0.6, y: -2 }], [['dash', { n: 1, over: 20, w: 1.6 }], ['ring', { d: 0.04 }]]],
  aw: { c: ['#ffffff', '#8a9ab8', '#dfe8ff'], add: [['star', { n: 1, d: 0.05 }]] }, crit: [['ring', {}], ['shard', { n: 4 }]] });

S('kamo', { c: ['#e83a3a', '#5a0a10', '#ffb0b0'], snd: 'water', body: 'still', hit: [['drop', { n: 3, c: ['#e83a3a', '#5a0a10', '#ffb0b0'] }]],
  hits: [['orb', { r: 2.2 }], ['arrow', { len: 12, wood: '#c8202a' }], [['beam', { w: 2.4 }], ['drop', { n: 3, d: 0.05, c: ['#e83a3a', '#5a0a10', '#ffb0b0'] }]]],
  aw: { c: ['#ff5a5a', '#5a0a10', W], add: [['spark', { n: 3, c: ['#ff5a5a', '#5a0a10', '#ffb0b0'] }]] }, crit: [['ring', {}], ['drop', { n: 5, c: ['#e83a3a', '#5a0a10', '#ffb0b0'] }]] });

S('haewonmaek', { c: ['#e84a4a', '#3a2a5a', '#ffd0d0'], snd: 'dark', body: 'lean', hit: [['page', { n: 2 }]],
  hits: [['whip', { amp: 5, w: 1.6 }], ['page', {}], [['bind', { n: 3 }], ['pulse', { d: 0.06, c: ['#b8a0ff', '#4a3a8a', W] }]]],
  aw: { c: ['#ff6a6a', '#5a3a9a', W], add: [['pulse', { n: 1, c: ['#b8a0ff', '#4a3a8a', W] }]] }, crit: [['grip', { r: 9, c: ['#b8a0ff', '#4a3a8a', W] }]] });

S('tenten', { c: ['#e8e8f0', '#b8607a', W], snd: 'blade', body: 'hop', hit: 'spark',
  hits: [['throw', { g: 'kunai', gs: 0.8 }], ['shuriken', { n: 2 }], [['drop', { g: 'sword', gs: 0.8, n: 3, gap: 5 }], ['spark', { n: 4, d: 0.1 }]]],
  aw: { c: ['#f0e4b0', '#c84a3a', W], add: [['ember', { n: 2, d: 0.1 }]] }, crit: [['drop', { g: 'kunai', gs: 0.7, n: 4, gap: 4 }]] });
})();




(function () { 'use strict'; var H = DS.HITFX; if (!H || !H.set) return; var S = H.set;

S('sunwukong', { c: ['#f7c75b', '#b8322c', '#fff6c8'], snd: 'wood', strike: 'Fist', body: 'spin', hit: 'pow', hits: [['swing', { g: 'staff', gs: 1, r: 11, a: -20 }], ['stab', { g: 'staff', len: 22 }], [['spin', { r: 13, w: 3 }], ['smoke', { n: 3, c: '#fff6e0' }]]], aw: { c: ['#ffe680', '#d83a2a', '#ffffff'], add: [['star', { n: 3 }]] }, crit: [['swing', { g: 'staff', gs: 1.15, r: 13, a: 30 }], 'ring'] });

S('seosan', { c: ['#d8b860', '#4a3a1a', '#fffbe8'], snd: 'holy', strike: 'Fist', body: 'still', hit: [['leaf', { n: 3 }]], hits: [['palm', { g: 'palm', n: 2, r: 8 }], ['gust', { r: 8, n: 2 }], [['pulse', { n: 3, r: 9 }], ['leaf', { n: 4, d: 0.05 }]]], aw: { c: ['#fff2c0', '#8a6a2a', '#ffffff'], add: [['pulse', { n: 1, r: 11, d: 0.06 }]] }, crit: [['pulse', { n: 4, r: 11 }], ['leaf', { n: 6, sp: 1.3 }]] });

S('wusong', { c: ['#9ae07a', '#2f6a2a', '#f4ffe8'], strike: 'Fist', body: 'low', hit: 'pow', hits: [['jab', { g: 'hand', gs: 0.8 }], ['palm', { g: 'palm', n: 1 }], [['fist', { g: 'fist', gs: 1.1 }], ['crack', {}]]], aw: { c: ['#ffe680', '#2f6a2a', '#ffffff'], add: [['pulse', { n: 1, r: 8, d: 0.04 }]] }, crit: [['fist', { gs: 1.2 }], ['blast', { r: 10 }]] });

S('samyeong', { c: ['#d8b06a', '#5a3a1e', '#fff4d8'], snd: 'heavy', strike: 'Fist', body: 'lean', hit: 'chip', hits: [['fist', { g: 'fist', gs: 0.9, rch: 8 }], ['front', { g: 'foot', gs: 0.85 }], [['stomp', { h: 12 }], ['chip', { n: 4 }]]], aw: { c: ['#f0c878', '#7a2a1e', '#ffffff'], add: [['ring', { d: 0.05 }]] }, crit: [['stomp', { h: 14 }], ['crack', {}]] });

S('naruto', { c: ['#ffa030', '#2a3a8a', '#ffffff'], snd: 'wind', strike: 'Fist', body: 'dash', hit: 'smoke', hits: [['jab', { g: 'fist', gs: 0.85 }], ['rush', { n: 4, gs: 0.8 }], [['orb', { r: 3.6, c: ['#9ad8ff', '#2a5ab8', '#ffffff'] }], ['blast', { r: 9, c: ['#9ad8ff', '#2a5ab8', '#ffffff'], d: 0.05 }]]], aw: { c: ['#ffd060', '#d84a1a', '#ffffff'], add: [['smoke', { n: 3, c: '#ffffff' }]] }, crit: [['orb', { r: 4.4, c: ['#b8e8ff', '#2a5ab8', '#ffffff'] }], ['blast', { r: 12, c: ['#b8e8ff', '#2a5ab8', '#ffffff'] }]] });

S('brucelee', { c: ['#f5cf3f', '#1e1e1e', '#fffbe0'], snd: 'wind', strike: 'Fist', body: 'rapid', hit: 'ring', hits: [['front', { g: 'foot', gs: 0.85, rch: 10 }], ['kick', { r: 10, a: -15 }], [['jab', { g: 'fist', gs: 1, rch: 3 }], ['pulse', { n: 2, r: 8, d: 0.04 }]]], aw: { c: ['#ffe24a', '#c8322c', '#ffffff'], add: [['nick', { r: 9, a: 40, d: 0.05 }]] }, crit: [['jab', { gs: 1.2, rch: 3 }], ['ring', { n: 2 }]] });

S('choibaedal', { c: ['#7ae86a', '#1e5a3a', '#e8fff0'], snd: 'zap', strike: 'Fist', body: 'dash', hit: 'flash', hits: [[['fist', { g: 'fist', gs: 0.9 }], ['zap', { n: 1, w: 1.2 }]], ['kick', { r: 11, a: 20 }], [['fist', { g: 'fist', gs: 1.15 }], ['zap', { n: 2, w: 1.4 }]]], aw: { c: ['#a8ff9a', '#c8322c', '#ffffff'], add: [['flash', { n: 3 }]] }, crit: [['fist', { gs: 1.2 }], ['blast', { r: 11 }]] });

S('ali', { c: ['#ffd86a', '#8a5a1a', '#fffbe0'], snd: 'holy', strike: 'Fist', body: 'still', hit: 'ring', hits: [['palm', { g: 'palm', n: 2, r: 9 }], ['palm', { g: 'palm', n: 1, r: 7, flip: 1, y: -3 }], [['smash', { g: 'palm', gs: 1.1, h: 13 }], ['ring', { d: 0.05 }]]], aw: { c: ['#fff0a0', '#b8862a', '#ffffff'], add: [['pulse', { n: 1, r: 12, d: 0.06 }]] }, crit: [['smash', { g: 'palm', gs: 1.2, h: 14 }], ['pulse', { n: 3, r: 11 }]] });

S('kenshiro', { c: ['#ff8a9a', '#1a0a14', '#ffe0e4'], snd: 'dark', strike: 'Fist', body: 'lean', hit: 'pow', hits: [['jab', { g: 'fist', gs: 0.8, rch: 6 }], ['rush', { n: 3, gs: 0.75, sp: 0.7 }], [['fist', { g: 'fist', gs: 1.05 }], ['zap', { n: 2, w: 1.6, d: 0.08, c: ['#ff3a4a', '#14060c', '#ffd0d0'] }]]], aw: { c: ['#ff5a6a', '#0a0408', '#ffffff'], add: [['flash', { n: 2, c: ['#ff3a4a', '#14060c', '#ffd0d0'] }]] }, crit: [['zap', { n: 3, w: 1.8, c: ['#ff3a4a', '#14060c', '#ffd0d0'] }], ['blast', { r: 10, c: ['#ff3a4a', '#14060c', '#ffd0d0'] }]] });

S('bitna', { c: ['#ffe08a', '#b8862a', '#ffffff'], snd: 'holy', strike: 'Fist', body: 'float', hit: [['note', { n: 2 }]], hits: [['pulse', { n: 2, r: 7 }], ['palm', { g: 'palm', n: 2, r: 7 }], [['throw', { g: 'bell', gs: 1, h: 6 }], ['pulse', { n: 3, r: 10, d: 0.05 }]]], aw: { c: ['#fff4b0', '#d8a83a', '#ffffff'], add: [['star', { n: 3 }]] }, crit: [['throw', { g: 'bell', gs: 1.2, h: 6 }], ['ring', { n: 2 }]] });

S('sanji', { c: ['#ffa040', '#22222c', '#ffe8b0'], snd: 'fire', strike: 'Fist', body: 'spin', hit: 'ember', hits: [['kick', { r: 11, a: -25 }], ['front', { g: 'foot', gs: 0.9, rch: 9 }], [['kick', { r: 12, w: 4, a: 15 }], ['flame', { n: 4 }]]], aw: { c: ['#ff6a2a', '#22222c', '#fff0b0'], add: [['ember', { n: 4 }]] }, crit: [['kick', { r: 13, w: 4.4 }], ['flame', { n: 6, sp: 1.2 }]] });

S('saita', { c: ['#ffe24a', '#c8322c', '#ffffff'], strike: 'Fist', body: 'still', hit: 'pow', hits: [['fist', { g: 'fist', gs: 0.8, rch: 4 }], ['fist', { g: 'fist', gs: 0.8, rch: 4, y: 3 }], [['fist', { g: 'fist', gs: 1.15, rch: 6 }], ['gust', { r: 9, n: 1, d: 0.04 }]]], aw: { c: ['#fff06a', '#d82a2a', '#ffffff'], add: [['gust', { r: 10, n: 2, d: 0.05 }]] }, crit: [['fist', { gs: 1.2, rch: 7 }], ['blast', { r: 13 }]] });

S('shangchi', { c: ['#7ad8ff', '#1e3a8a', '#f0fbff'], snd: 'coin', strike: 'Fist', body: 'spin', hit: 'ring', hits: [['throw', { g: 'hoop', gs: 0.9, n: 2, h: 4, spin: 1 }], ['swing', { g: 'hoop', gs: 0.9, r: 10, a: 20 }], [['spin', { r: 12, w: 2.6 }], ['ring', { n: 2, d: 0.05 }]]], aw: { c: ['#ffd86a', '#1e3a8a', '#ffffff'], add: [['throw', { g: 'hoop', gs: 0.8, d: 0.06 }]] }, crit: [['spin', { r: 14, w: 3 }], ['pulse', { n: 3, r: 10 }]] });

S('beast', { c: ['#6a8ae8', '#1e2a6a', '#e0e8ff'], snd: 'roar', strike: 'Fist', body: 'hop', hit: 'pow', hits: [['claw', { n: 2, r: 9, a: -20 }], ['kick', { r: 11, a: -60 }], [['smash', { g: 'paw', gs: 1.05, h: 12 }], ['page', { n: 2, d: 0.05 }]]], aw: { c: ['#8aa8ff', '#3a2a8a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['smash', { g: 'paw', gs: 1.2, h: 14 }], ['page', { n: 4 }]] });

S('kurt', { c: ['#9a6ad8', '#2a1a3a', '#efe0ff'], snd: 'dark', strike: 'Fist', body: 'dash', hit: [['smoke', { n: 3, c: '#c8b0e8' }]], hits: [['dash', { n: 1, w: 2.4 }], ['kick', { r: 10, a: 40 }], [['dash', { n: 3, gap: 0.04 }], ['smoke', { n: 5, c: '#c8b0e8' }]]], aw: { c: ['#c08aff', '#3a1a5a', '#ffffff'], add: [['smoke', { n: 2, c: '#e0d0ff' }]] }, crit: [['dash', { n: 3, w: 3 }], ['blast', { r: 9 }]] });

S('allmight', { c: ['#3a6ad8', '#c8322c', '#ffe066'], snd: 'wind', strike: 'Fist', body: 'pull', hit: 'pow', hits: [['gust', { r: 9, n: 1 }], ['fist', { g: 'fist', gs: 1, rch: 10 }], [['fist', { g: 'fist', gs: 1.15, rch: 10 }], ['blast', { r: 11, d: 0.04 }]]], aw: { c: ['#5a8aff', '#d82a2a', '#ffffff'], add: [['gust', { r: 11, n: 2, d: 0.05 }]] }, crit: [['fist', { gs: 1.2, rch: 12 }], ['blast', { r: 13 }]] });

S('jotaro', { c: ['#a88ae8', '#2a2a5a', '#ffffff'], strike: 'Fist', body: 'still', hit: 'pow', hits: [['rush', { n: 5, gs: 0.85, sp: 1 }], ['rush', { n: 4, gs: 0.85, sp: 1.2, y: -3 }], [['fist', { g: 'fist', gs: 1.15, rch: 9 }], ['ring', { d: 0.04 }]]], aw: { c: ['#c8a8ff', '#2a2a5a', '#ffe680'], add: [['flash', { n: 2 }]] }, crit: [['fist', { gs: 1.2, rch: 10 }], ['pulse', { n: 2, r: 10 }]] });

S('rocklee', { c: ['#3fbf4a', '#e8862a', '#f0fff0'], snd: 'wind', strike: 'Fist', body: 'hop', hit: [['leaf', { n: 3 }]], hits: [['front', { g: 'foot', gs: 0.9, rch: 10, y: 3 }], ['kick', { r: 10, a: 30, flip: 1 }], [['rise', { r: 12, w: 4 }], ['leaf', { n: 4, d: 0.04 }]]], aw: { c: ['#7aff7a', '#d83a2a', '#ffffff'], add: [['flame', { n: 3 }]] }, crit: [['rise', { r: 13, w: 4.4 }], ['pow', { n: 5 }]] });

S('akaza', { c: ['#ff7ac8', '#2a3aa8', '#e8f8ff'], snd: 'ice', strike: 'Fist', body: 'low', hit: [['snow', { n: 3 }]], hits: [['rush', { n: 3, gs: 0.8, sp: 0.8 }], ['kick', { r: 11, a: -30 }], [['fist', { g: 'fist', gs: 1.05 }], ['snow', { n: 5, d: 0.04 }]]], aw: { c: ['#9ad8ff', '#2a3aa8', '#ffffff'], add: [['frost', { n: 3 }]] }, crit: [['fist', { gs: 1.2 }], ['snow', { n: 7, sp: 1.3 }]] });

S('nezuko', { c: ['#ff6aa0', '#6a1a3a', '#ffe0ec'], snd: 'fire', strike: 'Fist', body: 'hop', hit: [['petal', { n: 3, c: ['#ff9ac0', '#c83a70', '#fff'] }]], hits: [['front', { g: 'foot', gs: 0.8, rch: 8 }], ['kick', { r: 10, a: 50 }], [['kick', { r: 12, w: 4, a: -10 }], ['flame', { n: 4, c: ['#ff8ab8', '#c8306a', '#ffe0f0'] }]]], aw: { c: ['#ff8ab8', '#8a1a4a', '#ffffff'], add: [['ember', { n: 3, c: ['#ff8ab8', '#c8306a', '#ffe0f0'] }]] }, crit: [['kick', { r: 13, w: 4.4 }], ['flame', { n: 6, c: ['#ff8ab8', '#c8306a', '#ffe0f0'] }]] });

S('yor', { c: ['#d8303a', '#1e1e26', '#ffd8dc'], snd: 'blade', strike: 'Pike', body: 'dash', hit: 'slit', hits: [['stab', { g: 'kunai', len: 18, w: 1.6, a: -10 }], ['stab', { g: 'kunai', len: 18, w: 1.6, a: 15, y: -3 }], [['cross', { len: 22, w: 1.6 }], ['petal', { n: 4, c: ['#e8303a', '#8a1a24', '#fff'], d: 0.05 }]]], aw: { c: ['#ff4a5a', '#2a0a14', '#ffffff'], add: [['petal', { n: 2, c: ['#e8303a', '#8a1a24', '#fff'] }]] }, crit: [['cross', { len: 26, w: 2 }], ['petal', { n: 6, c: ['#e8303a', '#8a1a24', '#fff'] }]] });

S('mori', { c: ['#ff9a3a', '#5a3a26', '#fff2e0'], snd: 'wind', strike: 'Fist', body: 'spin', hit: 'pow', hits: [['spin', { r: 11, w: 2.4, n: 1 }], ['front', { g: 'foot', gs: 0.85, rch: 9 }], [['kick', { r: 12, w: 4, a: -45 }], ['gust', { r: 8, n: 1, d: 0.04 }]]], aw: { c: ['#ffd06a', '#c8322c', '#ffffff'], add: [['swing', { g: 'staff', gs: 0.9, r: 11, d: 0.05 }]] }, crit: [['kick', { r: 13, w: 4.4, a: -50 }], ['ring', { n: 2 }]] });

S('hyungseok', { c: ['#b8c4e0', '#1a1a2a', '#ffffff'], strike: 'Fist', body: 'lean', hit: [['shard', { n: 3 }]], hits: [['jab', { g: 'fist', gs: 0.85, rch: 7, y: -2 }], ['jab', { g: 'foot', gs: 0.85, rch: 7, y: 3 }], [['fist', { g: 'fist', gs: 1.05 }], ['shard', { n: 5, d: 0.04 }]]], aw: { c: ['#ffffff', '#3a3a5a', '#c8e0ff'], add: [['shard', { n: 2 }]] }, crit: [['fist', { gs: 1.2 }], ['shard', { n: 7, sp: 1.3 }]] });

S('ttochi', { c: ['#ff9db8', '#8a5a3a', '#fff0f4'], snd: 'pop', strike: 'Fist', body: 'hop', hit: [['feather', { n: 3, c: ['#ffc0d0', '#c86a8a', '#fff'] }]], hits: [['front', { g: 'foot', gs: 1, rch: 12 }], ['stab', { len: 14, w: 2.4, c: ['#f2c84a', '#8a6a1a', '#fff'] }], [['kick', { r: 12, a: 20 }], ['feather', { n: 5, c: ['#ffc0d0', '#c86a8a', '#fff'] }]]], aw: { c: ['#ffc0d8', '#c8322c', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['kick', { r: 13, w: 4.4 }], ['feather', { n: 7, c: ['#ffc0d0', '#c86a8a', '#fff'] }]] });

S('po', { c: ['#f4f4ee', '#22222c', '#ffe680'], snd: 'rubber', strike: 'Fist', body: 'pull', hit: 'pow', hits: [['bash', { g: 'palm', gs: 1, rch: 6 }], ['palm', { g: 'palm', n: 2, r: 8 }], [['jab', { g: 'hand', gs: 1, rch: 3 }], ['pulse', { n: 3, r: 10, c: ['#ffe680', '#b8862a', '#fff'], d: 0.06 }]]], aw: { c: ['#ffffff', '#22222c', '#ffd040'], add: [['ring', { c: ['#ffe680', '#b8862a', '#fff'] }]] }, crit: [['jab', { g: 'hand', gs: 1.2, rch: 3 }], ['blast', { r: 12, c: ['#ffe680', '#b8862a', '#fff'] }]] });

S('tailung', { c: ['#b8c4e8', '#4a2a8a', '#ffffff'], snd: 'roar', strike: 'Fist', body: 'rapid', hit: [['flash', { n: 2 }]], hits: [['claw', { n: 3, r: 8, a: 30 }], ['stab', { g: 'hand', len: 14, w: 2 }], [['flurry', { n: 3, len: 14 }], ['flash', { n: 3, d: 0.05 }]]], aw: { c: ['#e8eeff', '#8a5ad8', '#ffffff'], add: [['flash', { n: 2, c: ['#8fd0ff', '#2a5ab8', '#fff'] }]] }, crit: [['flurry', { n: 4, len: 16 }], ['zap', { n: 2 }]] });

S('elasti', { c: ['#e8383a', '#22222c', '#ffe0e0'], snd: 'rubber', strike: 'Fist', body: 'pull', hit: 'pow', hits: [['whip', { g: 'hand', gs: 0.9, w: 2.6, amp: 6 }], ['whip', { g: 'foot', gs: 0.9, w: 2.6, amp: -6, y: 3 }], [['swing', { g: 'fist', gs: 1, r: 13, w: 3 }], ['ring', { d: 0.04 }]]], aw: { c: ['#ff5a5a', '#22222c', '#ffffff'], add: [['whip', { g: 'hand', gs: 0.8, amp: 9, d: 0.05 }]] }, crit: [['swing', { g: 'fist', gs: 1.15, r: 14 }], ['pow', { n: 6 }]] });

S('sakura', { c: ['#f29bb8', '#2e2e38', '#7fe0a0'], snd: 'heavy', strike: 'Fist', body: 'hop', hit: 'chip', hits: [['jab', { g: 'fist', gs: 0.85, rch: 6, c: ['#f29bb8', '#2e2e38', '#fff'] }], ['fist', { g: 'fist', gs: 0.95, c: ['#7fe0a0', '#2e2e38', '#fff'] }], [['smash', { g: 'fist', gs: 1.1, h: 12 }], ['crack', { d: 0.04 }]]], aw: { c: ['#f29bb8', '#6a2a9a', '#c8a0ff'], add: [['shard', { n: 2, c: ['#c8a0ff', '#6a2a9a', '#fff'] }]] }, crit: [['smash', { g: 'fist', gs: 1.2, h: 14 }], ['crack', {}], ['chip', { n: 5 }]] });

S('neji', { c: ['#8acaff', '#1e3a7a', '#ffffff'], snd: 'wind', strike: 'Fist', body: 'still', hit: [['spark', { n: 3, c: ['#a8d8ff', '#3a3a46', '#fff'] }]], hits: [['stab', { g: 'palm', len: 14, w: 2 }], ['stab', { g: 'palm', len: 14, w: 2, flip: 1, y: 3 }], [['spin', { r: 12, w: 2.4, n: 2 }], ['pulse', { n: 2, r: 9, d: 0.05 }]]], aw: { c: ['#d0ecff', '#2a4a8a', '#ffffff'], add: [['spark', { n: 4 }]] }, crit: [['spin', { r: 14, w: 3, n: 2 }], ['pulse', { n: 4, r: 11 }]] });

S('tigress', { c: ['#ffa040', '#7a1a28', '#fff2d8'], snd: 'roar', strike: 'Fist', body: 'low', hit: 'pow', hits: [['fist', { g: 'paw', gs: 0.9, rch: 8 }], ['fist', { g: 'paw', gs: 0.9, rch: 8, flip: 1, y: 3 }], [['claw', { n: 3, r: 11, w: 2.6, a: 60 }], ['chip', { n: 4, d: 0.05 }]]], aw: { c: ['#ffc040', '#d8a020', '#ffffff'], add: [['claw', { n: 3, r: 8, a: 70, d: 0.05, c: ['#ffd070', '#b86a1a', '#fff'] }]] }, crit: [['claw', { n: 3, r: 13, w: 3, a: 60 }], ['crack', {}]] });

S('shifu', { c: ['#e8f0ff', '#5a2a1e', '#ffffff'], snd: 'wood', strike: 'Fist', body: 'hop', hit: [['ring', { n: 1 }]], s: 0.9, hits: [['front', { g: 'foot', gs: 0.7, rch: 7, y: -4 }], ['kick', { r: 9, a: -40, w: 2.6 }], [['stab', { g: 'staff', len: 16, w: 2 }], ['ring', { n: 2, d: 0.05 }]]], aw: { c: ['#ffffff', '#b8562a', '#e8f0ff'], add: [['pulse', { n: 1, r: 10, d: 0.06 }]] }, crit: [['stab', { g: 'staff', len: 20, w: 2.4 }], ['pulse', { n: 3, r: 10 }]] });

S('tien', { c: ['#ffe060', '#24603a', '#ffffff'], strike: 'Fist', body: 'lean', hit: 'pow', hits: [['jab', { g: 'fist', gs: 0.85, rch: 7, c: ['#f2d6b0', '#24603a', '#fff'] }], ['kick', { r: 10, a: 10, c: ['#3a8a4a', '#1a3a24', '#fff'] }], [['pillar', { h: 20, w: 6 }], ['crack', { d: 0.06 }]]], aw: { c: ['#fff090', '#24603a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['pillar', { h: 24, w: 7 }], ['crack', {}], ['chip', { n: 4 }]] });

S('widow', { c: ['#6ad0ff', '#1e1e26', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'low', hit: [['flash', { n: 2, c: ['#6ad0ff', '#1e3a6a', '#fff'] }]], hits: [['kick', { r: 10, a: 70, flip: 1, c: ['#c8402a', '#1e1e26', '#fff'] }], ['zap', { n: 1, w: 1.4 }], [['kick', { r: 12, w: 3.6, a: -20, c: ['#c8402a', '#1e1e26', '#fff'] }], ['zap', { n: 2, w: 1.6, d: 0.04 }]]], aw: { c: ['#9ae4ff', '#c8402a', '#ffffff'], add: [['flash', { n: 2 }]] }, crit: [['zap', { n: 3, w: 1.8 }], ['pow', { n: 5 }]] });

S('ran', { c: ['#ffffff', '#ff6a8a', '#ffe0e8'], strike: 'Fist', body: 'lean', hit: 'pow', hits: [['jab', { g: 'fist', gs: 0.9, rch: 9, c: ['#ffffff', '#2a2230', '#ffe0e8'] }], ['kick', { r: 11, a: -20 }], [['kick', { r: 12, w: 4, a: -70 }], ['star', { n: 3, c: ['#ff8aa0', '#c83a5a', '#fff'], d: 0.04 }]]], aw: { c: ['#ffd0dc', '#d83a6a', '#ffffff'], add: [['heart', { n: 2 }]] }, crit: [['fist', { gs: 1.2, rch: 10 }], ['blast', { r: 11 }]] });

S('garou', { c: ['#6ab8ff', '#24242c', '#ffffff'], snd: 'wind', strike: 'Fist', body: 'pull', hit: 'pow', hits: [['swing', { g: 'hand', gs: 0.85, r: 10, arc: 180, a: 30 }], ['jab', { g: 'fist', gs: 0.85, rch: 8 }], [['fist', { g: 'fist', gs: 1.05 }], ['chip', { n: 4, d: 0.05 }], ['crack', { d: 0.07 }]]], aw: { c: ['#8ad0ff', '#8a1a24', '#ffffff'], add: [['swing', { g: 'hand', gs: 0.8, r: 9, arc: 180, a: -30, flip: 1, d: 0.05 }]] }, crit: [['swing', { g: 'hand', gs: 1, r: 13, arc: 200 }], ['crack', {}]] });

S('daewi', { c: ['#5ac8e8', '#2a4a8a', '#ffffff'], snd: 'water', strike: 'Fist', body: 'lean', hit: [['drop', { n: 3 }]], hits: [['water', { w: 3.4, amp: 4 }], ['fist', { g: 'fist', gs: 0.95, rch: 8, c: ['#e8c4a0', '#2a4a8a', '#fff'] }], [['fist', { g: 'fist', gs: 1.1, rch: 8 }], ['drop', { n: 5, d: 0.04 }]]], aw: { c: ['#8ae4ff', '#1a5a8a', '#ffffff'], add: [['bubble', { n: 3 }]] }, crit: [['fist', { g: 'fist', gs: 1.2, rch: 8 }], ['drop', { n: 7, sp: 1.3 }]] });

S('gyomei', { c: ['#a8a8b0', '#3a3a30', '#ffffff'], snd: 'chain', strike: 'Fist', body: 'still', hit: 'chip', s: 1.08, hits: [['chain', { g: 'ball', gs: 1, w: 1.6 }], ['swing', { g: 'axe', gs: 0.95, r: 11, a: -20 }], [['smash', { g: 'ball', gs: 1.1, h: 13 }], ['chip', { n: 5, d: 0.05 }]]], aw: { c: ['#ff8a5a', '#5a2a1a', '#ffe0c0'], add: [['ember', { n: 3 }]] }, crit: [['smash', { g: 'ball', gs: 1.2, h: 14 }], ['crack', {}], ['chip', { n: 6 }]] });
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var HF = DS.HITFX; if (!HF || !HF.set) return;
var S = HF.set, G = HF.glyph;

G('mon_needle', ['b:0.8', 'M-7 0L-4 0', 'a', 'M-4-.7L6.4 0L-4 .7Z', 'c:0.4', 'M-3 0L4 0']);      // 침: 가늘고 긴 바늘과 손잡이
G('mon_lamp', ['b:1', 'M-9 0L-3 0', 'b', 'M-3-4.4L3-4.4L2.4-3.4L-2.4-3.4Z', 'a', 'M-2.6-3.4L2.6-3.4L3.2 2.6L-3.2 2.6Z', 'c', 'M-1-2L1-2L1.2 1.2L-1.2 1.2Z', 'b', 'M-3.6 2.6L3.6 2.6L3.6 3.8L-3.6 3.8Z']);      // 손등불: 자루 끝에 매단 유리 등
G('mon_cup', ['b', 'M-3.4-3L3.4-3L2.8 3.6L-2.8 3.6Z', 'a', 'M-3-3.6L3-3.6L3-2.4L-3-2.4Z', 'b:1', 'M3.2-1.6Q6-1.4 5.4 1Q5 2.6 3 2.2']);      // 나무 술잔: 둥근 손잡이
G('mon_syringe', ['b:1.2', 'M-10 0L-5 0', 'c', 'M-5-2.2L2-2.2L2 2.2L-5 2.2Z', 'a', 'M-4-1.4L1-1.4L1 1.4L-4 1.4Z', 'b', 'M2-1L4-1L4 1L2 1Z', 'b:0.6', 'M4 0L7 0']);      // 주사기 꼴 지팡이 끝
G('mon_peanut', ['a', 'M-4.6 0Q-4.6-2.6-2.4-2.6Q-.6-2.6 0-1.4Q.6-2.6 2.4-2.6Q4.6-2.6 4.6 0Q4.6 2.6 2.4 2.6Q.6 2.6 0 1.4Q-.6 2.6-2.4 2.6Q-4.6 2.6-4.6 0Z', 'b:0.4', 'M-3-1L-2 1M2-1L3 1']);      // 땅콩 꼬투리
G('mon_bag', ['b', 'M-1.6-5L1.6-5L1.6-3.6L-1.6-3.6Z', 'a', 'M-5-3.6L5-3.6L5 3.6L-5 3.6Z', 'c', 'M-.6-2.4L.6-2.4L.6 2.4L-.6 2.4ZM-2.4-.6L2.4-.6L2.4 .6L-2.4 .6Z']);      // 의사 가방: 손잡이와 십자 대신 흰 띠 둘


S('heojun', { c: ['#a6eab4', '#2f7a52', '#ffffff'], snd: 'wood', body: 'back', hit: [['leaf', { n: 3 }]],
  hits: [['throw', { g: 'leaf', gs: 0.9, spin: 8, h: 4 }], ['throw', { g: 'mon_needle', gs: 0.8, n: 2, gap: 4, h: 1 }], [['palm', { n: 2 }], ['leaf', { n: 5, d: 0.05 }]]],
  aw: { c: ['#fff0a8', '#2f7a52', '#ffffff'], add: [['page', { n: 2, d: 0.05 }]] }, crit: [['page', { n: 4 }], ['leaf', { n: 6, sp: 1.3 }]] });      // 약초 잎과 침, 막타는 손바닥으로 기운을 민다
S('nightingale', { c: ['#ffe39a', '#9a5a22', '#fffbe8'], snd: 'holy', body: 'lean', hit: 'ember',
  hits: [['swing', { g: 'mon_lamp', gs: 0.9, r: 9 }], ['orb', { r: 3 }], [['swing', { g: 'mon_lamp', gs: 1, r: 11, flip: 1 }], ['ember', { n: 5, d: 0.04 }]]],
  aw: { add: [['ring', { n: 1, c: ['#fff0b0', '#9a5a22', '#fff'] }]] }, crit: [['pillar', { h: 18, w: 5 }], 'ember'] });      // 손등불을 휘두르고 등불 빛을 던진다
S('huatuo', { c: ['#e8c8ff', '#7a4ab0', '#ffffff'], snd: 'blade', body: 'dash', hit: [['butterfly', { n: 2 }]],
  hits: [['stab', { len: 22, w: 1.6 }], ['stab', { len: 24, w: 1.4, a: -12 }], [['flurry', { n: 3, w: 1.3 }], ['butterfly', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffd0f0', '#7a4ab0', '#ffffff'], add: [['butterfly', { n: 2, d: 0.03 }]] }, crit: [['stab', { len: 26, w: 1.8 }], ['butterfly', { n: 5 }]] });      // 가는 칼로 찌르기만: 독을 넣는 칼
S('janggeum', { c: ['#ffcf8a', '#a8582a', '#fffbe8'], snd: 'coin', body: 'lean', hit: [['smoke', { n: 3, c: '#f4f0e8' }]],
  hits: [['swing', { g: 'pan', gs: 0.8, r: 9 }], ['throw', { g: 'carrot', gs: 0.8, spin: 10 }], [['smash', { g: 'pan', gs: 0.9, h: 10 }], ['smoke', { n: 4, c: '#f4f0e8', d: 0.05 }]]],
  aw: { add: [['star', { n: 2, d: 0.05 }]] }, crit: [['smash', { g: 'pan', gs: 1.1, h: 12 }], 'pow'] });      // 수라간의 솥뚜껑과 당근: 밥 냄새가 김으로 오른다
S('leejema', { c: ['#ffd86a', '#7a5a2a', '#ffffff'], snd: 'wood', body: 'back', hit: 'ring',
  hits: [['throw', { g: 'mon_needle', gs: 0.8, h: 2, rot: 0 }], ['orb', { r: 2.6, n: 2, gap: 5, c: ['#8ab8ff', '#2a4a8a', '#fff'] }], [['pulse', { n: 4, r: 6 }], ['ring', { d: 0.05 }]]],
  aw: { add: [['orb', { r: 2.2, d: 0.04, c: ['#ff9a8a', '#8a2a2a', '#fff'] }]] }, crit: [['pulse', { n: 4, r: 8, w: 2.4 }], ['star', { n: 4 }]] });      // 침 한 대, 네 체질의 빛알, 막타는 네 겹 고리
S('simcheong', { c: ['#ffc0d8', '#3f7ac8', '#ffffff'], snd: 'water', body: 'float', hit: [['drop', { n: 3 }]],
  hits: [['water', { w: 3.4 }], ['throw', { g: 'petal', gs: 0.9, spin: 6 }], [['pillar', { h: 18, w: 6, c: ['#9ad0ff', '#3f7ac8', '#fff'] }], ['petal', { n: 5, d: 0.05 }]]],
  aw: { add: [['petal', { n: 3, d: 0.05 }]] }, crit: [['pillar', { h: 22, w: 7, c: ['#9ad0ff', '#3f7ac8', '#fff'] }], ['petal', { n: 6 }]] });      // 인당수의 물과 연꽃잎
S('seondeok', { c: ['#ffe57a', '#9a6a2a', '#fffbe0'], snd: 'wind', body: 'still', hit: [['star', { n: 3 }]],
  hits: [['gust', { r: 7 }], ['throw', { g: 'star', gs: 0.8, spin: 6 }], [['drop', { g: 'star', gs: 0.8, n: 3, h: 24 }], ['star', { n: 4, d: 0.06 }]]],
  aw: { c: ['#fff4b0', '#6a4ab0', '#ffffff'], add: [['star', { n: 2, d: 0.04 }]] }, crit: [['drop', { g: 'star', gs: 1.1, n: 4, h: 26 }], 'ring'] });      // 부채 바람, 별 하나, 막타는 별이 내린다
S('onyu', { c: ['#c8a8ff', '#4a3a78', '#ffffff'], snd: 'wind', body: 'low', hit: [['petal', { n: 3, c: ['#d8b8ff', '#4a3a78', '#fff'] }]],
  hits: [['swarm', { g: 'petal', n: 4, gs: 0.7 }], ['whip', { g: 'leaf', amp: 6, w: 1.6, c: ['#7ac45a', '#2a5a2a', '#fff'] }], [['spike', { n: 3, g: 'thorn', gs: 0.8 }], ['petal', { n: 5, d: 0.06 }]]],
  aw: { add: [['swarm', { g: 'petal', n: 2, gs: 0.6, d: 0.05 }]] }, crit: [['spike', { n: 4, g: 'thorn', gs: 1 }], ['petal', { n: 6 }]] });      // 그늘에서 피는 꽃잎 떼와 넝쿨


S('hippocrates', { c: ['#ffb070', '#d0502a', '#ffffff'], snd: 'holy', body: 'still', hit: [['shard', { n: 3 }]],
  hits: [['throw', { g: 'shard', gs: 0.8, tr: 1, spin: 0 }], ['orb', { r: 2.8 }], [['dash', { n: 1, w: 2 }], ['shard', { n: 4, d: 0.04 }]]],
  aw: { c: ['#ffd8a0', '#d0502a', '#ffffff'], add: [['ring', { n: 1, d: 0.04 }]] }, crit: [['dash', { n: 2, w: 2.4 }], ['shard', { n: 6 }]] });      // 머리핀의 작은 요정이 빛 조각으로 날아간다
S('schweitzer', { c: ['#ffd86a', '#3f6fb0', '#ffffff'], snd: 'coin', body: 'lean', hit: [['gear', { n: 2 }]],
  hits: [['swing', { g: 'wrench', gs: 0.9, r: 10 }], ['throw', { g: 'wrench', gs: 0.8, spin: 14 }], [['smash', { g: 'wrench', gs: 1, h: 11 }], ['gear', { n: 3, d: 0.04 }]]],
  aw: { add: [['spark', { n: 3, d: 0.04 }]] }, crit: [['smash', { g: 'wrench', gs: 1.15, h: 13 }], ['gear', { n: 5 }]] });      // 스패너: 휘두르고, 던지고, 내려친다
S('chopper', { c: ['#ffa0c4', '#8a4a2a', '#ffffff'], snd: 'pop', body: 'hop', strike: 'Fist', hit: 'pow',
  hits: [['fist', { g: 'paw', gs: 0.9 }], ['jab', { g: 'paw', gs: 0.8 }], [['palm', { g: 'paw', n: 2 }], ['pow', { d: 0.04 }]]],
  aw: { s: 1.12, add: [['ring', { n: 1, d: 0.04 }]] }, crit: [['fist', { g: 'paw', gs: 1.2 }], 'ring'] });      // 작은 발굽 주먹, 막타는 발굽으로 꽃처럼 민다
S('dokkaebi', { c: ['#e6ecff', '#2a2a48', '#ffffff'], snd: 'ice', body: 'still', hit: [['snow', { n: 3 }]],
  hits: [['throw', { g: 'snow', gs: 0.9, spin: 6 }], ['slash', { a: -25, w: 2.6, r: 10 }], [['wide', { r: 13, w: 3 }], ['snow', { n: 6, d: 0.05 }]]],
  aw: { add: [['snow', { n: 3, d: 0.04 }]] }, crit: [['cross', { len: 26 }], ['snow', { n: 7, sp: 1.3 }]] });      // 첫눈 한 송이, 가슴의 칼을 뽑아 벤다
S('grut', { c: ['#a8d870', '#6a4a2c', '#f4ffe0'], snd: 'wood', body: 'pull', hit: [['leaf', { n: 3 }], ['chip', { n: 2 }]],
  hits: [['whip', { g: 'leaf', amp: 5, w: 2.6 }], ['swing', { g: 'club', gs: 0.9, c: ['#a8784a', '#5a3a1c', '#fff'] }], [['spike', { n: 3, g: 'thorn', gs: 0.9 }], ['leaf', { n: 4, d: 0.05 }]]],
  aw: { s: 1.1, add: [['leaf', { n: 2, d: 0.04 }]] }, crit: [['spike', { n: 5, g: 'thorn', gs: 1.1 }], ['chip', { n: 4 }]] });      // 늘어나는 가지 팔, 나무 몸통, 땅에서 솟는 뿌리
S('doraeng', { c: ['#7ac8ff', '#2a5fa8', '#ffffff'], snd: 'pop', body: 'hop', hit: 'pow',
  hits: [['throw', { g: 'bell', gs: 0.9, spin: 6 }], ['pulse', { n: 2, r: 6 }], [['throw', { g: 'rocket', gs: 0.9, rot: 0, h: 3 }], ['blast', { r: 6, d: 0.08 }]]],
  aw: { c: ['#a8e0ff', '#d8342c', '#ffffff'], add: [['star', { n: 2, d: 0.05 }]] }, crit: [['blast', { r: 8 }], ['star', { n: 4 }]] });      // 방울, 공기포, 주머니에서 나온 작은 로켓
S('sue', { c: ['#bfe0ff', '#3f6fd0', '#ffffff'], snd: 'mind', body: 'still', hit: 'ring',
  hits: [['bash', { g: 'shield', gs: 0.9 }], ['grip', { r: 8 }], [['blast', { r: 8 }], ['ring', { d: 0.05 }]]],
  aw: { add: [['ring', { n: 1, d: 0.03 }]] }, crit: [['grip', { r: 9, n: 2 }], ['ring', { n: 2 }]] });      // 보이지 않는 방패로 밀고, 조이고, 터뜨린다
S('profx', { c: ['#d8b8ff', '#5a3a9a', '#ffffff'], snd: 'mind', body: 'still', hit: [['star', { n: 3 }]],
  hits: [['pulse', { n: 3, r: 6 }], ['eyebeam', { w: 2 }], [['grip', { n: 3 }], ['star', { n: 3, d: 0.05 }]]],
  aw: { c: ['#f0e0ff', '#5a3a9a', '#ffffff'], add: [['pulse', { n: 1, r: 5, d: 0.04 }]] }, crit: [['pulse', { n: 3, r: 8, w: 2.2 }], ['star', { n: 5 }]] });      // 머리에서 퍼지는 고리, 눈빛, 조여 드는 생각
S('peggy', { c: ['#ffd0a0', '#8a2a2a', '#ffffff'], snd: 'gun', body: 'back', hit: [['spark', { n: 3 }]],
  hits: [['bullet', { n: 1 }], ['fist', { c: ['#e8c0a0', '#7a2a2a', '#fff'] }], [['bullet', { n: 2, dur: 0.18 }], ['smoke', { n: 3, c: '#d8d8dc', d: 0.05 }]]],
  aw: { add: [['spark', { n: 2, d: 0.04 }]] }, crit: [['bullet', { n: 3 }], 'pow'] });      // 권총 한 발, 주먹 한 번, 두 발
S('tsunade', { c: ['#9ee8a0', '#3f6a4a', '#ffffff'], snd: 'heavy', body: 'lean', strike: 'Fist', hit: 'pow',
  hits: [['fist', { gs: 1 }], ['palm', { n: 2 }], [['stomp', {}], ['crack', { d: 0.04 }]]],
  aw: { s: 1.12, add: [['chip', { n: 3, d: 0.04 }]] }, crit: [['fist', { gs: 1.2 }], ['crack', {}]] });      // 손가락 하나로 땅을 가르는 주먹
S('brook', { c: ['#eef0ff', '#22222c', '#ffffff'], snd: 'note', body: 'dash', hit: [['note', { n: 2 }]],
  hits: [['nick', { a: -15, w: 2 }], ['note', { n: 2 }], [['cut', { len: 30, w: 1.6, a: 0 }], ['frost', { n: 3, d: 0.06 }]]],
  aw: { c: ['#f0f4ff', '#3a6ad8', '#ffffff'], add: [['note', { n: 2, d: 0.04 }]] }, crit: [['cut', { len: 32, w: 2, a: 0 }], ['frost', { n: 5 }]] });      // 지팡이 칼로 스치고, 음표, 막타는 얼어붙는 칼
S('king', { c: ['#ffe08a', '#22222c', '#ffffff'], snd: 'boom', body: 'still', hit: [['heart', { n: 2 }]],
  hits: [['pulse', { n: 2, r: 6, w: 2.4 }], ['jab', { gs: 0.8 }], [['pulse', { n: 4, r: 8, w: 3 }], ['heart', { n: 2, d: 0.05 }]]],
  aw: { add: [['ring', { n: 1, d: 0.04 }]] }, crit: [['blast', { r: 9 }], ['heart', { n: 4 }]] });      // 쿵쿵 울리는 심장 소리만으로 적이 물러선다
S('unohana', { c: ['#e8eef8', '#2a2a3a', '#ffffff'], snd: 'blade', body: 'still', hit: 'slit',
  hits: [['slash', { a: -18, r: 11, w: 2.6 }], ['rise', { r: 11, w: 3 }], [['cross', { len: 26, w: 2 }], ['bubble', { n: 4, d: 0.05 }]]],
  aw: { c: ['#f4f6ff', '#8a1e2a', '#ffffff'], add: [['cut', { a: 20, len: 26, w: 1.4, d: 0.05 }]] }, crit: [['wide', { r: 14, w: 3.4 }], ['bubble', { n: 5 }]] });      // 웃으며 베는 칼, 막타에 가오리의 거품
S('anya', { c: ['#ffb8d0', '#a8682a', '#ffffff'], snd: 'pop', body: 'hop', hit: 'pow',
  hits: [['throw', { g: 'mon_peanut', gs: 0.8, spin: 10 }], ['jab', { gs: 0.7 }], [['throw', { g: 'mon_peanut', gs: 0.8, n: 3, gap: 4, spin: 10 }], ['heart', { n: 2, d: 0.06 }]]],
  aw: { add: [['heart', { n: 1, d: 0.04 }]] }, crit: [['throw', { g: 'mon_peanut', gs: 1.1, spin: 12 }], ['star', { n: 4 }]] });      // 땅콩 던지기, 작은 주먹, 땅콩 세 알
S('leorio', { c: ['#a8c0ff', '#1c3566', '#ffffff'], snd: 'heavy', body: 'pull', strike: 'Fist', hit: 'pow',
  hits: [['swing', { g: 'mon_bag', gs: 0.9, r: 10 }], ['fist', { gs: 0.9 }], [['palm', { n: 2, c: ['#c8d8ff', '#1c3566', '#fff'] }], ['fist', { gs: 1, d: 0.06 }]]],
  aw: { add: [['ring', { n: 1, d: 0.05 }]] }, crit: [['fist', { gs: 1.2 }], 'ring'] });      // 의사 가방으로 한 대, 주먹, 멀리서 오는 주먹
S('dukchun', { c: ['#ffd0a0', '#c8322c', '#ffffff'], snd: 'paper', body: 'float', hit: [['butterfly', { n: 2, c: ['#ff9db8', '#c8322c', '#fff'] }]],
  hits: [['charm', { gs: 0.9 }], ['throw', { g: 'butterfly', gs: 0.8, spin: 0 }], [['bind', { n: 3, w: 0.9 }], ['charm', { n: 2, d: 0.05 }]]],
  aw: { c: ['#ffe8c0', '#c8322c', '#ffffff'], add: [['butterfly', { n: 1, d: 0.04 }]] }, crit: [['charm', { n: 3, gs: 1 }], ['butterfly', { n: 4 }]] });      // 저승의 부적과 나비, 막타는 붉은 끈으로 묶는다
S('sinbi', { c: ['#ffe45c', '#8a5a2c', '#ffffff'], snd: 'coin', body: 'hop', hit: [['coin', { n: 3 }]],
  hits: [['swing', { g: 'club', gs: 1 }], ['coin', { n: 2 }], [['smash', { g: 'club', gs: 1, h: 11 }], ['coin', { n: 5, d: 0.04 }]]],
  aw: { c: ['#fff0a0', '#3f8a4a', '#ffffff'], add: [['star', { n: 2, d: 0.04 }]] }, crit: [['smash', { g: 'club', gs: 1.2, h: 13 }], ['coin', { n: 7 }]] });      // 도깨비 방망이: 뚝딱 하면 금이 튄다
S('genie', { c: ['#8fe0ff', '#2f6fa8', '#ffffff'], snd: 'mind', body: 'float', hit: [['star', { n: 3, c: ['#ffe45c', '#b8862a', '#fff'] }]],
  hits: [['orb', { r: 3, h: 6 }], ['hand', { gs: 1 }], [['blast', { r: 8 }], ['star', { n: 5, d: 0.05 }]]],
  aw: { c: ['#a8f0ff', '#d8a42a', '#ffffff'], add: [['smoke', { n: 3, c: '#8fe0ff', d: 0.04 }]] }, crit: [['blast', { r: 9 }], ['star', { n: 6 }]] });      // 손가락 튕기는 마법알, 커다란 손, 펑
S('olaf', { c: ['#f4f8ff', '#7a90c0', '#ffa040'], snd: 'ice', body: 'hop', hit: [['snow', { n: 3 }]],
  hits: [['swing', { g: 'carrot', gs: 0.9, r: 9, c: ['#ffa040', '#a8582a', '#fff'] }], ['throw', { g: 'snow', gs: 0.8, n: 2, gap: 4, spin: 6 }], [['drop', { g: 'snow', gs: 0.9, n: 3, h: 22 }], ['snow', { n: 6, d: 0.06 }]]],
  aw: { add: [['heart', { n: 1, d: 0.05 }]] }, crit: [['drop', { g: 'snow', gs: 1.1, n: 4, h: 24 }], 'snow'] });      // 당근 코로 콕, 눈뭉치, 머리 위의 눈구름
S('grogu', { c: ['#a8e08a', '#4a7a3a', '#ffffff'], snd: 'mind', body: 'float', hit: 'ring',
  hits: [['grip', { r: 7 }], ['throw', { g: 'ball', gs: 0.7, spin: 8 }], [['grip', { r: 8, n: 2 }], ['ring', { d: 0.06 }]]],
  aw: { add: [['star', { n: 1, d: 0.05 }]] }, crit: [['grip', { r: 9, n: 2 }], ['pow', {}]] });      // 작은 손을 들어 조이고, 훔친 쇠구슬을 던진다
S('heiter', { c: ['#fff2b0', '#2f4fa8', '#ffffff'], snd: 'holy', body: 'back', hit: [['feather', { n: 2 }]],
  hits: [['throw', { g: 'feather', gs: 0.9, h: 4, spin: 3 }], ['swing', { g: 'mon_cup', gs: 0.8, r: 9, c: ['#c8904a', '#6a3a1c', '#fff8d0'] }], [['pillar', { h: 18, w: 5 }], ['feather', { n: 4, d: 0.05 }]]],
  aw: { c: ['#fffbe0', '#6a7ac8', '#ffffff'], add: [['star', { n: 1, d: 0.05 }]] }, crit: [['pillar', { h: 22, w: 6 }], ['feather', { n: 6 }]] });      // 여신의 깃털, 술잔으로 꽁, 막타는 빛 기둥
S('recoverygirl', { c: ['#ffc0d8', '#d84a5a', '#ffffff'], snd: 'pop', body: 'lean', hit: [['heart', { n: 2 }]],
  hits: [['stab', { g: 'mon_syringe', len: 16, w: 1.6 }], ['throw', { g: 'candy', gs: 0.8, spin: 10 }], [['swing', { g: 'mon_syringe', gs: 1, r: 10 }], ['heart', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffd8e8', '#d84a5a', '#ffffff'], add: [['star', { n: 1, d: 0.04 }]] }, crit: [['swing', { g: 'mon_syringe', gs: 1.15, r: 12, flip: 1 }], ['heart', { n: 5 }]] });      // 주사기 지팡이로 콕, 사탕, 휘둘러 쪽
S('shoko', { c: ['#a0e8d8', '#2f6a7a', '#ffffff'], snd: 'blade', body: 'still', hit: 'slit',
  hits: [['nick', { a: -35, w: 1.6, r: 9 }], ['throw', { g: 'knife', gs: 0.7, spin: 0 }], [['cross', { len: 22, w: 1.4 }], ['ring', { d: 0.05 }]]],
  aw: { c: ['#c8fff0', '#2f6a7a', '#ffffff'], add: [['shard', { n: 2, d: 0.04 }]] }, crit: [['cross', { len: 26, w: 1.8 }], ['shard', { n: 4 }]] });      // 메스: 짧게 긋고, 던지고, 엇갈려 연다
S('mantis', { c: ['#e8f4a0', '#3f6a4a', '#ffffff'], snd: 'mind', body: 'lean', hit: [['star', { n: 2, c: ['#fff4b0', '#7a8a2a', '#fff'] }]],
  hits: [['palm', { g: 'palm', gs: 0.65, n: 2, r: 6 }], ['pulse', { n: 2, r: 5, w: 1.6 }], [['palm', { g: 'palm', gs: 0.75, n: 3, r: 8 }], ['star', { n: 3, d: 0.06 }]]],
  aw: { add: [['pulse', { n: 1, r: 4, d: 0.04 }]] }, crit: [['pulse', { n: 4, r: 10, w: 2 }], ['star', { n: 5 }]] });      // 손을 대어 재우기: 손바닥과 잠의 물결
S('tamayo', { c: ['#ffa0c0', '#6a2a5a', '#ffffff'], snd: 'wind', body: 'still', hit: [['petal', { n: 3, c: ['#ff9ab8', '#a82a4a', '#fff'] }]],
  hits: [['gust', { r: 7 }], ['throw', { g: 'potion', gs: 0.7, spin: 8, c: ['#e8d8f0', '#c8506a', '#fff'] }], [['swarm', { g: 'petal', n: 6, gs: 0.7 }], ['petal', { n: 4, d: 0.06 }]]],
  aw: { add: [['petal', { n: 2, d: 0.04 }]] }, crit: [['swarm', { g: 'petal', n: 8, gs: 0.8 }], 'smoke'] });      // 향이 바람으로 가고, 약병, 꽃잎 떼
S('seolhwa', { c: ['#8ad8a0', '#2f7a5a', '#ffffff'], snd: 'water', body: 'back', hit: [['bubble', { n: 3 }]],
  hits: [['throw', { g: 'potion', gs: 0.8, spin: 10, h: 8 }], ['orb', { r: 2.6, c: ['#c8a0ff', '#5a2a8a', '#fff'] }], [['blast', { r: 4.6 }], ['drop', { n: 5, c: '#8ad8a0', d: 0.04 }]]],
  aw: { add: [['bubble', { n: 2, d: 0.04, c: ['#c8a0ff', '#5a2a8a', '#fff'] }]] }, crit: [['bubble', { n: 5, gs: 0.8 }], ['drop', { n: 6, c: '#8ad8a0' }]] });      // 약병을 던져 깨뜨리고, 독 한 방울
S('byunggu', { c: ['#fffbe0', '#4a4e58', '#ffffff'], snd: 'holy', body: 'lean', hit: [['shard', { n: 3 }]],
  hits: [['beam', { w: 3 }], ['palm', { n: 2, c: ['#fffbe0', '#8a8a96', '#fff'] }], [['pillar', { h: 20, w: 6 }], ['shard', { n: 4, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#8a7a3a', '#fff8d0'], add: [['ring', { n: 1, d: 0.04 }]] }, crit: [['pillar', { h: 24, w: 7 }], ['shard', { n: 6 }]] });      // 손에 감긴 흰 빛: 곧게, 밀고, 기둥으로
S('galadriel', { c: ['#c8ecff', '#4a6aa8', '#ffffff'], snd: 'holy', body: 'float', hit: [['star', { n: 3, c: ['#ffffff', '#8ab0e0', '#fff'] }]],
  hits: [['throw', { g: 'star', gs: 0.8, tr: 1, spin: 4 }], ['water', { w: 3 }], [['pulse', { n: 3, r: 7 }], ['star', { n: 5, d: 0.05 }]]],
  aw: { c: ['#e0f8ff', '#4a6aa8', '#ffffff'], add: [['drop', { n: 2, d: 0.04 }]] }, crit: [['pulse', { n: 4, r: 10, w: 2.4 }], ['star', { n: 7 }]] });      // 별빛 하나, 물의 반지, 막타는 별빛이 번진다
S('dende', { c: ['#f8f0a0', '#3f8a3a', '#ffffff'], snd: 'holy', body: 'hop', hit: [['flash', { n: 2 }]],
  hits: [['orb', { r: 3.2 }], ['palm', { n: 2, c: ['#a8e08a', '#3f8a3a', '#fff'] }], [['blast', { r: 7 }], ['leaf', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff8c8', '#c8322c', '#ffffff'], add: [['star', { n: 1, d: 0.04 }]] }, crit: [['blast', { r: 8 }], ['flash', { n: 4 }]] });      // 두 손바닥의 노란 빛
S('josuke', { c: ['#ff9ad0', '#2a3a6a', '#ffffff'], snd: 'heavy', body: 'rapid', strike: 'Fist', hit: 'pow',
  hits: [['rush', { n: 5 }], ['fist', { gs: 1 }], [['rush', { n: 7 }], ['shard', { n: 4, c: ['#c8f0ff', '#4a6aa8', '#fff'], d: 0.04 }]]],
  aw: { add: [['shard', { n: 2, d: 0.03, c: ['#c8f0ff', '#4a6aa8', '#fff'] }]] }, crit: [['fist', { gs: 1.2 }], ['shard', { n: 6, c: ['#c8f0ff', '#4a6aa8', '#fff'] }]] });      // 등 뒤 분신의 주먹 연타, 막타에 조각이 튄다
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var HF = DS.HITFX; if (!HF || !HF.set) return;
var S = HF.set;

HF.glyph('mag_apple', ['a', 'M0-4C3-6 6-3 5 1C4 5 1 6 0 5C-1 6-4 5-5 1C-6-3-3-6 0-4Z', 'b:1.2', 'M0-4L1-7', '#5ac85a', 'M1-6C3-8 5-7 5-6C3-5 2-5 1-6Z']);
HF.glyph('mag_hat', ['a', 'M-6 3L6 3L6 4.6L-6 4.6Z', 'a', 'M-4 3L-4-5L4-5L4 3Z', 'b', 'M-4 1L4 1L4 2.4L-4 2.4Z']);
HF.glyph('mag_toad', ['a', 'M-6 2C-6-3-3-5 0-5C3-5 6-3 6 2C6 4 3 5 0 5C-3 5-6 4-6 2Z', '#ffe45c', 'M-5.6-4a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Z', '#ffe45c', 'M2.4-4a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Z', 'b:0.8', 'M-3 2L3 2']);


S('sejong', { c: ['#ffe08a', '#8a4a2a', '#ffffff'], snd: 'paper', body: 'still', hit: [['page', { n: 2 }], 'star'],
  hits: [['page', { n: 2 }], ['pulse', { n: 2, r: 9, w: 2.4 }], [['throw', { g: 'book', gs: 0.9, h: 8 }], ['page', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff0b0', '#c8322c', '#ffffff'], add: [['star', { n: 3 }]] }, crit: [['ring', { n: 2 }], ['star', { n: 5 }]] });      // 스물여덟 글자가 적힌 종이(글자는 그리지 않는다)와 책
S('zhugeliang', { c: ['#ffcf6a', '#c8402a', '#ffffff'], snd: 'wind', body: 'back', hit: ['feather', 'ember'],
  hits: [['gust', { r: 7 }], ['throw', { g: 'feather', gs: 1, h: 6 }], [['gust', { n: 2, r: 9 }], ['fire', { d: 0.05 }]]],
  aw: { c: ['#ffe08a', '#e8501a', '#ffffff'], add: [['ember', { n: 3 }]] }, crit: [['fire', { gs: 1.2 }], ['ember', { n: 6 }]] });      // 깃털 부채의 동남풍, 막타에 바람이 불을 싣는다
S('merlin', { c: ['#c88aff', '#4a2a98', '#ffffff'], snd: 'mind', body: 'still', hit: 'shard',
  hits: [['orb', { c: ['#7ab8ff', '#2a4ab8', '#ffffff'] }], ['orb', { c: ['#ff6a6a', '#a82a2a', '#ffffff'], h: -4 }], [['orb', { r: 4.6 }], ['blast', { r: 9, d: 0.06 }]]],
  aw: { c: ['#e0c0ff', '#2a2aa8', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['grip', { r: 10 }], 'ring'] });      // 푸른 구슬, 붉은 구슬, 둘을 합친 보랏빛
S('euljimundeok', { c: ['#8ad8ff', '#1f5a8a', '#ffffff'], snd: 'water', body: 'pull', hit: 'drop',
  hits: [['water', { w: 4 }], ['pulse', { n: 2, r: 7, c: ['#bfe8ff', '#1f5a8a', '#ffffff'] }], [['spike', { g: 'drop', n: 3 }], ['drop', { n: 6, d: 0.05 }]]],
  aw: { add: [['bubble', { n: 3 }]] }, crit: [['pillar', { h: 22, w: 8 }], ['bubble', { n: 5 }]] });      // 끌어들였다가 물을 터뜨린다
S('jeongyakyong', { c: ['#d8c09a', '#6a4a2a', '#ffffff'], snd: 'wood', body: 'lean', hit: 'chip',
  hits: [['throw', { g: 'rock', gs: 0.9, h: 8 }], ['chain', { g: 'ball', gs: 0.8 }], [['drop', { g: 'rock', gs: 1.1 }], ['crack', {}]]],
  aw: { c: ['#f0d8a8', '#4a3a2a', '#ffffff'], add: [['chip', { n: 3 }]] }, crit: [['drop', { g: 'rock', n: 2, gap: 6 }], 'chip'] });      // 도르래로 든 바위
S('newton', { c: ['#e84a3a', '#6a2a1a', '#ffffff'], snd: 'pop', body: 'still', hit: 'pow',
  hits: [['drop', { g: 'mag_apple', h: 22, gs: 0.9 }], ['throw', { g: 'mag_apple', gs: 0.9, h: 10 }], [['grip', { r: 10, c: ['#ffd27a', '#8a5a2a', '#ffffff'] }], ['drop', { g: 'mag_apple', gs: 1.1, d: 0.06 }]]],
  aw: { add: [['star', { n: 3 }]] }, crit: [['ring', { n: 3 }], ['star', { n: 4 }]] });      // 떨어지는 사과, 막타는 한가운데로 끌어당겼다가 큰 사과
S('yoda', { c: ['#b8f08a', '#3a7a2a', '#ffffff'], snd: 'mind', body: 'hop', hit: 'pow',
  hits: [['grip', { r: 8 }], ['palm', { n: 2 }], [['throw', { g: 'rock', gs: 0.9, h: 12 }], ['pulse', { n: 2, d: 0.05 }]]],
  aw: { add: [['cut', { a: -30, len: 22, w: 2, c: ['#8aff6a', '#2a8a2a', '#ffffff'], d: 0.04 }]] }, crit: [['palm', { n: 3, r: 10 }], 'ring'] });      // 포스로 잡고 밀고 던진다. 각성하면 풀빛 칼이 한 줄
S('jeonwoochi', { c: ['#fff2a0', '#c8322c', '#ffffff'], snd: 'paper', body: 'float', hit: 'smoke',
  hits: [['charm', {}], ['charm', { n: 3, gap: 5 }], [['blast', { r: 9 }], ['smoke', { n: 4 }]]],
  aw: { c: ['#ffffff', '#3a6ab8', '#fff2a0'], add: [['smoke', { n: 2 }]] }, crit: [['charm', { n: 4 }], ['smoke', { n: 6 }]] });      // 부적 비, 막타에 부적이 터진다
S('curie', { c: ['#a8ff8a', '#2a7a4a', '#ffffff'], snd: 'pop', body: 'back', hit: 'bubble',
  hits: [['throw', { g: 'potion', gs: 0.9, h: 10 }], ['orb', { r: 2.6, n: 2, gap: 4 }], [['blast', { r: 10 }], ['smoke', { c: '#a8ff8a', n: 4 }]]],
  aw: { c: ['#d0ffb0', '#1a6a5a', '#ffffff'], add: [['shard', { n: 3 }]] }, crit: [['pulse', { n: 3 }], ['shard', { n: 5 }]] });      // 빛나는 돌의 병과 푸른 빛
S('gandalf', { c: ['#e8e8f8', '#5a5a78', '#ffffff'], snd: 'holy', body: 'lean', hit: 'shard',
  hits: [['swing', { g: 'staff', gs: 1 }], ['beam', { w: 3 }], [['smash', { g: 'staff' }], ['ring', { n: 2, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#8a8ab8', '#fff8d0'], add: [['ring', { n: 1 }]] }, crit: [['pillar', { h: 24, w: 7 }], 'shard'] });      // 지팡이로 치고 흰빛을 쏘고 땅을 내리친다
S('byeol', { c: ['#9ae0ff', '#3e5ed4', '#ffffff'], snd: 'holy', body: 'float', hit: 'star',
  hits: [['throw', { g: 'star', gs: 0.9, h: 10 }], ['throw', { g: 'star', n: 2, gap: 5, h: 6 }], [['drop', { g: 'star', n: 2, gap: 7 }], ['star', { n: 5 }]]],
  aw: { c: ['#fff0a0', '#464de1', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['drop', { g: 'star', n: 3, gap: 5 }], 'ring'] });      // 별을 던지고, 막타에 별 둘이 떨어진다
S('youngu', { c: ['#8ac8ff', '#27447a', '#ffffff'], snd: 'water', body: 'still', hit: 'bubble',
  hits: [['throw', { g: 'fish', gs: 1, h: 12 }], ['wave', { g: 'drop', n: 4 }], [['pillar', { h: 20, w: 8 }], ['drop', { n: 6 }]]],
  aw: { add: [['bubble', { n: 3 }]] }, crit: [['swarm', { g: 'fish', n: 4 }], 'bubble'] });      // 좋은 생각이 나면 고래가 솟는다
S('toru', { c: ['#ffb03a', '#a8401a', '#ffffff'], snd: 'mind', body: 'still', hit: 'ember',
  hits: [['pulse', { n: 2, r: 7 }], ['beam', { w: 2.5 }], [['disc', { g: 'hoop', gs: 1 }], ['ember', { n: 5 }]]],
  aw: { c: ['#ffd27a', '#2f4fa8', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['spin', { r: 13 }], 'ember'] });      // 손가락으로 그린 불꽃 고리
S('reed', { c: ['#5a8ae8', '#1c3566', '#ffffff'], snd: 'rubber', strike: 'Fist', body: 'lean', hit: 'pow',
  hits: [['whip', { g: 'fist', gs: 0.8, amp: 4 }], ['whip', { g: 'palm', gs: 0.8, amp: -5 }], [['bind', { n: 3, w: 1.6 }], ['fist', { d: 0.05 }]]],
  aw: { c: ['#8ab0ff', '#1c3566', '#ffffff'], s: 1.1 }, crit: [['grip', { r: 10 }], 'pow'] });      // 늘어나는 팔: 주먹, 손바닥, 휘감기
S('magneto', { c: ['#c9d2e4', '#a8322c', '#ffffff'], snd: 'coin', body: 'float', hit: 'gear',
  hits: [['throw', { g: 'gear', gs: 0.9, spin: 1, h: 6 }], ['coin', { n: 3, gap: 4 }], [['grip', { r: 10, c: ['#e0b0ff', '#5a2a6a', '#ffffff'] }], ['spike', { g: 'shard', n: 3 }]]],
  aw: { c: ['#e8eef8', '#7a2a8a', '#ffffff'], add: [['gear', { n: 2 }]] }, crit: [['blast', { r: 10 }], 'gear'] });      // 쇠붙이를 띄워 던지고, 막타에 쇠 조각이 솟는다
S('sentry', { c: ['#ffe07a', '#c88a1a', '#ffffff'], snd: 'holy', strike: 'Fist', body: 'dash', hit: 'pow',
  hits: [['fist', { gs: 1 }], ['beam', { w: 3, c: ['#fff0b0', '#c88a1a', '#ffffff'] }], [['fist', { gs: 1.2, rch: 6 }], ['blast', { r: 10, d: 0.05 }]]],
  aw: { c: ['#fff6c0', '#e8a01a', '#ffffff'], add: [['shard', { n: 3 }]] }, crit: [['pillar', { h: 24 }], 'shard'] });      // 금빛 주먹
S('frieren', { c: ['#f4f8ff', '#6a7ab8', '#ffffff'], snd: 'laser', body: 'still', hit: ['shard', ['petal', { n: 2 }]],
  hits: [['beam', { w: 2.4 }], ['beam', { n: 2, gap: 5, w: 2 }], [['beam', { w: 5 }], ['ring', { d: 0.06 }]]],
  aw: { c: ['#ffffff', '#c8a03a', '#fff8d0'], add: [['petal', { n: 3 }]] }, crit: [['beam', { w: 6, n: 3, gap: 4 }], 'shard'] });      // 이제는 누구나 쓰는 졸트라크, 꽃밭의 꽃잎 하나
S('law', { c: ['#8ad8ff', '#2a5a9a', '#ffffff'], snd: 'blade', body: 'low', hit: 'cube',
  hits: [['cut', { a: -10, len: 28, w: 1.6 }], ['cross', { len: 22, w: 1.4 }], [['pulse', { n: 1, r: 12 }], ['cube', { n: 5 }]]],
  aw: { c: ['#bfe8ff', '#c8a01a', '#ffffff'], add: [['cube', { n: 2 }]] }, crit: [['spin', { r: 13, w: 1.6 }], ['cube', { n: 6 }]] });      // 푸른 막 안에서 썰고, 네모 조각으로 뒤섞는다
S('shoto', { c: ['#ff8a5a', '#2f4fa8', '#ffffff'], snd: 'fire', body: 'still', hit: ['frost', 'ember'],
  hits: [['fire', {}], ['ice', { c: ['#bdeeff', '#2f4fa8', '#ffffff'] }], [['spike', { g: 'shard', n: 3, c: ['#bdeeff', '#2f4fa8', '#ffffff'] }], ['fire', { d: 0.05 }]]],
  aw: { add: [['flame', { n: 2 }]] }, crit: [['wave', { g: 'shard', n: 5, c: ['#bdeeff', '#2f4fa8', '#ffffff'] }], 'flame'] });      // 왼손은 불, 오른손은 얼음, 막타는 얼음 위에 불
S('megumi', { c: ['#6a7aaa', '#14141f', '#c8d8ff'], snd: 'dark', body: 'low', hit: 'smoke',
  hits: [['bite', { r: 8 }], ['swarm', { g: 'bird', n: 3 }], [['bite', { r: 10 }], ['smoke', { n: 5 }]]],
  aw: { c: ['#8a9aca', '#0a0a14', '#ffffff'], add: [['smoke', { n: 2 }]] }, crit: [['grip', { r: 10 }], 'smoke'] });      // 그림자 개가 물고, 새가 쪼고, 다시 문다
S('jogo', { c: ['#ff7a2a', '#3a2a2a', '#ffd04a'], snd: 'boom', body: 'lean', hit: 'ember',
  hits: [['blast', { r: 8 }], ['fire', { gs: 1 }], [['spike', { g: 'flame', n: 3 }], ['ember', { n: 6 }]]],
  aw: { c: ['#ffa04a', '#2a1a1a', '#ffe07a'], add: [['crack', {}]] }, crit: [['pillar', { h: 24, w: 9 }], ['flame', { n: 5 }]] });      // 머리의 화산: 터지고, 던지고, 땅에서 불이 솟는다
S('rukia', { c: ['#e8f8ff', '#5a8ac8', '#ffffff'], snd: 'ice', body: 'low', hit: 'snow',
  hits: [['slash', { a: -20, w: 2 }], ['nick', { a: 20 }], [['pulse', { n: 1, r: 10 }], ['pillar', { h: 20, w: 7 }]]],
  aw: { c: ['#ffffff', '#7a9ae8', '#e8f8ff'], add: [['snow', { n: 3 }]] }, crit: [['spike', { g: 'shard', n: 4 }], 'snow'] });      // 흰 칼로 베고, 막타는 둥근 달을 그려 얼린다
S('jongin', { c: ['#ff8a3a', '#c8322c', '#ffffff'], snd: 'fire', body: 'back', hit: 'flame',
  hits: [['spear', {}], ['fire', { gs: 0.9 }], [['spear', { gs: 1.1 }], ['blast', { r: 9, d: 0.05 }]]],
  aw: { c: ['#ffb05a', '#a8221a', '#fff0b0'], add: [['ember', { n: 3 }]] }, crit: [['pillar', { h: 22 }], 'ember'] });      // 불로 빚은 창
S('rai', { c: ['#ff4a5a', '#5a0a1a', '#ffffff'], snd: 'dark', body: 'still', hit: 'slit',
  hits: [['whip', { amp: 6, w: 2 }], ['claw', { n: 3, w: 1.6 }], [['grip', { r: 10 }], ['spike', { g: 'thorn', n: 3 }]]],
  aw: { c: ['#ff6a7a', '#3a0010', '#ffe0e8'], add: [['slit', {}]] }, crit: [['pulse', { n: 3 }], 'slit'] });      // 붉은 기운의 채찍과 손톱, 막타는 땅에서 붉은 가시
S('gangrim', { c: ['#ff5a4a', '#22222c', '#ffffff'], snd: 'whip', body: 'lean', hit: 'slit',
  hits: [['bind', { n: 2, w: 1.4 }], ['cut', { a: -40, len: 26 }], [['bind', { n: 4, w: 1.2 }], ['cut', { a: 30, d: 0.05 }]]],
  aw: { add: [['ring', { n: 1, c: ['#ff8a7a', '#22222c', '#ffffff'] }]] }, crit: [['cross', {}], 'ring'] });      // 저승 차사의 붉은 밧줄과 칼
S('harry', { c: ['#ff6a5a', '#7a1c20', '#ffffff'], snd: 'zap', body: 'back', hit: 'spark',
  hits: [['zap', { w: 1.6 }], ['beam', { w: 2 }], [['zap', { n: 2 }], ['star', { n: 3 }]]],
  aw: { c: ['#d8f6ff', '#5a7ab8', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['beam', { w: 4, c: ['#d8f6ff', '#5a7ab8', '#ffffff'] }], 'ring'] });      // 지팡이 끝의 붉은 빛, 각성하면 은빛
S('hermione', { c: ['#c8a8ff', '#5a3a8a', '#ffffff'], snd: 'paper', body: 'back', hit: 'feather',
  hits: [['throw', { g: 'feather', gs: 0.9, h: 14 }], ['zap', { w: 1.2 }], [['drop', { g: 'rock', gs: 0.8, h: 22 }], ['chip', { n: 4 }]]],
  aw: { c: ['#e0c8ff', '#8a2a2a', '#ffffff'], add: [['page', { n: 2 }]] }, crit: [['bind', { n: 3 }], 'star'] });      // 깃털을 띄우고, 막타에 띄운 돌을 떨어뜨린다. 치명타는 몸을 굳히는 주문
S('dumbledore', { c: ['#ffb03a', '#c8322c', '#ffffff'], snd: 'fire', body: 'still', hit: 'ember',
  hits: [['throw', { g: 'bird', gs: 1, h: 10 }], ['fire', {}], [['swarm', { g: 'bird', n: 2 }], ['flame', { n: 4 }]]],
  aw: { c: ['#ffd06a', '#7a5ad8', '#ffffff'], add: [['feather', { n: 2 }]] }, crit: [['ring', { n: 2 }], ['feather', { n: 4 }]] });      // 불새와 불


S('wanda', { c: ['#ff4a6a', '#7a1a2a', '#ffffff'], snd: 'mind', body: 'float', hit: 'shard',
  hits: [['thread', { n: 3, fan: 12 }], ['grip', { r: 9 }], [['blast', { r: 10 }], ['chip', { n: 4 }]]],
  aw: { c: ['#ff2a4a', '#4a0a1a', '#ffd0d8'], add: [['chip', { n: 2 }]] }, crit: [['drop', { g: 'rock', n: 2, gap: 6 }], 'chip'] });      // 붉은 실, 조이기, 떠오른 돌이 터진다
S('jeangrey', { c: ['#ff8ad0', '#7a2a5a', '#ffffff'], snd: 'mind', body: 'float', hit: 'ring',
  hits: [['grip', { r: 8 }], ['throw', { g: 'rock', gs: 0.9, h: 14 }], [['fire', { c: ['#ff9a3a', '#c8401a', '#ffe45c'] }], ['feather', { n: 3, c: ['#ffb03a', '#c8401a', '#fff'] }]]],
  aw: { c: ['#ffb03a', '#c8401a', '#ffe45c'], add: [['feather', { n: 2, c: ['#ffb03a', '#c8401a', '#fff'] }]] }, crit: [['grip', { r: 11 }], ['flame', { n: 4 }]] });      // 마음의 힘으로 쥐고 던진다. 막타는 불새의 불
S('endeavor', { c: ['#ff6a1a', '#a8321a', '#ffd04a'], snd: 'fire', strike: 'Fist', body: 'dash', hit: 'flame',
  hits: [['fist', { gs: 1 }], ['fire', { gs: 1 }], [['dash', { n: 2, w: 3 }], ['flame', { n: 5 }]]],
  aw: { c: ['#fff0d0', '#c8501a', '#ffb03a'], add: [['ember', { n: 3 }]] }, crit: [['pillar', { h: 24, w: 9 }], 'ember'] });      // 불주먹, 불덩이, 막타는 몸째 불줄
S('zatanna', { c: ['#c8a0ff', '#4a2a7a', '#ffffff'], snd: 'paper', body: 'still', hit: 'card',
  hits: [['card', { n: 2, gap: 4 }], ['bind', { n: 2, w: 1.4, c: ['#c8a05a', '#5a3a1a', '#ffffff'] }], [['throw', { g: 'mag_hat', gs: 1, h: 10, c: ['#22222c', '#c8322c', '#ffffff'] }], ['feather', { n: 3, c: ['#ffffff', '#8a8aa0', '#ffffff'] }]]],
  aw: { c: ['#e0c8ff', '#9a5ae8', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['card', { n: 4, gap: 3 }], 'star'] });      // 카드, 밧줄, 막타는 모자에서 비둘기 깃털
S('saruman', { c: ['#b89aff', '#3a2a6a', '#ffffff'], snd: 'mind', body: 'still', hit: 'ring',
  hits: [['pulse', { n: 3, r: 7 }], ['zap', { w: 1.4 }], [['swing', { g: 'staff', gs: 1, c: ['#5a5a68', '#22222c', '#ffffff'] }], ['blast', { r: 9, d: 0.05, c: ['#ff7a3a', '#a8221a', '#ffe07a'] }]]],
  aw: { c: ['#e0d0ff', '#7a5ad8', '#ffffff'], add: [['flame', { n: 2 }]] }, crit: [['pulse', { n: 3, r: 10 }], ['flame', { n: 4 }]] });      // 목소리의 물결, 번개, 막타는 쇠 지팡이와 땅 밑의 불
S('mcgonagall', { c: ['#c8c8d4', '#3a3a48', '#ffffff'], snd: 'heavy', body: 'lean', hit: 'chip',
  hits: [['swing', { g: 'sword', gs: 0.9 }], ['bash', { g: 'shield', gs: 0.9 }], [['smash', { g: 'mace', gs: 1 }], ['chip', { n: 5 }]]],
  aw: { c: ['#e0e0e8', '#a8282c', '#ffffff'], add: [['chip', { n: 2 }]] }, crit: [['smash', { g: 'mace', gs: 1.2 }], 'crack'] });      // 돌 기사의 칼, 방패, 철퇴
S('denken', { c: ['#9ad0e8', '#2a5a6a', '#ffffff'], snd: 'wind', body: 'lean', hit: 'leaf',
  hits: [['gust', { n: 2, r: 7 }], ['fist', { gs: 0.9, c: ['#e4ccb4', '#8a6a4a', '#ffffff'] }], [['spin', { r: 12, w: 2 }], ['leaf', { n: 4 }]]],
  aw: { add: [['fist', { gs: 0.8, c: ['#e4ccb4', '#8a6a4a', '#ffffff'], d: 0.06 }]] }, crit: [['spin', { r: 14, n: 3 }], 'pow'] });      // 돌개바람, 마력이 없으면 주먹, 막타는 회오리
S('mera', { c: ['#4ac8e8', '#145a66', '#ffffff'], snd: 'water', body: 'float', hit: 'drop',
  hits: [['throw', { g: 'shard', gs: 1, h: 8 }], ['water', { w: 4 }], [['spike', { g: 'shard', n: 3 }], ['drop', { n: 6 }]]],
  aw: { c: ['#8ae0ff', '#0a4a5a', '#ffffff'], add: [['drop', { n: 3 }]] }, crit: [['pillar', { h: 22, w: 8 }], 'drop'] });      // 모서리 진 굳은 물
S('yamamoto', { c: ['#ff6a1a', '#3a1a1a', '#ffd04a'], snd: 'fire', body: 'still', hit: 'flame',
  hits: [['slash', { a: -30, w: 4 }], ['rise', { r: 12, w: 4 }], [['spin', { r: 12, w: 3 }], ['flame', { n: 6 }]]],
  aw: { c: ['#3a2a2a', '#ff6a1a', '#ffd04a'], add: [['crack', {}]] }, crit: [['pillar', { h: 24, w: 9 }], 'ember'] });      // 불붙은 칼, 막타는 둘레를 감는 불. 각성하면 칼이 검게 그을린다
S('jiraiya', { c: ['#c8702a', '#5a2a1a', '#ffffff'], snd: 'boom', body: 'lean', hit: 'smoke',
  hits: [['throw', { g: 'mag_toad', gs: 1, h: 14 }], ['spike', { g: 'thorn', n: 3, c: ['#f4f4f8', '#8a8aa0', '#ffffff'] }], [['orb', { r: 5, c: ['#7ac8ff', '#2a6ad8', '#ffffff'] }], ['blast', { r: 9, d: 0.05, c: ['#bfe8ff', '#2a6ad8', '#ffffff'] }]]],
  aw: { add: [['ring', { n: 1, c: ['#ffb03a', '#c8702a', '#ffffff'] }]] }, crit: [['drop', { g: 'mag_toad', gs: 1.2, h: 30 }], 'smoke'] });      // 두꺼비, 흰 머리카락 바늘, 막타는 푸른 소용돌이 공
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var HF = DS.HITFX; if (!HF || !HF.set) return;
var S = HF.set, G = HF.glyph;

G('sha_fan', ['a', 'M0 0L-5.4-4.6Q0-7.4 5.4-4.6Z', 'b:0.6', 'M0 0L-3-6M0 0L0-6.6M0 0L3-6', 'c', 'M-1 0L1 0L1 1.6L-1 1.6Z']);
G('sha_scale', ['b:1.1', 'M0 5L0-5M-5-3.4L5-3.4M-5-3.4L-6.4 0M-5-3.4L-3.6 0M5-3.4L3.6 0M5-3.4L6.4 0', 'a', 'M-6.6 0L-3.4 0Q-5 1.8-6.6 0ZM3.4 0L6.6 0Q5 1.8 3.4 0Z', 'c', 'M-1.2-6.4L1.2-6.4L1.2-4.8L-1.2-4.8Z']);
G('sha_apple', ['a', 'M0-2.4Q3.6-4 4-0.4Q4.2 3.4 0 4Q-4.2 3.4-4-0.4Q-3.6-4 0-2.4Z', 'b:0.8', 'M0-2.4L0.6-4.6', 'c', 'M1-4.4Q3-5.6 3.4-4Q2-3.4 1-4.4Z']);


S('dracula', { c: ['#ff5a6e', '#4a0f1c', '#ffe0e6'], snd: 'dark', body: 'float', hit: [['bat', { n: 3 }]],
  hits: [['swarm', { g: 'bat', n: 4 }], ['bite', { r: 6, n: 4 }], [['swarm', { g: 'bat', n: 6, amp: 10 }], ['bite', { r: 7, d: 0.08 }]]],
  aw: { c: ['#ff8a9a', '#2a0610', '#ffffff'], add: [['bat', { n: 2 }]] }, crit: [['bite', { r: 8.5, n: 6 }], ['bat', { n: 5 }]] });

S('faust', { c: ['#f2d25c', '#8a5a1a', '#fff6cc'], snd: 'chain', body: 'pull', hit: 'spark',
  hits: [['chain', { g: 'ball', gs: 0.7 }], ['bind', { n: 3, w: 1 }], [['chain', { g: 'hook', gs: 0.9 }], ['ring', { d: 0.06 }]]],
  aw: { c: ['#ff5a4a', '#8a1410', '#ffe0d0'], add: [['flash', { n: 2 }]] }, crit: [['bind', { n: 5, w: 1.2 }], 'pow'] });

S('nostradamus', { c: ['#b89af0', '#1e1430', '#efe6ff'], snd: 'blade', body: 'still', hit: [['shard', { n: 3 }]],
  hits: [['nick', { a: -14, w: 2.4 }], ['beam', { w: 2.4, c: ['#c8a8ff', '#3a1f6a', '#fff'] }], [['grip', { r: 10, n: 4, c: ['#3a3048', '#0e0a16', '#b89af0'] }], ['shard', { n: 4, d: 0.08 }]]],
  aw: { c: ['#d8c8ff', '#2a1a48', '#ffffff'], add: [['cube', { n: 3 }]] }, crit: [['grip', { r: 12, n: 6 }], ['cube', { n: 5 }]] });

S('darthvader', { c: ['#ff4040', '#4a0606', '#ffe8e8'], snd: 'mind', body: 'still', hit: 'slit',
  hits: [['grip', { r: 8, n: 3 }], ['slash', { a: -30, w: 2.6, glow: 1 }], [['slash', { a: 20, w: 3, glow: 1, flip: 1 }], ['grip', { r: 9, d: 0.06 }]]],
  aw: { c: ['#ff6a5a', '#2a0404', '#ffffff'], add: [['ring', { n: 2 }]] }, crit: [['cross', { glow: 1, len: 28 }], ['grip', { r: 11, n: 5 }]] });

S('frankenstein', { c: ['#9a8ab8', '#2a2038', '#e0d8f0'], snd: 'dark', body: 'back', hit: [['smoke', { n: 3 }]],
  hits: [['swarm', { g: 'eye', n: 3, gs: 0.9 }], ['throw', { g: 'eye', gs: 1, h: 6, spin: 0 }], [['whip', { g: 'fang', amp: 10, w: 3 }], ['smoke', { n: 4, d: 0.08 }]]],
  aw: { c: ['#b8a8e0', '#1a1428', '#ffffff'], add: [['skull', { n: 1 }]] }, crit: [['swarm', { g: 'bug', n: 6, gs: 1 }], ['skull', { n: 2 }]] });

S('wednesday', { c: ['#e8e8e4', '#22222c', '#ffffff'], snd: 'pop', body: 'still', hit: [['ink', { n: 3 }]],
  hits: [['hand', { gs: 0.9, spin: 0 }], ['knife', { c: ['#c9d2e4', '#3a3a48', '#fff'] }], [['bind', { n: 3, w: 1, c: ['#e8e8e4', '#22222c', '#fff'] }], ['bubble', { n: 3, c: ['#9a5ad8', '#3a1a5a', '#fff'] }]]],
  aw: { c: ['#ffffff', '#14141f', '#e8e8e4'], add: [['ink', { n: 2 }]] }, crit: [['hand', { gs: 1.2 }], ['bubble', { n: 5, c: ['#9a5ad8', '#3a1a5a', '#fff'] }]] });

S('gumiho', { c: ['#ffb0d8', '#a83a7a', '#fff4fa'], snd: 'fire', body: 'float', hit: [['ember', { n: 3, c: ['#ff9ad0', '#a83a7a', '#fff'] }]],
  hits: [['orb', { r: 3.4, h: 6 }], ['claw', { n: 3, a: -10 }], [['fire', { gs: 1, c: ['#a8e0ff', '#3a5ad8', '#fff'] }], ['ember', { n: 4, d: 0.08 }]]],
  aw: { c: ['#ffffff', '#c83a8a', '#ffe8f4'], add: [['orb', { r: 2.4, n: 2, d: 0.05 }]] }, crit: [['claw', { n: 5, r: 12 }], ['heart', { n: 2 }]] });

S('medusa', { c: ['#ff8ad0', '#c8306a', '#ffffff'], snd: 'holy', body: 'still', hit: [['heart', { n: 3 }]],
  hits: [['beam', { w: 3, c: ['#ff9ad8', '#c8306a', '#fff'] }], ['kick', { r: 11, c: ['#ffd0e8', '#a8204a', '#fff'] }], [['throw', { g: 'heart', gs: 1.1 }], ['chip', { n: 5, c: ['#b8b0a8', '#5a5048', '#fff'] }]]],
  aw: { c: ['#ffb0e0', '#e0207a', '#ffffff'], add: [['heart', { n: 2 }]] }, crit: [['throw', { g: 'heart', gs: 1.2 }], ['crack', {}]] });

S('jekyll', { c: ['#ff5a6a', '#3a0812', '#ffe4e8'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['claw', { n: 2, r: 11, w: 2.2, a: -20 }], ['cross', { len: 26, w: 2.2 }], [['wide', { r: 13, w: 3.6 }], ['flame', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ff8a8a', '#2a040a', '#ffffff'], add: [['cut', { a: 30, len: 28, w: 1.6, d: 0.05 }]] }, crit: [['claw', { n: 4, r: 13 }], ['fire', { gs: 1.1, d: 0.06 }]] });

S('phantom', { c: ['#e03a5a', '#2a0410', '#ffc8d4'], snd: 'whip', body: 'still', hit: [['spark', { n: 3 }]],
  hits: [['whip', { g: 'thorn', amp: 10, w: 2.2 }], ['whip', { g: 'thorn', amp: -10, w: 2.2, y: -2 }], [['spike', { n: 3, g: 'thorn' }], ['claw', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ff5a7a', '#14020a', '#ffffff'], add: [['whip', { g: 'thorn', amp: 6, w: 1.4, d: 0.05 }]] }, crit: [['spike', { n: 5, g: 'thorn', gs: 1.1 }], 'ring'] });

S('muyeong', { c: ['#c87af0', '#2a1640', '#ffe0f8'], snd: 'blade', body: 'dash', hit: [['smoke', { n: 2, c: ['#5a3a7a', '#221534', '#fff'] }]],
  hits: [['throw', { g: 'kunai', n: 2, gap: 4, h: 2 }], ['dash', { n: 1, w: 2 }], [['throw', { g: 'kunai', n: 3, gap: 4 }], ['smoke', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ee6aad', '#221534', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['dash', { n: 3 }], ['smoke', { n: 6 }]] });

S('narutto', { c: ['#7a7a8a', '#0e0e16', '#ff4a4a'], snd: 'wind', body: 'still', hit: [['feather', { n: 3, c: ['#3a3a48', '#0e0e16', '#fff'] }]],
  hits: [['swarm', { g: 'bird', n: 4, c: ['#7a7a8a', '#0e0e16', '#ff4a4a'] }], ['fire', { c: ['#3a2a3a', '#0e0a10', '#ff5a5a'] }], [['shuriken', { n: 2, gap: 4 }], ['feather', { n: 4, d: 0.06 }]]],
  aw: { c: ['#4a4a58', '#0e0e16', '#ffd0d0'], add: [['flame', { n: 2, c: ['#2a1a2a', '#0e0a10', '#ff5a5a'] }]] }, crit: [['fire', { gs: 1.2, c: ['#2a1a2a', '#0e0a10', '#ff5a5a'] }], ['feather', { n: 4, c: ['#3a3a48', '#0e0e16', '#fff'] }]] });

S('tanosu', { c: ['#f2c84a', '#5a3a8a', '#fff6cc'], snd: 'heavy', strike: 'Fist', body: 'lean', hit: 'pow',
  hits: [['fist', { gs: 1, c: ['#f2c84a', '#8a6a1a', '#fff'] }], ['palm', { n: 2, c: ['#b88af0', '#3a2a5a', '#fff'] }], [['smash', { g: 'fist', gs: 1.1, c: ['#f2c84a', '#8a6a1a', '#fff'] }], ['crack', { d: 0.06 }]]],
  aw: { c: ['#ffe08a', '#7a4fa8', '#ffffff'], add: [['star', { n: 3 }]] }, crit: [['smash', { g: 'fist', gs: 1.2 }], ['blast', { r: 10, d: 0.05 }]] });

S('beida', { c: ['#5ae07a', '#0e4a1e', '#e8ffe8'], snd: 'zap', body: 'still', hit: [['flash', { n: 2, c: ['#7af09a', '#0e4a1e', '#fff'] }]],
  hits: [['beam', { w: 2.2 }], ['orb', { r: 3, h: -8, c: ['#5ae07a', '#0e4a1e', '#fff'] }], [['beam', { w: 3.6, n: 2, gap: 4 }], ['skull', { n: 1, d: 0.06, c: ['#7af09a', '#0e4a1e', '#fff'] }]]],
  aw: { c: ['#8aff9a', '#0a3a14', '#ffffff'], add: [['smoke', { n: 2, c: ['#3f8a4a', '#0e2a14', '#fff'] }]] }, crit: [['zap', { w: 2.6, jit: 6, c: ['#7af09a', '#0e4a1e', '#fff'] }], ['skull', { n: 2 }]] });

S('doom', { c: ['#7af09a', '#1f4a2a', '#f0fff4'], snd: 'boom', body: 'still', hit: [['shard', { n: 3, c: ['#7af09a', '#1f4a2a', '#fff'] }]],
  hits: [['blast', { r: 8, n: 2 }], ['fist', { c: ['#c9d2e4', '#3a3a48', '#fff'] }], [['zap', { w: 2, jit: 4, n: 2 }], ['ring', { d: 0.06 }]]],
  aw: { c: ['#a8ffb8', '#0e2a14', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['pillar', { h: 24, w: 7 }], ['shard', { n: 5 }]] });

S('mystique', { c: ['#4a7ae8', '#14245a', '#f2c84a'], snd: 'wind', strike: 'Fist', body: 'hop', hit: 'pow',
  hits: [['kick', { r: 11 }], ['jab', {}], [['front', { gs: 1 }], ['cube', { n: 4, d: 0.05, c: ['#4a7ae8', '#14245a', '#fff'] }]]],
  aw: { c: ['#6a9aff', '#0e1a48', '#ffd84a'], add: [['cube', { n: 2 }]] }, crit: [['kick', { r: 13 }], ['ring', { n: 2 }]] });

S('ghost', { c: ['#d8e0f0', '#4a4a5a', '#ffffff'], snd: 'wind', body: 'dash', hit: [['smoke', { n: 3, c: ['#d8e0f0', '#4a4a5a', '#fff'] }]],
  hits: [['dash', { n: 2, w: 2.4 }], ['glitch', { n: 3, len: 18 }], [['dash', { n: 3, w: 3 }], ['jab', { d: 0.06, c: ['#5a5a66', '#22222c', '#fff'] }]]],
  aw: { c: ['#f4f8ff', '#3a3a48', '#c9d2e4'], add: [['shard', { n: 2 }]] }, crit: [['dash', { n: 4, over: 10 }], ['ring', {}]] });

S('light', { c: ['#3a3a48', '#14141f', '#f4f0e8'], snd: 'paper', body: 'still', hit: [['page', { n: 2, c: ['#f4f0e8', '#3a3a48', '#fff'] }]],
  hits: [['page', { n: 2, c: ['#e8e4dc', '#14141f', '#ff4a4a'] }], ['cut', { a: -6, len: 22, w: 1.2, c: ['#f4f0e8', '#3a3a48', '#fff'] }], [['page', { n: 4, c: ['#e8e4dc', '#14141f', '#ff4a4a'] }], ['cut', { a: 60, len: 20, w: 1.6, d: 0.08, c: ['#ff4a4a', '#6a0a0a', '#fff'] }]]],
  aw: { c: ['#4a4a58', '#0e0e16', '#ff6a6a'], add: [['page', { n: 1, d: 0.05 }]] }, crit: [['page', { n: 6 }], ['skull', { n: 1, c: ['#e8e4dc', '#3a3a48', '#fff'] }]] });

S('dio', { c: ['#f2d25c', '#3f8a4a', '#fffbe0'], snd: 'coin', strike: 'Fist', body: 'rapid', hit: [['star', { n: 2 }]],
  hits: [['knife', { n: 2, gap: 4, c: ['#f2e8b0', '#8a7a2a', '#fff'] }], ['rush', { n: 5, c: ['#f2d25c', '#8a6a1a', '#fff'] }], [['knife', { n: 4, gap: 3, c: ['#f2e8b0', '#8a7a2a', '#fff'] }], ['star', { n: 3, d: 0.06 }]]],
  aw: { c: ['#fff08a', '#2f7a3a', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['rush', { n: 7 }], ['pow', {}]] });

S('madara', { c: ['#ff8a3a', '#5a1c1c', '#ffe8c8'], snd: 'fire', body: 'lean', hit: [['ember', { n: 3 }]],
  hits: [['fire', { gs: 1 }], ['swing', { g: 'pan', gs: 0.9, c: ['#c84a3a', '#3a1a1a', '#fff'] }], [['smash', { g: 'rock', gs: 1, h: 14, c: ['#8a6a5a', '#3a2a24', '#ff8a3a'] }], ['chip', { n: 4, d: 0.08 }]]],
  aw: { c: ['#ffb05a', '#3a0e0e', '#ffffff'], add: [['flame', { n: 2 }]] }, crit: [['smash', { g: 'rock', gs: 1.2, h: 16, c: ['#8a6a5a', '#3a2a24', '#ff8a3a'] }], ['crack', {}]] });

S('makima', { c: ['#ff6a6a', '#5a1a1a', '#ffeedd'], snd: 'gun', body: 'still', hit: [['ring', { n: 1 }]],
  hits: [['bullet', { muz: 2, len: 8, w: 1.2 }], ['grip', { r: 7, n: 2, c: ['#e8d0c0', '#5a1a1a', '#fff'] }], [['bullet', { n: 2, muz: 3 }], ['pulse', { n: 2, r: 6, d: 0.06 }]]],
  aw: { c: ['#ff8a7a', '#3a0a0a', '#ffffff'], add: [['pulse', { n: 1, r: 5 }]] }, crit: [['bullet', { n: 3, muz: 3 }], ['ring', { n: 2 }]] });

S('mahito', { c: ['#8ab8c8', '#2a3a48', '#e8f4f8'], snd: 'mind', strike: 'Fist', body: 'low', hit: [['cube', { n: 3, c: ['#8ab8c8', '#2a3a48', '#fff'] }]],
  hits: [['palm', { n: 2, r: 8 }], ['whip', { g: 'hand', amp: 6, w: 2.6 }], [['spike', { n: 3, g: 'thorn', c: ['#a8c8d8', '#2a3a48', '#fff'] }], ['palm', { d: 0.05 }]]],
  aw: { c: ['#a8e0f0', '#1a2a38', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['palm', { n: 3, r: 11 }], ['bone', { n: 3 }]] });

S('hisoka', { c: ['#ff7aa8', '#8a2a5a', '#fff0f6'], snd: 'paper', body: 'float', hit: [['card', { n: 2 }]],
  hits: [['card', { spin: 1 }], ['whip', { g: 'heart', amp: -8, w: 1.6, c: ['#ff9ac8', '#c83a80', '#fff'] }], [['card', { n: 3, gap: 4 }], ['card', { n: 3, d: 0.06, c: ['#f4f0e8', '#c83a80', '#fff'] }]]],
  aw: { c: ['#ffa8c8', '#c84a9a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['card', { n: 4, gap: 3 }], ['heart', { n: 3 }]] });

S('sooyoung', { c: ['#4a4a5a', '#14141f', '#f4f0e8'], snd: 'fire', body: 'dash', hit: [['flame', { n: 3, c: ['#3a3a48', '#14141f', '#c9d2e4'] }]],
  hits: [['stab', { g: 'knife', len: 18, c: ['#c9d2e4', '#22222c', '#fff'] }], ['fire', { c: ['#2a2a34', '#0e0e16', '#c9d2e4'] }], [['flurry', { n: 3, len: 16, c: ['#c9d2e4', '#22222c', '#fff'] }], ['stab', { g: 'knife', d: 0.06, y: 4 }]]],
  aw: { c: ['#5a5a6a', '#0e0e16', '#ffffff'], add: [['ember', { n: 2, c: ['#3a3a48', '#0e0e16', '#fff'] }]] }, crit: [['flurry', { n: 5 }], ['flame', { n: 5, c: ['#3a3a48', '#14141f', '#c9d2e4'] }]] });

S('frank', { c: ['#a86ae8', '#2a1448', '#f2e4ff'], snd: 'dark', body: 'lean', hit: [['shard', { n: 3, c: ['#a86ae8', '#2a1448', '#fff'] }]],
  hits: [['spear', { gs: 1 }], ['rise', { r: 12, w: 3.6 }], [['spike', { n: 3, g: 'spear', gs: 0.9 }], ['shard', { n: 4, d: 0.06 }]]],
  aw: { c: ['#c88aff', '#1a0a30', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['spike', { n: 5, g: 'spear', gs: 1.1 }], ['ring', {}]] });

S('agwi', { c: ['#e8c64a', '#3a3a48', '#fff8e0'], snd: 'paper', body: 'still', hit: [['card', { n: 2, c: ['#d8342c', '#3a3a48', '#fff'] }]],
  hits: [['throw', { g: 'tile', gs: 0.9, h: 2, spin: 0 }], ['cut', { a: 70, len: 18, w: 3, c: ['#c9c2b4', '#3a3a48', '#fff'] }], [['throw', { g: 'tile', n: 3, gap: 4 }], ['card', { n: 3, d: 0.06, c: ['#d8342c', '#3a3a48', '#fff'] }]]],
  aw: { c: ['#ffe08a', '#22222c', '#ffffff'], add: [['coin', { n: 2 }]] }, crit: [['throw', { g: 'tile', gs: 1.2 }], ['card', { n: 5, c: ['#d8342c', '#3a3a48', '#fff'] }]] });

S('joker', { c: ['#9ad85a', '#5a2a8a', '#f8ffe8'], snd: 'pop', body: 'hop', hit: [['smoke', { n: 3, c: ['#9ad85a', '#3a5a1a', '#fff'] }]],
  hits: [['gust', { r: 8, n: 2, c: ['#9ad85a', '#3a5a1a', '#fff'] }], ['bomb', { gs: 0.9, c: ['#7a4fa8', '#3a2a5a', '#fff'] }], [['blast', { r: 10, c: ['#9ad85a', '#7a4fa8', '#fff'] }], ['star', { n: 3, d: 0.06 }]]],
  aw: { c: ['#c8ff7a', '#3a1a5a', '#ffffff'], add: [['pow', { n: 1 }]] }, crit: [['blast', { r: 12 }], ['petal', { n: 4, c: ['#ff9db8', '#7a4fa8', '#fff'] }]] });

S('snape', { c: ['#d8f0e0', '#16161e', '#ffffff'], snd: 'blade', body: 'still', hit: 'slit',
  hits: [['cut', { a: -40, len: 24, w: 1.6 }], ['cross', { len: 22, w: 1.4 }], [['throw', { g: 'potion', gs: 1, c: ['#7ac45a', '#2a4a1a', '#fff'] }], ['bubble', { n: 4, d: 0.06, c: ['#7ac45a', '#2a4a1a', '#fff'] }]]],
  aw: { c: ['#e8fff0', '#0e0e16', '#c9d2e4'], add: [['cut', { a: 35, len: 22, w: 1.2, d: 0.05 }]] }, crit: [['cross', { len: 28, w: 2 }], ['bubble', { n: 5, c: ['#7ac45a', '#2a4a1a', '#fff'] }]] });

S('sauron', { c: ['#ff9a3a', '#3a1a14', '#fff0c8'], snd: 'fire', body: 'lean', hit: [['ember', { n: 3 }]],
  hits: [['eyebeam', { w: 2.4 }], ['smash', { g: 'mace', gs: 1, c: ['#4a4a58', '#22222c', '#ff9a3a'] }], [['swing', { g: 'mace', gs: 1.05, c: ['#4a4a58', '#22222c', '#ff9a3a'] }], ['flame', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ffc85a', '#2a0e08', '#ffffff'], add: [['ember', { n: 2 }]] }, crit: [['pillar', { h: 26, w: 7, c: ['#ff9a3a', '#5a1a0a', '#fff'] }], ['ember', { n: 6 }]] });

S('orochimaru', { c: ['#d8c8ff', '#3a2052', '#f2d25c'], snd: 'whip', body: 'low', hit: [['spark', { n: 2 }]],
  hits: [['whip', { g: 'fang', amp: 7, w: 2.6 }], ['whip', { g: 'fang', amp: -9, w: 2, y: -2, c: ['#ece6e0', '#3a2052', '#f2d25c'] }], [['stab', { g: 'katana', len: 22, c: ['#c9d2e4', '#3a3a48', '#fff'] }], ['whip', { g: 'fang', amp: -7, w: 2, d: 0.06 }]]],
  aw: { c: ['#f0e8ff', '#2a1040', '#f2d25c'], add: [['whip', { g: 'fang', amp: 9, w: 1.6, d: 0.05 }]] }, crit: [['bite', { r: 8.5, n: 6, c: ['#ece6e0', '#3a2052', '#fff'] }], ['ring', {}]] });

S('chrollo', { c: ['#c8a0e8', '#22222c', '#f4ecd8'], snd: 'paper', body: 'lean', hit: [['page', { n: 2, c: ['#f4ecd8', '#8a5a3a', '#fff'] }]],
  hits: [['swing', { g: 'knife', gs: 0.9, r: 10 }], ['page', { n: 2, c: ['#f4ecd8', '#8a5a3a', '#fff'] }], [['orb', { n: 3, gap: 4, r: 2.6, c: ['#e0342c', '#4a8ae8', '#5ac85a'] }], ['page', { n: 2, d: 0.06, c: ['#f4ecd8', '#8a5a3a', '#fff'] }]]],
  aw: { c: ['#e8d8ff', '#14141f', '#f4ecd8'], add: [['page', { n: 1, d: 0.05 }]] }, crit: [['orb', { n: 4, r: 3 }], ['page', { n: 5, c: ['#f4ecd8', '#8a5a3a', '#fff'] }]] });

S('douma', { c: ['#e8c64a', '#3a5a7a', '#fff8e0'], snd: 'ice', body: 'spin', hit: [['frost', { n: 3, c: ['#a8e0f0', '#3a5a7a', '#fff'] }]],
  hits: [['swing', { g: 'sha_fan', gs: 1, r: 10, c: ['#e8c64a', '#8a6a1a', '#fff'] }], ['ice', { c: ['#a8e0f0', '#3a5a7a', '#fff'] }], [['gust', { r: 9, n: 2, c: ['#d8f4ff', '#3a5a7a', '#fff'] }], ['snow', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffe08a', '#2a4a6a', '#ffffff'], add: [['frost', { n: 2 }]] }, crit: [['swing', { g: 'sha_fan', gs: 1.2, r: 12 }], ['frost', { n: 6, sp: 1.3 }]] });

S('palpatine', { c: ['#a8c8ff', '#2a3a6a', '#ffffff'], snd: 'zap', body: 'still', hit: [['flash', { n: 2 }]],
  hits: [['zap', { w: 1.8, jit: 5 }], ['nick', { a: 25, w: 2.4, glow: 1, c: ['#ff4a4a', '#5a0606', '#fff'] }], [['zap', { w: 2.4, jit: 6, n: 3 }], ['flash', { n: 4, d: 0.05 }]]],
  aw: { c: ['#d8e8ff', '#1a2a5a', '#ffffff'], add: [['zap', { w: 1, jit: 4, d: 0.05 }]] }, crit: [['zap', { w: 3, jit: 7, n: 3 }], ['ring', { n: 2 }]] });

S('bellatrix', { c: ['#f080c0', '#5a2a4a', '#fff0f8'], snd: 'dark', body: 'spin', hit: [['star', { n: 2, c: ['#f080c0', '#5a2a4a', '#fff'] }]],
  hits: [['orb', { r: 2.8, h: 10 }], ['knife', { c: ['#c9d2e4', '#3a3a48', '#fff'] }], [['zap', { w: 2, jit: 8, c: ['#f080c0', '#5a2a4a', '#fff'] }], ['bubble', { n: 3, d: 0.06, c: ['#b86ae8', '#3a1a5a', '#fff'] }]]],
  aw: { c: ['#ffa8e0', '#3a1030', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['orb', { r: 3.6, n: 3, h: 12 }], ['skull', { n: 1, c: ['#f080c0', '#5a2a4a', '#fff'] }]] });

S('raven', { c: ['#7a5ad8', '#1a1030', '#e8e0ff'], snd: 'dark', body: 'float', hit: [['feather', { n: 3, c: ['#2a2a6a', '#0e0a20', '#fff'] }]],
  hits: [['throw', { g: 'bird', gs: 1, h: 4, c: ['#2a2a6a', '#0e0a20', '#9a7aff'] }], ['claw', { n: 3, r: 10, c: ['#7a5ad8', '#1a1030', '#fff'] }], [['blast', { r: 10, c: ['#4a2a8a', '#0e0a20', '#c8b0ff'] }], ['feather', { n: 4, d: 0.06 }]]],
  aw: { c: ['#9a7aff', '#0e0a20', '#ff4a4a'], add: [['star', { n: 2, c: ['#c8322c', '#2a0a0a', '#fff'] }]] }, crit: [['throw', { g: 'bird', gs: 1.2 }], ['blast', { r: 12 }]] });

S('aura', { c: ['#e8c64a', '#5a3a6a', '#fff8d8'], snd: 'holy', body: 'still', hit: [['ember', { n: 3, c: ['#a8e0c8', '#2a5a48', '#fff'] }]],
  hits: [['swing', { g: 'sha_scale', gs: 1, r: 10 }], ['stab', { g: 'sword', len: 18, c: ['#8a8a98', '#3a3a48', '#fff'] }], [['smash', { g: 'sha_scale', gs: 1, h: 14 }], ['ember', { n: 4, d: 0.08, c: ['#a8e0c8', '#2a5a48', '#fff'] }]]],
  aw: { c: ['#ffe08a', '#3a2448', '#ffffff'], add: [['ember', { n: 2, c: ['#a8e0c8', '#2a5a48', '#fff'] }]] }, crit: [['smash', { g: 'sha_scale', gs: 1.2, h: 16 }], ['ring', { c: ['#a8e0c8', '#2a5a48', '#fff'] }]] });

S('hela', { c: ['#7ac88a', '#16141c', '#e8fff0'], snd: 'heavy', body: 'lean', hit: [['shard', { n: 3, c: ['#3a3a48', '#16141c', '#7ac88a'] }]],
  hits: [['throw', { g: 'sword', gs: 1, h: 0, spin: 0, c: ['#3a3a48', '#16141c', '#7ac88a'] }], ['slash', { a: -26, w: 3, c: ['#3a3a48', '#16141c', '#a8f0b8'] }], [['spike', { n: 3, g: 'sword', gs: 0.9, c: ['#3a3a48', '#16141c', '#7ac88a'] }], ['crack', { d: 0.06 }]]],
  aw: { c: ['#a8f0b8', '#0e0e14', '#ffffff'], add: [['throw', { g: 'sword', gs: 0.8, d: 0.05, spin: 0 }]] }, crit: [['spike', { n: 5, g: 'sword', gs: 1.1 }], ['shard', { n: 5 }]] });

S('ryuk', { c: ['#e83a3a', '#22222c', '#f2d25c'], snd: 'pop', body: 'float', hit: [['feather', { n: 2, c: ['#22222c', '#0e0e16', '#fff'] }]],
  hits: [['throw', { g: 'sha_apple', gs: 1, h: 6, spin: 1 }], ['claw', { n: 3, r: 10, c: ['#5a5a6a', '#14141f', '#fff'] }], [['swarm', { g: 'feather', n: 5, c: ['#22222c', '#0e0e16', '#5a5a6a'] }], ['claw', { n: 2, d: 0.06, c: ['#5a5a6a', '#14141f', '#fff'] }]]],
  aw: { c: ['#ff5a5a', '#14141f', '#f2d25c'], add: [['feather', { n: 2, c: ['#22222c', '#0e0e16', '#fff'] }]] }, crit: [['throw', { g: 'sha_apple', gs: 1.2 }], ['feather', { n: 6, c: ['#22222c', '#0e0e16', '#fff'] }]] });
})();

;document.getElementById('firstLight').parts++;
