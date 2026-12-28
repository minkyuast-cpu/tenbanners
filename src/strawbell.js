// 못 셋이 멀리 박힌 뒤, 손 가까이 묶은 짚 인형의 못을 쳐서 한꺼번에 울린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var pi=Math.PI,cos=Math.cos,sin=Math.sin,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#160d24',dark='#32254a',iron='#625982',tin='#c7d5f4',white='#fffdf0';
var night='#32338d',blue='#526dff',ice='#67edff',wine='#90153b',red='#ff2546',rose='#ff8494';
var wood='#b4592f',hay='#efa442',gold='#ffcc58',cream='#fff6ab';
function pos(w){return {x:w.x*16+8,y:w.y*16+7};}
function read(c,ev,i){
  var a=c.straw,e=ev[i],v=c.V,b={at:v.gclk,j:e.i,hits:[]};
  a.taps.push(b);
  if(e.last){a.end=b.at;if(c.stars)c.stars.t=c.stars.dur;}
  if(e.i===2&&e.t==='beat')a.lift=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    a.tid=h.id;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect'){
      b.hits.push(h.id);b.point=pos(w);
      if(e.last)a.blow=b.point;
      else a.pins[e.i]=b;
    }
    if(!e.last)continue;
    if(h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))a.from=pos(w);
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.loss=-h.v;
    if(h.t==='status'&&h.s==='slow'&&!w.u.dead){
      var slow=w.u.st.slow;
      if(slow&&slow.t>0&&!slow.p&&(!c.ally||slow.by===a.id)){
        M.clasp(c,w,'st','slow',tie);a.slow=h.id;
      }
    }
  }
  if(!b.hits.length)return;
  if(e.last){
    c.boom(a.big?'thunderBig':'slam').sfx('guard').stop(a.big?.089:.062).shake(a.big?.36:.23);
    if(!c.calm)c.light((a.blow.x-8)/16,(a.blow.y-7)/16,39,a.big?red:blue,.74,.44);
  }else if(e.t==='beat')c.sfx(e.i===2?'runeTick':'arrow').shake(.09);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('nobara',big),{guest:'nobara',tier:big?5:4,own:1,
    motion:big?'못 셋을 두 번씩 울린 뒤 검은 번개로 밀어내기':'못 셋을 걸고 짚 인형의 못을 내리치기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(c.e.dur+.28).castPose(big?red:ice).sfx('curse');
      var a=M.bindCast(c,'straw',read,{big:big,tid:M.castTarget(c),origin:pos({x:c.ux,y:c.uy}),
        aim:pos({x:c.cx,y:c.cy}),s:c.dx<0?-1:1,span:c.e.dur,taps:[],pins:[],loss:0,
        beats:c.S.beats,plan:c.S.tempo.pieces?M.beatTimes(c.S):c.S.beats});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('strawKnot',{a:a,dur:a.span+.9});
        c.fx('wi_jjk_nobara',{a:a,dur:a.span+.82});
      }
    },cancel:M.cancelCast
  });
});
function block(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function glint(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,c,[-12,0,-2,-2,0,-13,2,-2,12,0,2,2,0,13,-2,2]);
  poly(g,white,[-8,0,-1,-1,0,-9,1,-1,8,0,1,1,0,9,-1,1]);g.restore();
}
// 못의 뾰족한 끝이 원점. 두 번째 타격에는 머리가 한 번 더 들어간다.
function nail(g,big){
  poly(g,ink,[-22,-5,-17,-5,-17,-2,-5,-2,1,0,-5,2,-17,2,-17,5,-22,5]);
  poly(g,iron,[-19,-1,-5,-1,-1,0,-5,1,-19,1]);
  poly(g,white,[-18,-1,-5,-1,-2,0,-18,0]);
  block(g,big?red:blue,-21,-4,3,8);
  block(g,big?cream:ice,-21,-4,2,4);
  block(g,ink,-15,-2,3,4);block(g,gold,-15,-2,2,2);
}
function hammer(g,big){
  block(g,ink,-20,-3,8,38);block(g,wood,-19,-2,5,35);
  block(g,hay,-16,1,2,31);
  block(g,ink,-21,21,10,14);
  for(var j=0;j<3;j++)poly(g,j%2?wine:red,[-20,23+j*4,-12,21+j*4,-12,24+j*4,-20,26+j*4]);
  poly(g,ink,[-35,0,-30,-7,-21,-10,-12,-10,-8,-7,-6,-10,0,-10,1,-8,1,8,-1,10,-7,10,-9,7,-20,9,-23,4,-29,4,-35,7,-33,2]);
  poly(g,big?wine:iron,[-34,2,-29,-6,-21,-8,-13,-8,-8,-5,-7,5,-19,7,-22,2,-29,2,-33,5,-30,0]);
  poly(g,big?red:tin,[-33,1,-29,-6,-21,-8,-13,-8,-9,-5,-21,-4,-28,-3]);
  poly(g,dark,[-29,1,-22,-4,-10,-3,-10,4,-20,6,-21,1]);
  block(g,iron,-7,-9,6,18);block(g,big?red:ice,-4,-9,4,17);
  block(g,white,-3,-8,2,10);block(g,ink,-8,-6,2,12);
  poly(g,ink,[-24,-1,-17,-8,-10,-1,-17,6]);
  poly(g,big?gold:ice,[-22,-1,-17,-6,-12,-1,-17,4]);
  poly(g,big?red:night,[-20,-1,-17,-4,-14,-1,-17,2]);
  block(g,white,-18,-3,2,2);
  if(big)glint(g,-5,-8,-.18,.62,cream);
}
// 짚단의 잘린 끝과 꼬인 줄을 따로 그려 작은 화면에서도 묶은 모양을 남긴다.
function bundle(g,x,y,r,n){
  place(g,x,y,r,1);
  poly(g,ink,[-4,0,-6,-n,-3,2-n,-2,-n-2,1,2-n,5,-n,4,0]);
  poly(g,wood,[-3,0,-5,2-n,-2,4-n,-2,1-n,1,4-n,4,2-n,3,0]);
  poly(g,hay,[-2,0,-3,2-n,1,5-n,3,3-n,2,0]);
  poly(g,cream,[-1,0,-2,1-n,1,5-n,0,0]);
  block(g,wine,-4,4-n,8,3);block(g,red,-2,4-n,5,2);g.restore();
}
function straw(g,big){
  bundle(g,-1,3,-2.71,17);bundle(g,1,3,2.64,17);
  bundle(g,-2,-2,-1.39,14);bundle(g,2,-2,1.22,14);
  poly(g,ink,[-6,-17,-2,-21,5,-19,7,-13,4,-8,6,3,4,9,-4,9,-7,2,-4,-9,-7,-12]);
  poly(g,wood,[-5,-17,-1,-20,4,-18,6,-13,3,-8,4,7,-3,8,-5,1,-3,-8,-6,-13]);
  poly(g,hay,[-3,-18,1,-19,4,-16,4,-11,1,-9,3,6,-2,6,-2,-10,-4,-13]);
  poly(g,cream,[-2,-17,1,-18,3,-15,0,-14,1,-10,-1,-11]);
  poly(g,wood,[-4,-16,-3,-18,-1,-10,-3,-11]);
  poly(g,wood,[1,-18,2,-17,3,-12,2,-10]);
  poly(g,cream,[2,-18,4,-16,4,-12,3,-13]);
  block(g,ink,-5,-10,10,4);block(g,red,-4,-9,8,2);
  poly(g,ink,[-6,-6,0,-4,6,-6,7,6,2,8,-7,6]);
  poly(g,red,[-6,-5,6,3,6,6,-6,-2]);poly(g,rose,[-6,3,5,-5,5,-2,-6,6]);
  poly(g,ink,[-6,0,0,-6,6,0,0,6]);poly(g,big?red:blue,[-4,0,0,-4,4,0,0,4]);
  block(g,cream,-1,-1,2,2);
}
function rig(g,x,y,s,k,big,t,quiet,small){
  var recoil=quiet?0:sin(pi*sat(t/.29))*5,hit=ramp((k-.73)/.27),h=hit*7;
  var z=(big?1.03:.89)*(.48+.52*out(4*k));
  place(g,x,y,0,z);g.scale(s,1);
  g.globalAlpha*=(1-ramp(t/.57))*sat(k*8);
  place(g,h*.7,0,quiet?0:.16*hit-.08,1);
  straw(g,big);g.restore();
  place(g,h-2,0,0,.69);nail(g,big);g.restore();
  var a=quiet?-.09:-.64+.91*hit-.27*hit*hit-.047*recoil;
  if(big&&!small&&hit>0&&t<.25){
    stroke(g,-55,-19,-13,0,-24,11,wine,red);
    stroke(g,-58,-14,-14,0,-24,4,red,cream);
  }
  g.translate(-33+h,29);g.rotate(a);g.translate(16,-29);hammer(g,big);
  if(t>=0)glint(g,0,0,.06,1.37*(1-ramp(t/.32)),big?gold:ice);
  g.restore();
}
function point(a,v){
  var w=v.vu[a.tid];
  if(w&&w.u.veil)return;
  return w&&!w.gone?pos(w):a.blow||(!a.tid&&a.aim);
}
function thread(g,x,y,q,big,d){
  var dx=q.x-x,dy=q.y-y,l=Math.sqrt(dx*dx+dy*dy);
  place(g,x,y,Math.atan2(dy,dx),1);
  if(d<0)stroke(g,0,0,l,0,15,3,ink,big?red:ice);
  else {
    poly(g,ink,[0,0,l*.41,-9,l*.37,-3,l*.66,-12,l*.61,-4,l,0,l*.54,4,l*.58,-4,l*.27,6,l*.32,-2]);
    poly(g,big?red:blue,[0,0,l*.39,-7,l*.32,2,l*.62,-10,l*.58,-2,l,0,l*.56,2,l*.6,-7,l*.29,4,l*.36,-4]);
  }
  g.restore();
}
X.kind('strawKnot',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var q=point(a,v);if(!q)return;
  var d=a.end==null?-1:v.gclk-a.end,u=out(Math.max(0,d)/.56),s;
  if(a.end!=null&&!a.blow)return;
  if(a.from&&d<.6){
    for(s=-1;s<=1;s+=2)stroke(g,a.from.x,a.from.y+4*s,q.x,q.y+6*s,9*s,6*(1-u),dark,red);
  }
  place(g,q.x,q.y+6,0,1);
  g.globalAlpha*=1-ramp(d/.81);
  var l=14+18*u;
  oval(g,0,0,l*.79,5,ink);
  for(s=-1;s<=1;s+=2){
    stroke(g,-l,0,l,0,9*s,4,ink,a.big?red:ice);
    poly(g,a.big?gold:ice,[l*s,0,(l+4)*s,-2,(l+6)*s,0,(l+4)*s,2]);
  }
  g.restore();
}});
// 같은 못을 멀리 날린다. 중간 타격에서는 머리를 드러내고 다음 타격에서 더 깊게 박는다.
function fire(g,a,q,j,t,small,quiet){
  var x=q.x-a.origin.x,y=q.y-a.origin.y,d=Math.sqrt(x*x+y*y);
  var s=j-1,first=a.big?a.plan[2*j]:a.beats[j],fly=a.big?.146:.211;
  var k=ramp((t-first+fly)/fly),pin=a.pins[j],z=pin?1:k;
  if(!pin&&t>first+.026)return;
  var y0=s*11-15,x0=Math.min(19,d*.45),dx=d-2,dy=s*4;
  var u=pin&&pin.at!=null?ramp((t+a.at-pin.at)/.13):0;
  var i=pin?1-u:0,step=pin&&a.big&&pin.at<a.at+a.beats[j]-.014?-5:0;
  var tx=dx+step+i*2,ty=dy+step*.3*s;
  var h=quiet?0:-10*sin(pi*z);
  var x1=x0+(tx-x0)*z,y1=y0+(ty-y0)*z+h;
  g.save();g.translate(a.origin.x,a.origin.y);g.scale(a.s,1);g.rotate(Math.atan2(y,x*a.s));
  if(!small&&!pin)stroke(g,-20,y0,x1,y1,-7,6,a.big?wine:night,a.big?rose:ice);
  place(g,x1,y1,-s*(pin?.72:.13+.59*z),pin?.86:1);
  nail(g,a.big);
  if(pin&&i>0)glint(g,-1,0,.46,.8*i,a.big?red:ice);
  g.restore();g.restore();
}
function bolt(g,x,y,r,z,big){
  place(g,x,y,r,z);
  poly(g,ink,[0,-4,22,-8,18,-2,37,-6,32,0,51,-2,25,5,29,0,10,7,13,0,0,4]);
  poly(g,big?red:blue,[0,-2,20,-7,15,0,35,-5,30,1,48,-2,27,4,31,-2,12,5,15,-2,0,3]);
  poly(g,big?rose:ice,[1,0,18,-5,14,3,32,-3,14,4,16,-3]);
  g.restore();
}
function shatter(g,a,q,t,small,quiet){
  var u=sat(t/.61);if(u>=1)return;
  var k=out(u*3),r=1-ramp((u-.52)*2.08),z=(a.big?1.1:.89)*r;
  var hi=a.big?red:ice,lo=a.big?wine:blue,n=small?6:a.big?12:9;
  place(g,q.x,q.y,0,z);
  g.globalAlpha*=1-ramp((u-.59)/.41);
  if(a.big&&!small){
    for(var i=0;i<5;i++)bolt(g,0,0,i*2*pi/5+.27,k*(1-ramp((u-.4)*2.2)),true);
  }
  for(var j=0;j<n;j++){
    var b=j*2*pi/n-.16+(quiet?0:.19*u),l=(j%2?28:40)*k;
    var back=ramp((u-.41)*2.8);
    place(g,0,0,b,1);g.translate(12*back,0);g.scale(1-.51*back,1-.51*back);
    poly(g,ink,[4,-4,l*.59,-3,l,0,l*.36,5,4,5]);
    poly(g,a.big?dark:iron,[5,-3,l*.56,-2,l-2,0,l*.36,3,6,4]);
    poly(g,lo,[7,0,l*.51,-1,l-2,0,l*.36,3,9,3]);
    poly(g,hi,[7,0,l-3,0,l*.36,2]);
    if(j%2)poly(g,white,[8,-1,l*.8,0,11,1]);
    if(!small&&u>.13)poly(g,j%2?gold:hi,[l+4,0,l+8,-2,l+10,1,l+6,2]);
    g.restore();
  }
  glint(g,0,0,.37,1.63*(1-sat(u*1.6)),hi);
  g.restore();
}
// 게이지가 실제로 줄 때만 붉은 쇳가루가 떨어진다.
function filings(g,a,q,d){
  if(!a.loss||d>.64)return;
  var n=Math.min(8,Math.ceil(a.loss/10)),k=sat(d/.64);
  for(var i=0;i<n;i++){
    var b=i%2?1:-1,x=q.x+b*(6+i*2)*out(k*2),y=q.y+24*k*k-(i%3+1)*sin(pi*k)*6;
    place(g,x,y,b*(i+.9+k*3),1-k);
    block(g,ink,-2,-3,5,8);block(g,red,-1,-2,3,6);block(g,rose,-1,-2,1,5);g.restore();
  }
}
X.kind('wi_jjk_nobara',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;
  // 도감에서 소품만 따로 그려도 망치와 짚 인형은 같은 동작을 한다.
  if(!a){rig(g,x,y,p.dx<0?-1:1,p.still?.8:sat(f*1.4),p.up,f-.72,p.still,p.lean);return;}
  if(a.cut)return;
  var q=point(a,v);if(!q)return;
  var t=v.gclk-a.at,d=a.end==null?-1:v.gclk-a.end,small=M.compact(v),quiet=v.calmN;
  var j,tx=a.origin.x+19*a.s,ty=a.origin.y-30;
  if(d<0)for(j=0;j<3;j++)fire(g,a,q,j,t,small,quiet);
  if(a.lift!=null&&d<.58){
    var k=d<0?ramp((t-a.beats[2])/(a.span-a.beats[2])):1;
    if(!small&&k>.25&&d<.24&&(d<0||a.blow))thread(g,tx,ty,q,a.big,d);
    rig(g,tx,ty,a.s,k,a.big,d,quiet,small);
  }
  if(a.blow){
    shatter(g,a,q,d,small,quiet);
    if(!small)filings(g,a,q,d);
  }
}});
// 발끝에 박힌 못과 짚 매듭은 둔화가 풀리면 함께 사라진다.
function tie(g,a,w,v,front){
  if(!front)return;
  poly(g,ink,[-8,-3,-2,-1,7,-4,8,-1,1,2,-7,1]);
  poly(g,hay,[-7,-2,0,0,7,-3,4,0,-2,1]);
  place(g,4,2,1.18,.47);nail(g,a.big);g.restore();
}
M.solo.nobara={floor:0,delay:.09,span:.71,
  scene:function(g,p){
    var a=p.straw;if(!a||a.cut||a.lift!=null)return;
    place(g,a.origin.x,a.origin.y,0,1);
    for(var s=-1;s<=1;s+=2)stroke(g,-16,s*6,16,s*6,s*14,4,ink,a.big?red:ice);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.straw;if(!a||a.cut||!a.slow||t<.31)return;
    var w=v.vu[a.slow],r=w&&M.worn(v,w,'snare');
    if(!r||r.a!==a)return;
    var q=pos(w),k=ramp(t),s;
    for(s=-1;s<=1;s+=2){
      place(g,q.x+5*s,q.y+6,s<0?.69:pi-.69,.84-.39*k);
      nail(g,true);g.restore();
    }
    stroke(g,q.x-13,q.y+4,q.x+13,q.y+3,7,4,red,cream);
  }
};
})(DS);
