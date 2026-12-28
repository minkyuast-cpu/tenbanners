// 저주를 품은 칼집. 두 날은 번갈아 맞물리고, 각성하면 네 날이 한 바퀴 돌며 겹쳐 벤다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#180e26',plum='#611333',red='#de133c',fire='#ff4755',gold='#ffbd57',ivory='#fff2cc';
function read(c,ev,i){
  var a=c.fangs,v=c.V,e=ev[i],ids=e.ids||[],opening=e.i===0;
  if(opening){
    a.open=v.gclk;
    if(!v.calmN)c.pose('sink',.31,a.big?4:3);
    c.light(c.ux,c.uy-.6,29,red,.5,.39).sfx('wallUp');
  }
  var b={at:v.gclk,hits:[]};
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(opening){
      M.wearEvent(c,ev,i,'atk',dress);
      continue;
    }
    if(h.t!=='hit'||h.by!==a.id||h.type==='reflect'||h.v<=0||ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
  }
  if(opening)return;
  a.cuts.push(b);
  if(e.last){
    a.end=b.at;
    // 마지막 교차 베기는 앞선 타격으로 비어 버린 자리를 빼고 원래 붓으로 그린다.
    if(b.hits.length){
      c.ids=b.hits.map(function(z){return z.id;});
      a.finish(c,e.i,true);
    }
  }else if(b.hits.length&&a.cuts.length%(a.big?15:6)===1)c.sfx('suk_cut');
}
[false,true].forEach(function(big){
  var id=D.wiUlt('jekyll',big),old=D.SKFX[id];
  X.reg(id,{tier:big?5:4,guest:'jekyll',own:1,
    motion:big?'네 칼날을 돌려 엇갈려 베기':'두 칼날을 맞물려 베기',
    cast:function(c){
      old.cast(c);
      var a=M.bindCast(c,'fangs',read,{big:big,s:c.u.face<0?-1:1,finish:old.beat,cuts:[],times:M.beatTimes(c.S)});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('fangGate',{a:a,dur:c.e.dur+.86});
        c.fx('fangRain',{a:a,dur:c.e.dur+.46});
      }
    },cancel:M.cancelCast
  });
});
// 칼등에 두 군데 홈을 내고 칼집과 날이 만나는 곳에 황동 축을 박는다.
function fang(g,big,small){
  poly(g,ink,[-5,-3,3,-6,6,-4,12,-6,10,-4,17,-5,16,-3,22,-3,27,0,31,10,24,6,16,4,5,4,1,6,-5,4,-2,0]);
  poly(g,plum,[-3,-2,3,-5,6,-3,9,-4,6,-1,15,-4,12,-1,22,-2,26,1,29,7,23,4,14,3,-3,3]);
  poly(g,red,[0,2,10,-1,8,1,20,-1,25,1,29,7,23,4,14,3]);
  poly(g,big?gold:fire,[3,1,11,2,20,0,25,2,30,9,23,5,14,3,3,3]);
  poly(g,ivory,[4,2,15,2,24,4,30,9,24,6,15,4,5,4]);
  if(!small){
    poly(g,ink,[9,1,15,-1,14,1,20,0,16,2]);
    poly(g,fire,[4,-2,8,-3,6,-1,12,-2,5,0]);
  }
  oval(g,1,0,4,4,ink);oval(g,1,0,2.8,2.8,big?gold:fire);
  oval(g,1,0,1.45,1.45,ink);oval(g,.3,-1,.86,.86,ivory);
}
// 맞물린 두 날은 걸을 때 접히고 평타에 적을 향해 벌어진다. 몸집과 발밑의 이동은 M.dress가 맡는다.
function wrist(a,name,pose){
  if(a.hand&&a.hand.name===name&&a.hand.pose===pose)return a.hand;
  var o=D.dressParse(String(name||'').split('#')[1]),act=o.act&&D.heroActSpec({wi:o.wi,age:o.g,wa:o.wa},o.act);
  var atk=pose==='atk',hit=pose==='hit',cast=pose==='cast',z=o.g==='child'?.74:o.g==='teen'?.9:1;
  var h=act&&act.hand||(atk?[48.5,42]:hit?[42,45.5]:cast?[43.5,33]:[44.5,47.5]);
  var lean=(atk?.12:hit?-.17:cast?-.05:0)+(act?act.lean:0)+(o.g==='elder'?.15:0);
  var x=h[0]-31,y=h[1]-51,dx=atk?1.2:hit?-1.6:0;
  return a.hand={name:name,pose:pose,z:z,angle:lean+(act?act.turn:0),
    x:(dx+z*(cos(lean)*x-sin(lean)*y-1))*.25,y:(z*(sin(lean)*x+cos(lean)*y-10.5)-2.5)*.25};
}
function dress(g,a,w,v,front,name,pose,step){
  var q=wrist(a,name,pose),small=M.compact(v),still=v.calmN,l=!still&&w.lunge;
  var t=still?0:v.gclk-a.open,kick=l?sin(pi*l.t):0,walk=!still&&step?1:0;
  var rise=still?1:.38+.62*out(t/.22),breath=still?0:sin(5*t)*.06;
  if(!front){
    place(g,-1.8,-4.4,.1*walk+.24*kick,q.z*rise);
    // 쌍날이 펼쳐지는 검은 칼집. 움직일 때 바깥 끝에서만 붉은 천이 휘날린다.
    stroke(g,1,1,-10-1.5*walk,3-2*walk+breath*8,-3,4.2,ink,red);
    place(g,-.5,-.4,-1.98-breath-.26*walk-.4*kick,.4);
    g.scale(1,-1);fang(g,a.big,small);g.restore();
    if(a.big){
      place(g,-1,0,-2.63+.23*walk+.49*kick,.33);g.scale(1,-1);
      fang(g,true,small);g.restore();
    }
    g.restore();return;
  }
  var tilt=-1.03+q.angle*.48+breath+.24*walk;
  if(l)tilt+=(Math.atan2(l.dy||0,(l.dx||0)*(w.u.face<0?-1:1))-.22-tilt)*kick;
  place(g,q.x,q.y,tilt,q.z*rise*(.3+.14*kick));
  if(a.big){
    place(g,0,0,1.28-.72*kick,.89);g.scale(1,-1);
    fang(g,true,small);g.restore();
  }
  if(kick&&!small){
    stroke(g,30,9,7,-25,-18,10*kick,plum,red);
    stroke(g,30,9,10,-26,-22,3*kick,a.big?gold:fire,ivory);
  }
  fang(g,a.big,small);g.restore();
}
// 사당과 칼비의 붓은 그대로 두고, 접은 칼이 솟았다가 베는 순간에만 펼쳐지게 한다.
function active(v,a){
  var w=v.vu[a.id];
  return !a.cut&&!v.sim.result&&w&&!w.gone&&!w.u.dead&&!w.u.veil&&w;
}
X.kind('fangGate',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=active(v,a);if(!w)return;
  var small=M.compact(v),still=v.calmN,t=still?0:v.gclk-a.at,n=a.cuts.length;
  var age=a.end==null?0:v.gclk-a.end,fall=still?0:ramp(age/.76);
  var lift=still?1:out(t/.35),wind=still?.28:n/(a.times.length-1);
  place(g,w.x*16+8,w.y*16+8,0,small?.78:1);
  g.scale(a.s,1);
  if(a.open!=null){
    var sz=a.big?.93:.71;
    g.save();
    X.KINDS.jekyll_shrine.draw(g,{sz:sz},still?.65:.52*lift+.47*fall,time,v,6*sz,0);
    g.restore();
  }
  // 50번 맞을 때마다 그림을 뒤집지 않는다. 두 축의 한 바퀴에 모든 박자를 나누어 담는다.
  var drop=still?0:out(age/.43);
  for(var j=-1;j<=1;j+=2){
    place(g,0,0,0,1);g.scale(j,1);
    var x=12+lift*(a.big?21:14),y=-6-lift*(a.big?21:15)+14*drop;
    var r=a.big?-1.3+pi*2*wind+drop:-1.49+1.33*sin(wind*pi*2)+.85*drop;
    place(g,x,y,r,(a.big?1.05:.91)*(.37+.63*lift)*(1-.58*drop));
    g.globalAlpha*=1-fall;
    for(var i=0;i<(a.big?2:1);i++){
      if(i)g.rotate(pi);
      if(!small&&n&&!fall){
        stroke(g,30,9,7,-28,-22,7,plum,fire);
        stroke(g,34,8,10,-30,-21,1.9,red,ivory);
      }
      fang(g,a.big,small);
    }
    g.restore();g.restore();
  }
  g.restore();
}});
X.kind('fangRain',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=active(v,a);if(!w)return;
  var n=a.cuts.length,small=M.compact(v),x=w.x*16+8,y=w.y*16+8;
  if(!small&&n){
    g.save();
    X.KINDS.jekyll_rain.draw(g,{n:a.big?19:11,R:a.big?38:29,sd:p.sd},f,time,v,x,y);
    g.restore();
  }
  // 직전 명중만 짧게 남겨 한 화면에 쉰 번의 칼질이 쌓이지 않게 한다.
  if(v.calmN)return;
  for(var i=Math.max(0,n-(small?1:2));i<n;i++){
    var b=a.cuts[i],t=(v.gclk-b.at)/.13;
    if(t>=1||a.end!=null)continue;
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j],k=out(t);
      place(g,h.x,h.y,a.s*(a.big?i*.41:i%2?.81:-.81),small?.75:1);
      g.globalAlpha*=(1-t)*(i===n-1?.9:.47);
      stroke(g,-11+9*k,0,9+11*k,0,1,2.6,ink,a.big?gold:fire);
      g.restore();
    }
  }
}});
// 마지막에는 비껴 선 칼끝이 두 개씩 서로 맞닿고 네 조각으로 흩어진다.
M.solo.jekyll={floor:0,delay:.11,span:.77,
  scene:function(g,p){
    var a=p.fangs;if(!a||a.cut||a.open!=null)return;
    for(var j=-1;j<=1;j+=2){
      place(g,p.x+19*j,p.y-10,-.77*j,.41);g.scale(j,1);
      fang(g,a.big,true);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.fangs;if(!a||a.end==null||!active(v,a))return;
    var flight=out((t-.32)/.68),lock=ramp(t/.32);
    for(var j=-1;j<=1;j+=2){
      place(g,p.x,p.y,0,1);g.scale(j,1);
      for(var i=-1;i<=1;i+=2){
        var x=26+17*flight,y=-18+i*(21-10*lock+6*flight)-18*sin(pi*flight);
        place(g,x,y,i*(1.6-1.3*lock+3*flight),.75*(1-.9*flight));
        g.scale(1,-i);fang(g,true,M.compact(v));g.restore();
      }
      g.restore();
    }
  }
};
})(DS);
