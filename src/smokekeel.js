// 연기 나는 수염과 앤 여왕의 복수. 연기를 마신 사람과 포탄에 맞은 사람은 다를 수 있다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,ink='#111329',blue='#253157',slate='#52567a',haze='#b4bde2';
var sea='#147687',foam='#65ffed',red='#bc3736',fire='#ff7136',gold='#ffbd4b',cream='#fff2a4',white='#fafff8';
function read(c,events,i){
  var a=c.keel,e=events[i],fog=e.i===0,ids=e.ids||[],shot;
  if(fog)a.fog=c.V.gclk;
  else{
    shot={at:c.V.gclk,hits:[]};
    a.shots.push(shot);
    a.fin=!!e.last;
  }
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];if(!w||w.u.veil)continue;
    if(fog&&e.t==='buff'&&e.s==='atk'&&e.p<0){
      // 아군은 적 명단에 없다. 실제로 약해진 사람만, 강화가 바뀌기 전까지만 연기를 잇는다.
      a.weak.push({id:e.id,ally:w.u.side===c.u.side,buff:w.u.buffs.atk,p:e.p});
    }
    if(!fog&&e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'&&ids.indexOf(e.id)>=0)
      shot.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+9});
  }
  if(fog)c.sfx('dark');
  else if(shot.hits.length){
    c.boom(a.big?'boom':'arrow').shake(a.big&&a.shots.length===1?.29:.15);
    if(a.fin)c.stop(.04);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('blackbeard',big),{guest:'blackbeard',own:1,tier:big?5:4,
    motion:big?'연기 속 배에서 세 번 포 쏘기':'연기를 피우고 한 발 쏘기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.dim(.38).castPose(gold).sfx('fire');
      var span=c.e.dur+.93;
      var a=M.bindCast(c,'keel',read,{big:big,x:c.ux*16+8,y:c.uy*16+8,sign:c.u.face<0?-1:1,
        fog:null,weak:[],shots:[],fin:false});
      c.fx('smokeWake',{x:c.ux,y:c.uy,a:a,dur:span});
      c.fx('smokeKeel',{x:c.ux,y:c.uy,a:a,dur:span});
    },
    cancel:M.cancelCast
  });
});
// 싸움터 한가운데는 숫자와 사람이 쓰도록 배를 바깥쪽에 댄다.
function berth(v,a){
  var l=v.cam.x,t=v.cam.y,w=v.W/v.k,h=v.H/v.k,s=a.sign;
  var k=Math.min(1,w/175,h/107)*(a.big?1:.93),gap=(a.big?55:49)*k;
  if((s>0?a.x-l:l+w-a.x)<gap+28*k)s=-s;
  var x=Math.max(l+30*k,Math.min(l+w-30*k,a.x-s*gap));
  var y=Math.max(t+(a.big?42:24)*k,Math.min(t+h-12*k,a.y-26*k));
  return {x:x,y:y,s:s,k:k};
}
function smoke(g,x,y,r,small){
  oval(g,x,y,r,r*.64,ink);
  oval(g,x-r*.52,y-r*.29,r*.55,r*.52,blue);
  oval(g,x+r*.31,y-r*.42,r*.6,r*.55,slate);
  if(!small)stroke(g,x-r*.16,y-r*.75,x+r*.82,y-r*.6,-r*.48,r*.29,slate,haze);
}
function flash(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,fire,[0,0,8,-3,5,0,17,1,7,3,11,7,0,4]);
  poly(g,cream,[0,1,6,0,4,1,11,2,0,3]);g.restore();
}
// 짧은 심지에 불이 붙고 방아쇠가 내려오면 총구가 들린다.
function pistol(g,q,ready,small){
  place(g,-5*q,0,-q*.33,1);
  poly(g,ink,[-17,12,-13,1,-21,-3,-17,-8,-7,-7,-8,-13,-4,-15,-1,-9,-2,-6,21,-8,22,1,1,2,-7,6,-9,15]);
  poly(g,red,[-15,12,-11,0,-17,-4,0,-3,-9,4,-10,13]);
  poly(g,gold,[-16,-3,-9,-2,-10,4,-13,0,-18,-3]);
  poly(g,slate,[-5,-5,19,-6,20,-1,-7,1]);
  B.line(g,-3,-4,18,-5,1.7,cream,1);
  B.line(g,-5,-12,-3,-6,2,gold,1);
  B.line(g,16,-7,17,0,3,gold,1);
  B.ring(g,-7,-3,3,1.6,gold,1);
  if(!small&&ready)B.spark(g,-5,-13,3.5,cream,1);
  if(q)flash(g,20,-4,q);
  g.restore();
}
function sail(g,x,h,w,bow,small){
  place(g,x,-9,0,1);
  B.line(g,0,1,0,-h-3,2.7,ink,1);
  B.line(g,-w-2,-h,w+2,-h,2,gold,1);
  poly(g,ink,[-w,-h,w,-h,w+bow,-h*.54,w,-3,-w,-2,-w+bow,-h*.6]);
  poly(g,sea,[-w+2,-h+1,w-1,-h+1,w+bow-1,-h*.55,w-1,-5,-w+2,-4,-w+bow+1,-h*.6]);
  poly(g,foam,[-w+2,-h+1,-w+5,-h+1,-w+bow+4,-h*.6,-w+4,-4,-w+2,-4,-w+bow+1,-h*.6]);
  if(!small)stroke(g,w-1,-h+1,w-2,-5,bow*1.3,2,blue,white);
  g.restore();
}
function ship(g,n,q,wind,small){
  B.line(g,-6,-36,31,-10,1.2,ink,1);
  poly(g,cream,[11,-26,25,-11,14,-12]);
  poly(g,sea,[13,-22,22,-12,15,-13]);
  sail(g,-17,17,5,2+wind,small);sail(g,-5,24,7,2.7+wind,small);
  poly(g,ink,[-6,-38,-14,-40,-23,-36,-15,-34,-6,-33]);
  poly(g,fire,[-6,-37,-14,-39,-20,-36,-15,-36,-6,-34]);
  poly(g,ink,[-28,-16,-17,-16,-15,-10,14,-10,32,-13,23,-6,17,4,-17,4,-25,-3]);
  poly(g,red,[-25,-13,-19,-13,-17,-8,19,-8,15,1,-18,1,-23,-4]);
  poly(g,blue,[-22,-7,18,-7,14,-1,-17,-1]);
  B.line(g,-25,-10,21,-9,1.6,gold,1);
  B.line(g,-19,1,16,1,1.5,cream,1);
  for(var i=0;i<3;i++){
    var x=(i-1)*11;
    oval(g,x,-4,3.9,3.7,gold);oval(g,x,-4,3,3,ink);
    if(i>=n)oval(g,x-1,-5,1.3,1.1,foam);
    if(i===n-1&&q){
      place(g,x,-4,.82,1);flash(g,0,-1,q);g.restore();
    }
  }
  if(!small)B.spark(g,-24,-15,3.1,cream,1);
}
// 세 포문이 각각 한 번씩 열린다. 빗나가면 포구만 밝히고 닿지 않은 곳에는 불꽃을 그리지 않는다.
X.kind('smokeKeel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.shots.length,shot=n&&a.shots[n-1],dt=n?v.gclk-shot.at:0;
  var h=v.gclk-a.at,b=berth(v,a),still=v.calmN,small=M.compact(v);
  var q=still?0:n?1-out(dt/.29):0,rise=still?1:out(h/(a.big?.32:.18));
  var x=b.x-b.s*(1-rise)*9,y=b.y+(1-rise)*10;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((dt-.25)/.51);
    place(g,x,y,0,b.k);g.scale(b.s,1);
    if(a.big){
      var wind=still?0:sin(h*7);
      place(g,0,-q*2,wind*.04+q*.06,1);
      ship(g,n,q,wind,small);g.restore();
      stroke(g,-30,4,24,5,-2,5,sea,foam);
      if(!small)stroke(g,-17,6,17,7,1,3,blue,white);
    }else pistol(g,q,!n,small);
    if(shot&&dt<.34&&!still){
      var puff=out(dt/.34);
      g.globalAlpha*=.8*(1-puff);
      smoke(g,a.big?(n-2)*11+3:21,-4-puff*10,4+9*puff,small);
    }
    g.restore();
    if(!shot||dt>=.28)return;
    var k=still?.5:out(dt/.28),mx=x+b.s*b.k*(a.big?(n-2)*11:20),my=y-b.k*4;
    for(var i=0;i<shot.hits.length;i++){
      var w=shot.hits[i];
      if(!small)stroke(g,mx+(w.x-mx)*k,my+(w.y-my)*k,w.x,w.y,-4*(1-k),2.6*(1-k),fire,cream);
      B.spark(g,w.x,w.y,(a.big&&n===1?9:6)*(1-k),cream,1);
      if(!small)B.spark(g,w.x+4*k,w.y-7*k,3*(1-k),fire,1);
    }
  }finally{g.restore();}
}});
X.kind('smokeWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||a.fog===null)return;
  var d=v.gclk-a.fog,still=v.calmN,small=M.compact(v),r=still?1:out(d/.23),n=a.shots.length;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((v.gclk-a.shots[n-1].at-.38)/.52);
    for(var i=0;i<a.weak.length;i++){
      var w=a.weak[i],b=v.vu[w.id];
      if(!b||b.gone||b.u.dead||b.u.veil||b.u.buffs.atk!==w.buff||!w.buff||w.buff.p!==w.p||w.buff.t<=0)continue;
      var x=b.x*16+8,y=b.y*16+14,u=w.ally?.77:1;
      place(g,x,y,0,u);
      var drift=still?0:sin(d*6+i)*1.8;
      smoke(g,drift,-2+3*r,5+4*r,small);
      if(!small&&d<.43)smoke(g,-5*r,2-6*r,4,small);
      for(var j=0;j<(w.ally?1:2);j++){
        place(g,0,2+r*2-j*3,0,1);
        poly(g,ink,[-6,-3,0,-1,6,-3,6,0,0,4,-6,0]);
        poly(g,w.ally?foam:fire,[-5,-2,0,0,5,-2,5,0,0,3,-5,0]);
        g.restore();
      }
      g.restore();
    }
  }finally{g.restore();}
}});
// 마지막 포성이 가시면 닻이 가라앉고 물결만 남는다.
M.solo.blackbeard={floor:0,delay:.35,span:.81,
  scene:function(g,p){
    if(!p.keel||p.keel.cut||p.keel.fog!==null)return;
    stroke(g,p.x-9,p.y+6,p.x+9,p.y+5,-4,4,ink,gold);
  },
  draw:function(g,p,t,v){
    var a=p.keel;if(!a||!a.fin||a.cut)return;
    var b=berth(v,a),h=ramp(t/.72);
    place(g,b.x,b.y+6+h*10,b.s*(1-h)*.5,b.k);
    B.ring(g,0,-12,3,2,gold,1);B.line(g,0,-9,0,4,3,ink,1);
    B.line(g,-5,-6,5,-6,2,cream,1);
    poly(g,ink,[-10,-4,-5,-3,-6,-1,0,2,6,-1,5,-3,10,-4,8,1,0,6,-8,1]);
    stroke(g,-9,-2,9,-2,13,3,gold,cream);g.restore();
    stroke(g,b.x-24*h,b.y+14,b.x+24*h,b.y+14,4,4,sea,foam);
  }
};
})(DS);
