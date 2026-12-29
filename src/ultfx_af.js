// 가모라. 손잡이 가까운 마디부터 열고 날끝부터 접는다. 갑옷 틈에 남은 쇳조각은 적의 실제 방어 약화에만 붙는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp;
var sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#15142e',shade='#35416b',steel='#9dc6d7',white='#faffef',jade='#30cc8c',lime='#a5ffbf',
  voidCol='#201344',blue='#3949be',aqua='#73f6ff',pink='#ff6eaf',light='#fff0b0';
// 깨진 어깨받이. 피격되면 벌어지고, 걸을 때 기울며 반격하는 손을 따라 힌지가 접힌다.
function notch(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,arm=M.wrist(a,name,calm?'':pose);
  var k=calm?0:step?(step===1?1:-1)*sin(pi*sat(w.t)):0;
  var lift=!calm&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!calm&&w.hit?sin(pi*sat(w.hit.t)):0;
  g.translate(arm.x*.64+.55*k,arm.y*.57-3.4+.43*k);
  g.rotate(arm.angle-.28+lift*.62-.48*hit);
  g.scale(arm.z,arm.z);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(.39+1.64*hit+.42*lift),0,s*(.14+.58*hit),1);g.scale(s,1);
    poly(g,ink,[-.45,-3,2,-2.65,4,.7,3,3.5,0,1,1,.35]);
    poly(g,shade,[.45,-2.15,1.7,-1.95,3.13,.68,2.57,2,.9,1,1.6,.2]);
    poly(g,a.big?pink:jade,[0,-2.7,1.7,-1.9,2.4,.1,1.5,.8,2.9,3,.1,1,.88,.4]);
    poly(g,white,[0,-2.8,1.4,.4,.5,.9,2.9,3,-.5,.94,.4,.3]);
    if(a.big)poly(g,aqua,[2,0,3,-.5,5+lift*2,-3.5,3,1]);
    g.restore();
  }
}
function read(c,ev,i){
  var a=c.folding,v=c.V,e=ev[i],b={at:v.gclk,n:a.count++,hit:0};
  a.tap=b;if(e.last||!c.qid)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(a.end&&h.t==='buff'&&h.s==='def')M.claspLoss(c,w,ev,i,notch);
    if(w.u.veil)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&(!h.series||h.series===c.qid)){
      b.hit=h.v;a.x=w.tx*16+8;a.y=w.ty*16+8;
      a.angle=Math.atan2(a.y-a.oy,a.x-a.ox);
    }
    if(a.end&&h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss=-h.v;
  }
  if(!b.hit||!M.visibleCaster(v,a))return;
  if(!a.end){if(b.n%2===0)c.sfx('slash');return;}
  var x=(a.x-8)/16,y=(a.y-8)/16;
  c.boom('crit').sfx('star').light(x,y,a.big?50:40,a.big?pink:lime,.79,.43);
  if(v.calmN)return;
  c.shake(a.big?.41:.28).stop(a.big?.083:.058).flash(a.big?pink:lime,.075);
  c.spray(x,y,[white,a.big?pink:jade,aqua],M.compact(v)?4:10,a.angle,.79,{spd:107,up:25,grav:110,life:.53});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('gamora',big),{guest:'gamora',own:1,tier:big?5:4,
    motion:big?'두 날을 교차해 별이 쏟아지는 틈 열기':'접은 날을 펴서 어깨받이 가르기',
    cast:function(c){
      D.WI_FXH.con(c);
      var span=c.e.dur||0;
      c.dim(span+.61).castPose(lime).sfx('swoosh');
      M.windup(c,'back',c.S.beats[0],big?4:2);
      var a=M.bindCast(c,'folding',c.qid?read:null,{big:big,span:span,count:0,owner:c.u,
        ox:c.ux*16+8,oy:c.uy*16+8,x:c.cx*16+8,y:c.cy*16+8,angle:c.ang});
      if(!c.qid)c.readInstant=read;
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('jointKnife',{a:a,dur:span+.87});
      c.fx('cutSky',{a:a,dur:span+1.29});
    },cancel:M.cancelCast
  });
});
// 손목에서부터 뻗는 세 마디. 각 마디의 끝이 다음 마디의 회전축이다.
function knife(g,open,rim){
  g.fillStyle=ink;g.fillRect(-10,-2.1,12,4.2);
  poly(g,steel,[-6,-1,-1,-1,-7,.7,-9,.7]);
  poly(g,ink,[-3,-7,1,-5,4,5,-1,7]);
  poly(g,rim,[-2,-5,0,-4,2,4,-.5,5]);
  for(var j=0;j<3;j++){
    g.rotate((1-ramp(open*2.5-.75*j))*(j===1?2.66:j===2?-2.52:-.94));
    var tip=j===2?21:15;
    poly(g,ink,[-2,-2,10,-4,tip,-2,14,2,1,3,-2,1]);
    poly(g,shade,[0,-1,10,-3,tip-2,-2,12,1,3,2]);
    poly(g,rim,[0,0,10,-1,tip-2,-2,13,1,2,2]);
    poly(g,white,[0,-1,9,-3,tip-2,-2,10,-1]);
    P.oval(g,0,0,2,2,ink);P.oval(g,0,0,1,1,light);
    g.translate(13,0);
  }
}
X.kind('jointKnife',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=a.tap,still=v.calmN,d=b?v.gclk-b.at:0;
  if(a.end&&d>.76)return;
  var k=a.end?1:still?.4:sat((v.gclk-a.at)/a.span),turn=a.end&&!still?ramp((d-.16)/.58):0;
  var swing=still?0:a.end?.67+.35*out(d/.17):b?(b.n%2?1:-1)*(.72-.9*ramp(d/.1)):-1;
  var reach=Math.hypot(a.x-a.ox,a.y-a.oy);
  place(g,a.ox,a.oy,a.angle,1);g.scale(1,cos(a.angle)<0?-1:1);
  g.globalAlpha*=1-turn;
  for(var s=1;s>=(a.big?-1:1);s-=2){
    var rim=s<0?pink:lime;
    place(g,5+4*k,-5*s,s*(swing-.88*turn),Math.max(.55,reach/47)*1.21);
    if(s<0)g.scale(1,-1);
    knife(g,(still?.94:a.big?ramp(k*3+.25):out(.55+d*5))*(1-turn),rim);
    g.restore();
  }
  g.restore();
}});
function star(g,x,y,r,col){
  place(g,x,y,0,r);
  poly(g,col,[0,-2,.36,-.35,1.4,0,.36,.4,0,2,-.33,.4,-1.4,0,-.33,-.35]);
  g.restore();
}
// 틈의 양 끝을 먼저 벌린다. 별은 갈라진 날 안에서만 보이고, 틈은 양 끝에서부터 닫힌다.
X.kind('cutSky',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,b=a.tap;if(!b||!b.hit||!M.visibleCaster(v,a))return;
  var still=v.calmN,low=M.compactCast(v),d=still?.14:v.gclk-b.at;
  var last=!!a.end,q=sat(d/(last?1.12:.17));if(q===1)return;
  var r=(last?(a.big?104:74):38)*(.66+.34*out(q*5)),h=last?(a.big?15:8)*out(q*6)*(1-ramp((q-.46)/.52)):0;
  place(g,a.x,a.y,a.angle,1);g.scale(1,cos(a.angle)<0?-1:1);g.rotate(last?-.59:b.n%2?.9:-1);
  g.globalAlpha*=1-ramp((q-.74)/.26);
  if(last&&h>.01){
    var n=low?6:19;
    poly(g,voidCol,[-r,0,-r*.42,-h*.77,r*.23,-h,r,0,.4*r,h*.7,-r*.13,h]);
    stroke(g,-r*.7,0,r*.81,0,h*.34,h*.82,blue,a.big?pink:jade);
    for(var i=0;i<n;i++){
      var u=((i*.618+q*.15)%1)*1.7-.85;
      star(g,u*r,h*sin(i*2.98)*(1-Math.abs(u))*.57,.52+(1+cos(i+q*10))*.43,i%4?white:light);
    }
  }
  for(var s=-1;s<=1;s+=2)stroke(g,-r,0,r,0,s*h*1.92,(last?5:8)*(1-q),s<0?jade:a.big?pink:aqua,white);
  if(!still&&q<.48)star(g,0,0,(1-q/.48)*(last?12:5),light);
  g.restore();
}});
// 게이지도 깎였을 때만 은빛 걸쇠 두 쪽이 서로 반대 방향으로 튕겨 나간다.
M.solo.gamora={floor:0,delay:.02,span:.93,
  scene:function(g,p){
    var a=p.folding;if(!a||a.cut||a.owner.dead||a.owner.veil||!a.tap||!a.tap.hit)return;
    place(g,a.x,a.y,a.angle,1);
    var n=a.tap.n%2?1:-1;
    stroke(g,-16,-18*n,19,19*n,6,4,shade,aqua);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.folding;if(!a||!a.end||!a.end.hit||!M.visibleCaster(v,a))return;
    place(g,a.x,a.y,a.angle,1);g.scale(1,cos(a.angle)<0?-1:1);g.rotate(-.59);
    for(var s=-1;s<=1;s+=2){
      var r=out(t)*83;
      star(g,s*r,0,5-3*t,white);star(g,s*r*.72,6*s,2-t,s<0?pink:aqua);
      if(a.end.loss){
        place(g,s*(7+r*.54),s*(15+38*t)-22*sin(t*pi),s*5*t,1-t*.77);
        poly(g,ink,[-4,-4,3,-5,6,0,3,6,-2,4,1,0]);
        poly(g,steel,[0,-3,2,-4,4,0,2,4,0,3,2,0]);
        poly(g,aqua,[-3,-3,1,-4,3,0]);g.restore();
      }
    }
    g.restore();
  }
};
})(DS);
