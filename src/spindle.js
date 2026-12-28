// 두 두루마리에서 날을 뽑아 네 차례 쏟는다. 끝에 남는 꼬리표는 실제 표식을 따라간다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#1c102a',blue='#395683',ice='#9ff4ff',white='#fffefc',paper='#fff0c9',bronze='#aa4d2b',
    wine='#791532',red='#e42b4b',gold='#ffbd2c',sun='#fff8a9',fire='#ff6427';
function read(c,events,i){
  var v=c.V,e=events[i],a=c.spindle,b={at:v.gclk,hits:[],ids:e.ids||[],i:e.i};
  a.taps.push(b);
  if(e.last)a.end=b;
  if(a.taps.length===1)c.sfx('whirl');
  var x=0,y=0;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(b.ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side)continue;
    if(h.t==='hit'&&h.by===a.id&&h.series===c.qid&&h.v>0&&!w.u.veil){
      b.hits.push({id:h.id,index:b.ids.indexOf(h.id),x:w.x*16+8,y:w.y*16+8});
      x+=w.x;y+=w.y;
    }
    if(!e.last||h.t!=='status')continue;
    var sign=w.u.st[h.s];
    if(!sign||c.ally&&sign.by!==a.id)continue;
    if(h.s==='mark'&&sign.p===a.power)M.clasp(c,w,'st','mark',seal);
    if(h.s==='burn'&&a.big&&sign.p===a.heat)a.burn[h.id]=sign;
  }
  if(e.t!=='beat')return;
  a.volleys.push(b);
  var n=b.hits.length;
  if(!n)return;
  if(!e.last){
    c.sfx(['arrow','slash','guard'][e.i]).shake(.13);
    return;
  }
  c.boom(a.big?'boom':'slam').sfx(a.big?'fireRoar':'guard').shake(a.big?.48:.26).stop(a.big?.09:.06);
  if(c.calm)return;
  c.flash(sun,a.big?.1:.05).light(x/n,y/n,46,a.big?fire:gold,.8,.5);
  if(a.big)c.wash(fire,.1,.8);
  c.fx('crack',{x:x/n,y:y/n+.3,r:a.big?46:30,n:10,c:a.big?fire:gold,dur:2.3});
  if(!M.compact(v))b.hits.forEach(function(h){
    c.burst(h.x/16-.5,h.y/16-.5,a.big?[fire,sun,paper]:[ice,white,gold],4,{spd:92,up:64,grav:145,life:.48,size:2});
  });
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('tenten',big),{guest:'tenten',own:1,tier:big?5:4,
    motion:big?'종이 꼬리표를 붙여 한꺼번에 터뜨리기':'두루마리 둘을 풀어 네 차례 무기 쏟기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(c.e.dur+.48).castPose(gold).sfx('open');
      var a=M.bindCast(c,'spindle',read,{big:big,s:c.u.face<0?-1:1,beats:c.S.beats,times:M.beatTimes(c.S),
        source:c.v,pieces:c.S.tempo.pieces,taps:[],volleys:[],burn:Object.create(null)});
      c.S.eff.forEach(function(h){
        if(h.t==='status'&&h.s==='mark')a.power=h.p;
        if(h.t==='status'&&h.s==='burn')a.heat=h.p;
      });
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('spindleRoll',{a:a,dur:c.e.dur+.71});
        c.fx('spindleRain',{a:a,dur:c.e.dur+.82});
      }
    },cancel:M.cancelCast
  });
});
// 끝동을 붉게 칠한 나무 축. 종이가 풀릴 때 금띠가 축 아래로 말려 들어간다.
function roller(g,x,y,r,k,lit){
  place(g,x,y,r,k);
  g.fillStyle=ink;g.fillRect(-12,-4,24,8);g.fillRect(-9,-6,18,12);
  g.fillStyle=gold;g.fillRect(-11,-2,22,4);
  g.fillStyle=wine;g.fillRect(-8,-5,16,10);
  g.fillStyle=red;g.fillRect(-8,-4,16,5);
  g.fillStyle=lit?gold:paper;g.fillRect(-5,-5,10,9);
  g.fillStyle=white;g.fillRect(-7,-3,14,1.4);
  g.fillStyle=lit?red:bronze;g.fillRect(-5,2,10,1.4);
  g.restore();
}
function gem(g,x,y,r,c){
  place(g,x,y,.12,r);
  poly(g,c,[0,-1,.21,-.23,.81,0,.19,.22,0,1,-.19,.22,-.81,0,-.21,-.23]);g.restore();
}
// 위아래로 접힌 종이의 뒷면에는 그림자를 넣고 앞면에만 봉인을 찍는다.
function fold(g,x,y,x1,y1,bend,front,big,small){
  var m=(x+x1)/2,n=(y+y1)/2+bend*.75,edge=x<x1?1:-1;
  g.beginPath();g.moveTo(x,y);
  g.bezierCurveTo(x+4*edge,y-8+bend,x1-4*edge,y1+8+bend,x1,y1);
  g.lineWidth=12.4;g.strokeStyle=ink;g.stroke();
  g.lineWidth=10.7;g.strokeStyle=front?big?gold:paper:big?wine:bronze;g.stroke();
  if(small||!front)return;
  g.lineWidth=8.8;g.strokeStyle=big?wine:red;g.stroke();
  g.lineWidth=7.3;g.strokeStyle=big?red:paper;g.stroke();
  place(g,m,n,Math.atan2(y1-y,x1-x),1);
  poly(g,big?gold:red,[-8,0,-3,-1,-1,-3,3,0,-1,3,-3,1]);
  g.fillStyle=big?sun:bronze;g.fillRect(5,-2,1,4);g.fillRect(7,-1,1,2);
  oval(g,-1,0,1.25,1.25,white);g.restore();
}
X.kind('spindleRoll',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=a.big,still=v.calmN,d=a.end?v.gclk-a.end.at:0;
  if(a.end&&(still||d>.55))return;
  var small=M.compact(v),t=v.gclk-a.at,u=still?1:out(t/(b?.25:.13)),z=1-ramp(d/.55);
  var sweep=still?0:sin(t*(b?7:15))*(b?4:3),width=(b?23:20)*u;
  var curl=still?0:cos(t*(b?8:14));
  place(g,w.x*16+8,w.y*16+8,0,(small?.72:1)*(.63+.37*z));
  g.scale(a.s,1);g.globalAlpha*=z;
  g.lineCap='round';
  var x=-17-11*u*z,h=(b?51:46)*u*z;
  for(var j=0;j<3;j++){
    var k=j%2?1:-1,y=-h*j/3,l=-h*(j+1)/3;
    for(var s=-1;s<=1;s+=2){
      var r=s*k,base=j?x+r*(width+sweep)+j*curl:x+r*12;
      var tip=x-r*(width+sweep)+(j+1)*curl;
      if(h>3)fold(g,base,y,tip,l,3*curl*s,s>0,b,small);
      if(j===0)roller(g,base,2,r*(.16+.42*d),1,b);
      if(j===2&&h>3){
        place(g,tip,l,.32*r,.95);g.scale(-r,1);
        poly(g,ink,[-4,-5,11,-8,7,-2,11,3,-3,6]);
        poly(g,b?red:paper,[-3,-4,9,-7,5,-2,9,2,-3,5]);
        poly(g,b?gold:red,[-3,-2,7,-5,3,-2,6,1,-3,3]);
        if(!small)gem(g,1,-.5,4.5,white);
        g.restore();
      }
    }
  }
  g.restore();
}});
// 칼끝을 원점에 둔다. 도끼, 고리칼, 장창, 십자 날, 넓은 칼의 길이가 달라도 닿는 곳은 같다.
function blade(g,i,b){
  var color=b?gold:ice,shade=b?bronze:blue;
  if(i===3){
    g.translate(-9,0);
    poly(g,ink,[11,0,3,3,0,11,-3,3,-11,0,-3,-3,0,-11,3,-3]);
    poly(g,color,[9,0,2,2,0,9,-2,2,-9,0,-2,-2,0,-9,2,-2]);
    poly(g,white,[0,0,9,0,2,-2,0,-9,0,0,-9,0,-2,2,0,9]);
    oval(g,0,0,2.5,2.5,ink);oval(g,0,0,1.25,1.25,red);return;
  }
  var length=i===2?31:22;
  g.fillStyle=ink;g.fillRect(-length,-2,18,4);
  g.fillStyle=gold;g.fillRect(1-length,-.87,17,1.74);
  if(i===0){
    poly(g,ink,[-13,0,-15,-8,-3,-9,0,0,-3,9,-15,8]);
    poly(g,shade,[-11,0,-13,-7,-4,-7,-2,0,-4,7,-13,7]);
    poly(g,color,[-12,-6,-4,-8,-1,0,-4,8,-10,6,-5,3,-5,-4]);
    poly(g,white,[-4,-7,-1,0,-4,7,-3,0]);
  }else{
    var q=i===4?18:12,d=i===1?5:3.6;
    poly(g,ink,[1,0,-q+4,-d,-q-2,-d+1,-q,0,-q-2,d-1,-q+4,d]);
    poly(g,color,[0,0,-q+4,-d+1.2,-q,-d+2,-q+1,0,-q+4,d-1]);
    poly(g,white,[0,0,-q+4,-d+1,-q+1,0]);
    poly(g,shade,[-3,0,-q+1,0,-q+4,d-1]);
    if(i===1){oval(g,-22,0,3.7,3.7,ink);oval(g,-22,0,1.9,1.9,color);}
    else{g.fillStyle=ink;g.fillRect(-q-2,-5,4,10);g.fillStyle=red;g.fillRect(-q-1,-4,2,8);}
  }
}
function tag(g,b,lit){
  poly(g,ink,[-5,-8,5,-8,5,9,0,7,-5,9]);
  poly(g,b?red:paper,[-4,-7,4,-7,4,7,0,5,-4,7]);
  g.strokeStyle=b?gold:red;g.lineWidth=1;g.strokeRect(-2.7,-5.6,5.4,9.7);
  gem(g,0,-1,3,b?white:red);
  if(lit){
    poly(g,fire,[-4,7,-6,2,-3,4,-1,-1,1,4,4,1,3,7,0,9]);
    poly(g,sun,[-2,6,0,3,2,7,0,8]);
  }
}
// 어깨에 걸린 봉인은 걸음과 공격에 뒤로 펄럭인다. 화상이 먼저 풀리면 불씨만 걷힌다.
function seal(g,a,w,v,front,name,pose,step){
  var walk=!v.calmN&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  var hit=!v.calmN&&w.hit?sin(pi*w.hit.t):0,rush=!v.calmN&&w.lunge?sin(pi*w.lunge.t):0;
  var hot=a.burn[w.u.id],glow=hot&&hot===w.u.st.burn&&hot.p===a.heat&&hot.t>0;
  var fall=v.calmN?0:1-ramp((v.gclk-a.end.at)/.48);
  place(g,-5-1.3*rush,-4+walk*.75,.27+.36*walk-.8*hit+.46*rush,.55+.27*fall+.11*hit);
  tag(g,a.big,glow);g.restore();
}
function live(v,id){
  var w=v.vu[id];if(w&&!w.gone&&!w.u.dead&&!w.u.veil)return w;
}
// 한 차례에 여러 타가 들어간다. 첫 박자 뒤 꼬리표가 노리는 사람은 떠나도 따라가고, 맞은 불꽃은 그 자리에 남긴다.
function throwSet(g,a,w,v,small){
  var wave=a.volleys.length,latest=a.taps[a.taps.length-1];
  if(!latest)return;
  var b=a.big,last=wave===a.beats.length-1,begin=wave?a.beats[wave-1]:0;
  var offset=0;
  for(var i=0;i<wave;i++)offset+=a.pieces[i];
  var elapsed=v.gclk-a.at-begin,paperTag=last&&b,open=out((v.gclk-a.at)/(b?.25:.13));
  var base=w.x*16+8,y=w.y*16+8,sign=a.s,s=wave%2?-1:1;
  for(var j=0;j<latest.ids.length;j++){
    var foe=live(v,latest.ids[j]);if(!foe)continue;
    // 첫 타로 표적을 읽고 뒤따르는 타격 시각에 맞춰 무기마다 닿을 때를 정한다.
    var n=latest.ids.length,k=j-(n-1)*.5;
    var which=1+Math.round((a.pieces[wave]-2)*j/Math.max(1,n-1));
    var u=ramp(elapsed/(a.times[offset+which]-begin));
    var x0=base+sign*(-22+(11*k+5*s)*open),y0=y-((b?40:36)+(2-Math.abs(k))*4)*open;
    var dx=foe.x*16+8-x0,dy=foe.y*16+5-y0,bow=(b?12:9)+k*3;
    var x=x0+dx*u,h=y0+dy*u-bow*sin(pi*u),turn=Math.atan2(dy-bow*pi*cos(pi*u),dx);
    var scale=(small?.57:.76)+.22*(1-u),kind=(j+wave)%5;
    if(!small&&u>.12&&u<.99)stroke(g,x0,y0,x,h,-bow*u*sign,3.6,b?red:blue,b?sun:white);
    if(paperTag){
      place(g,x,h,(1-u)*sin(elapsed*12+j)*1.5+k*.24,scale);
      tag(g,true,u>.88);g.restore();
    }else{
      place(g,x,h,turn+(1-u)*(kind===3?7:1.8)*s*sign,scale);
      blade(g,kind,b);g.restore();
    }
  }
}
function bloom(g,x,y,j,t,limit){
  var k=out(.15+t*3),r=(limit?13:24)*k*(1-.26*t);
  place(g,x,y,j*1.49,r);g.globalAlpha*=1-t;
  for(var i=0;i<3;i++){
    g.fillStyle=i===0?wine:i===1?fire:sun;g.beginPath();
    for(var n=0;n<16;n++){
      var a=n*pi/8,h=(n%2?.48:n%4?.76:1)*(1-.22*i);
      g[n?'lineTo':'moveTo'](h*cos(a),h*sin(a));
    }
    g.fill();
  }
  g.restore();
}
X.kind('spindleRain',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||v.calmN)return;
  var small=M.compact(v),b=a.big,i,j,z;
  if(!a.end)throwSet(g,a,w,v,small);
  else{
    var d=v.gclk-a.end.at;
    if(d<.48)for(j=0;j<a.end.hits.length;j++){
      z=a.end.hits[j];
      if(b)bloom(g,z.x,z.y,j,d/.48,small);
      else{
        var q=1-ramp(d/.48);
        place(g,z.x,z.y,pi*.5-a.s*(.65+(z.index-2)*.16),(small?.55:.84)*q);
        blade(g,(z.index+a.end.i)%5,false);g.restore();
      }
    }
  }
  // 같은 틱에 연타가 겹쳐도 각각 다른 위치에서 빛난다.
  for(i=a.taps.length-1;i>=0;i--){
    var tap=a.taps[i],age=(v.gclk-tap.at)/.085;
    if(age>=1||small&&i<a.taps.length-1)break;
    for(j=0;j<tap.hits.length;j++){
      z=tap.hits[j];
      var angle=2.4*i+j,glint=(small?4:7)*(1-age);
      place(g,z.x+cos(angle)*4,z.y+sin(angle)*4,angle,glint);
      poly(g,b?red:blue,[-1.5,0,-.25,-.24,0,-.86,.19,-.19,1.5,0,.19,.19,0,.86,-.21,.17]);
      poly(g,b?sun:ice,[-1.5,0,-.13,-.17,0,-.62,.14,-.12,1.5,0,.14,.12,0,.62,-.13,.17]);
      g.restore();
    }
  }
}});
M.solo.tenten={floor:0,delay:.13,span:.64,
  scene:function(g,p){
    var a=p.spindle;if(!a||a.cut||a.end||!a.source||a.source.gone||a.source.u.veil||a.source.u.dead)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x-a.s*47,p.y+s*8,p.x,p.y,-s*15,5+p.pulse*3,wine,p.aw?gold:ice);
  },
  draw:function(g,p,t,v){
    var a=p.spindle,w=a&&M.visibleCaster(v,a);if(!w||!a.end||v.calmN)return;
    var x=w.x*16+8,y=w.y*16+8,k=ramp(t);
    for(var i=0;i<a.end.hits.length;i++){
      var h=a.end.hits[i],u=h.x+(x-h.x)*k,r=h.y+(y-h.y)*k-sin(pi*k)*(23+6*i);
      stroke(g,h.x,h.y,u,r,-19*a.s,4*(1-k),red,gold);
      place(g,u,r,4*k+i,.76-.56*k);
      poly(g,ink,[-8,-3,8,-4,4,0,7,3,-8,4]);
      poly(g,gold,[-7,-2,6,-3,3,0,5,2,-7,3]);
      poly(g,red,[-7,-1,4,-2,2,1,-6,2]);g.restore();
    }
  }
};
})(DS);
