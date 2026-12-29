// 미호크. 검은 날의 둥근 배로 밀다가 손목을 세워 한 번에 가른다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,U=D.ultfx,poly=P.poly,place=P.place,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#07060b',rim='#7dffa8',white='#eafff0',deep='#1c5a38',mint='#38be8d',gold='#ffca58';
function bound(a,w,v){
  var z=v.vu[a.target],r=z&&z.splinter;
  return r&&r.a===a&&!z.gone&&!z.u.dead&&r.keep(a,z);
}
function read(c,ev,i){
  var a=c.floeedge,v=c.V,e=ev[i];
  if(a.cut||a.end||e.qid!==c.qid||e.sk!==c.e.sk||e.id!==a.id)return;
  var b={n:a.taps.length,at:v.gclk,id:e.ids&&e.ids[0],push:[],drain:0};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side)continue;
    // 줄 맨 뒤의 적도 밀리지만, 베인 자국은 앞사람에게만 남는다.
    if(h.t==='knock'&&!h.pull&&!w.u.veil&&(w.tx!==h.x||w.ty!==h.y))
      b.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:16*(h.x-w.tx),dy:16*(h.y-w.ty)});
    if(h.id!==b.id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid)&&h.type===(c.u.dtype||'phys'))b.hit=h.v;
    if(h.t==='shd'&&h.v>0)b.guard=h.v;
    if(!e.last||w.u.dead)continue;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.drain=-h.v;
    if(h.t==='buff'&&h.s==='def'){
      M.claspLoss(c,w,ev,i,split);
      if(w.splinter&&w.splinter.a===a){a.life=w.u.buffs.def.t;M.wearWhile(c,bound,edge);}
    }
  }
  if(b.id==null)return;
  var z=v.vu[b.id];a.target=b.id;
  if(!z||z.gone||z.u.veil||!M.visibleCaster(v,a))return;
  b.x=z.x*16+8;b.y=z.y*16+7;b.angle=Math.atan2(z.y-c.v.y,z.x-c.v.x);
  if(!b.hit){if(b.guard)c.sfx('guard');return;}
  if(e.last)c.boom('yoruCut').shake(a.big?.45:.24).stop(a.big?.09:.05);
  else {
    if(!b.n)c.sfx('slash').shake(a.big?.2:.1).stop(.03);
    else if(a.big)c.shake(.12);
    c.sfx('yoruTick');
  }
  if(c.calm)return;
  if(!b.n||e.last)c.lunge(cos(b.angle),sin(b.angle));
  if(!b.n){
    c.ghost(-cos(b.angle)*.4,-sin(b.angle)*.4,rim,.35,.5);
    if(a.big)c.streak(10,b.angle,rim,a.plan[a.plan.length-2]-a.plan[0]+.2,.24);
  }
  if(b.n===a.plan.length-2){
    M.windup(c,'back',a.plan[b.n+1]-a.plan[b.n],a.big?7:4);
    c.sfx('swoosh');
  }
  c.light(z.x,z.y,e.last?44:24,e.last?white:rim,e.last?.8:.5,e.last?.35:.12);
  if(a.big&&e.last){
    c.flash(white,.1).wash(deep,.1,.9);
    c.at(.14,function(){if(M.visibleCaster(v,a))c.sfx('quakeHit').shake(.2);});
  }
  c.spray(z.x,z.y-.2,[ink,rim,white,deep],M.compactCast(v)?3:e.last?a.big?16:8:a.big?7:5,b.angle,e.last?.45:.7,
    {spd:e.last?150:95,up:e.last?22:14,life:e.last?.5:.32,size:2});
}
function cast(c){
  var big=!!c.S.wa,B=c.S.beats;
  D.WI_FXH.con(c);c.dim(B[B.length-1]+.5).castPose(rim).sfx('swoosh');
  M.windup(c,'back',B[0],big?6:4);
  var a=M.bindCast(c,'floeedge',read,{big:big,plan:B,taps:[],source:c.v,target:M.castTarget(c),
    x:c.ux*16+8,y:c.uy*16+8,angle:c.ang,s:c.dx<-.01?-1:1});
  if(!c.on&&!c.vis(c.cx,c.cy))return;
  if(!c.calm){
    c.light(c.ux,c.uy-1,30,rim,.5,B[0]);
    if(big)c.streak(10,c.ang,B[B.length-2]+.2,.24);
    c.fx('floeRidge',{a:a,dur:B[0]+(big?3.2:2.2)});
  }
  c.fx('floeSwing',{a:a,dur:c.e.dur+1});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('mihawk',big),{guest:'mihawk',tier:big?5:4,own:1,cast:cast,cancel:M.cancelCast,
    motion:big?'여덟 번 밀어낸 뒤 빙산을 두 쪽 내기':'네 번 밀어낸 뒤 검은 날로 깊이 베기'});
});
// 검등의 푸른 선과 물결진 날 끝. 칼을 돌릴 때 빛이 칼끝으로 달린다.
function blade(g,h,k,shine){
  g.save();g.scale(k,1);
  poly(g,rim,[2,-3,h*.66,-3.5,h+4,-1,h-5,2.6,h*.5,4,3,3]);
  poly(g,ink,[2,-2.3,h*.64,-2.8,h+1,-1,h-6,1.5,h*.5,2.9,3,2]);
  poly(g,'#234254',[4,-1.9,h*.63,-2.5,h-1,-1.1,h*.62,-1.2,7,.4]);
  poly(g,white,[h*.5,3.9,h-5,2.5,h+4,-1,h-4,1.6]);
  poly(g,mint,[4,0,h*.52,.8,8,1.3]);
  if(shine>0&&shine<1){
    var x=h*shine;
    poly(g,white,[x-6,.3,x+2,-1.8,x+6,-1,x+1,.2,x,4,x-1,1]);
  }
  poly(g,ink,[-5,-1,1,-1,2,-6,7,-7,5,-2,5,2,7,6,3,6,1,1,-5,1]);
  poly(g,gold,[2,-5,6,-6,4,-3,4,2,6,5,3,5,2,2]);
  g.fillStyle=deep;g.fillRect(2,-1,2,2);
  g.fillStyle=gold;g.fillRect(-5,-1.5,1.6,3);
  g.restore();
}
function ready(g,a,w,b,t,small){
  var f=b&&b===a.end?1:b?sat(t/(a.plan[b.n+1]-a.plan[b.n])):sat(t/a.plan[0]);
  var lift=!b||b.n===a.plan.length-2,up=lift?out(f*2.4):0,drop=ramp((f-.78)/.22);
  var dir=b&&b.angle!=null?b.angle:a.angle;
  var goal=Math.atan2(sin(dir),cos(dir)*a.s),l=a.big?46:34;
  var ang=lift?goal+(-pi/2-goal-.13)*up*(1-drop):goal+(b.n%2?.54:-.54)*sin(f*pi);
  var len=lift?l*(.29+.71*up):l*.46;
  if(b&&b===a.end){
    var k=sat(t/.46);
    if(k===1)return;
    ang=goal+.58*sin(pi*k);len=l*(1-.64*out(k));g.globalAlpha=1-ramp((k-.72)/.28);
  }
  var l=w.lunge,push=l?sin(pi*sat(l.t))*4:0;
  var x=w.x*16+8+(w.skp?w.skp.ox:0)+(l?push*l.dx:0);
  var y=w.y*16+4+(w.skp?w.skp.oy:0)+(l?push*l.dy+2:0);
  place(g,x,y,0,1);g.scale(a.s,1);
  if(lift&&f>.53&&f<.86){
    var gl=sin(pi*(f-.53)/.33)*9;
    g.fillStyle=gold;g.fillRect(2-gl,-3.6,2*gl,1);g.fillRect(1.5,-3-gl*.5,1,gl);
  }
  g.translate(3,-1);g.rotate(ang);
  if(lift){
    stroke(g,1,0,len+8,0,0,up*11,'#7dffa82f','#7dffa858');
    if(!small)for(var i=0;i<5;i++){
      var u=(f*1.3+i*.4)%1,dx=len*(.17+i*.18),dy=(i%2?-1:1)*(3+14*(1-u));
      stroke(g,dx-4,dy*1.4,dx,dy,1,2*u,deep,white);
    }
  }
  blade(g,len,lift?1:.65,sat((f-.37)/.39));g.restore();g.globalAlpha=1;
}
X.kind('floeSwing',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  if(v.calmN){
    if(a.end)return;
    place(g,w.x*16+8+a.s*3,w.y*16+2,-1.32,1);blade(g,a.big?27:19,.79,0);g.restore();return;
  }
  var t=v.gclk,b=a.taps[a.taps.length-1],first=a.taps[0],B=a.plan;
  ready(g,a,w,b,t-(b?b.at:a.at),M.compactCast(v));
  if(!b||!b.hit||b.x==null)return;
  var z=v.vu[b.id];if(!z||z.u.veil)return;
  var age=t-b.at,life=B[B.length-2]-B[0]+.3,q=(t-first.at)/life;
  if(q<1){
    X.KINDS.yoru_wave.draw(g,{a:b.angle,tid:b.id,r:a.big?24:17,big:a.big,lean:M.compactCast(v),sd:p.sd,dur:life},q,time,v,a.x,a.y);
  }
  if(b===a.end){
    q=age/(a.big?.75:.5);
    if(q<1)X.KINDS.yoru_final.draw(g,{a:b.angle,len:a.big?200:110,w:a.big?7.5:5},q,time,v,a.x,a.y);
    if(!a.big){
      if(age<.3){
        place(g,b.x,b.y,b.angle,1);
        var kick=out(age/.3);
        g.globalAlpha=1-kick*kick;
        for(var s=-1;s<=1;s+=2){
          g.save();g.scale(1,s);
          stroke(g,-5,0,25*kick,17*kick,-4,4,ink,rim);
          stroke(g,-8,1,-22*kick,8*kick,2,2,deep,white);
          g.restore();
        }
        g.restore();
      }
      return;
    }
  }
  q=age/(b===a.end?.3:.18);if(q>=1)return;
  place(g,z.x*16+8,z.y*16+3,b.angle+(b===a.end?pi/2:b.n%2?1.07:-.93),1);
  U.slit(g,(b===a.end?58:a.big?44:32)*(.35+.65*out(q*3)),(b===a.end?3.2:a.big?2.6:2)*(1-q),ink,q<.24?white:rim,rim,1-q*q);
  g.restore();
}});
// 밀린 발자국은 각각 멎은 칸까지만. 마지막에 들려 오른 얼음은 칼이 지나간 다음 어긋난다.
function ice(g,s,q,k){
  g.save();g.scale(1,s);g.translate(3+k*(s<0?13:-8),k*(s<0?13:8));
  g.rotate(-s*k*.26);g.scale(1,q*(s<0?1:.78));
  poly(g,'#101a33',[-14,0,-11,11,-5,9,1,23,8,18,18,31,21,17,27,21,34,7,42,9,47,0]);
  poly(g,'#267884',[-12,0,-10,9,-4,7,1,20,8,16,17,29,21,15,26,19,33,5,41,7,45,0]);
  poly(g,'#8cebd8',[-12,0,-10,9,-4,7,1,20,7,15,2,15,1,7,-5,4,-8,6,-10,0]);
  poly(g,'#165367',[2,0,7,12,17,29,14,12,18,8,17,3,9,6,7,0]);
  poly(g,'#b0ffe8',[7,15,17,29,21,15,26,19,33,5,38,6,35,4,31,4,26,13,22,12,19,6,18,19,16,23]);
  poly(g,white,[8,15,17,29,16,24,12,19]);
  poly(g,'#104554',[24,0,26,10,31,3,36,3,39,0]);
  poly(g,white,[-13,0,45,0,20,2,12,1,4,3]);
  g.restore();
}
X.kind('floeRidge',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,t=v.gclk,first=a.taps[0],b=a.taps[a.taps.length-1];
  if(!first||!M.visibleCaster(v,a)||v.calmN||b.x==null)return;
  var z=v.vu[b.id],small=M.compactCast(v);if(!z||z.u.veil)return;
  if(first.hit){
    var life=a.big?3.2:2.2,angle=b.angle;
    X.KINDS.uf_scar.draw(g,{a:angle,len:a.big?128:80,w:a.big?2.6:1.8,sd:p.sd,c:rim,c2:white,
      grow:a.plan[a.plan.length-1]-a.plan[0],dur:life},sat((t-first.at)/life),time,v,a.x+9*cos(angle),a.y+5+9*sin(angle));
  }
  for(var j=b.n;j>=0;j--){
    var d=a.taps[j],q=(t-d.at)/.38;if(q>1)break;
    for(var i=0;i<d.push.length;i++){
      var h=d.push[i],w=v.vu[h.id];if(!w||w.u.veil||w.gone)continue;
      var x=h.x+h.dx*out(q*2),y=h.y+h.dy*out(q*2);
      g.save();g.globalAlpha=1-q*q;
      stroke(g,h.x,h.y,x,y,2,3,ink,white);
      if(!small)stroke(g,h.x,h.y+2,x,y+1,5,2,deep,mint);
      g.restore();
    }
  }
  if(a.big&&b.hit&&b.n===a.plan.length-2){
    place(g,z.x*16+8,z.y*16+7,b.angle,1);
    var rise=ramp((t-b.at)/.34);
    ice(g,-1,rise,0);ice(g,1,rise,0);g.restore();
  }
  if(!a.end||!b.hit)return;
  var age=t-b.at;
  place(g,b.x,b.y,b.angle,1);
  if(a.big&&age<.8){
    var k=out((age-.08)/.72);
    g.globalAlpha=1-ramp((age-.43)/.37);
    ice(g,-1,1,k);ice(g,1,1,k);
  }
  g.globalAlpha=1-ramp((age-.55)/1.32);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);g.scale(out(age/.19),out(age/.19));
    poly(g,ink,[-22,0,-10,4,-14,10,-4,9,-8,14,-22,19,-9,13,-7,10,-16,11,-12,5]);
    poly(g,rim,[-12,5,-14,10,-5,9,-15,11]);
    g.restore();
  }
  g.restore();
}});
M.solo.mihawk={floor:1,delay:.03,span:.86,
  scene:function(g,p){
    var a=p.floeedge;if(!a||a.cut||a.end||a.taps.length||!a.source||a.source.gone||a.source.u.veil||a.source.u.dead)return;
    var q=out(p.h);
    place(g,p.x,p.y,p.a,1);
    for(var s=-1;s<=1;s+=2)stroke(g,-17,20*s,-3+q*9,4*s,-11*s,q*3,deep,rim);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.floeedge,b=a&&a.end,z=b&&v.vu[b.id];
    if(!z||!b.hit||b.x==null||z.u.veil||!M.visibleCaster(v,a)||M.compactCast(v))return;
    place(g,b.x,b.y,b.angle,1);
    var power=b.drain/30;
    for(var j=0;j<8;j++){
      var q=sat((t-(j%4)*.06)/.82),s=j%2?-1:1,x=(j%4)*22-65+out(q)*9;
      if(!q||q===1)continue;
      place(g,x,s*(3+sin(q*pi)*(16+j*2)),s*(.6+q*(4+j%3)),1-q*.61);
      g.globalAlpha=1-ramp((q-.65)/.35);
      poly(g,ink,[-5,0,-1,-4,5,-4,3,4,-2,2]);
      poly(g,mint,[-4,0,-1,-3,4,-3,2,3,-1,1]);
      poly(g,white,[-3,0,-1,-3,4,-3,0,0]);
      g.restore();
    }
    if(power)for(var h=-1;h<=1;h+=2)
      stroke(g,25+out(t)*30,h*sin(t*pi)*30,7,4*h,-14*h,4*power*sin(t*pi),mint,white);
    g.restore();
  }
};
// 남은 방어 약화가 칼날에 비친다. 달릴 땐 칼끝을 내리고 평타 때 손에서 휘돌린다.
function edge(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var fixed=v.calmN,h=M.wrist(a,name,fixed?'':pose),l=!fixed&&w.lunge;
  var stride=!fixed&&step?(step===1?1:-1)*sin(pi*sat(w.t)):0;
  var push=l?sin(pi*sat(l.t)):0,hit=!fixed&&w.hit?sin(pi*sat(w.hit.t)):0;
  var ang=h.angle-1.04+.46*stride-.52*hit;
  if(push){
    var dir=Math.atan2(l.dy||0,(l.dx||0)*(w.u.face<0?-1:1))-ang;
    ang+=push*Math.atan2(sin(dir),cos(dir))+.42*sin(2*pi*l.t);
  }
  var heat=fixed?1:sat(v.vu[a.target].u.buffs.def.t/a.life);
  var k=fixed?1:ramp((v.gclk-a.end.at-.3)/.16);
  if(!k)return;
  place(g,h.x+.5*stride,h.y+hit-.5*stride,ang,h.z*k*.68);
  var len=(a.big?14:11)+heat*3+push*6;
  if(!M.compact(v)&&push){
    stroke(g,1,-len,len,0,-len*.57,6*push,ink,rim);
    if(a.big)stroke(g,-3,-len*.8,len-3,1,-len*.57,2*push,deep,white);
  }
  blade(g,len,a.big?.82:.72,l?l.t:0);
  g.restore();
}
// 상대 갑옷에 난 틈은 디딜 때 닫히고 다시 맞으면 벌어진다.
function split(g,a,w,v,front,name,pose,step){
  var fixed=v.calmN,h=M.wrist(a,name,fixed?'':pose);
  var walk=!fixed&&step?(step===1?1:-1)*sin(pi*sat(w.t)):0;
  var hit=!fixed&&w.hit?sin(pi*sat(w.hit.t)):0,push=!fixed&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,h.x-1,h.y-1+walk*.48,h.angle-.5+push*.56,h.z);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);g.translate(0,hit*1.7+walk*.38);
    poly(g,ink,[-4,0,4,0,2,4,-2,3]);
    poly(g,a.big?mint:deep,[-3,.2,3,.2,2,3,-1,2]);
    poly(g,white,[-3,.2,4,.2,1,1.2]);
    g.restore();
  }
  g.restore();
}
})(DS);
