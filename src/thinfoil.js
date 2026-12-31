// 번개 찌르기. 두 눈의 반짝임을 거두고 칼끝으로 넘긴다. 빈틈은 자신이 받는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var stamp=P.stamps(true),out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#211629',wine='#711b37',red='#ee4432',rust='#94401c',gold='#ffad32',sun='#fff393';
var steel='#4b5673',silver='#a0c9de',white='#fffdf4',green='#459f71',lime='#c9ff79';
function read(c,ev,i){
  var a=c.foil,e=ev[i],v=c.V,ids=e.ids||[],b={at:v.gclk,hits:[]};
  a.jabs.push(b);
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(!e.last)continue;
      if(h.t==='buff'&&h.s==='def'&&h.p<0&&c.u.buffs.def&&c.u.buffs.def.p===h.p&&c.u.buffs.def.t>0&&M.lastBuff(ev,i)){
        a.open=c.u.buffs.def;
        M.clasp(c,v.vu[a.id],'buffs','def',torn);
      }
      if(h.t==='gauge'&&h.by===a.id&&h.v>0)a.gain=h.v;
      if(h.t==='leap'&&h.dash)a.land=[h.x*16+8,h.y*16+14];
      continue;
    }
    if(h.t!=='hit'||h.by!==a.id||h.type==='reflect'||h.series&&h.series!==c.qid||!(h.v>0)||ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];
    if(w&&!w.gone&&!w.u.veil&&w.u.side!==c.u.side)b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
  }
  if(!b.hits.length)return;
  if(e.last)c.boom('sword').shake(a.big?.24:.16).stop(a.big?.062:.041);
  else if(a.jabs.length%3===1)c.sfx('pike_thrust');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('puss',big),{guest:'puss',tier:big?5:4,own:1,
    motion:big?'아홉 번 찌르고 칼끝으로 인사하기':'한 줄을 꿰뚫는 번개 찌르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.74:.57).castPose(gold).sfx('swoosh');
      var o=c.e.from||[c.ux,c.uy],z=c.tiles[c.tiles.length-1]||o;
      var dx=z[0]-o[0],dy=z[1]-o[1];
      var a=M.bindCast(c,'foil',read,{view:c.V,big:big,x:o[0]*16+8,y:o[1]*16+8,
        angle:Math.atan2(dy,dx),len:Math.hypot(dx,dy)*16,jabs:[],gain:0});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('foilTrail',{a:a,dur:c.e.dur+.83});
        c.fx('foilPoint',{a:a,dur:c.e.dur+.92});
      }
    },cancel:M.cancelCast
  });
});
// 모서리가 꺾인 금실 섬광. 가운데만 흰색으로 밝힌다.
function flash(g,x,y,z,col){
  place(g,x,y,0,z);
  stamp(g,col,-13,-10,26,20,star,col);g.restore();
}
function star(g,col){
  poly(g,col,[-12,0,-3,-2,-5,-6,-2,-3,0,-9,2,-3,5,-6,3,-2,12,0,3,2,5,6,2,3,0,9,-2,3,-5,6,-3,2]);
  poly(g,white,[-9,0,-1,-1,0,-7,1,-1,9,0,1,1,0,7,-1,1]);
}
// 모자에서 풀린 깃. 바람을 받아 뒤집힐 때 축에 가려지는 쪽은 은빛이다.
function plume(g,x,y,r,k){
  place(g,x,y,r,k);stamp(g,'plume',-24,-10,30,16,feather);g.restore();
}
function feather(g){
  poly(g,ink,[2,0,-8,-5,-12,-5,-16,-9,-15,-6,-23,-9,-18,-2,-13,0,-15,2,-7,3]);
  poly(g,silver,[0,0,-10,-4,-12,-4,-14,-6,-13,-4,-21,-7,-17,-3,-11,0,-13,1,-7,2]);
  poly(g,white,[-1,0,-10,-4,-13,-4,-20,-7,-14,-3,-10,-3,-11,-2]);
  stroke(g,4,1,-18,-5,1.8,1.15,rust,sun);
}
// 두 볼의 털빛이 다른 삼색 검객. 접힌 장화와 앞발은 얼굴과 따로 움직인다.
var cream='#ffe9bd',coral='#ff8175',blue='#146476';
function cat(g){
  oval(g,0,2,26,19,ink);
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);
    var fur=i<0?'#55556e':'#ef8a29';
    poly(g,ink,[4,-13,23,-25,23,-7,26,3,30,6,25,7,27,12,18,12,11,17,0,20,0,0]);
    poly(g,fur,[0,-15,9,-14,21,-22,21,-7,24,3,27,5,22,6,24,10,16,10,10,15,-.4,18]);
    poly(g,coral,[12,-12,20,-19,19,-8]);
    poly(g,gold,[2,-15,10,-15,21,-22,15,-16,10,-13]);
    poly(g,cream,[-.4,-9,4,3,13,7,22,7,17,9,21,10,8,17,-.4,18]);
    for(var j=0;j<3;j++)stroke(g,13,8+j,31-j,4+6*j,-2,1.8,ink,sun);
    stroke(g,0,10,6,11,4,2,ink,rust);
    g.restore();
  }
  poly(g,ink,[-4,7,4,7,0,11]);poly(g,coral,[-2,7,2,7,0,9]);
}
function paw(g){
  oval(g,0,0,7,6,ink);oval(g,0,-.4,6,4.8,cream);
  for(var j=-1;j<=1;j++)oval(g,3.5*j,1.2,1.6,2.5,white);
}
function boot(g){
  poly(g,ink,[-8,-2,7,-2,5,8,14,6,12,12,4,15,-6,15,-5,4]);
  poly(g,wine,[-6,-1,5,-1,3,10,12,8,11,11,2,13,-4,13]);
  poly(g,red,[-6,0,4,0,3,3,-4,4,-3,12,-4,12]);
  poly(g,gold,[-7,-1,6,-1,6,1,-6,2]);P.rect(g,-4,6,8,1,gold);
  P.rect(g,-1,5,3,3,sun);stroke(g,3,10,12,8,-1,2,red,gold);
}
function gaze(g,a,t,age,still,small,grip){
  var k=still?1:out(t/.17),hop=still?0:sin(pi*ramp(t/(a.big?.66:.55)));
  var focus=still?0:ramp((t-(a.big?.27:.21))/.095);
  var pupil=still?7:1.6+6*out(t/.14)*(1-focus);
  var s=cos(a.angle)<-.5?-1:1;
  var x=17-3*hop,y=26+10*hop,z=(small?.8:a.big?1.09:1)*(.68+.32*k);
  place(g,a.x-s*x,a.y-y,0,z);
  g.scale(s,1);g.globalAlpha*=1-ramp((age-(a.big?.14:.36))/.29);
  stroke(g,-4,12,-30,24-10*hop,20,19,blue,'#38d3bc');
  for(var i=-1;i<=1;i+=2){
    place(g,i*(7+3*hop),23,-i*(.24+.64*hop),.93);
    g.scale(i,1);stamp(g,'boot',-9,-3,24,19,boot);g.restore();
  }
  poly(g,ink,[-12,12,11,13,14,25,-13,25]);
  poly(g,blue,[-10,15,10,15,12,24,-11,24]);
  place(g,0,-2+2*focus,.12*(focus-hop),1);
  stamp(g,'cat',-35,-26,70,48,cat);
  for(i=-1;i<=1;i+=2){
    place(g,11*i,-1,-i*.31*focus,1);g.scale(1,1-.6*focus);
    oval(g,0,0,10.1,10.9,ink);oval(g,0,.4,8.8,9.3,green);
    oval(g,0,2,8,7.8,lime);oval(g,2*focus,-.6,pupil,9,ink);
    oval(g,-2.5,-4,2.55,2.55,white);oval(g,3,3,1.35,1.4,white);
    g.restore();
  }
  g.restore();
  place(g,-13-4*hop,17+focus,-.3,1);stamp(g,'paw',-8,-7,16,14,paw);g.restore();
  flash(g,0,20,.46,gold);
  stroke(g,8,18,(x+s*grip*cos(a.angle))/z,(y+grip*sin(a.angle))/z,-1,12,rust,gold);
  g.restore();
}
// 칼자루를 감싼 고리와 흰 깃. 날에는 은빛 능선 하나, 날밑에만 짧은 금장.
function rapier(g,d,big,small,k){
  stamp(g,big?'red':'gold',-17,-13,25,26,hilt,big?red:gold);
  poly(g,ink,[3,-2,3,-2.6,d*.55,-1.8,d+2,0,d*.55,1.8,3,2.6,3,2]);
  poly(g,steel,[2,-1.7,d*.55,-1,d,0,d*.53,1,2,1.7]);
  poly(g,silver,[3,0,d,0,5,1.5]);
  poly(g,white,[3,-1.6,d*.6,-1,d,0,3,.32]);
  poly(g,gold,[3,-2,13,0,3,2]);
  if(!small)plume(g,-11,-1,k,.77);
  place(g,-7,0,0,.79);stamp(g,'paw',-8,-7,16,14,paw);g.restore();
}
function hilt(g,c){
  poly(g,wine,[-12,-1,1,-1,1,1,-12,1]);
  for(var j=0;j<4;j++){
    g.fillStyle=sun;g.fillRect(-11+2*j,-1.33,.92,2.66);
  }
  stroke(g,-12,0,1,4,9,4,ink,gold);
  stroke(g,-12,0,1,4,9,1.5,rust,sun);
  oval(g,-13,0,3,3,ink);oval(g,-13,0,2,2,gold);
  oval(g,-13.4,-.4,1,1,white);
  poly(g,ink,[-5,-12,-1,-9,1,-4,6,-1,6,1,1,5,3,10,6,12,1,11,-2,6,-4,1,-4,-2,-2,-6]);
  poly(g,gold,[-4,-10,-1,-7,0,-3,5,0,-1,4,2,10,0,8,-3,2,-3,-2,-1,-6]);
  poly(g,sun,[-3,-8,0,-3,4,0,-2,-2]);
  oval(g,0,0,3.7,3.7,ink);oval(g,0,0,2.9,2.9,c);oval(g,-.5,-.8,1.45,1.2,sun);
}
// 장화 뒤축이 바닥을 긁는 길. 실제로 돌파했을 때만 도착한 곳에서 흙이 일어난다.
X.kind('foilTrail',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.jabs.length,age=a.end==null?0:v.gclk-a.end;
  var still=v.calmN,fade=ramp(age/.76),d=a.len;
  place(g,a.x,a.y+6,a.angle,1);
  g.globalAlpha*=.8*(1-fade);
  oval(g,-1,0,11,2.9,ink);
  if(n){
    poly(g,ink,[1,-2,d*.75,-1,d+4,0,d*.6,2,6,2]);
    poly(g,a.big?red:gold,[2,0,d*.52,-1,d+3,0,d*.35,1]);
  }
  g.restore();
  if(a.land){
    place(g,a.land[0],a.land[1],a.angle,1);
    var q=still?.4:out(age/.6);
    g.globalAlpha*=1-fade;
    oval(g,0,0,12,2,ink);
    for(var s=-1;s<=1;s+=2){
      place(g,-3,0,0,1);g.scale(1,s);
      stroke(g,0,0,-12-11*q,4+5*q,3,4,rust,gold);
      poly(g,sun,[-5,0,-12-7*q,5,-10,2]);g.restore();
    }
    g.restore();
  }
}});
// 판정 한 번마다 칼자국 한 줄. 아홉 번째에 펼쳐진 여덟 줄이 가운데로 접힌다.
var angles=[-.38,.38,-.29,.29,-.2,.2,-.105,.105,0];
function ray(g){
  stroke(g,0,0,84,0,0,6,wine,red);
  stroke(g,3,0,84,0,0,3,gold,sun);
}
X.kind('foilPoint',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.jabs.length,small=M.compact(v),still=v.calmN,big=a.big;
  var age=a.end==null?0:v.gclk-a.end,t=v.gclk-a.at;
  var pull=still?0:ramp((age-.09)/(big?.29:.41)),rise=still?0:ramp((age-.27)/.37);
  var r=still||!n||!big?0:angles[n-1];
  var hand=(n?15:7)-pull*6;
  if(age<.65)gaze(g,a,t,age,still,small,hand-7);

  if(a.gain&&age<.5){
    var w=v.vu[a.id];
    if(w&&!w.gone&&!w.u.dead&&!w.u.veil){
      place(g,w.x*16+8,w.y*16+8,0,1);
      g.globalAlpha*=1-ramp(age/.5);
      flash(g,0,still?-8:3-14*out(age/.45),.9,lime);g.restore();
    }
  }
  place(g,a.x,a.y,a.angle,1);
  if(big&&age<.49)for(var j=0;j<n;j++){
    var angle=angles[j]*(still?.82:1-ramp((age-.1)/.28)*.77);
    place(g,9,0,angle,1);g.globalAlpha*=(small?.46:.68)*(1-ramp((age-.12)/.37));
    g.scale(Math.max(5,a.len-9)/84,small?.62:1);
    stamp(g,'ray',-1,-4,86,8,ray);
    flash(g,83,0,j===8?1:.49,gold);g.restore();
  }
  g.globalAlpha*=1-ramp((age-.18)/(big?.26:.51));
  var d=n?a.len:Math.min(a.len,22);
  d=Math.max(8,d-hand)*(1-pull*.76);
  g.translate(hand,0);g.rotate(r-rise*.8);
  rapier(g,d,big,small,still?0:.16*sin(t*15)+.31*pull);
  var glint=still?.4:n?out((t-a.jabs[n-1].at)/.19):0;
  flash(g,d,0,a.end!=null?(big?2.2:1.72)*(1-.75*glint):.85,gold);
  if(n&&!small)flash(g,d*glint,0,.37,white);
  g.restore();
  if(!n)return;
  var b=a.jabs[n-1],k=ramp((v.gclk-b.at)/(a.end!=null?.33:.14));
  if(k>=1)return;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];
    place(g,h.x,h.y,a.angle,small?.65:1);g.globalAlpha*=1-k;
    var s=still?1:(i+n)%2?-1:1;
    g.scale(1,s*(still?1:1+.4*k));stamp(g,big?'slash':'cut',-6,-12,16,19,slash,big);
    flash(g,1,-.5,big?.58:.61,big?gold:silver);
    g.restore();
  }
}});
function slash(g,big){
  stroke(g,-5,6,6,-8,0,4.5,ink,big?red:gold);
  poly(g,sun,[4,-3,6,-10,8,-9]);
}
// 끊어진 쇠고리 사이로 늘어진 속감은 자신의 방어가 떨어진 동안만 따라간다.
function torn(g,a,w,v,front,name,pose,step){
  if(!front||!exposed(a,w,v))return;
  var k=v.calmN?0:sin(5*(v.gclk-a.end))*.65-(step?1:0);
  place(g,pose==='atk'?1:0,-4,0,1);
  poly(g,ink,[-4,-2,-8,-3,-11,k,-15,1+k,-12,3+k,-14,5+k,-9,4+k,-4,1]);
  poly(g,wine,[-4,-1,-8,-2,-11,1+k,-13,1+k,-10,2+k,-12,4+k,-8,3+k]);
  poly(g,red,[-4,-1,-8,-2,-13,1+k,-9,1+k,-7,0]);
  poly(g,sun,[-5,-1,-9,0,-13,1+k,-9,-1]);
  for(var s=-1;s<=1;s+=2){
    place(g,s*5,s*.7,s*.31,1);g.scale(s,1);
    poly(g,ink,[-3,-1,0,-3,4,-3,4,2,1,3,-3,1,-1,0]);
    poly(g,steel,[-2,-1,1,-2,3,-2,3,1,1,2,-1,1,0,0]);
    poly(g,gold,[-2,-1,2,-2,3,-1,1,-1,0,1]);
    g.restore();
  }
  g.restore();
}
function exposed(a,w,v){
  return M.visibleCaster(v,a)&&a.open&&a.open===w.u.buffs.def&&a.open.t>0&&a.open.p<0;
}
M.solo.puss={floor:0,delay:.14,span:.82,
  scene:function(g,p){
    var a=p.foil;if(!a||!M.visibleCaster(a.view,a)||a.jabs.length)return;
    stroke(g,a.x-10,a.y+5,a.x+4,a.y+4,2,2,gold,sun);
  },
  draw:function(g,p,t,v){
    var a=p.foil,w=a&&v.vu[a.id];
    if(!w||a.end==null||!exposed(a,w,v))return;
    var k=ramp(t),s=w.u.face<0?-1:1;
    place(g,w.x*16+8,w.y*16+9,0,1);g.scale(s,1);
    place(g,4,0,-.71-1.08*sin(k*pi),.76);
    rapier(g,30,true,M.compact(v),.68*k);
    flash(g,30,0,.42+sin(k*pi)*.67,sun);g.restore();
    if(!M.compact(v)){
      plume(g,6-17*k,-16-11*sin(k*pi)+9*k,-.55+1.4*k,.63);
      for(var i=0;i<a.jabs.length;i++){
        var r=-.56-.16*i;
        if(k>1-i*.108)continue;
        flash(g,24*cos(r),24*sin(r),i?.24:.5,i?gold:lime);
      }
    }
    g.restore();
  }
};
})(DS);
