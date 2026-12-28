// 번개 찌르기. 두 눈의 반짝임을 거두고 칼끝으로 넘긴다. 빈틈은 자신이 받는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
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
      if(h.t==='buff'&&h.s==='def'&&h.p<0&&c.u.buffs.def&&c.u.buffs.def.p<0){
        a.open=c.u.buffs.def;
        M.clasp(c,v.vu[a.id],'buffs','def',torn);
      }
      if(h.t==='gauge'&&h.by===a.id&&h.v>0)a.gain=h.v;
      if(h.t==='leap'&&h.dash)a.land=[h.x*16+8,h.y*16+14];
      continue;
    }
    if(h.t!=='hit'||h.by!==a.id||h.type==='reflect'||!(h.v>0)||ids.indexOf(h.id)<0)continue;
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
      var a=M.bindCast(c,'foil',read,{big:big,x:o[0]*16+8,y:o[1]*16+8,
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
  poly(g,col,[-12,0,-2,-1,-1,-3,0,-8,2,-1,12,0,2,1,0,8,-2,1]);
  poly(g,white,[-8,0,-1,-1,0,-5,1,-1,8,0,1,1,0,5,-1,1]);
  g.restore();
}
// 모자에서 풀린 깃. 바람을 받아 뒤집힐 때 축에 가려지는 쪽은 은빛이다.
function plume(g,x,y,r,k,small){
  place(g,x,y,r,k);
  poly(g,ink,[2,0,-8,-5,-12,-5,-16,-9,-15,-6,-23,-9,-18,-2,-13,0,-15,2,-7,3]);
  poly(g,silver,[0,0,-10,-4,-12,-4,-14,-6,-13,-4,-21,-7,-17,-3,-11,0,-13,1,-7,2]);
  poly(g,white,[-1,0,-10,-4,-13,-4,-20,-7,-14,-3,-10,-3,-11,-2]);
  if(!small)stroke(g,4,1,-18,-5,1.8,1.15,rust,sun);
  g.restore();
}
// 대기 때는 동공이 커지고 약 0.47초에 가늘어진다. 찌르기 판정은 이때까지 미루지 않는다.
function gaze(g,a,t,small,still){
  var focus=still?.5:ramp((t-.41)/.075),k=still?1:.48+.52*out(t/.13);
  var pupil=still?2:1.15+3.05*out((t-.085)/.26)*(1-focus);
  if(t>.74)return;
  place(g,a.x+(small?-6:2)*cos(a.angle),a.y-(small?39:34),0,(small?.63:a.big?1.24:1.13)*k);
  // 칼을 겨눈 등 뒤로 고양이 그림자가 일어선다. 시선을 좁힐 때 수염과 귓바퀴도 눕는다.
  if(!small){
    g.save();g.globalAlpha*=.84;
    for(var j=-1;j<=1;j+=2){
      place(g,0,0,0,1);g.scale(j,1);
      var ear=6*focus;
      poly(g,ink,[-.4,-10,9,-9,21+ear,-17+ear,20,-5,24,3,21,2,25,7,17,6,20,10,8,12,0,19]);
      poly(g,rust,[9,-9,21+ear,-17+ear,19,-6,18,-10,16,-8,18,-13+ear,12,-8]);
      poly(g,gold,[9,-9,21+ear,-17+ear,18+ear,-14+ear]);
      poly(g,wine,[0,16,7,9,14,7,11,11,6,12]);
      stroke(g,7,7,32+7*focus,3+4*focus,-3,1.6,rust,sun);
      stroke(g,7,8,29,12+4*focus,-2,1.2,rust,gold);
      g.restore();
    }
    g.restore();
  }
  g.globalAlpha*=1-ramp((t-.48)/.26);
  for(var s=-1;s<=1;s+=2){
    place(g,10*s,-1,0,1);g.scale(s,1-.48*focus);
    poly(g,ink,[-9,4,-8,-2,-2,-7,5,-8,16,-11,11,-4,8,2,4,6,-2,7]);
    poly(g,rust,[-8,3,-7,-1,-2,-6,7,-7,13,-9,9,-4,7,2,3,5,-2,6]);
    poly(g,gold,[-8,3,-6,-2,0,-6,6,-6,12,-8,6,-3,0,2]);
    poly(g,sun,[-7,0,-2,-5,8,-7,1,-4]);
    oval(g,0,0,7.5,6.3,ink);oval(g,0,.4,6.2,5.15,green);
    poly(g,lime,[-6,0,-3,2,0,-1,6,-2,5,3,2,5,-3,5]);
    oval(g,0,.15,pupil,5.6,ink);
    oval(g,-s*2.35,-2.7,1.6,1.7,white);
    if(!small)oval(g,s*2.8,2.5,.8,1,white);
    g.restore();
  }
  flash(g,0,3,.42+.55*focus,gold);
  g.restore();
}
// 칼자루를 감싼 고리와 흰 깃. 날에는 은빛 능선 하나, 날밑에만 짧은 금장.
function rapier(g,d,big,small,k){
  var c=big?red:gold;
  poly(g,ink,[-14,-2,2,-2.6,d*.55,-1.8,d+2,0,d*.55,1.8,2,2.6,-14,2]);
  poly(g,steel,[2,-1.7,d*.55,-1,d,0,d*.53,1,2,1.7]);
  poly(g,silver,[3,0,d,0,5,1.5]);
  poly(g,white,[3,-1.6,d*.6,-1,d,0,3,.32]);
  poly(g,gold,[3,-2,13,0,3,2]);
  poly(g,wine,[-12,-1,1,-1,1,1,-12,1]);
  if(!small)for(var j=0;j<4;j++){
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
  if(big||!small)plume(g,-11,-1,k,.77,small);
}
// 장화 뒤축이 바닥을 긁는 길. 실제로 돌파했을 때만 도착한 곳에서 흙이 일어난다.
X.kind('foilTrail',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.jabs.length,age=a.end==null?0:v.gclk-a.end;
  var small=M.compact(v),still=v.calmN,fade=ramp(age/.76),d=a.len;
  gaze(g,a,v.gclk-a.at,small,still);
  place(g,a.x,a.y+6,a.angle,1);
  g.globalAlpha*=.8*(1-fade);
  oval(g,-1,0,11,2.9,ink);
  if(n){
    poly(g,ink,[1,-2,d*.75,-1,d+4,0,d*.6,2,6,2]);
    poly(g,a.big?red:gold,[2,0,d*.52,-1,d+3,0,d*.35,1]);
    if(!small)for(var j=0;j<n;j++){
      var u=3+(j+1)*d/(a.big?10:2);
      poly(g,gold,[u-3,-2,u,-3,u+4,-2,u,0]);
    }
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
// 아홉 번은 손목을 번갈아 비튼다. 바로 앞 두 번만 잔상으로 남긴다.
var angles=[-.127,.117,-.078,.069,-.143,.132,-.046,.044,0];
X.kind('foilPoint',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.jabs.length,small=M.compact(v),still=v.calmN,big=a.big;
  var age=a.end==null?0:v.gclk-a.end,t=v.gclk-a.at;
  var pull=still?0:ramp((age-.09)/(big?.29:.41)),rise=still?0:ramp((age-.27)/.37);
  var r=still||!n||!big?0:angles[n-1];

  if(a.gain&&age<.5){
    var w=v.vu[a.id];
    if(w&&!w.gone&&!w.u.dead&&!w.u.veil){
      place(g,w.x*16+8,w.y*16+8,0,1);
      g.globalAlpha*=1-ramp(age/.5);
      flash(g,0,still?-8:3-14*out(age/.45),.9,lime);g.restore();
    }
  }
  place(g,a.x,a.y,a.angle,1);
  g.globalAlpha*=1-ramp((age-.18)/.51);
  if(big&&!small)for(var i=Math.max(0,n-3);i<n-1;i++){
    place(g,3,0,angles[i],1);
    g.globalAlpha*=(1-pull)*(i===n-2?.73:.43);
    stroke(g,2,1,a.len,0,.15,4,wine,red);
    stroke(g,4,0,a.len,0,0,1.4,gold,sun);
    g.restore();
  }
  var d=n?a.len:Math.min(a.len,22),hand=n?12:5;
  hand-=pull*6;
  d=Math.max(8,d-hand)*(1-pull*.76);
  g.rotate(r-rise*.8);g.translate(hand,0);
  rapier(g,d,big,small,still?0:.16*sin(t*15)+.31*pull);
  var glint=still?.4:n?out((t-a.jabs[n-1].at)/.19):0;
  flash(g,d,0,(big?1.23:.97)*(1-.64*glint),gold);
  if(n&&!small)flash(g,d*glint,0,.37,white);
  g.restore();
  if(!n)return;
  var b=a.jabs[n-1],k=still?.28:ramp((v.gclk-b.at)/(a.end!=null?.33:.14));
  if(k>=1)return;
  for(i=0;i<b.hits.length;i++){
    var h=b.hits[i];
    place(g,h.x,h.y,a.angle,small?.65:1);g.globalAlpha*=1-k;
    var s=still?1:(i+n)%2?-1:1;
    g.scale(1,s);
    stroke(g,-5,6,6,-8-4*k,0,3.7,ink,big?red:gold);
    flash(g,1,-.5,big?.72:.61,big?gold:silver);
    if(!small)poly(g,sun,[4,-3,6+2*k,-10-4*k,8+3*k,-9-3*k]);
    g.restore();
  }
}});
// 끊어진 쇠고리 사이로 늘어진 속감은 자신의 방어가 떨어진 동안만 따라간다.
function torn(g,a,w,v,front,name,pose,step){
  if(!front||!a.open||a.open.p>=0)return;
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
M.solo.puss={floor:0,delay:.14,span:.82,
  scene:function(g,p){
    var a=p.foil;if(!a||a.cut||a.jabs.length)return;
    stroke(g,a.x-10,a.y+5,a.x+4,a.y+4,2,2,gold,sun);
  },
  draw:function(g,p,t,v){
    var a=p.foil,w=a&&v.vu[a.id];
    if(!w||a.cut||a.end==null||!a.open||a.open!==w.u.buffs.def||a.open.t<=0||a.open.p>=0||w.gone||w.u.dead||w.u.veil)return;
    var k=ramp(t),s=w.u.face<0?-1:1;
    place(g,w.x*16+8,w.y*16+9,0,1);g.scale(s,1);
    place(g,4,0,-.71-1.08*sin(k*pi),.76);
    rapier(g,30,true,M.compact(v),.68*k);
    flash(g,30,0,.42+sin(k*pi)*.67,sun);g.restore();
    if(!M.compact(v)){
      plume(g,6-17*k,-16-11*sin(k*pi)+9*k,-.55+1.4*k,.63,false);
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
