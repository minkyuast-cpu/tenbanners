// 수면을 가르는 한 칼과 점점 빨라지는 열 칼. 거품은 칼등을 돌아 물로 떨어진다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval;
var ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#11263f',navy='#163f68',blue='#226ea0',sea='#319dad',jade='#79d4c9',foam='#effff3';
function read(c,ev,i){
  var a=c.tide,v=c.V,e=ev[i],last=e.last,ids=e.ids||[];
  var b={at:v.gclk,x:c.v?c.v.x*16+8:a.x,y:c.v?c.v.y*16+10:a.y,hits:[]};
  a.cuts.push(b);
  if(last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(last&&a.big&&h.t==='buff'&&h.id===a.id&&h.s==='atk'&&h.p>0){
      M.wear(c,'atk',wrap);
      continue;
    }
    if(ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+10});
    if(last&&h.t==='status'&&h.s==='mark')a.marks.push({id:h.id,sign:w.u.st.mark});
  }
  if(!b.hits.length)return;
  if(last)c.boom(a.big?'water':'yoruTick').shake(a.big?.17:.06).stop(.042);
  else if(a.cuts.length%2)c.sfx('soroCut');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('giyu',big),{guest:'giyu',tier:big?5:4,own:1,
    motion:big?'물살을 감아 열 번 베기':'잔잔한 물 위로 한 번 베기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.44:.21).castPose(sea).sfx('water');
      var plan=M.beatTimes(c.S);plan.unshift(0);
      var a=M.bindCast(c,'tide',read,{big:big,s:c.u.face<0?-1:1,plan:plan,cuts:[],marks:[],
        x:c.ux*16+8,y:c.uy*16+10});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);})){
        c.fx('tidePool',{a:a,dur:c.e.dur+.91});
        c.fx('tideEdge',{a:a,dur:c.e.dur+.72});
      }
    },cancel:M.cancelCast
  });
});
// 말려 들어간 흰 가장자리 안쪽은 비워 둔다. 두 겹의 물살이 스칠 때도 뒤가 보인다.
function curl(g,x,y,r,z,small){
  place(g,x,y,r,z);
  g.beginPath();g.moveTo(-18,3);
  g.bezierCurveTo(-8,1,-8,-7,-2,-10);
  g.bezierCurveTo(5,-14,11,-10,11,-5);
  g.bezierCurveTo(6,-10,1,-6,5,-2);
  g.quadraticCurveTo(7,1,16,2);
  g.bezierCurveTo(9,6,1,3,-3,4);
  g.quadraticCurveTo(-12,6,-18,3);
  g.fillStyle=navy;g.fill();
  g.beginPath();g.moveTo(-14,3);
  g.bezierCurveTo(-4,0,-6,-9,3,-10);
  g.quadraticCurveTo(-3,-7,0,-3);
  g.quadraticCurveTo(2,1,10,2);
  g.bezierCurveTo(2,3,-3,1,-6,2);
  g.quadraticCurveTo(-10,4,-14,3);g.fillStyle=blue;g.fill();
  g.beginPath();g.moveTo(-13,2);
  g.bezierCurveTo(-4,-2,-7,-10,3,-11);
  g.quadraticCurveTo(8,-11,10,-7);
  g.bezierCurveTo(0,-11,-3,-1,4,1);
  g.quadraticCurveTo(-4,1,-3,-5);
  g.quadraticCurveTo(-7,1,-13,2);g.fillStyle=jade;g.fill();
  poly(g,foam,[-9,-2,-5,-9,-1,-11,1,-13,4,-12,7,-13,7,-11,11,-10,12,-6,8,-8,7,-6,5,-9,3,-7,3,-9,-1,-9,-4,-6,-5,-7]);
  if(!small){
    oval(g,12,-10,1,1.2,foam);oval(g,9,-14,.85,.76,jade);
    poly(g,foam,[-14,4,-4,1,1,2,10,2,4,3,-4,2]);
  }
  g.restore();
}
// 칼이 스쳐 지나간 자리에만 얇은 물마루를 세운다.
function edge(g,z,small){
  poly(g,ink,[-6,-1.5,0,-1.5,18,-2,26,-4,23,-.5,17,1,0,1.3,-6,1.3]);
  poly(g,sea,[0,-1,18,-1.5,25,-3,21,-.5,0,.6]);
  poly(g,foam,[1,0,18,-1,25,-3,22,-1,18,0,1,1]);
  poly(g,ink,[-1,-3,1,-3,1,3,-1,3]);
  poly(g,jade,[0,-3,.7,-2,.7,2,0,3]);
  if(!small)for(var i=0;i<3;i++)poly(g,sea,[-6+i*1.6,-1,-5+i*1.6,-1,-4+i*1.6,1,-5+i*1.6,1]);
  curl(g,19,-1,-.3,z,small);
}
// 칼등에서 떨어지는 파도. 칼이 지나간 뒤에는 물마루부터 무너진다.
function wake(g,k,small){
  place(g,0,0,0,1);g.scale(1,k);
  g.beginPath();g.moveTo(25,-1);
  g.bezierCurveTo(28,-20,8,-32,-10,-26);
  g.bezierCurveTo(6,-25,19,-12,17,-3);
  g.quadraticCurveTo(22,3,25,-1);g.fillStyle=navy;g.fill();
  g.beginPath();g.moveTo(24,0);
  g.bezierCurveTo(27,-14,10,-30,-7,-26);
  g.bezierCurveTo(10,-26,22,-8,20,-1);
  g.fillStyle=blue;g.fill();
  g.beginPath();g.moveTo(-4,-26);g.bezierCurveTo(13,-28,26,-14,25,-4);
  g.bezierCurveTo(23,-13,11,-25,-4,-26);g.fillStyle=jade;g.fill();
  if(!small){
    curl(g,15,-18,.65,.55,false);
    poly(g,foam,[24,-4,24,-14,26,-10,26,-5]);
  }
  g.restore();
}
// 끊어지는 짧은 반사광으로 물의 수평을 잡는다.
function glint(g,x,y,w,h,c){
  poly(g,c,[x-w,y,x-w*.42,y-h,x+w,y,x+w*.3,y+h]);
}
function step(a,t){
  var n=a.cuts.length,plan=a.plan;
  if(n===plan.length-1)return n;
  return n+.93*ramp((t-a.at-plan[n])/(plan[n+1]-plan[n]));
}
X.kind('tidePool',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.cuts.length,b=a.cuts[n-1]||a,small=M.compact(v),still=v.calmN;
  var t=still?0:v.gclk-a.at,age=a.end==null?0:v.gclk-a.end;
  var turn=still?0:step(a,v.gclk)*pi*.4+out(age/.68);
  var r=(still?1:.54+.46*out(t/.15))*(small?.83:1);
  place(g,b.x,b.y+3,0,r);
  g.globalAlpha*=1-ramp((age-.2)/.65);
  g.scale(a.s,1);
  g.save();g.globalAlpha*=.58;
  oval(g,0,0,31,15,navy);oval(g,0,1,28,12,blue);
  g.restore();
  for(var i=-3;i<=3;i++){
    var dx=sin(i*13+t*4);
    glint(g,dx*10,i*3.9,12-i*i*.63,.64,i%2?jade:sea);
  }
  if(a.big){
    for(i=0;i<(small?2:3);i++){
      var ang=turn+i*pi*2/(small?2:3);
      place(g,29*cos(ang),14*sin(ang),Math.atan2(.5*cos(ang),-sin(ang)),.73);
      curl(g,0,0,0,.95,small);g.restore();
    }
  }else{
    var rise=still?.63:n?1-.76*out(age/.47):1;
    for(var s=-1;s<=1;s+=2){
      place(g,s*24,s*3,0,.78);g.scale(-s,rise);
      curl(g,0,0,0,1,small);g.restore();
    }
  }
  g.restore();
}});
X.kind('tideEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.cuts.length,b=a.cuts[n-1]||a,small=M.compact(v),still=v.calmN;
  var age=a.end==null?0:v.gclk-a.end;
  var t=step(a,v.gclk),q=still?0:out(age/(a.big?.32:.47));
  var turn=still?-.4:a.big?t*pi*.4-.55+.88*q:-1.35*(1-t)-.08+.18*q;
  var drop=ramp(age/(a.big?.38:.63));
  place(g,b.x,b.y,0,small?.8:1);
  g.scale(a.s,1);g.globalAlpha*=1-drop;
  if(!a.big&&n)glint(g,0,0,28+9*q,1.3*(1-q),foam);
  g.translate(3.5*cos(turn),2*sin(turn));
  g.rotate(turn);
  if(a.big&&!still)wake(g,(.32+.075*t)*(1-.9*q),small);
  g.scale(1-.63*q,1-.23*q);
  edge(g,a.big?.36+.034*t:.32,small);
  g.restore();
  // 한 프레임에 막판 두 칼이 겹치면 직전 베기는 얇은 물자국으로만 남긴다.
  for(var i=Math.max(0,n-(small?1:2));i<n;i++){
    var cut=a.cuts[i],d=v.gclk-cut.at;
    if(d>(a.big?.15:.36))continue;
    var k=still?.4:ramp(d/(a.big?.15:.36));
    for(var j=0;j<cut.hits.length;j++){
      var h=cut.hits[j],ang=a.big?(i*.4+.1)*pi:0;
      place(g,h.x,h.y,0,1);g.scale(a.s,1);g.rotate(ang);
      g.globalAlpha*=(1-k)*(i===n-1?1:.5);
      glint(g,0,0,10+6*k,2.4,navy);glint(g,1,-.4,11+6*k,1,foam);
      if(!small)glint(g,-4,1.5,4,1,jade);
      g.restore();
    }
  }
}});
// art2와 wi_art의 손목과 같은 축. 걸음과 공격에서 실제로 쓰인 장면의 손과 기울기를 읽는다.
function grip(a,name,pose){
  if(a.grip&&a.grip.name===name&&a.grip.pose===pose)return a.grip;
  var o=D.dressParse(String(name||'').split('#')[1]),act=o.act&&D.heroActSpec({wi:o.wi,age:o.g,wa:o.wa},o.act);
  var atk=pose==='atk',hit=pose==='hit',cast=pose==='cast',sz=o.g==='child'?.74:o.g==='teen'?.9:1;
  var h=act&&act.hand||(atk?[48.5,42]:hit?[42,45.5]:cast?[43.5,33]:[44.5,47.5]);
  var lean=(atk?.12:hit?-.17:cast?-.05:0)+(act?act.lean:0)+(o.g==='elder'?.15:0);
  var x=h[0]-31,y=h[1]-51,dx=atk?1.2:hit?-1.6:0;
  return a.grip={name:name,pose:pose,z:sz,
    x:(dx+sz*(cos(lean)*x-sin(lean)*y-1))*.25,
    y:(sz*(sin(lean)*x+cos(lean)*y-10.5)-2.5)*.25,
    angle:lean+(act?act.turn:0)+(atk?.32:hit?-.18:.05)-pi/2};
}
function wrap(g,a,w,v,front,name,pose,step){
  var q=grip(a,name,pose),small=M.compact(v),still=v.calmN;
  var t=still?0:(v.gclk-a.end)*5;
  var kick=still?0:w.lunge?sin(pi*w.lunge.t):step?.27:0;
  place(g,q.x,q.y,q.angle,q.z);
  if(!front){
    // 칼 바깥쪽으로 물이 솟아 칼끝을 덮는다. 안쪽은 손과 얼굴을 위해 비운다.
    g.scale(1,-1);
    curl(g,5.5+.5*sin(t),-.85,-.19,.32+.14*kick,small);
    if(!small){
      g.beginPath();g.moveTo(5,-2);
      g.bezierCurveTo(1,-4,-.8,-2,-3,-4);
      g.bezierCurveTo(-1,-1.5,1,0,5,-2);
      g.fillStyle=blue;g.fill();
      glint(g,.25,-2.45,1.8,.45,jade);
    }
  }else{
    // 칼 중심을 비워 강철이 보이고 물만 앞뒤로 교차한다.
    for(var i=0;i<2;i++){
      var x=2.3+i*3.3+.62*sin(t),s=i?1:-1;
      place(g,x,0,0,1);g.scale(1,s);
      g.beginPath();g.moveTo(-2,-1.6);
      g.bezierCurveTo(.6,-3.2,-.1,1.3,2,1.66);
      g.bezierCurveTo(-1.3,2,-1.2,-1.8,-2,-1.6);
      g.fillStyle=i?jade:sea;g.fill();
      glint(g,-.56,-1.1,.78,.46,foam);
      g.restore();
    }
    if(!small){
      glint(g,7.1+.6*cos(t),0,1.55+kick*4,.67,foam);
      oval(g,8.8+.43*sin(t),-1.2,.49,.61,jade);
    }
  }
  g.restore();
}
// 마지막 표식이 실제로 남은 적의 발치에서 물살을 거둔다.
M.solo.giyu={floor:0,delay:.12,span:.71,
  scene:function(g,p){
    var a=p.tide;if(!a||a.cut||p.landed)return;
    glint(g,p.x,p.y+6,13,.9,jade);
  },
  draw:function(g,p,t,v){
    var a=p.tide;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.marks.length;i++){
      var h=a.marks[i],w=v.vu[h.id];
      if(!w||w.gone||w.u.dead||w.u.veil||!h.sign||w.u.st.mark!==h.sign)continue;
      var k=out(t);
      place(g,w.x*16+8,w.y*16+14,0,.53-.28*k);
      g.scale(a.s,1);curl(g,0,0,0,1,true);g.restore();
    }
  }
};
})(DS);
