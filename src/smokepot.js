// 펑 하고 사라지기. 두 반달칼이 보랏빛 연기 속으로 뛰어든다. 각성하면 향로의 뚜껑이 들리며 세 날이 펼쳐진다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#170f31',night='#30205d',violet='#6741bc',lilac='#ba95ff',ice='#88f3ff',
    plum='#a42d93',rose='#ff76c5',brass='#9b4a34',gold='#ffb83f',sun='#fff096',white='#fff9fd';
function read(c,ev,i){
  var a=c.pot,v=c.V,e=ev[i],b=M.readFall(c,ev,i,null,weight);
  b.blocks=[];
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='blink'&&h.id===a.id)a.jump={x:h.x*16+8,y:h.y*16+8};
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='shd'&&h.v>0)b.blocks.push(h.id);
    if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v<0&&!w.u.veil)
      a.ash.push({id:h.id,n:-h.v,x:w.x*16+8,y:w.y*16+8});
  }
  if(e.t!=='beat')return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  c.sfx(e.last?'slash':'blink');
  if(c.calm)return;
  c.shake(e.last?.3:.12).light(c.cx,c.cy,34,lilac,.5,.2);
  if(e.last&&a.big)c.boom('dark').stop(.05).wash(ink,.1,.5);
  for(var j=0;j<b.hits.length;j++){
    w=v.vu[b.hits[j]];
    if(!w.u.veil)c.burst(w.x,w.y-.4,[lilac,white,a.big?gold:ice],c.lite?2:3,{spd:50,up:30,life:.4});
  }
}
function cast(c){
  var big=!!c.S.wa,q=c.e.from||[c.ux,c.uy];
  D.WI_FXH.con(c);c.dim(c.e.dur+.55).castPose(lilac).sfx('blink').light(q[0],q[1],22,lilac,.4,c.S.beats[0]);
  M.windup(c,'sink',c.S.beats[0],3);
  var a=M.bindCast(c,'pot',read,{big:big,s:c.u.face<0?-1:1,owner:c.u,span:c.e.dur,
    x:q[0]*16+8,y:q[1]*16+8,tx:c.cx*16+8,ty:c.cy*16+8,taps:[],ash:[],slow:[]});
  if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  c.fx('wi_doom_kurt',{a:a,L:0,dur:a.span+1});
  c.fx('wi_doom_kurt',{a:a,L:1,dur:a.span+1});
}
D.WI_DOOM_FX.kinds.kurt='wi_doom_kurt';
D.WI_VFX.doom_kurt={cast:cast,cancel:M.cancelCast};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('kurt',big),{guest:'kurt',tier:big?5:4,own:1,cast:cast,cancel:M.cancelCast,
    motion:big?'향로 뚜껑을 열고 세 날로 연기 베기':'반달칼 두 자루를 휘돌려 연기 속으로 뛰기'});
});
// 발뒤꿈치에 걸린 추. 걷는 발을 끌어당기고 내지를 때는 줄이 팽팽해진다.
function weight(g,a,w,v,front,name,pose,step){
  var j=v.calmN?0:step===1?1:step===2?-1:0,h=v.calmN||!w.hit?0:sin(pi*sat(w.hit.t));
  var r=v.calmN?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0,x=-6-j-2.8*r;
  var y=-1.5-j-2*h,col=a.big?gold:ice;
  place(g,0,0,0,v.calmN?1:.76+.24*ramp(5*w.u.st.slow.t/w.snare.full));
  stroke(g,3,-3,x,y,2.6*(1-r),3,ink,col);
  place(g,x,y,.32*j+.44*r-.6*h,.84);
  poly(g,ink,[-2,-4,2,-4,2,-2,4,0,2,3,-2,3,-4,0,-2,-2]);
  poly(g,a.big?brass:violet,[-2,-2,2,-2,2.6,0,1,2,-1,2,-2.6,0]);
  g.fillStyle=col;g.fillRect(-2,-3,4,1);g.fillRect(-1,-1,2,2);
  if(r)stroke(g,0,-3,-5*r,-7*r,4,2,violet,lilac);
  g.restore();g.restore();
}
// 손으로 짠 소용돌이를 양쪽으로 뒤집는다. 크기마다 새로 그리지 않는다.
var clouds=[],mould=[
  '        111111','      1144444411','     144555433341','   114543333224341',
  '  1444332211122341',' 143322211444122341',' 143212214554412231','1432112143223311231',
  '1432111432112112231','132211143222212231',' 13221143333222341','  113321222223341',
  '    112221133411','      11111111'];
function cloud(g,x,y,s,angle,z,big){
  var key=+big,cv=clouds[key];
  if(!cv){
    cv=clouds[key]=document.createElement('canvas');cv.width=19;cv.height=14;
    var u=cv.getContext('2d'),pal=[null,ink,night,'#553789',big?'#9d58b4':'#875cc4',big?rose:lilac];
    // 첫 순간에도 한 칸마다 칠하지 않고 같은 색의 가로줄을 한 길에 모은다.
    for(var c=1;c<pal.length;c++){
      u.beginPath();
      for(var i=0;i<mould.length;i++){
        var row=mould[i];
        for(var j=0;j<row.length;){
          if(+row[j]!==c){j++;continue;}
          var start=j++;
          while(j<row.length&&+row[j]===c)j++;
          u.rect(start,i,j-start,1);
        }
      }
      u.fillStyle=pal[c];u.fill();
    }
  }
  place(g,x,y,angle,z);g.scale(s,1);g.drawImage(cv,-9,-7);g.restore();
}
function sickle(g,x,y,angle,z,big){
  place(g,x,y,angle,z);
  poly(g,ink,[-14,6,-4,-4,-7,-7,-2,-10,5,-11,13,-9,20,-3,23,5,16,1,10,0,4,2,1,5,-3,2,-11,10]);
  poly(g,brass,[-12,6,-3,-3,0,0,-10,8]);
  poly(g,gold,[-12,6,-3,-3,-3,-1,-11,7]);
  poly(g,big?plum:violet,[-4,-6,-1,-9,5,-10,13,-8,19,-3,21,2,15,-1,9,-1,3,1]);
  poly(g,big?gold:ice,[-3,-7,5,-10,13,-8,19,-3,21,2,14,-4,9,-4,10,-6,3,-4]);
  poly(g,white,[1,-8,6,-10,13,-8,19,-3,12,-6,6,-7]);
  poly(g,ink,[-7,-1,-4,-6,2,-5,5,0,0,5]);
  poly(g,gold,[-5,-1,-3,-4,2,-3,3,0,0,3]);
  poly(g,big?plum:night,[-3,-1,0,-3,1,0,-1,1]);g.restore();
}
// 세 발 향로의 몸체와 손잡이는 들썩이고 뚜껑만 따로 들린다.
function burner(g,open,tilt){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[5,7,12,6,13,15,8,15,7,12]);
    poly(g,gold,[7,9,11,8,11,14,9,13]);
    poly(g,ink,[10,1,13,-9,21,-11,23,-7,19,1,10,6]);
    poly(g,brass,[12,1,15,-8,21,-9,21,-6,17,1,13,4]);
    poly(g,sun,[13,1,15,-8,21,-9,20,-7,16,-6,15,0]);
    poly(g,ink,[15,0,17,-5,19,-6,18,-3]);
    g.restore();
  }
  poly(g,ink,[-14,-6,14,-6,16,2,12,10,4,13,-5,13,-13,9,-16,1]);
  poly(g,brass,[-13,-4,13,-4,14,3,10,9,4,11,-5,11,-12,8,-14,1]);
  poly(g,night,[-13,-3,13,-3,13,3,9,7,3,9,-5,9,-11,6,-13,1]);
  poly(g,violet,[-12,-2,0,0,-4,8,-10,5]);oval(g,0,-5,16,5,ink);
  oval(g,0,-5,15,3.6,gold);oval(g,0,-5,12,2.8,plum);oval(g,0,-6,8,2,white);
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,gold,[4,3,12,0,10,4,7,4,8,6,5,7]);g.restore();
  }
  poly(g,ink,[-6,3,0,-3,6,3,0,11]);poly(g,sun,[-4,3,0,-2,4,3,0,9]);
  poly(g,plum,[-2.5,3,0,0,2.5,3,0,7]);oval(g,-.5,2,1,1,white);
  if(open>0)for(s=-1;s<=1;s+=2)stroke(g,s*6,-4,s*3-tilt*10,-6-open*16,6*s,5,rose,sun);
  place(g,0,-6-open*13,tilt,1);
  poly(g,ink,[-16,0,-13,-5,-5,-8,-2,-13,2,-13,5,-8,13,-5,16,0,12,2,-12,2]);
  poly(g,brass,[-14,-1,-12,-4,0,-8,12,-4,14,-1,8,1,-9,1]);
  poly(g,gold,[-14,-1,-10,-5,-2,-8,6,-6,-4,-5,-9,-2,12,-2,9,0,-9,0]);
  poly(g,sun,[-5,-7,0,-12,5,-7,0,-4]);poly(g,rose,[-2,-8,0,-11,2,-8,0,-6]);
  g.restore();
}
function floor(g,a,v,t,d,small){
  var k=1-ramp((d-.22)/.53);if(!k)return;
  g.save();g.globalAlpha*=k;
  if(a.big&&!a.end){
    var p=pin(a,v);
    stroke(g,p.x,p.y-6,a.x,a.y,-36*a.s,9,night,violet);
    stroke(g,p.x,p.y-6,a.x,a.y,-33*a.s,3,plum,rose);
    if(!small)cloud(g,p.x+a.s*25,p.y-3-3*sin(t*11),a.s,t*3,.82,true);
  }
  var s=a.s,tx=a.jump?a.jump.x:a.x,ty=a.jump?a.jump.y:a.y;
  if(a.jump){
    stroke(g,a.x,a.y,tx,ty,-23*s,10,night,violet);
    stroke(g,a.x,a.y,tx,ty,-18*s,3,lilac,a.big?sun:ice);
  }
  oval(g,tx,ty+6,16,5,ink);oval(g,tx,ty+6,14,4,a.big?rose:ice);oval(g,tx,ty+6,12,3,night);
  for(var i=-1;i<=1;i+=2){
    cloud(g,a.x+i*(11+d*22),a.y+1-12*d,i,.32*i-t,1.1*k,a.big);
    if(a.jump&&!small)cloud(g,tx+i*(8+d*21),ty+5-10*d,-i,i*t,k,a.big);
  }
  var b=a.end||a.taps[a.taps.length-1];
  if(b&&!v.calmN)for(i=0;i<b.hits.length;i++){
    var w=v.vu[b.hits[i]];if(!w||w.gone||w.u.veil)continue;
    var j=i%2?-1:1;
    cloud(g,w.x*16+8+j*(5+14*d),w.y*16+11-18*d,j,t*j,k*(small?.92:1.23),a.big);
  }
  g.restore();
}
// 한 타마다 베는 방향을 바꾼다. 보호막에 막힌 자리는 짧은 불똥만 튄다.
function cuts(g,a,v,small){
  var n=a.taps.length,b=a.taps[n-1];if(!b)return;
  var d=v.gclk-b.at,k=1-ramp(d/(a.end?.46:.18));if(!k)return;
  for(var i=0;i<b.hits.length;i++){
    var w=v.vu[b.hits[i]];if(!w||w.gone||w.u.veil)continue;
    var s=(n%2?-1:1)*a.s;
    place(g,w.x*16+8,w.y*16+8,s*(.94-.5*out(d/.22)),k*(a.end?1.14:.88));
    stroke(g,-14,2,14,-2,-6,6,night,a.big?plum:violet);
    stroke(g,-15,2,16,-3,-5,3,a.big?sun:ice,white);
    if(a.end&&!small)stroke(g,4,-10,6,8,-3,2,lilac,white);
    g.restore();
  }
  for(i=0;i<b.blocks.length;i++){
    w=v.vu[b.blocks[i]];if(!w||w.gone||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+6,.26,k);stroke(g,-8,-4,7,-3,7,4,ice,white);g.restore();
  }
}
function pin(a,v){
  var x=a.x-38*a.s,y=a.y-29;
  return {x:Math.max(v.cam.x+24,Math.min(v.cam.x+v.W/v.k-24,x)),
    y:Math.max(v.cam.y+31,Math.min(v.cam.y+v.H/v.k-24,y))};
}
function forge(g,a,v,t,d,small){
  var p=pin(a,v),back=ramp((d-.59)/.29);if(back>=1)return;
  var b=a.taps[a.taps.length-1],kick=b&&!v.calmN?1-ramp((v.gclk-b.at)/.16):0;
  var open=(.4+.35*out(t/.2)+.25*kick)*(1-ramp((d-.4)/.21));
  var scale=(small?.69:.88)*(.55+.45*out(t/.21))*(1-.52*back);
  place(g,p.x,p.y+3*kick+12*back,0,scale);g.globalAlpha*=1-back;
  for(var i=0;i<3;i++){
    var angle=2*pi*i/3+t*4*a.s,r=12+open*13;
    if(!small)cloud(g,cos(angle)*r,sin(angle)*r,1,angle,open*1.36,true);
    if(open)sickle(g,cos(angle)*r,sin(angle)*r,angle+1.38-.58*open,.88*open,true);
  }
  burner(g,open,open*.18*sin(t*14));g.restore();
}
function pair(g,a,t,d,small){
  var k=1-ramp((d-.17)/.4);if(!k)return;
  var q=out(t/a.span),dx=a.tx-a.x,dy=a.ty-a.y;
  var x=a.x+dx*q,y=a.y+dy*q-8;
  for(var i=0;i<2;i++){
    var angle=i*pi+a.s*(t*11-.57),r=15+q*13+8*d,px=x+r*cos(angle),py=y+r*sin(angle)*.84;
    if(!small)stroke(g,x+sin(angle)*r,y-cos(angle)*r,px,py,-18,6*k,violet,ice);
    sickle(g,px,py,angle+1.82,k*(small?.61:.89),false);
  }
}
X.kind('wi_doom_kurt',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||a.end&&v.calmN)return;
  var d=a.end?v.gclk-a.end.at:0,t=v.calmN?.15:v.gclk-a.at,small=M.compactCast(v);
  if(!p.L){floor(g,a,v,t,d,small);return;}
  if(a.big)forge(g,a,v,t,d,small);
  else pair(g,a,t,d,small);
  if(!v.calmN)cuts(g,a,v,small);
}});
M.solo.kurt={floor:0,delay:.035,span:.78,
  scene:function(g,p){
    var a=p.pot;if(!a||a.cut||a.end||a.owner.dead||a.owner.veil)return;
    var u=p.h;
    for(var s=-1;s<=1;s+=2){
      var x=a.x+(a.tx-a.x)*u,y=a.y+(a.ty-a.y)*u+s*13;
      stroke(g,a.x-9*a.s,a.y,x,y,s*33,7,night,a.big?rose:lilac);
    }
  },
  draw:function(g,p,t,v){
    var a=p.pot;if(!a||!a.end||!M.visibleCaster(v,a)||v.calmN)return;
    var q=pin(a,v);
    // 남아 있던 게이지만큼만 불씨가 향로에 떨어진다.
    for(var i=0;i<a.ash.length;i++){
      var h=a.ash[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
      var u=ramp((t-i*.028)/.53);if(u>=1)continue;
      var x=h.x+(q.x-h.x)*u,y=h.y+(q.y-6-h.y)*u+(17+i*3)*sin(pi*u);
      var z=.5+.5*sat(h.n/25);
      var trail=1-ramp(u);
      stroke(g,x+(h.x-q.x)*.24*trail,y+10*trail,x,y,7,4*z,plum,rose);
      place(g,x,y,pi*u,z);poly(g,gold,[0,-6,4,0,0,6,-4,0]);oval(g,0,0,1.5,3,white);g.restore();
    }
    if(t>.69)for(i=-2;i<=2;i++){
      var k=(t-.69)/.31;
      stroke(g,q.x,q.y-5,q.x+i*16*k,q.y-10-22*k+4*Math.abs(i),4,5*(1-k),rose,sun);
    }
  }
};
})(DS);
