// 날개 창과 사람으로 남기. 팔의 세 마디가 날개 뼈로 자라고, 날이 벌어지는 순간에만 깃을 날린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#120f18',dark='#322735',slate='#5d4857',deep='#740f30',red='#d72c46',rose='#ff7659',
    bone='#d8cdb8',edge='#fff6df',warm='#ffbd5b',light='#fffde6';
function seen(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.veil&&!w.u.dead&&v.onScreen(w.x,w.y))return w;
}
function read(c,ev,i){
  var a=c.quill,v=c.V,e=ev[i],b={at:v.gclk,hits:[],major:e.t==='beat'};
  a.taps.push(b);if(e.last)a.end=b;
  a.x=e.from[0]*16+8;a.y=e.from[1]*16+7;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    if(w.u.side===c.u.side){
      if(e.last&&a.big&&h.t==='gauge'&&h.by===a.id&&h.v>0&&!w.u.dead)a.gift.push({id:h.id,n:h.v});
      continue;
    }
    if(!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type===(c.u.dtype||'phys')&&(!h.series||h.series===c.qid))b.hits.push(h.id);
    if(!e.last)continue;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.loss.push({id:h.id,n:-h.v});
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y)){
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
    }
  }
  if(!b.major||!M.visibleCaster(v,a))return;
  var x=c.v.x,y=c.v.y;
  if(!e.last){
    c.boom(a.big?'heart':'sword');
    if(!v.calmN){
      c.shake(.18).stop(.03);
      if(a.big)c.ring(x,y,40,warm,{dur:.32,w:2});
    }
    return;
  }
  c.boom('sword').sfx('quakeHit');
  if(v.calmN)return;
  c.shake(a.big?.45:.28).stop(a.big?.09:.06).light(x,y,44,edge,.75,.3);
  if(!M.compactCast(v)){
    c.spray(x,y-.2,[a.big?warm:red,bone,light],a.big?18:12,-pi/2,3,{spd:125,up:44,life:.55,size:2});
    if(a.big)c.wash(deep,.1,.8);
  }
  c.fx('shock',{x:x,y:y+.2,r0:10,r:a.big?62:50,w:4,c:a.big?warm:edge,dust:slate,dur:.5});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hyunsu',big),{tier:big?5:4,guest:'hyunsu',own:1,
    motion:big?'고치를 깨고 빛깃 나누기':'팔을 날개로 펼쳐 휘두르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.5).castPose(red).sfx('dark');
      var a=M.bindCast(c,'quill',read,{big:big,s:c.u.face<0?-1:1,source:c.v,x:c.ux*16+8,y:c.uy*16+7,
        beats:c.S.beats,taps:[],push:[],loss:[],gift:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'sink',c.S.beats[0],big?6:4);
      if(!c.calm)c.light(c.ux,c.uy,34,big?warm:red,.45,.6);
      c.fx('quillarm',{a:a,L:0,dur:c.e.dur+1.04});
      c.fx('quillarm',{a:a,L:1,dur:c.e.dur+.92});
    },cancel:M.cancelCast
  });
});
// 뿌리는 검붉은 뿔, 베는 쪽은 뼈. 칼등의 홈은 끝으로 갈수록 얕아진다.
function quill(g,len,width,k,small){
  g.save();g.scale(len/48,width/7);
  poly(g,deep,[-4,-6,9,-9,25,-6,48,5,12,6,1,4]);
  poly(g,ink,[-4,-5,8,-8,23,-6,20,-4,29,-3,48,5,13,5,5,2]);
  poly(g,k>.5?warm:bone,[2,-3,12,-6,19,-5,16,-3,28,-2,46,4,15,2]);
  poly(g,k>.5?light:edge,[8,-2,22,-2,46,4,17,1]);
  poly(g,dark,[-4,-5,6,-7,11,-5,8,-3,19,2,6,2]);
  if(!small){
    poly(g,k>.5?rose:red,[1,-6,10,-5,6,-4,13,0,5,-2]);
    poly(g,slate,[-3,-5,4,-6,2,-4,6,0,-2,-1]);
  }
  g.restore();
}
function arm(g,q,k,small){
  poly(g,ink,[-1,-3,10,-6,18,-3,24,2,10,5,0,3]);
  poly(g,slate,[0,-2,9,-5,18,-2,10,0]);
  poly(g,k>.5?warm:red,[0,0,9,-2,14,0,9,1,16,3,7,2]);
  place(g,14,-1,-.85*q,1);
  quill(g,9+15*q,4,k,small);
  if(!small){g.rotate(.7);quill(g,8+8*q,3,k,small);}
  g.restore();
}
function wing(g,a,t,end,k,small,still,front){
  var b=a.beats;
  // 두 번 꺾은 뒤 마지막엔 팔을 다 펴서 한 바퀴를 마친다.
  var first=ramp((t-b[0]+.15)/.29),back=ramp((t-b[1]+.12)/.22);
  var turn=ramp((t-b[2]+.03)/.43),fold=ramp((end-.35)/.26);
  var z=still?-.81:-2.34+2.72*first-2.72*back+5.41*turn;
  var q=still?.8:(.31+.69*out(t/b[0]*1.35))*(1-fold),reach=.27+.73*q;
  place(g,a.x+a.s*3,a.y-1,0,1);
  g.globalAlpha*=1-(still?ramp(end/.28):ramp((end-.36)/.25));
  g.scale(a.s,.78);g.rotate(z);
  g.scale(reach,reach);
  var speed=still?0:sin(first*pi)-sin(back*pi)+sin(turn*pi);
  if(!front){
    stroke(g,3,0,68,-16,-22,10,deep,red);
    if(!small&&Math.abs(speed)>.05){
      g.save();g.globalAlpha*=.35*Math.abs(speed);
      g.fillStyle=red;g.beginPath();g.arc(0,0,76,-.26,-.26-1.84*speed,speed>0);
      g.arc(0,0,27,-.26-1.54*speed,-.26,speed<0);g.closePath();g.fill();g.restore();
    }
    g.restore();return;
  }
  g.globalAlpha*=.94;
  for(var j=8;j>=0;j--){
    var u=j/8,x=9+u*56,y=-1-21*sin(u*2.18+.26);
    place(g,x,y,.3+q*(.64+u*.58)+.08*speed,1);
    quill(g,(.55+.45*q)*(34+26*sin(.7+u*2.68)),8.4-u*3,k*.42,small);
    g.restore();
  }
  poly(g,ink,[0,-3,16,-13,31,-24,48,-28,62,-24,73,-13,56,-16,40,-15,26,-7,13,5,0,3]);
  poly(g,dark,[1,-2,30,-22,48,-26,60,-23,69,-16,49,-21,34,-16,12,3]);
  poly(g,bone,[11,-7,34,-24,49,-26,34,-21,21,-10,24,-15]);
  poly(g,k>.5?rose:red,[1,0,17,-6,33,-18,48,-23,65,-18,46,-21,34,-16,16,-1]);
  arm(g,q,k,small);
  g.restore();
}
// 각성은 세 번 맞물리는 두 쪽의 고치. 마지막 판정 뒤에만 양쪽 마디가 바깥으로 젖혀진다.
function shell(g,a,t,end,k,small,still,front){
  var grown=still?1:.18+.82*out(t/a.beats[0]),open=still?0:out(end/.27),tail=still?0:ramp((end-.23)/.35);
  var charge=still?.55:sat(t/a.beats[3]),heat=charge*.5+k*.54+open*.55;
  place(g,a.x,a.y+6,0,1);
  g.globalAlpha*=1-ramp((end-(still?0:.26))/.34);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    if(front){
      place(g,4,-3,-.22-.72*grown+open*.94,.65+.42*open);
      arm(g,grown,heat,small);g.restore();
    }else{
      g.save();g.globalAlpha*=.15+.22*heat;
      oval(g,0,-18,19+10*k+46*open,25+14*charge,warm);g.restore();
    }
    for(var j=5;j>=0;j--){
      if((j<3)!==!!front)continue;
      var root=6+3.6*j*grown+3*k;
      var z=-1.4-.108*j+.18*k+open*(.27+j*.59)+.6*tail;
      place(g,root,-3-j*.52,z,1);
      quill(g,(34+j*4+9*k+open*(27-5*j))*grown*(1-.39*tail),6+j*.41,heat,small);
      g.restore();
    }
    g.restore();
  }
  if(front){
    place(g,0,-19,0,.43+.44*charge+.33*k+.4*open);
    oval(g,0,0,7,8,warm);oval(g,0,0,4,5,light);
    poly(g,light,[-12,0,-3,-2,0,-15,2,-3,12,0,2,2,0,14,-2,3]);
    g.restore();
  }
  g.restore();
}
function contact(g,v,a,b,still,small){
  var q=still?.5:sat((v.gclk-b.at)/.16);
  if(still&&v.gclk-b.at>.18)return;
  if(q>=1)return;
  for(var i=0;i<b.hits.length&&i<(small?5:9);i++){
    var w=seen(v,b.hits[i]);if(!w)continue;
    var x=w.x*16+8,y=w.y*16+9;
    place(g,x,y,still?0:Math.atan2(y-a.y,x-a.x)+(b.major?.62:-.62),.82);
    stroke(g,-9+10*q,4,9+7*q,-3,2,5*(1-q),red,edge);
    if(!small&&b.major)stroke(g,-4,5,9,-6,-2,3*(1-q),rose,light);
    g.restore();
  }
}
// 밀려난 길을 따라 바닥에 홈이 남는다. 게이지가 실제로 변한 병사에게만 빛이 건너간다.
function finish(g,v,a,end,small,still){
  var q=still?1:out(end/.18),j;
  g.save();g.globalAlpha*=1-ramp((end-.42)/.56);
  for(j=0;j<a.push.length;j++){
    var d=a.push[j];if(!seen(v,d.id))continue;
    var x=d.x+d.dx*q,y=d.y+d.dy*q;
    var dx=x-a.x,dy=y-a.y-5;
    place(g,a.x,a.y+5,Math.atan2(dy,dx),1);
    g.scale(Math.sqrt(dx*dx+dy*dy)/59,1);
    poly(g,ink,[1,0,15,-4,24,0,35,-3,44,2,59,0,44,4,34,-1,23,3,15,-1,3,2]);
    if(!small)poly(g,end<.25?rose:slate,[10,-2,15,-4,24,0,35,-3,44,2,35,-2,24,1,15,-3]);
    g.restore();
  }
  g.restore();
  for(j=0;j<a.loss.length&&j<(small?3:8);j++){
    var l=a.loss[j],foe=seen(v,l.id);if(!foe||end>.4)continue;
    var f=still?.5:end/.4;
    place(g,foe.x*16+8,foe.y*16+12+6*f,pi*.4,1-f);quill(g,l.n*.26,2.2,0,true);g.restore();
  }
}
function share(g,v,a,end,small,still){
  var u=still?1:ramp((end-.14)/.45),arc=sin(pi*u);
  if(end>.88||!u)return;
  for(var j=0;j<a.gift.length;j++){
    var h=a.gift[j],pal=seen(v,h.id);if(!pal)continue;
    var tx=pal.x*16+8,ty=pal.y*16+10,s=tx>a.x?1:-1;
    var px=a.x+(tx-a.x)*u+s*8*arc,py=a.y+(ty-a.y)*u-21*arc;
    place(g,px,py,0,1-ramp((end-.66)/.22));
    g.scale(s,1);g.rotate(-.95+.54*arc);
    var length=6+h.n*.23;
    stroke(g,-7,0,length,0,3,8,deep,rose);
    stroke(g,-7,0,length,0,3,6,warm,light);
    oval(g,0,0,4,1.6,light);
    if(!small)stroke(g,-3,3,8,4,3,3,rose,edge);
    g.restore();
  }
}
X.kind('quillarm',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compactCast(v),t=v.gclk-a.at,end=a.end?v.gclk-a.end.at:0;
  var b=a.taps[a.taps.length-1],k=b&&!still?(b.major?1:.44)*(1-ramp((v.gclk-b.at)/.18)):0;
  if(a.end&&!p.L)finish(g,v,a,end,small,still);
  if(end<.61)(a.big?shell:wing)(g,a,t,end,k,small,still,p.L);
  if(p.L&&b)contact(g,v,a,b,still,small);
  if(p.L&&a.gift.length)share(g,v,a,end,small,still);
}});
M.solo.hyunsu={floor:0,delay:.04,span:.84,
  scene:function(g,p){
    var a=p.quill;if(!a||a.cut||a.end||a.source.gone||a.source.u.veil||a.source.u.dead)return;
    var n=a.big?2:1;
    for(var j=0;j<n;j++){
      var s=a.s*(j===0?-1:1),d=1-out(p.h);
      place(g,a.x+18*s,a.y+8,0,1);g.scale(s,1);
      stroke(g,-12,0,20*d,-26+17*d,14,5,deep,red);
      stroke(g,-11,2,16*d,-18+15*d,13,3,ink,rose);
      g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.quill;if(!a||!a.end||!M.visibleCaster(v,a))return;
    // 안쪽 날부터 뽑혀 나가며 마지막에 뿌리의 검은 면을 보이고 떨어진다.
    for(var j=0;j<10;j++){
      var z=(j+.41)*pi/5,r=19+out(t*3.5)*58;
      place(g,a.x+cos(z)*r,a.y+sin(z)*r*.71+16*t*t,z+t*t*2.8,1);
      g.globalAlpha*=1-ramp((t-.15)/.8);
      quill(g,30-16*t,5-t*2,1-t,true);
      g.restore();
    }
  }
};
})(DS);
