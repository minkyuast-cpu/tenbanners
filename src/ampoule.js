// 해독제는 마개를 뽑아 세 번 나눈다. 각성하면 두 약병을 연결하고, 보호막에 남은 약이 보인다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin;
var ink='#151533',sea='#184361',sky='#53cacf',ice='#bdfffb',white='#fffff4',
    rust='#903640',copper='#eb682a',gold='#ffb922',sun='#fff18a',
    jade=['#005752','#00b580','#45ffae','#eaff89'],plum=['#45216e','#8e39cb','#ff73e6','#ffdedf'];
function read(c,ev,i){
  var a=c.ampoule,v=c.V,e=ev[i],b={at:v.gclk,heal:[],clean:[],gauge:[]};
  a.beats.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.dead||w.u.side!==c.u.side)continue;
    if(h.t==='heal'&&h.v>0&&!h.drain)b.heal.push({id:h.id,n:h.v});
    if(h.t==='cleanse')b.clean.push(h.id);
    if(h.t==='gauge'&&h.by===a.id&&h.v>0)b.gauge.push(h.id);
    // 첫 회복에 이미 보호막이 생긴다. 같은 순간에 다른 가호로 바뀌었으면 약병을 달지 않는다.
    if(a.big&&a.beats.length===1&&M.wardEvent(c,w,ev,i,guard))a.party.push(h.id);
  }
  if(!M.visibleCaster(v,a))return;
  if(e.last)c.boom(a.big?'holy':'heal').shake(a.big?.32:.21);
  else c.sfx(a.beats.length===1?(a.big?'shieldUp':'flip'):'water');
  if(!v.calmN)c.light(c.v.x,c.v.y-1,e.last?47:28,e.last?sun:jade[2],e.last?.6:.38,.32);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('seolhwa',big),{guest:'seolhwa',own:1,tier:big?5:4,
    motion:big?'두 약병을 이어 유리 방패 채우기':'마개를 뽑아 약을 세 번 나누기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.6:.36).castPose(jade[2]);
      var a=M.bindCast(c,'ampoule',read,{source:c.v,big:big,s:c.u.face<0?-1:1,beats:[],party:[]});
      c.fx('ampoule',{a:a,dur:c.e.dur+.85});
    },cancel:M.cancelCast
  });
});
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function glint(g,x,y,z){
  box(g,x-z,y-1,z*2,2,sun);box(g,x-1,y-z,2,z*2,white);box(g,x-2,y-2,4,4,white);
}
function drop(g,x,y,r,z,c){
  place(g,x,y,r,z);
  poly(g,c[0],[0,-9,5,-1,5,3,2,6,-2,6,-5,3,-5,-1]);
  poly(g,c[2],[0,-7,4,0,4,2,1,5,-2,5,-4,2,-4,0]);
  poly(g,white,[0,-4,-1,1,-3,2,-3,0]);g.restore();
}
function band(g,x,y,w){
  box(g,x-1,y-1,w+2,6,ink);box(g,x,y,w,4,rust);box(g,x,y,w-2,3,gold);
  box(g,x+2,y,2,3,white);box(g,x+5,y,w-7,1,sun);
}
// 약병을 기울여도 수면은 뒤늦게 따라간다. 잔량과 거품 높이를 같은 칸에서 자른다.
function flask(g,c,k,wave,t,small){
  poly(g,ink,[-7,-16,7,-16,7,-9,12,-6,16,0,16,10,10,16,-10,16,-16,10,-16,0,-12,-6,-7,-9]);
  poly(g,sky,[-5,-15,5,-15,5,-8,11,-4,14,1,14,9,9,14,-9,14,-14,9,-14,1,-11,-4,-5,-8]);
  poly(g,ice,[-5,-15,1,-15,1,-7,12,-2,-12,9,-14,7,-14,1,-11,-4,-5,-8]);
  poly(g,sea,[-3,-14,3,-14,3,-7,10,-3,12,1,12,8,8,12,-8,12,-12,8,-12,1,-10,-3,-3,-7]);
  var y=8-10*k,l=Math.min(8,y-wave),r=Math.min(8,y+wave);
  if(!small){
    poly(g,'#347193',[-3,-9,3,-9,3,-7,8,-4,10,0,7,6,-8,3,-8,-3,-3,-6]);
    box(g,0,-10,2,4,sky);
  }
  poly(g,c[0],[-12,l,0,y+1,12,r,12,8,8,12,-8,12,-12,8]);
  poly(g,c[1],[-12,l,0,y+1,11,r,10,7,6,10,-8,10,-12,7]);
  poly(g,c[2],[-12,l,-1,y,11,r,6,r+3,-6,l+4,-12,l+2]);
  poly(g,c[3],[-12,l,2,y-1,11,r,3,y+1,-7,l+1]);
  if(!small)for(var i=0;i<4;i++){
    var b=(t*1.8+i*.27)%1;
    box(g,-6+i*4,10-(10-y)*b,1+(i%2),2,c[3]);
  }
  box(g,-12,0,3,6,white);box(g,-10,-3,3,3,white);box(g,10,3,2,4,ice);
  box(g,-8,11,4,2,ice);box(g,-4,-13,2,5,white);
  box(g,7,8,2,2,ice);box(g,6,-5,3,2,white);
  if(!small)poly(g,'rgba(244,255,255,.21)',[-8,-1,-4,-3,6,7,4,10,1,10]);
  band(g,-8,-17,16);
}
function vial(g,n,t,d,p,small){
  var k=1-(n-1+out(d/.28))*.29,tilt=.21*sin(t*8)-.27*p;
  place(g,0,1,tilt,1.11);
  if(!small&&t>.07){
    var q=out(d/.33);
    for(var side=-1;side<=1;side+=2){
      g.save();g.scale(side,1);
      var x=26*q,y=-15-36*q+59*q*q;
      stroke(g,0,-14,x,y,-22*q,6*p,jade[1],jade[3]);
      drop(g,x,y,2.8*q,.79*p,jade);g.restore();
    }
  }
  flask(g,jade,k,-9*tilt+sin(t*19),t,small);
  var u=sat((t-.05)/.53);
  if(u<1){
    place(g,28*u,-20-4*sin(pi*u)+27*u*u,6*u,(1-.28*u)*(1-ramp((u-.69)/.31)));
    box(g,-6,-5,12,10,ink);box(g,-4,-4,8,8,rust);box(g,-4,-4,6,6,copper);
    box(g,-4,-4,8,2,sun);box(g,-3,-1,2,2,gold);g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    place(g,s*3,-11,s*(.19+.27*p),1);g.scale(s,1);
    poly(g,ink,[0,1,5,-5,15,-6,11,1,6,3,0,3]);
    poly(g,jade[1],[2,1,6,-4,13,-5,10,0,6,2]);
    poly(g,jade[3],[2,1,6,-4,13,-5,8,-2]);g.restore();
  }
  band(g,-5,-12,10);
  if(!small){
    poly(g,ink,[-3,-10,0,-12,4,-10,4,-6,0,-3,-4,-6]);
    poly(g,copper,[-3,-9,0,-11,3,-9,3,-7,0,-4,-3,-7]);
    poly(g,sun,[-3,-9,0,-11,3,-9,0,-6]);box(g,-1,-10,2,2,white);
    glint(g,-11,-1,3+3*p);
  }
  g.restore();
}
// 금테 안에 약이 찬 만큼만 빛난다. 깨질 때까지 물이 줄어드는 것을 작은 화면에서도 볼 수 있게 한다.
function shield(g,k,sway,large){
  poly(g,ink,[0,-13,11,-9,10,3,7,9,0,14,-7,9,-10,3,-11,-9]);
  poly(g,copper,[0,-11,9,-8,8,3,6,8,0,12,-6,8,-8,3,-9,-8]);
  poly(g,sun,[0,-11,9,-8,0,9,-6,8,-8,3,-9,-8]);
  poly(g,sea,[0,-8,7,-6,6,3,4,6,0,9,-4,6,-6,3,-7,-6]);
  if(large){
    poly(g,gold,[0,10,6,3,9,-7,8,3,5,8,0,12]);
    poly(g,white,[0,-11,7,-9,0,-9,-8,-6,-9,-8]);
    poly(g,'#2d7998',[0,-8,6,-5,3,3,0,8]);
    box(g,-9,-6,2,2,white);box(g,-8,4,2,2,white);
    box(g,7,3,2,2,sun);box(g,7,-6,2,2,sun);
  }
  var y=6-11*k,w=Math.min(6,3+9*k);
  sway*=Math.min(1,k*4);
  poly(g,jade[1],[-w,y-sway,w,y+sway,4,5,0,9,-4,5]);
  poly(g,jade[3],[-w,y-sway,w,y+sway,0,y+2,-w,y+1-sway]);
  if(large){
    poly(g,jade[2],[0,y+2,5,y+sway+1,3,5,0,8]);
    box(g,-1,3,2,2,sun);
    poly(g,ink,[0,-16,4,-12,4,-9,0,-5,-4,-9,-4,-12]);
    poly(g,gold,[0,-15,3,-11,0,-7,-3,-11]);
    poly(g,white,[0,-14,0,-10,-2,-11]);
  }
  poly(g,white,[-5,-5,-2,-6,-3,0,-5,2]);
  box(g,3,2,2,2,ice);
}
// 약병 방패는 손목을 따라 기울고 막은 순간 유리 면이 앞으로 나온다.
function guard(g,a,w,v,front,name,pose,step){
  var r=w.vow,k=sat(r.shd.p/r.full),still=v.calmN,h=M.wrist(r,name,still?'':pose);
  var walk=still||w.t>=1?0:sin(pi*w.t)*(step===2?-1:1),l=!still&&w.lunge,thrust=l?sin(pi*l.t):0;
  var hit=still||r.block==null?0:1-ramp((v.gclk-r.block-.05)/.29);
  var up=still?0:1-ramp((v.gclk-a.at-.08)/.37);
  place(g,h.x+2.7+1.6*thrust-1.1*hit,h.y+.55+.95*walk-.8*thrust,
    -.13+.33*walk+h.angle*.56-.28*thrust+.34*hit,.36+.085*k+.32*hit+.11*up);
  shield(g,k,-1.6*walk+1.7*hit);
  if(hit){
    stroke(g,8,-15,7,14,14,7*hit,jade[2],white);
    glint(g,12,0,6*hit);
  }
  g.restore();
}
// 두 병의 구리관 안을 따라 약이 올라와 가운데 틀로 모인다. 아래쪽 눈금은 실제 회복 박자마다 하나씩 켜진다.
function still(g,n,t,d,p,small){
  var flow=out(d/.4),spread=out(t/.27),x=19+10*spread,raise=3*p;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var c=s<0?plum:jade;
    box(g,0,12,x+9,7,ink);box(g,0,13,x+8,3,copper);box(g,0,13,x+7,1,sun);
    box(g,x-8,15,16,6,ink);box(g,x-6,16,12,3,gold);
    box(g,x-6,18,12,1,copper);box(g,x-3,16,6,3,sun);
    var top=-18-raise;
    poly(g,ink,[3,-6,3,top+4,10,top-3,x-4,top-3,x+3,top+3,x+3,-5,x-3,-5,x-3,top+5,x-6,top+2,12,top+2,9,top+6,9,-6]);
    poly(g,copper,[4,-6,4,top+4,10,top-2,x-5,top-2,x+2,top+4,x+2,-5,x-2,-5,x-2,top+5,x-6,top+1,11,top+1,8,top+5,8,-6]);
    box(g,10,top-2,x-15,1,sun);
    box(g,x-2,top+4,1,7,sun);
    if(!small){
      for(var i=0;i<2;i++){
        var j=(flow+.29*i)%1;
        box(g,x-5-j*(x-16),top-1,3,2,white);
      }
      box(g,15,top-4,5,7,ink);box(g,16,top-3,3,5,gold);box(g,16,top-3,3,2,sun);
    }
    place(g,x,1-raise*.4,0,.83);
    flask(g,c,s<0?1-.21*(n-1+flow):.2+.2*(n-1+flow),2.3*sin(t*13+s)*p,t,small);
    if(!small){
      glint(g,12,-3,3+3*p);
      poly(g,ink,[8,15,13,8,17,6,16,13,12,17,7,17]);
      poly(g,copper,[9,15,15,9,15,12,12,15]);
      poly(g,sun,[9,15,15,9,14,12]);
    }
    g.restore();g.restore();
  }
  band(g,-11,-9-raise,22);
  place(g,0,1-raise,0,1.09+.19*p);
  shield(g,.17+.2*(n-1+flow),p,!small);g.restore();
  box(g,-15,12,30,9,ink);box(g,-14,13,28,2,gold);box(g,-14,19,28,1,rust);
  for(var b=0;b<4;b++)box(g,b*7-12,15,4,3,b<n?jade[3]:sea);
  if(n===4)glint(g,0,-4,4+p*6);
}
// 약병이 잘리지 않도록 전장의 위아래 중 넓은 쪽에 둔다. 아군과 겹치면 병사 뒤에 그린다.
function rack(v,w,a){
  var x=w.x*16+8,y=w.y*16+8,W=v.W/v.k,H=v.H/v.k,h=y-v.cam.y;
  var below=h<53&&H-h>h,r=a.big?48:39,z=Math.min(1,W/(r*2),Math.max(.36,((below?H-h:h)-20)/49));
  return {x:Math.max(v.cam.x+r*z,Math.min(v.cam.x+W-r*z,x+(a.big?34:19)*a.s)),y:y+(below?1:-1)*(20+(a.big?21:17)*z),z:z};
}
function patient(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.veil&&!w.u.dead&&v.onScreen(w.x,w.y))return w;
}
// 다 나은 동료에게는 회복 방울을 띄우지 않는다. 독이 빠진 자리와 행동 게이지가 찬 발은 따로 본다.
function medicine(g,v,b,d,small){
  if(d>=.46)return;
  var t=v.calmN?.36:sat(d/.46),u=out(t),rows=[b.heal,b.clean,b.gauge],n=0;
  g.save();g.globalAlpha*=1-ramp((t-.5)/.5);
  for(var j=0;j<3;j++)for(var i=0;i<rows[j].length;i++){
    var h=rows[j][i],w=patient(v,j?h:h.id);if(!w)continue;
    place(g,w.x*16+8,w.y*16+8,0,1);g.scale(w.u.face<0?-1:1,1);
    if(j===0){
      var z=.46+.42*sat(h.n/Math.max(1,w.u.mhp*.18));
      drop(g,-9-3*sin(pi*t),-1-9*u,-.24,z,jade);
    }else if(j===1){
      for(var s=-1;s<=1;s+=2)drop(g,10+5*u*s,-2-14*u,s*.48-u,.51*(1-t),plum);
    }else{
      var y=13-5*u;
      poly(g,gold,[-7,y,0,y-5,7,y,0,y-2]);box(g,-1,y-4,2,3,white);
    }
    g.restore();
    if(++n>=(small?8:18)){g.restore();return;}
  }
  g.restore();
}
X.kind('ampoule',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),n=a.beats.length,b=a.beats[n-1];if(!w||!b)return;
  var d=v.gclk-b.at,small=M.compactCast(v);
  if(v.onScreen(w.x,w.y)&&(!a.end||d<.74)){
    var t=v.calmN?.68:v.gclk-a.at,u=v.calmN?.19:d,r=rack(v,w,a);
    var z=.44+.56*out(t/.24),pulse=sin(pi*sat(u/(a.big?.46:.31)));
    var fade=a.end?ramp((u-.36)/.38):0;
    place(g,r.x,r.y+6*(1-z),0,r.z*z*(1-.44*fade));g.scale(a.s,1);
    g.globalAlpha*=1-fade;
    if(!small&&a.big){
      var k=out(u/.48);
      for(var s=-1;s<=1;s+=2){
        g.save();g.scale(s,1);
        var x=23-15*k,y=12+14*k;
        stroke(g,30,11,x,y,-8,6*pulse,jade[1],jade[3]);
        drop(g,x,y,-2.6*k,.71*pulse,jade);
        g.restore();
      }
    }
    if(a.big)still(g,n,t,u,pulse,small);
    else vial(g,n,t,u,pulse,small);
    g.restore();
  }
  medicine(g,v,b,d,small);
}});
// 마지막 눈금이 켜지면 방울이 아직 그 약병을 찬 동료의 손목에서 갈라진다.
M.solo.seolhwa={floor:1,delay:.04,span:.94,
  scene:function(g,p){
    var a=p.ampoule,w=a&&a.source;
    if(!w||w.gone||w.u.dead||w.u.veil||a.cut||a.end)return;
    var q=sat((p.t-p.mark)/.39),z=sin(pi*q);
    if(z>0)for(var s=-1;s<=1;s+=2)drop(g,p.x+s*(10+10*q),p.y+5-11*z,s*q,.68*z,jade);
  },
  draw:function(g,p,t,v){
    var a=p.ampoule,w=a&&a.end&&M.visibleCaster(v,a);if(!w)return;
    var r=rack(v,w,a),n=0;
    for(var i=0;i<a.party.length;i++){
      var o=patient(v,a.party[i]),b=o&&M.worn(v,o,'vow');
      if(!b||b.a!==a)continue;
      var s=(n%2?-1:1)*a.s,u=sat(1.29*t-.04*n++),q=ramp(u/.64);
      var x=r.x,y=r.y+10*r.z,tx=o.x*16+8+(o.u.face<0?-8:8),ty=o.y*16+5;
      if(q<1){
        var k=sin(pi*q),dx=tx-x,dy=ty-y,px=x+dx*q+s*k*24,py=y+dy*q-9*k;
        stroke(g,x,y,px,py,s*20*k,5*k,jade[2],white);
        drop(g,px,py,s*pi*q,.86+q*.24,jade);
      }else if(u<1){
        var f=sin((u-.64)*pi/.36);
        for(var j=-1;j<=1;j+=2)stroke(g,tx,ty+9,tx+j*14*f,ty-12*f,j*15,5*f,gold,sun);
        glint(g,tx,ty,7*f);
      }
      if(n>=7)break;
    }
  }
};
})(DS);
