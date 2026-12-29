// 초승달에 매단 꽃 풍경. 회복할 때마다 한 송이씩 울리고, 첫 종이 울릴 때 발목에 잠풀이 감긴다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out;
var ink='#182040',dark='#283761',plum='#6044a6',iris='#ac83f6',lilac='#e8ceff',
    pine='#095652',jade='#099675',leaf='#43ddb0',mint='#b2ffce',brass='#ac5730',
    amber='#f79e42',gold='#ffe477',cream='#fff8b6',white='#fffef4';
var gift={key:'def',draw:guard};
function read(c,ev,i){
  var a=c.moonchime,v=c.V,e=ev[i],seenSlow=Object.create(null);
  M.careBeat(c,ev,i,null,a.big&&gift);
  // 적의 명단에 동료는 없다. 행동을 늦춘 대상과 실제로 회복한 대상은 따로 읽는다.
  if(a.beats.length===1)while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.dead)continue;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.drain.push({id:h.id,n:-h.v});
    if(h.t==='status'&&h.s==='slow'&&w.u.side!==c.u.side&&e.ids&&e.ids.indexOf(h.id)>=0){
      // 같은 묶음에서 다른 주문이 다시 건 둔화에는 잠풀이 붙지 않는다.
      if(seenSlow[h.id])continue;
      seenSlow[h.id]=true;
      var st=M.activeStatus(c,w,ev,i,0);
      if(st){
        M.clasp(c,w,'st','slow',grass);w.snare.full=st.t;a.slow.push(h.id);
      }
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(a.end)c.boom('heal').shake(a.big?.23:.12);
  else c.sfx(a.beats.length===1?'holy':'runeTick');
  if(!v.calmN)c.light(c.v.x,c.v.y-.34,a.end?54:31,a.big?mint:lilac,a.end?.51:.29,.32);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('mantis',big),{guest:'mantis',tier:big?5:4,own:1,
    motion:big?'꽃종 네 개를 울리고 잎 방패 펼치기':'초승달에 매단 꽃종 두 번 울리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.47).castPose(big?mint:lilac);
      var a=M.bindCast(c,'moonchime',read,{big:big,s:c.u.face<0?-1:1,beats:[],slow:[],party:[],drain:[],source:c.v});
      M.windup(c,'rise',c.e.dur,big?4:3);
      c.fx('moonchime',{a:a,dur:c.e.dur+.78});
    },cancel:M.cancelCast
  });
});
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 잎 끝이 먼저 올라오고 잎맥을 따라 접힌 면이 보인다.
function blade(g,violet){
  poly(g,ink,[0,1,-5,-3,-6,-9,-3,-14,1,-19,5,-12,6,-6,4,-2]);
  poly(g,violet?plum:pine,[0,0,-4,-4,-5,-9,1,-17,4,-12,5,-6,3,-3]);
  poly(g,violet?iris:leaf,[0,-1,-4,-5,-4,-10,1,-17,2,-10]);
  poly(g,violet?lilac:mint,[-4,-7,-4,-10,1,-17,-1,-9,0,-4]);
  poly(g,cream,[0,0,0,-9,1,-13,1,-7,4,-10,1,-5]);
}
// 방어가 오른 동안 앞손을 따라간다. 공격 때는 다문 잎을 내밀고 맞는 쪽으로 세 잎을 편다.
function guard(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,h=M.wrist(w.plate,name,calm?'':pose);
  var walk=calm||w.t>=1?0:sin(w.t*pi)*(step===2?1:-1);
  var jab=calm||!w.lunge?0:sin(w.lunge.t*pi);
  var block=calm?0:w.hit?1-ramp(w.hit.t):pose==='hit'?1:0;
  var open=.49+.57*block-.34*jab,lift=calm?0:sin((v.gclk-a.at)*4)*.21;
  place(g,h.x+1+1.6*jab-.45*block,h.y+1.3+.6*walk+lift,h.angle+.55+.36*walk+.45*jab-.32*block,1.13*h.z);
  if(block)stroke(g,0,-11,5,4,-8,5*block,gold,white);
  for(var j=-1;j<=1;j++){
    place(g,0,0,j*open,(j?.33:.42)+.11*block);
    blade(g,false);g.restore();
  }
  box(g,-1.6,-1.6,3.2,3.2,ink);box(g,-1,-1,2,2,gold);box(g,-1,-1,1,1,white);
  g.restore();
}
// 잠풀은 발을 내디딜 때 끌려왔다가 공격을 마치면 되감긴다. 남은 시간이 짧으면 끝부터 시든다.
function grass(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,k=sat(w.u.st.slow.t/w.snare.full),walk=calm||w.t>=1?0:sin(w.t*pi)*(step===2?1:-1);
  var tug=calm||!w.lunge?0:sin(w.lunge.t*pi),hit=calm||!w.hit?0:1-ramp(w.hit.t);
  var x=-3*tug+1.3*walk,y=-1+.6*hit,bend=calm?0:.19*sin((v.gclk-a.at)*4+w.bob);
  stroke(g,x-6,y-2,x+5,y-2,4,2.9,dark,iris);
  for(var j=-1;j<=1;j+=2){
    place(g,x+j*3,y,j*(.95+bend+.31*hit)+.46*walk-.65*tug,(.19+.12*k)*(a.big?1.15:1));
    blade(g,true);g.restore();
  }
  stroke(g,x-6,y-3,x+6,y-3,5,1.7,plum,lilac);
  box(g,x-1,y-1,2,1.6,lilac);
}
// 얇은 금박이 붙은 초승달. 걸쇠를 축으로 종 몸체와 안쪽의 추가 다른 속도로 흔들린다.
function moon(g,big){
  poly(g,ink,[3,-18,-3,-12,-5,-5,-4,1,0,6,6,9,13,9,19,6,16,12,10,16,3,18,-6,17,-12,13,-17,6,-18,-3,-15,-10,-9,-15,-4,-17]);
  poly(g,brass,[0,-16,-5,-11,-7,-5,-6,2,-1,8,6,11,15,10,9,15,2,17,-6,15,-12,11,-16,5,-16,-3,-13,-10,-8,-14]);
  poly(g,gold,[0,-16,-5,-10,-7,-4,-6,2,-1,8,6,11,15,10,8,14,-3,14,-10,10,-14,3,-14,-5,-11,-11]);
  poly(g,white,[0,-16,-5,-10,-7,-4,-6,2,-1,8,6,11,13,10,7,12,0,11,-6,7,-9,1,-9,-6,-6,-12]);
  if(big){
    poly(g,pine,[-17,-3,-12,5,-5,12,4,15,10,14,5,17,-6,17,-14,11,-17,5]);
    poly(g,leaf,[-16,0,-11,7,-4,13,7,16,-3,16,-12,10]);
  }
  box(g,-13,-6,2,3,cream);box(g,-11,3,2,2,amber);box(g,2,14,2,1,cream);
}
function chime(g,x,y,r,z,q,big,small){
  place(g,x,y,r,z);
  box(g,-1,0,2,9,ink);box(g,0,0,1,9,gold);
  box(g,-3,6,6,4,ink);box(g,-2,7,4,2,amber);
  poly(g,ink,[-3,9,3,9,6,12,7,18,10,22,10,24,6,25,-6,25,-10,24,-10,22,-7,18,-6,12]);
  poly(g,big?pine:plum,[-3,10,3,10,5,13,6,19,9,22,9,23,-9,23,-6,19,-5,13]);
  poly(g,big?leaf:iris,[-3,10,2,10,4,13,4,17,1,21,-8,22,-5,18,-5,13]);
  poly(g,q>.45?white:big?mint:lilac,[-2,10,2,10,2,13,-1,16,-2,20,-6,21,-4,18,-4,13]);
  box(g,-8,21,16,2,q>.2?cream:gold);box(g,-6,23,12,1,brass);
  var k=-r*1.6+q*.33;
  place(g,0,24,k,1);
  box(g,-2,0,4,5,ink);box(g,-1,1,2,3,gold);
  if(!small){
    poly(g,ink,[0,3,4,9,2,13,-1,16,-3,9]);
    poly(g,big?mint:lilac,[0,5,3,9,-1,14,-2,9]);
  }
  g.restore();
  if(q>0&&!small)for(var s=-1;s<=1;s+=2)stroke(g,10*s,18,15*s,29,-6*s,2.7*q,gold,white);
  g.restore();
}
function mobile(g,a,t,n,q,small){
  var wind=sin(6*t),swing=.09*wind,spread=out((t+.08)/.5);
  if(a.big){
    for(var s=-1;s<=1;s+=2){
      place(g,0,0,0,1);g.scale(s*spread,1);
      poly(g,ink,[0,-3,18,-8,35,-9,45,-6,38,-3,21,-3,0,3]);
      poly(g,jade,[0,-2,19,-7,34,-8,42,-6,31,-5,22,-5,0,1]);
      stroke(g,2,-1,43,-6,-5,2.3,gold,cream);
      place(g,31,-6,.97+swing,.88);blade(g,false);g.restore();
      place(g,20,-5,.26+swing,.59);blade(g,false);g.restore();
      g.restore();
    }
    for(var i=0;i<4;i++){
      var j=i%2?1:-1,inner=i>=2,beat=i===n?q:0;
      chime(g,(inner?13:35)*j*spread,inner?-3:-7,.14*sin(6*t+i)-j*beat*.38,inner?.72:.87,beat,true,small);
    }
    place(g,0,-11,.23+swing,.8);moon(g,true);g.restore();
  }else{
    moon(g,false);
    place(g,-10,11,-1.23-swing,.8);blade(g,false);g.restore();
    chime(g,3,13,.28*wind+(n?1:-1)*q*.47,.86,q,false,small);
  }
}
function seen(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y))return w;
}
function waves(g,a,b,v,d,small,cx,cy){
  var i,w,x,y,z;
  if(d<.5){
    var q=sat(d/.5),rise=sin(q*pi),k=out(q);
    for(i=0;i<b.heal.length&&i<(small?4:10);i++){
      var h=b.heal[i];w=seen(v,h.id);if(!w)continue;
      x=w.x*16+8;y=w.y*16+14;z=3+4*sat(h.n/(w.u.mhp*.13));
      if(!small){
        // 흘러내린 빛이 닿는 자리는 그때의 발밑이다.
        var t=ramp(q*1.6),px=cx+(x-cx)*t,py=cy+(y-cy)*t-10*sin(pi*t);
        stroke(g,cx,cy,px,py,12*a.s,z*.58*rise,leaf,cream);
        box(g,px-1,py-1,3*rise,3*rise,white);
      }
      stroke(g,x-14*k,y-10*q,x+14*k,y-10*q,10,z*rise,jade,mint);
      if(!small)for(var j=-1;j<=1;j+=2)stroke(g,x,y,x+j*10,y-19*k,j*12,z*.68*rise,leaf,white);
    }
    if(b===a.beats[0]&&!small)for(i=0;i<a.drain.length&&i<12;i++){
      var loss=a.drain[i];w=seen(v,loss.id);if(!w)continue;
      x=w.x*16+8;y=w.y*16+2+12*k;
      stroke(g,x-10,y,x+10,y,7,rise*(1+loss.n*.05),plum,lilac);
    }
  }
}
X.kind('moonchime',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),n=a.beats.length-1,b=a.beats[n];
  if(!w||!b||!v.onScreen(w.x,w.y))return;
  var small=M.compactCast(v),t=v.calmN?.68:v.gclk-a.at,d=v.calmN?.19:v.gclk-b.at;
  var q=sin(pi*sat(d/.46)),fade=a.end?ramp((d-.22)/.54):0;
  if(fade>=1)return;
  // 회복 숫자와 머리 위 표시는 가운데를 쓴다. 위쪽이 좁으면 비어 있는 옆으로 내린다.
  var x=w.x*16+8,y=w.y*16+8,top=y-v.cam.y,W=v.W/v.k,wide=a.big?53:24;
  var below=top<51&&top<v.H/v.k/2,side=v.skillPreview?a.s:-a.s;
  if((side>0?W-x+v.cam.x:x-v.cam.x)<78)side=-side;
  var z=Math.min(a.big?.88:.84,W/(wide*2+30),Math.max(.5,(below?v.H/v.k-top:top)/(a.big?85:72)));
  var mid=x+side*(a.big?54:56),high=y+(below?1:-1)*Math.min(a.big?43:37,(below?v.H/v.k-top:top)-z*(a.big?28:22)-5);
  var cx=Math.max(v.cam.x+wide*z,Math.min(v.cam.x+W-wide*z,mid));
  var cy=high+(3*sin(t*5)-4*q-8*fade)*z;
  var scale=z*(.38+.62*out(t/.23))*(1-.42*fade);
  var bell=a.big?(n%2?1:-1)*(n>=2?13:35)*out((t+.08)/.5):3;
  waves(g,a,b,v,d,small,cx+bell*scale,cy+(a.big?14:33)*scale);
  place(g,cx,cy,sin(t*5)*.075,scale);
  g.globalAlpha*=1-fade;
  if(!small){
    for(var i=0;i<8;i++){
      var u=(t*.86+i/8)%1,l=sin(pi*u)*2;
      box(g,cos(i*2.4)*wide,-12+50*u,l,l,i%2?mint:cream);
    }
  }
  mobile(g,a,t,n,q,small);g.restore();
}});
M.solo.mantis={floor:1,delay:.07,span:.85,
  scene:function(g,p){
    var a=p.moonchime;if(!a||a.cut||a.end||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    var q=sat((p.t-p.mark)/.51);if(!q||q>=1)return;
    var r=(a.big?58:43)*out(q);
    stroke(g,p.x-r,p.y+4,p.x+r,p.y+4,26*q,5*sin(pi*q),jade,mint);
    stroke(g,p.x-r,p.y+4,p.x+r,p.y+4,-26*q,3*sin(pi*q),plum,lilac);
  },
  draw:function(g,p,t,v){
    var a=p.moonchime;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.party.length&&i<10;i++){
      var w=seen(v,a.party[i]),r=w&&M.worn(v,w,'plate');if(!r||r.a!==a)continue;
      var q=sat(t*1.19-i*.024),k=sin(pi*q),x=w.x*16+8,y=w.y*16+13;
      for(var j=-1;j<=1;j+=2){
        place(g,x+j*10*k,y-4*q,j*(1.5-1.62*q),.94*k);blade(g,false);g.restore();
        stroke(g,x,y,x+j*14*k,y-20*q,12*j,k*4,gold,white);
      }
    }
  }
};
})(DS);
