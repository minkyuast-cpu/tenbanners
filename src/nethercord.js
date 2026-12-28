// 저승 포박. 던진 밧줄은 첫 타격에 팽팽해지고 대문은 두 번째 타격에 닫힌다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,pi=Math.PI;
var ink='#180e27',wine='#620d35',red='#e9163f',coral='#ff644b',light='#ffbd7a';
var brass='#a54725',gold='#ffae2c',sun='#fff1af',tile='#293051',slate='#526484';
var jade='#209498',ice='#79ffed',white='#fffff3';
function read(c,ev,i){
  var a=c.cord,v=c.V,e=ev[i],b={at:v.gclk,hits:[],loss:[]};
  a.taps.push(b);
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+13});
    if(!e.last)continue;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.loss.push({id:h.id,n:-h.v,x:w.x*16+8,y:w.y*16+13});
    if(h.t!=='status'||(h.s!=='slow'&&h.s!=='mark'))continue;
    // 둔화와 표식의 수명은 다르다. 더 센 표식이 남아 있으면 매듭만 건다.
    var sign=w.u.st[h.s];
    if(!sign||sign.t<=0||w.u.dead||c.ally&&sign.by!==a.id)continue;
    if(h.s==='slow'){
      a.slow.push(h.id);
      M.clasp(c,w,'st','slow',ankles);
    }else if(sign.p===a.power){
      a.marks.push(h.id);
      M.clasp(c,w,'st','mark',charm);
    }
  }
  if(!b.hits.length)return;
  if(e.last)c.boom(a.big?'dark':'ward').shake(a.big?.24:.13).stop(a.big?.066:.038);
  else c.sfx('hook').shake(.07);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('gangrim',big),{guest:'gangrim',tier:big?5:4,own:1,
    motion:big?'밧줄을 당겨 저승문 닫기':'세 가닥 붉은 밧줄로 발 묶기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.castPose(coral).dim(big?1.24:.59).sfx('hook');
      var v=c.V,q=(v.sim.sq||[]).find(function(z){return z.id===c.qid;});
      var x=q&&q.c?q.c[0]:c.cx,y=q&&q.c?q.c[1]:c.cy;
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'cord',read,{big:big,x:x*16+8,y:y*16+13,s:x<c.ux?-1:1,
        ox:c.ux*16+8,oy:c.uy*16+7,first:c.e.fall+M.beatTimes(c.S)[0],span:c.e.dur,
        taps:[],slow:[],marks:[],power:mark&&mark.p});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        if(big)c.fx('netherGate',{a:a,dur:a.span+.76});
        c.fx('wi_kr_gangrim',{a:a,dur:a.span+.75});
        c.fx('netherCast',{a:a,dur:a.span+.62});
      }
    },cancel:M.cancelCast
  });
});
function bar(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 먼저 검은 속심을 놓고 그 위에 붉은 실과 금사를 올려 긴 선의 당김을 드러낸다.
function braid(g,w,small,shine){
  g.strokeStyle=ink;g.lineWidth=w+1.4;g.stroke();
  g.strokeStyle=red;g.lineWidth=w;g.stroke();
  if(!small){
    g.setLineDash([2.2,3.6]);g.lineDashOffset=shine;
    g.strokeStyle=light;g.lineWidth=w*.61;g.stroke();g.setLineDash([]);
  }
}
function weight(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,ink,[-10,-3,-6,-2,-3,-5,4,-5,10,0,4,5,-3,5,-6,2,-10,3]);
  poly(g,brass,[-8,-2,-4,-1,-2,-4,4,-4,8,0,4,4,-2,4,-4,1,-8,2]);
  poly(g,gold,[-3,-2,-2,-4,4,-4,8,0,3,1,-2,0]);
  poly(g,sun,[-2,-4,4,-4,6,-2,0,-2]);
  bar(g,-5,-2,2,4,red);bar(g,1,-3,2,6,wine);
  g.restore();
}
// 네 고리는 마름모꼴 범위의 바깥에서 안으로 접힌다. 교차하는 곳에서 줄 하나만 위로 뺀다.
function weave(g,r,k,small){
  for(var i=0;i<4;i++){
    place(g,0,0,pi*.5*i+.64,1);
    g.beginPath();g.moveTo(-3,0);
    g.bezierCurveTo(.48*r,-.28*r,r,-.51*r,r,0);
    g.bezierCurveTo(r,.6*r,.34*r,.11*r,2,2);
    braid(g,small?1.6:2.4,small,k*12);
    bar(g,r-1,-3,2,6,gold);bar(g,r,-2,1,2,sun);
    g.restore();
  }
  place(g,0,0,.78,1);
  bar(g,-7,-7,14,14,ink);bar(g,-6,-6,12,12,wine);
  bar(g,-5,-6,3,12,coral);bar(g,2,-6,3,12,red);
  bar(g,-7,-5,14,3,red);bar(g,-7,2,14,3,coral);
  bar(g,-2,-2,4,4,gold);bar(g,-1,-2,2,2,sun);
  g.restore();
}
// 바닥의 고리는 표식이 아니다. 판정 전에 볼 수 있는 겨눈 자리이므로 빈 곳에서도 맺힌다.
X.kind('wi_kr_gangrim',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a&&a.cut)return;
  var small=v?M.compact(v):p.lean,still=v?v.calmN:p.still;
  var t=a?v.gclk-a.at:f*p.dur,first=a?a.first:p.dur*.48;
  var h=still?.84:out(t/first),d=a&&a.taps.length?v.gclk-a.taps[0].at:0;
  var k=still?.5:out(d/.17),after=a&&a.end!=null?v.gclk-a.end:0;
  var shrink=still?0:ramp((after-.16)/.46);
  place(g,a?a.x:x,a?a.y:y,0,small?.84:1);
  g.globalAlpha*=.88*(1-ramp((after-.26)/.43));
  g.scale(1,.78);
  weave(g,(11+29*h-12*k)*(1-.7*shrink),k,small);
  g.restore();
}});
// 실타래가 둥글게 풀리다가 쇠추가 닿자마자 곧게 뻗는다. 이동하는 시전자 쪽은 손의 현재 자리에 둔다.
function cast(g,a,v,small,still){
  var t=v.gclk-a.at,d=a.taps.length?v.gclk-a.taps[0].at:0;
  if(d>.36)return;
  var w=v.vu[a.id],ox=w?w.x*16+8:a.ox,oy=w?w.y*16+7:a.oy;
  if(w&&(w.gone||w.u.veil))return;
  var hit=a.taps.length>0,k=sat(t/a.first);
  var sag=hit&&!still?.02:1;
  var u=still?.73:hit?1:k*(1.62-.62*k);
  g.save();g.globalAlpha*=1-ramp((d-.07)/.29);
  for(var j=-1;j<=1;j++){
    var dx=a.x-ox+14*j,dy=a.y-oy+(j?6:-10);
    var h=(j*16-14)*sag,sw=a.s*j*10*sag;
    var x=ox+dx*u+4*sw*u*(1-u),y=oy+dy*u+4*h*u*(1-u);
    g.beginPath();g.moveTo(ox,oy);
    g.quadraticCurveTo(ox+(.5*dx+2*sw)*u,oy+(.5*dy+2*h)*u,x,y);
    braid(g,j?1.8:2.7,small,-u*16);
    weight(g,x,y,Math.atan2(dy+4*h*(1-2*u),dx+4*sw*(1-2*u)),(j?.61:.82)*(1-.76*out(d/.19)));
  }
  g.restore();
}
// 느려진 동안에만 발목이 한 걸음마다 벌어지고 매듭은 신발에 붙어 남는다.
function ankles(g,a,w,v,front,name,pose,step){
  var small=M.compact(v),kick=v.calmN?0:step?.65:w.lunge?sin(pi*w.lunge.t):0;
  var r=5.1+kick;
  for(var i=-1;i<=1;i+=2){
    g.beginPath();g.moveTo(-r,-2+i*1.4);g.quadraticCurveTo(0,-1.6,r,-2-i*1.4);
    braid(g,1.1,true,0);
  }
  place(g,-3.7,-2,.45,.56);
  bar(g,-3,-3,6,6,ink);bar(g,-2,-2,4,4,gold);
  if(!small)bar(g,-1,-2,2,2,sun);g.restore();
}
function charm(g,a,w,v){
  var sway=v.calmN?0:sin((v.gclk-a.end)*6)*.2;
  place(g,5,-3,.2+sway,.76);
  poly(g,ink,[-3,-5,3,-5,3,5,0,4,-3,5]);
  poly(g,gold,[-2,-4,2,-4,2,4,0,3,-2,4]);
  bar(g,-2,-4,4,2,sun);bar(g,-1,-1,2,3,wine);
  g.restore();
}
// 비스듬한 기왓골이 처마 끝에서 위로 휜다. 문이 닫힐 때 등과 술은 한 박자 더 흔들린다.
function lantern(g,x,turn,small){
  place(g,x,-34,turn,1);
  bar(g,-.7,0,1.4,14,ink);
  bar(g,-3,4,6,10,ink);bar(g,-4,6,8,6,wine);
  bar(g,-3,6,6,6,red);bar(g,-2,6,4,5,gold);bar(g,-2,7,2,3,sun);
  bar(g,-2,13,4,1,gold);bar(g,-1,14,2,5,red);
  if(!small)bar(g,-1,15,1,2,light);
  g.restore();
}
function gate(g,open,swing,small,t){
  bar(g,-21,-35,42,36,ink);bar(g,-18,-32,36,31,wine);
  bar(g,-17,-30,34,29,red);
  // 문틈으로 붉은 강과 먼 산이 드러난다. 문을 닫으면 반사광도 함께 가린다.
  var j;
  bar(g,-17,-21,34,8,coral);bar(g,-17,-16,34,5,light);
  oval(g,0,-18,6,6,gold);oval(g,0,-18,5,5,sun);
  poly(g,wine,[-17,-22,-10,-15,-8,-17,-2,-12,3,-13,8,-18,11,-16,17,-23,17,-9,-17,-9]);
  poly(g,ink,[-17,-19,-10,-13,-7,-14,-3,-10,17,-10,17,-1,-17,-1]);
  poly(g,red,[-12,-11,13,-11,7,-8,-3,-7,11,-1,-10,-1,-5,-5,3,-9]);
  for(j=0;j<4;j++){
    var y=-10+j*2.5,x=sin(t*5+j*2)*1.5;
    bar(g,x-2-j,y,4+j,1,j%2?coral:light);
  }
  if(!small){
    bar(g,-13,-20,11,1,light);bar(g,3,-16,9,1,light);
    for(j=0;j<6;j++)bar(g,Math.round(11*sin(j*5+t)),-2-Math.floor((j*9+t*9)%25),1,1.6,sun);
  }
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    // 두 문짝은 기둥을 축으로 돌아가고, 열릴수록 문 안쪽의 두께가 드러난다.
    place(g,18,-1,0,1);g.scale(1-open*.89,1);
    bar(g,-18,-31,18,31,ink);bar(g,-17,-30,15,29,tile);
    for(j=0;j<3;j++)bar(g,-14+j*4,-28,1,26,wine);
    bar(g,-16,-28,13,1,slate);bar(g,-16,-4,13,1,slate);
    for(j=0;j<3;j++){
      bar(g,-16,-24+j*9,15,2,ink);
      bar(g,-6,-24+j*9,3,1,gold);
    }
    oval(g,-14,-15,3.3,3.8,ink);oval(g,-14,-15,2.7,3,gold);oval(g,-14,-15,1.6,1.8,brass);
    bar(g,-15,-16,2,2,sun);g.restore();
    bar(g,17,-33,7,34,ink);bar(g,18,-32,4,30,wine);bar(g,18,-32,1,29,coral);
    bar(g,15,-5,11,6,ink);bar(g,16,-4,9,2,slate);bar(g,17,-7,7,2,brass);
    bar(g,17,-7,6,1,gold);bar(g,17,-30,7,2,gold);
    // 검푸른 바탕에 붉은 들보, 빛이 닿은 서까래 끝은 청록색으로.
    poly(g,ink,[0,-49,16,-49,18,-51,21,-51,20,-46,31,-40,39,-43,36,-37,29,-34,26,-29,0,-29]);
    poly(g,tile,[0,-47,17,-47,31,-39,37,-41,30,-36,0,-34]);
    poly(g,slate,[0,-46,16,-46,21,-44,7,-45,0,-44]);
    for(j=0;j<(small?4:7);j++){
      var q=j*(small?7:4);
      poly(g,ink,[q*.65,-46,q*.65+1,-45,q*1.23+2,-36-q*.07,q*1.23,-36-q*.07]);
    }
    poly(g,jade,[0,-36,25,-37,36,-40,29,-36,0,-34]);
    poly(g,ice,[22,-37,36,-40,28,-37]);
    bar(g,0,-33,27,2,wine);bar(g,0,-33,25,1,red);
    for(j=0;j<5;j++)bar(g,6+j*4,-33,2,2,gold);
    lantern(g,29,s*swing,small);g.restore();
  }
  bar(g,-6,-40,12,12,ink);bar(g,-5,-39,10,10,brass);bar(g,-4,-38,8,8,tile);
  poly(g,gold,[0,-38,4,-34,0,-30,-4,-34]);poly(g,red,[0,-36,2,-34,0,-32,-2,-34]);
  bar(g,-26,0,52,2,ink);bar(g,-28,2,56,2,slate);
}
X.kind('netherGate',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,t=v.gclk-a.at,first=a.taps[0];
  var d=first?v.gclk-first.at:0,after=a.end==null?0:v.gclk-a.end;
  var up=still?1:out(t/.35)*(1-ramp((after-.23)/.48));
  if(up<=0)return;
  var open=still?.45:out(d/.39)*(1-out(after/.12));
  var z=small?.68:1,top=v.cam.y,left=v.cam.x;
  var x=Math.max(left+39*z,Math.min(a.x-a.s*26*z,left+v.W/v.k-39*z));
  var y=Math.max(top+53*z,Math.min(a.y-10*z,top+v.H/v.k-6*z));
  var swing=still?0:sin(t*7)*.08+sin(after*22)*.45*(1-ramp(after/.63));
  var k=still?.6:ramp((t-a.first)/Math.max(.1,a.span-a.first));
  place(g,x,y,0,z);g.globalAlpha*=1-ramp((after-.23)/.48);
  g.beginPath();g.rect(-42,-55,84,60);g.clip();
  g.translate(0,55*(1-up));gate(g,open,swing,small,still?0:t);
  g.restore();
  if(!first||after>.32)return;
  // 손을 떠난 두 번째 줄은 마지막에 맞을 적을 미리 고르지 않고, 문고리와 겨눈 칸만 잇는다.
  g.save();g.globalAlpha*=.94*(1-ramp(after/.32));
  for(var s=-1;s<=1;s+=2){
    var pivot=x+s*(4+12*open)*z;
    g.beginPath();g.moveTo(pivot,y-16*z);
    g.quadraticCurveTo((pivot+a.x)*.5+s*(1-k)*20,a.y-14+(1-k)*6,a.x+s*6,a.y);
    braid(g,1.9,small,12*k);
  }
  g.restore();
}});
function recoil(g,x,y,k,small){
  place(g,x,y,0,1);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    stroke(g,0,0,10+8*k,-7*k,1,4-2*k,red,sun);
    if(!small)stroke(g,2,-1,6,-11*k,1,3,coral,white);
    g.restore();
  }
  g.restore();
}
X.kind('netherCast',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN;
  cast(g,a,v,small,still);
  var b=a.taps[a.taps.length-1];if(!b)return;
  var age=v.gclk-b.at,k=still?.5:out(age/.33),i;
  if(age<.33){
    g.save();g.globalAlpha*=1-ramp(age/.33);
    for(i=0;i<b.hits.length;i++){
      var h=b.hits[i];
      recoil(g,h.x,h.y-3,k,small);
    }
    g.restore();
  }
  if(a.end==null||age>.55)return;
  // 빼앗긴 게이지만큼 황동 조각이 갈라져 떨어진다. 이미 빈 게이지에는 조각이 없다.
  g.save();g.globalAlpha*=1-ramp(age/.55);
  for(i=0;i<b.loss.length;i++){
    var q=b.loss[i],n=small?1:Math.ceil(q.n/15),u=still?.43:sat(age/.55);
    for(var j=0;j<n;j++){
      var dx=(j-n*.5+.5)*12+(i%2?5:-5);
      place(g,q.x+u*dx,q.y+u*(28*u-21-j*4),u*5+j,1);
      bar(g,-1.5,-2,3,5,ink);bar(g,-1,-1,2,3,gold);bar(g,-1,-1,1,2,sun);g.restore();
    }
  }
  g.restore();
}});
M.solo.gangrim={floor:1,delay:.08,span:.84,
  scene:function(g,p){
    var a=p.cord;if(!a||a.cut||a.taps.length)return;
    weight(g,a.ox,a.oy,pi*.5,.55);
  },
  draw:function(g,p,t,v){
    var a=p.cord;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.marks.length;i++){
      var w=v.vu[a.marks[i]],m=w&&M.worn(v,w,'seam');
      if(!m||m.a!==a)continue;
      // 문에 걸렸던 술이 표식이 남은 발치로 돌아간다.
      var k=out(t),x=w.x*16+8,y=w.y*16+14;
      place(g,x,y,0,1);
      for(var s=-1;s<=1;s+=2){
        var h=s*(14-9*k);
        stroke(g,0,0,h,7-6*k,-9,2.5,wine,coral);
        weight(g,h,7-6*k,s*(1-k),.43-.24*k);
      }
      g.restore();
    }
  }
};
})(DS);
