// 임금의 포효. 네 개의 유리 나팔이 차례로 울린다. 마지막 울림을 거두면 속에 든 약병이 열린다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#100a28',dark='#291055',violet='#6531b4',lilac='#b379ff',pale='#efd6ff',ice='#75dcff',
    brass='#934638',gold='#ffb73d',sun='#fff4ac',teal='#08747d',mint='#48ffb2',white='#f9fffb';
function read(c,ev,i){
  var a=c.horn,v=c.V,e=ev[i],ids=e.ids||[],tap={at:v.gclk,hits:[],blocked:[]};
  a.taps.push(tap);if(e.last)a.end=tap;
  // 기술 회복은 피해와 약화 다음이다. 전부 쓰러져 약화가 없어도 실제 회복은 따로 남긴다.
  var seen=Object.create(null),after=i;
  if(e.last&&a.big)for(var j=i+1;j<ev.length;j++){
    var q=ev[j];if(M.beatBoundary(q.t))break;
    if(q.t==='hit'||q.t==='buff'&&q.s==='atk'&&q.p<0||q.t==='gearfx'&&(q.k==='killHp'||q.k==='killMp'))after=j;
  }
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(a.big&&e.last&&i>after&&h.t==='heal'&&h.v>0&&!h.drain&&!w.u.dead&&!w.u.veil)
        a.healed.push({id:h.id,n:h.v});
      continue;
    }
    if(ids.indexOf(h.id)<0)continue;
    if(e.last&&h.t==='buff'&&h.s==='atk'&&h.p<0&&!seen[h.id]){
      seen[h.id]=true;
      if(!w.u.dead)M.claspLoss(c,w,ev,i,mute);
    }
    if(w.u.veil)continue;
    if(h.t==='hit'&&h.type==='magic'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid))
      tap.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    if(h.t==='shd'&&h.v>0)tap.blocked.push(h.id);
  }
  if(!M.visibleCaster(v,a))return;
  if(a.healed.length)c.sfx('heal');
  if(!tap.hits.length){
    if(tap.blocked.length&&e.last)c.sfx('guard');
    return;
  }
  if(!a.rang){a.rang=true;c.boom('shout').shake(.24);}
  if(!e.last){
    if(a.taps.length%3===0)c.sfx('slash').shake(.12);
    return;
  }
  c.boom('slash').shake(a.big?.37:.28).stop(a.big?.076:.06);
  if(v.calmN)return;
  c.flash(lilac,.14);
  tap.hits.forEach(function(h){
    c.burst((h.x-8)/16,(h.y-13)/16,[lilac,pale,dark],3,{spd:60,up:20,life:.4,size:2});
  });
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('beru',big),{guest:'beru',tier:big?5:4,own:1,
    motion:big?'나팔을 접고 약병을 열어 동료 고치기':'유리 나팔 넷으로 적의 무기 묶기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.56).castPose(lilac).sfx('dark');
      M.windup(c,'rise',.3,3);
      var a=M.bindCast(c,'horn',read,{source:c.v,big:big,times:M.beatTimes(c.S),taps:[],healed:[],s:c.u.face<0?-1:1});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('hornEcho',{a:a,dur:c.e.dur+(big?1.55:2.04)});
      c.fx('wi_kr_beru',{a:a,dur:c.e.dur+1.16});
    },cancel:M.cancelCast
  });
});
// 손목을 누르는 약음기. 손을 뻗을 때 추를 뒤로 당겼다가 맞으면 몸쪽으로 꺾는다.
function mute(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(w.smudge,name,still?'':pose),l=!still&&w.lunge;
  var walk=!still&&step?(step===1?1:-1):0,hit=!still&&pose==='hit',k=l?sin(pi*sat(l.t)):0;
  var swing=hit?-.84:walk*.37+k*1.06;
  place(g,h.x,h.y+walk*.45,h.angle,h.z*(a.big?.46:.4));
  poly(g,ink,[-8,-5,-3,-7,7,-3,8,4,3,7,-7,4]);
  poly(g,violet,[-6,-4,-3,-5,5,-2,6,3,2,5,-5,3]);
  poly(g,lilac,[-4,-5,-1,-4,-2,4,-5,3]);
  poly(g,pale,[2,-4,5,-3,4,4,1,5]);
  g.rotate(swing);
  poly(g,ink,[-2,1,2,1,3,10,-3,10]);poly(g,gold,[-1,1,1,1,1,10,-1,10]);
  poly(g,ink,[-7,9,0,5,7,9,4,15,-4,15]);poly(g,a.big?mint:ice,[-5,9,0,7,5,9,3,13,-3,13]);
  g.restore();
}
function glint(g,x,y,r){
  poly(g,white,[x-r,y,x-r*.2,y-r*.2,x,y-r*1.4,x+r*.2,y-r*.2,x+r,y,x+r*.2,y+r*.2,x,y+r*1.4,x-r*.2,y+r*.2]);
}
function crystal(g,x,y,s,c){
  place(g,x,y,0,s);
  poly(g,ink,[0,-12,9,-1,6,8,0,12,-6,8,-9,-1]);
  poly(g,teal,[0,-10,7,0,4,7,0,10,-5,6,-7,-1]);
  poly(g,c,[0,-10,6,0,0,8,-6,0]);
  poly(g,white,[0,-10,-4,0,0,6,-6,0]);g.restore();
}
// 나팔목과 벌어지는 입을 따로 움직여 소리가 날 때 입이 앞으로 튀어나온다.
function horn(g,tone,small,high){
  var c=high?ice:lilac;
  g.save();g.scale(1+tone*.13,1+tone*.14);
  poly(g,ink,[-3,-4,14,-5,27,-8,38,-14,42,-11,42,11,38,14,27,8,14,5,-3,4]);
  poly(g,violet,[0,-3,15,-4,27,-7,38,-12,36,11,25,6,14,4,0,3]);
  poly(g,c,[1,-3,15,-4,27,-7,38,-12,35,-5,25,-2,0,1]);
  poly(g,pale,[7,-3,19,-5,34,-10,27,-6]);
  poly(g,high?lilac:ice,[12,3,22,2,36,5,35,10,27,6]);
  if(!small)for(var j=0;j<2;j++){
    var x=11+j*9;oval(g,x,0,3,5+j*1.5,ink);oval(g,x+.5,0,1.9,4+j*1.5,gold);
  }
  oval(g,40,0,7,14,ink);oval(g,40,0,5.5,12.6,gold);
  oval(g,40.7,0,4.5,10.7,brass);oval(g,41.4,0,4,9.6,dark);
  oval(g,41.5,0,2+tone,4.3+tone*4,tone>.45?white:c);
  g.fillStyle=sun;g.fillRect(36,-8,2,5);
  if(tone>.18){
    var end=44+tone*(small?13:22);
    stroke(g,42,0,end,0,-2,10*tone,ink,violet);
    stroke(g,42,0,end-1,0,-2,6*tone,c,white);
    if(!small)glint(g,47,0,tone*6);
  }
  g.restore();
}
// 날개처럼 접히는 나팔. 한 프레임에 여러 타를 받아도 울린 입 네 개를 따로 남긴다.
function rack(g,x,y,s,b,open,close,hot,small){
  place(g,x,y,0,(b?1:.88)*(.65+.35*open));g.scale(s,1);
  for(var j=0;j<4;j++){
    var z=j%2?1:-1,top=j>=2;
    g.save();g.scale(z,1);
    g.rotate((top?-.53:.11)+(.5-open)*.17+close*(top?-.75:1.13));
    g.scale((top?.88:1)*(1-.68*close),1-.44*close);
    horn(g,hot[j],small,b&&top);g.restore();
  }
  poly(g,ink,[-15,-7,-8,-17,8,-17,15,-7,12,7,0,18,-12,7]);
  poly(g,violet,[-13,-7,-7,-15,7,-15,13,-7,10,6,0,15,-10,6]);
  for(var side=-1;side<=1;side+=2){
    g.save();g.scale(side,1);
    poly(g,brass,[0,-14,13,-21,11,-8,0,-4]);
    poly(g,gold,[0,-14,12,-19,9,-10,0,-7]);
    poly(g,sun,[0,-14,12,-19,5,-13,0,-10]);
    poly(g,lilac,[12,-6,9,6,0,15,6,3]);g.restore();
  }
  crystal(g,0,1,1,b?mint:lilac);
  g.restore();
}
X.kind('hornEcho',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||v.calmN)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  var x=w.x*16+8,y=w.y*16-11,small=M.compactCast(v);
  // 날이 스칠 때만 앞에서 번쩍이고 바닥에 남은 자국은 병사보다 먼저 그린다.
  if(a.end&&d>=.45){
    g.save();g.globalAlpha*=1-.52*ramp((d-.45)/.66);
    for(var h=0;h<a.end.hits.length;h++){
      var mark=a.end.hits[h],z=v.vu[mark.id];
      if(z&&!z.gone&&!z.u.veil)scar(g,mark,a.s,d-.065*h,a.big,small);
    }
    g.restore();
  }
  if(d>1.19)return;
  g.save();g.globalAlpha*=1-ramp((d-.75)/.44);
  g.save();g.globalAlpha*=.34*out(t/.18);g.fillStyle=ink;g.fillRect(v.cam.x,v.cam.y,v.W/v.k,v.H/v.k);g.restore();
  // 포효의 톱니는 마지막 네 박자까지만 그린다.
  for(var j=a.taps.length-1;j>=Math.max(0,a.taps.length-(small?1:4));j--){
    var b=a.taps[j],k=(v.gclk-b.at)/.69;
    if(k>=1||!b.hits.length)continue;
    g.save();g.globalAlpha*=.84*(1-k);
    g.beginPath();
    for(var i=0;i<24;i++){
      var angle=i*pi/12+.11*j,r=19+k*63+(i%2?5:-4);
      g[i?'lineTo':'moveTo'](x+r*cos(angle),y+r*.55*sin(angle));
    }
    g.closePath();g.strokeStyle=dark;g.lineWidth=4;g.stroke();g.strokeStyle=j%2&&a.big?mint:lilac;g.lineWidth=1.8;g.stroke();
    g.restore();
  }
  g.restore();
}});
// 먼저 스친 소리는 가느다란 선 하나다. 마지막에 남은 세 줄만 넓게 갈라진다.
function scar(g,h,s,d,big,small){
  var k=out(d/.25),z=1-ramp((d-(big?.81:1.29))/.54);
  if(!z)return;
  place(g,h.x,h.y,0,(big?1:1.08)+.14*ramp((d-.28)/.86));g.scale(s,1);g.rotate(-.86);
  g.globalAlpha*=z;
  for(var j=-1;j<=1;j++){
    var r=j?25:35,y=j*6,t=out((d-.048*(j+1))/.32);
    if(!t)continue;
    stroke(g,-r,y,r*(t*2-1),y,2*j,8*k,ink,dark);
    stroke(g,-r+2,y,(r-2)*(t*2-1),y,2*j,5*k,violet,lilac);
    stroke(g,-r+4,y,(r-4)*(t*2-1),y,2*j,1.6*k,pale,white);
    if(!small&&t<1)glint(g,r*(t*2-1),y,3*k);
  }
  g.restore();
}
X.kind('wi_kr_beru',{L:1,draw:function(g,p,f,time,v,x,y){
  if(!p.a)return rack(g,x,y,p.dx<0?-1:1,p.up,p.still?1:out(f*3),0,[1,0,0,0],p.lean);
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var d=a.end?v.gclk-a.end.at:0,small=M.compactCast(v),still=v.calmN;
  if(d>=1.16)return;
  var ht=[0,0,0,0],n=a.taps.length,open=still?1:out((v.gclk-a.at)/(.08+a.times[0]));
  x=w.x*16+8-a.s*3;y=w.y*16-12-4*open;
  for(var i=n-1;!still&&i>=Math.max(n-4,0);i--){
    var b=a.taps[i],age=v.gclk-b.at,t=1-sat(age/.18);
    ht[i%4]=out(t);
    if(i!==n-1)continue;
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j],z=v.vu[h.id];if(!z||z.gone||z.u.veil)continue;
      if(t>0){
        var s=i%2?-1:1;
        if(!small)stroke(g,x,y+5,h.x,h.y,s*21,4*t,dark,lilac);
        stroke(g,h.x-s*13,h.y+9,h.x+s*13,h.y-9,3,6*t,violet,pale);
        glint(g,h.x,h.y,5*t);
      }
      if(a.end&&d<.45)scar(g,h,a.s,Math.max(0,d-.065*j),a.big,small);
    }
  }
  g.save();g.globalAlpha*=1-ramp((d-.76)/.4);
  rack(g,x,y,a.s,a.big,open,still?0:ramp((d-.15)/.57),ht,small);g.restore();
}});
// 회복이 없을 때는 마개를 닫은 채 접는다. 실제로 나눈 양에 따라 물방울의 크기를 정한다.
M.solo.beru={floor:0,delay:.08,span:1.31,
  scene:function(g,p){
    var a=p.horn,w=a&&a.source;if(!w||a.cut||a.end||w.u.veil||w.gone||w.u.dead)return;
    var x=w.x*16+8,y=w.y*16+11;
    oval(g,x,y,26,5,ink);oval(g,x,y,23,3,violet);
    oval(g,x,y,12+8*p.pulse,2,lilac);
  },
  draw:function(g,p,t,v){
    var a=p.horn,w=a&&M.visibleCaster(v,a);if(!w||!a.end)return;
    var x=w.x*16+8-a.s*3,y=w.y*16-15,lift=sin(pi*t),open=0;
    for(var i=0;i<a.healed.length;i++){
      var h=a.healed[i],u=v.vu[h.id];
      if(!u||u.gone||u.u.dead||u.u.veil)continue;
      var q=sat((t-.15-.03*(i%4))/.64),k=ramp(q),s=u.x<w.x?-1:1,r=sin(pi*k);
      var tx=u.x*16+8,ty=u.y*16+6;
      open=lift;
      if(q>0&&q<1){
        var px=x+(tx-x)*k+s*18*r,py=y+(ty-y)*k-19*r;
        stroke(g,x,y,px,py,-s*18,4*r,teal,mint);
        crystal(g,px,py,(.38+sat(h.n/300)*.37)*sin(pi*q),mint);
      }
      if(q>.6){
        var z=sin(pi*sat((t-.53-.03*(i%4))/.38));
        place(g,tx,ty-12*z,0,z);
        poly(g,teal,[-3,-10,3,-10,3,-3,10,-3,10,3,3,3,3,10,-3,10,-3,3,-10,3,-10,-3,-3,-3]);
        poly(g,mint,[-2,-8,2,-8,2,-2,8,-2,8,2,2,2,2,8,-2,8,-2,2,-8,2,-8,-2,-2,-2]);
        glint(g,0,0,4);g.restore();
      }
    }
    place(g,x,y-7*lift,.24*sin(2*pi*t),.48+.63*lift);
    poly(g,ink,[-7,-14,7,-14,7,-8,13,0,10,12,-10,12,-13,0,-7,-8]);
    poly(g,teal,[-5,-13,5,-13,5,-7,11,1,8,10,-8,10,-11,1,-5,-7]);
    poly(g,mint,[-10,0,2,3,10,-1,7,9,-7,9]);
    poly(g,white,[-4,-9,-2,-9,-8,2,-6,7,-10,2]);
    g.translate(0,-11*open);g.rotate(open*.5);
    poly(g,ink,[-8,-19,8,-19,7,-11,-7,-11]);poly(g,gold,[-6,-18,6,-18,5,-13,-5,-13]);
    poly(g,sun,[-6,-18,6,-18,-5,-16]);g.restore();
  }
};
})(DS);
