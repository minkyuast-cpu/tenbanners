// 바위 속 쇠 구슬을 띄우면 이끼 낀 두 쪽이 벌어진다. 나눠 준 조각은 동료마다 남은 보호량을 따른다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out;
var ink='#172138',slate='#40506a',stone='#818b9c',silver='#b9d4df',white='#fffee8',
    pine='#145e56',green='#44b755',lime='#b3fc6c',jade='#58ffbd',ice='#ccfff5',
    violet='#5951b7',lilac='#afaaff',honey='#e98b3e',gold='#ffdb61',sun='#fff9aa';
function read(c,ev,i){
  var a=c.cradle,v=c.V;
  M.careBeat(c,ev,i,guard);
  if(!M.visibleCaster(v,a))return;
  var b=a.beats[a.beats.length-1];
  if(a.beats.length===1&&a.party.length)c.boom('shieldUp');
  else if(a.end)c.boom(a.big?'holy':'quakeHit').shake(a.big?.15:.19);
  else if(b.heal.length)c.sfx('heal');
  if(!v.calmN&&b.heal.length)c.light(c.v.x,c.v.y-.5,a.end?47:31,a.big?gold:jade,a.end?.49:.33,.36);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('grogu',big),{tier:big?5:4,guest:'grogu',own:1,
    motion:big?'네 번 빛난 구슬을 바위 요람에 재우기':'바위를 띄워 쇠 구슬 굴리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.34).castPose(lime).sfx('holy');
      M.windup(c,'rise',c.e.dur,big?4:3);
      var a=M.bindCast(c,'cradle',read,{big:big,party:[],beats:[],s:c.u.face<0?-1:1,source:c.v});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))
        c.fx('cradleRock',{a:a,dur:c.e.dur+1.02});
    },cancel:M.cancelCast
  });
});
function star(g,x,y,r,c){
  place(g,x,y,0,r);
  poly(g,c,[-1,0,-.22,-.18,0,-1.4,.22,-.18,1,0,.22,.18,0,1.4,-.22,.18]);
  g.restore();
}
function pearl(g,x,y,r,big,small){
  place(g,x,y,0,r);
  oval(g,0,0,1,1,ink);
  oval(g,0,0,.87,.87,big?violet:slate);
  oval(g,-.07,-.16,.77,.7,big?lilac:silver);
  oval(g,-.17,-.27,.54,.47,white);
  if(!small){
    stroke(g,-.78,.13,.78,-.28,.45,.53,slate,big?gold:ice);
    stroke(g,-.22,.75,.7,.22,.27,.24,big?sun:jade,white);
    star(g,-.54,-.55,.43,white);
  }
  g.restore();
}
// 손등과 조금 떨어져 있는 조각. 걷는 발에 맞춰 흔들리며, 주먹을 뻗으면 앞을 열고 막으면 두른다.
function guard(g,a,w,v,front,name,pose,step){
  var r=w.vow,k=sat(r.shd.p/r.full),still=v.calmN,h=M.wrist(r,name,still?'':pose);
  var gait=still||!step?0:sin(pi*sat(w.t))*(step===2?-1:1);
  var thrust=still||!w.lunge?0:sin(pi*sat(w.lunge.t));
  var block=still||r.block==null?0:1-ramp((v.gclk-r.block-.04)/.33);
  var drift=still?0:sin((v.gclk-a.at)*4.3)*.59;
  place(g,h.x+2.4+thrust*2.2-block,h.y+drift+.92*gait,h.angle+.25*gait-.43*thrust,h.z);
  var edge=.57+.43*k+.39*block;
  for(var j=-1;j<=1;j+=2){
    place(g,1+thrust,0,j*(.15+.71*thrust-.39*block),edge);
    g.scale(1,j);
    poly(g,ink,[1,.5,2,-4,0,-7,4,-5,5,-2,5,.6]);
    poly(g,a.big?violet:pine,[2,0,3,-4,1.5,-6,4,-4,4.4,0]);
    poly(g,a.big?gold:lime,[2,0,3,-4,1.5,-6,3.7,-4,3.4,0]);
    if(a.big)poly(g,sun,[-2,-5,-1,-7,0,-5,-1,-3]);
    g.restore();
  }
  pearl(g,0,0,1.65+.65*k+block,a.big,true);
  if(block){
    stroke(g,2,-9,2,9,-12,5*block,a.big?gold:jade,white);
    if(!M.compact(v))star(g,8,0,3.1*block,white);
  }
  if(thrust&&!M.compact(v))stroke(g,-10,3,0,1,4,3*thrust,a.big?lilac:lime,ice);
  g.restore();
}
// 두 쪽을 같은 금으로 맞춘다. 바깥은 각진 이끼 바위, 갈라진 안쪽은 빛을 품은 결정이다.
function half(g,s,open,big,small){
  var n=s<0?1:-1;
  place(g,s*open*7,13,s*open*(big?.98:.49),1);g.scale(s,1);g.translate(0,-13);
  var edge=[3*n,-20,13,-19,23,-12,29,-1,27,10,16,17,4,18,0,17,
    -3*n,7,n,-1,-3*n,-7,2*n,-13];
  poly(g,ink,edge);
  place(g,0,0,0,.92);poly(g,slate,edge);g.restore();
  poly(g,s<0?silver:stone,[3,-18,13,-17,22,-10,26,-1,23,8,11,11,5,9,6,1,2,-6,5,-11]);
  poly(g,stone,[6,10,6,-4,13,-8,21,-5,16,6,23,2,22,8,12,13]);
  poly(g,slate,[21,-8,26,-1,24,6,16,10,19,4,15,2]);
  poly(g,s<0?white:silver,[5,-16,13,-16,19,-11,11,-12,6,-8]);
  poly(g,pine,[2,-20,14,-21,23,-15,26,-8,18,-10,15,-6,13,-12,7,-10,6,-14,1,-14]);
  poly(g,green,[3,-19,14,-20,23,-14,18,-13,15,-9,13,-14,5,-13]);
  poly(g,lime,[4,-19,14,-20,20,-16,15,-17,11,-16,5,-16]);
  if(!small){
    poly(g,slate,[11,-8,9,0,13,3,9,8,10,3,7,0]);
    poly(g,pine,[25,-7,30,-9,28,-4,30,-2,24,-4]);
    poly(g,green,[25,-7,30,-9,27,-5]);
    poly(g,slate,[8,-18,10,-23,13,-24,13,-19]);
    poly(g,lime,[9,-18,10,-22,12,-23,12,-19]);
  }
  // 안쪽 면이 넓어질수록 수정의 빛이 길어진다.
  var d=3+open*8;
  poly(g,big?violet:pine,[0,-16,5,-11,d,-1,d-3,12,1,16,-1,7,1,-1,-2,-6,2,-12]);
  poly(g,big?gold:jade,[1,-13,d-2,-1,d-4,11,1,15,0,7,2,-1,-1,-6]);
  poly(g,white,[1,-7,d-3,-1,1,12,2,4,1,-2]);
  g.restore();
}
function shard(g,x,y,turn,z,big){
  place(g,x,y,turn,z);
  poly(g,ink,[-5,-1,-2,-5,3,-4,5,2,1,5,-4,3]);
  poly(g,stone,[-4,-1,-2,-4,2,-3,4,1,1,4,-3,2]);
  poly(g,big?gold:lime,[-4,-1,-2,-4,2,-3,3,-1,-1,-1,-3,2]);
  g.restore();
}
function seen(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y))return w;
}
// 위쪽이 좁은 전장에서는 발 아래에서 떠오르게 한다. 병사와 회복 숫자는 바위보다 앞에 그린다.
function drift(v,w,a,t,up){
  var x=w.x*16+8,y=w.y*16+8,cx=v.cam.x,cy=v.cam.y,W=v.W/v.k,H=v.H/v.k;
  var s=a.s,below=y-cy<49&&y-cy<H/2,z=Math.min(a.big?1.03:.93,W/115,H/(a.big?122:104));
  if((s>0?W-x+cx:x-cx)<68*z)s=-s;
  var pad=47*z,bx=Math.max(cx+pad,Math.min(cx+W-pad,x+s*50*z));
  // 꼭대기 별과 발밑 그림자까지 들어가도록 먼저 떠오를 곳을 잡고 그 아래에서 시작한다.
  var peak=Math.max(cy+(a.big?61:39)*z,Math.min(cy+H-59*z,y+(below?1:-1)*35*z));
  return {x:bx,y:peak+((1-up)*26+1.9*sin(t*5)*up)*z,s:s,z:z};
}
// 첫 회복의 정화와 게이지, 실제로 받은 회복량을 따로 그린다.
function aid(g,v,b,r,d,small){
  if(d>.43)return;
  var u=v.calmN?.52:sat(d/.43),k=sin(pi*u),f=out(u),i,w,x,y;
  for(i=0;i<b.heal.length&&i<(small?4:10);i++){
    var o=b.heal[i];w=seen(v,o.id);if(!w)continue;
    x=w.x*16+8;y=w.y*16+13;
    var size=3+5*sat(o.n/(w.u.mhp*.22));
    if(r&&!small&&Math.abs(x-r.x)<99&&Math.abs(y-r.y)<93){
      var px=r.x+(x-r.x)*f,py=r.y+(y-r.y)*f-18*k;
      stroke(g,r.x,r.y,px,py,-17*r.s,k*size*.65,pine,jade);
      star(g,px,py,4*k,ice);
    }
    for(var s=-1;s<=1;s+=2)stroke(g,x,y,x+11*s*f,y-17*u,13*s,size*k,green,ice);
  }
  for(i=0;i<b.clean.length&&i<9;i++){
    w=seen(v,b.clean[i]);if(!w)continue;
    x=w.x*16+8;y=w.y*16+3;
    for(var j=-1;j<=1;j+=2)star(g,x+j*12*f,y-15*u,4*k,lilac);
  }
  for(i=0;i<b.gauge.length&&i<9;i++){
    w=seen(v,b.gauge[i]);if(!w)continue;
    x=w.x*16+8;y=w.y*16+19-7*u;
    stroke(g,x-10,y,x+10,y,8,5*k,honey,sun);
  }
}
function breath(g,r,col,w){
  g.beginPath();g.ellipse(0,0,r,r*.26,0,0,2*pi);g.lineWidth=w;g.strokeStyle=col;g.stroke();
}
X.kind('cradleRock',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),n=a.beats.length,b=a.beats[n-1];
  if(!w||!b)return;
  var still=v.calmN,small=M.compactCast(v),big=a.big;
  var t=still?.52:v.gclk-a.at,d=v.gclk-b.at,q=still?.54:sat(d/.43),pulse=sin(pi*q);
  var leave=a.end?ramp((d-.58)/.42):0,fall=a.end&&!still?ramp((d-.35)/.34):0;
  var up=out(t/.5)*(1-fall),r=v.onScreen(w.x,w.y)&&drift(v,w,a,t,up);
  if(r&&leave<1){
    var open=still?.71:big?(.11+.23*(n-1+out(q)))*(1-.33*fall):(.19+.68*(a.end?out(q*1.7):0))*(1-fall);
    var z=r.z*(.54+.46*out(t/.21)),lift=big?3:2,ground=r.y+z*(17+up*26);
    place(g,r.x,ground,0,z);
    g.globalAlpha*=.52*(1-leave);
    oval(g,0,0,30-8*up,6,ink);
    breath(g,24+12*pulse,big?jade:lime,2);
    if(!small)breath(g,28+16*pulse,pine,4);
    if(fall)breath(g,27+18*fall,sun,4-2*fall);
    g.restore();
    place(g,r.x,r.y-lift*pulse,r.s*sin(t*5)*(big?.16:.06)*up,z);
    g.globalAlpha*=1-leave;
    g.scale(r.s,1);
    var i,count=small?3:7;
    for(i=0;i<count;i++){
      var an=t*1.88+i*2*pi/count;
      shard(g,cos(an)*(33+9*open),sin(an)*15+(1-up)*12,t*(i%2?1:-1)+i,.53+.28*sin(an),big);
    }
    if(!small)for(i=-1;i<=1;i+=2)
      stroke(g,i*19,33,i*28,-6,i*11,(2+3*pulse)*up,green,ice);
    // 각성하면 네 박자에 맞춰 돌이 요람처럼 열린다. 마지막에야 구슬이 안으로 떨어진다.
    var dx=big?8*sin(t*6)*(1-fall):18*cos(t*5)*up;
    var dy=big?-17+8*fall-6*pulse:-18*up-5*pulse;
    if(big){
      var radius=18+5*pulse;
      place(g,dx,dy,.3*sin(t*4),1);
      oval(g,0,0,radius,radius,violet);
      oval(g,0,0,radius-1,radius-1,gold);
      oval(g,-1,-3,radius-3,radius-3,ink);
      for(i=0;i<n;i++){
        var angle=-pi*.86+i*.75;
        star(g,cos(angle)*radius,sin(angle)*radius,3+(i===n-1?3*pulse:0),sun);
      }
      g.restore();
    }
    half(g,-1,open,big,small);half(g,1,open,big,small);
    pearl(g,dx,dy,(big?11:7)+3*pulse,big,small);
    if(!small)star(g,dx-5,dy-5,3+3*pulse,white);
    g.restore();
  }
  aid(g,v,b,r,d,small);
}});
M.solo.grogu={floor:1,delay:.05,span:.94,
  scene:function(g,p){
    var a=p.cradle;
    if(!a||a.cut||a.end||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    for(var s=-1;s<=1;s+=2){
      var x=p.x+s*(11+7*p.pulse),y=p.y-10*p.pulse;
      stroke(g,p.x,p.y+6,x,y,9*s,2.3,pine,jade);
      star(g,x,y,2+p.pulse,a.big?gold:ice);
    }
  },
  draw:function(g,p,t,v){
    var a=p.cradle;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.party.length&&i<9;i++){
      var w=seen(v,a.party[i]),r=w&&M.worn(v,w,'vow');
      if(!r||r.a!==a)continue;
      var q=sat(t*1.22-.026*i),k=sin(pi*q),x=w.x*16+8,y=w.y*16+9;
      var size=.43+.57*sat(r.shd.p/r.full);
      for(var s=-1;s<=1;s+=2){
        var dx=s*(9+6*k),dy=-22*(1-q)+3*k;
        stroke(g,x,y+4,x+dx,y+dy,13*s,5*k*size,violet,sun);
        shard(g,x+dx,y+dy,s*q*4,k*size,true);
      }
    }
  }
};
})(DS);
