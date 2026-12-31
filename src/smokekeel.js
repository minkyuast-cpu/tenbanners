// 연기 나는 수염과 앤 여왕의 복수. 연기를 마신 사람과 포탄에 맞은 사람은 다를 수 있다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var sin=Math.sin,stamp=P.stamps(),ink='#111329',blue='#253157',slate='#52567a',haze='#b4bde2';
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
      a.weak.push({id:e.id,ally:w.u.side===c.u.side,p:e.p});
      M.claspLoss(c,w,events,i,soot);
    }
    if(!fog&&e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect'&&ids.indexOf(e.id)>=0)
      shot.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+9});
  }
  if(fog)c.sfx('dark');
  else if(shot.hits.length){
    c.boom(a.big?'boom':'hf_gun').shake(a.big&&a.fin?.29:.15);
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
// 가장자리에서 들어와 고물부터 포를 연다. 화면 가운데는 피해 숫자와 사람에게 남긴다.
function berth(v,a){
  var l=v.cam.x,t=v.cam.y,w=v.W/v.k,h=v.H/v.k,s=a.sign;
  var k=Math.min(1,w/176,h/115),edge=(a.big?51:41)*k;
  if((s>0?a.x-l:l+w-a.x)<edge+22*k)s=-s;
  var x=Math.max(l+edge,Math.min(l+w-edge,a.x-s*(a.big?58:53)*k));
  var y=Math.max(t+(a.big?67:32)*k,Math.min(t+h-24*k,a.y-30*k));
  return {x:x,y:y,s:s,k:k};
}
function cloud(g){
  oval(g,0,0,10,5.7,ink);
  for(var j=0;j<3;j++){
    var x=j*5-5,y=j===1?-5:-2+j;
    oval(g,x,y,5,4.6,slate);oval(g,x-1,y+1,4,4,blue);
    stroke(g,x-3,y-2,x+4,y-1,-4,1.5,slate,haze);
  }
  oval(g,-1,0,6,4,ink);
  stroke(g,-9,2,6,2,4,2.8,blue,slate);
}
function smoke(g,x,y,k){
  place(g,x,y,0,k);stamp(g,'cloud',-12,-11,23,18,cloud);g.restore();
}
// 포성이 멎은 뒤에도 공격이 줄어든 동안만 손에 검댕이 남는다. 휘두르면 뭉친 연기가 흩어진다.
function soot(g,a,w,v,front,name,pose){
  if(a.cut||v.sim.result)return;
  var still=v.calmN,h=M.wrist(w.smudge,name,still?'':pose),q=!still&&pose==='atk';
  g.globalAlpha*=.86;
  smoke(g,h.x,h.y,q?.45:.31);
  if(q)smoke(g,h.x+4,h.y-3,.23);
}
function flint(g){
  poly(g,ink,[-28,13,-21,0,-28,-6,-24,-11,-9,-9,24,-9,25,-11,30,-11,30,2,3,2,-7,6,-16,7,-20,18,-28,17]);
  B.ring(g,-6,2,6,3,ink,1);B.ring(g,-6,2,5,1.4,gold,1);
  poly(g,red,[-26,14,-18,-1,-24,-7,15,-4,-13,3,-18,7,-21,15]);
  poly(g,gold,[-26,11,-20,13,-21,16,-27,15]);
  poly(g,slate,[-9,-7,28,-8,28,-1,-9,-1]);
  B.line(g,-8,-6,28,-7,2,white,1);
  for(var i=0;i<3;i++)B.line(g,6+i*10,-8,7+i*10,0,3,gold,1);
  B.line(g,-13,-8,-6,4,2,gold,1);
  B.ring(g,-14,-3,5,2,gold,1);B.ring(g,-14,-3,2,2,cream,1);
}
function pistol(g,h,still,ready){
  stamp(g,'flint',-30,-13,62,33,flint);
  place(g,-14,-4,ready?-.6:.26,1);
  poly(g,ink,[-3,0,-5,-14,5,-15,6,-9,1,-8,1,0]);
  poly(g,gold,[-1,0,-3,-12,4,-13,3,-10,-1,-10]);
  if(ready){
    var r=still?1:out(h/.3);
    stroke(g,2,-12,18-13*r,-22+8*r,4,2.7,fire,cream);
    B.spark(g,18-13*r,-22+8*r,3+2*r,cream,1);
    smoke(g,7,-22,still?.48:.28+.27*r);
  }
  g.restore();
}
// 돛폭의 앞쪽이 둥글게 부풀고 늘어진 자락은 바람을 뒤따른다.
function canvas(g){
  poly(g,cream,[-17,0,12,0,17,9,18,19,15,30,8,26,6,32,1,26,-5,33,-9,26,-16,31,-12,17,-12,10]);
  poly(g,'#090a18',[-15,1,11,1,15,10,16,19,14,27,7,23,6,28,1,23,-5,30,-8,23,-14,28,-10,17,-10,10]);
  poly(g,'#28253c',[-11,2,9,2,13,10,14,18,12,24,8,21,7,13,5,21,0,19,-6,25,-4,14,-6,8]);
  poly(g,slate,[-11,2,6,2,10,5,-5,4,-3,8]);
  poly(g,slate,[10,3,15,13,14,23,11,13]);
  B.line(g,-18,0,14,0,2,gold,1);
}
function sail(g,x,y,k,roll,r){
  place(g,x,y,0,k);
  g.transform(1,0,roll, .15+.85*r,0,0);
  stamp(g,'cloth',-20,-2,40,36,canvas);g.restore();
}
function hull(g){
  // 배 뒤쪽의 높은 갑판와 사다리, 세 포문 뒤의 갑판을 한 판에 찍는다.
  for(var j=0;j<3;j++){
    var x=-27+j*22,y=j===1?-58:-44;
    B.line(g,x,-12,x,y,2.6,ink,1);
    B.line(g,x,y,x+14,-14,1,cream,1);
    B.line(g,x,y,x-13,-15,1,ink,1);
  }
  B.line(g,17,-43,50,-19,1.3,gold,1);
  poly(g,cream,[31,-31,45,-20,33,-20]);
  poly(g,ink,[32,-28,41,-21,34,-21]);
  poly(g,ink,[-45,-25,-28,-23,-24,-16,22,-16,51,-21,36,-9,26,4,-26,4,-39,-5]);
  poly(g,red,[-42,-23,-29,-21,-26,-15,21,-14,45,-18,28,-4,24,2,-25,2,-37,-6]);
  poly(g,blue,[-37,-13,-21,-10,37,-14,25,-2,-26,-2]);
  B.line(g,-43,-22,-29,-21,2,gold,1);
  B.line(g,-39,-14,2,-11,2,gold,1);
  B.line(g,2,-11,45,-17,2,gold,1);
  B.line(g,-26,0,26,0,2,cream,1);
  for(j=0;j<3;j++){
    P.rect(g,-40+j*4,-20,2,4,cream);
    x=(j-1)*18;
    oval(g,x,-7,6,6,gold);oval(g,x,-7,5,5,ink);
  }
}
function cannon(g){
  poly(g,ink,[-3,1,-1,-4,8,-4,8,-6,12,-6,12,5,8,5,7,3,-2,3]);
  poly(g,slate,[-1,-3,9,-3,9,1,-1,1]);
  B.line(g,0,-3,8,-3,1.4,haze,1);
  oval(g,10,0,3,5,gold);oval(g,11,0,2,3,ink);
}
function ship(g,h,n,kick,wind,still){
  var r=still?1:out(h/.46);
  stamp(g,'hull',-46,-60,99,66,hull);
  sail(g,-27,-42,.57,.1*wind,r);
  sail(g,17,-42,.72,.15*wind,r);
  sail(g,-5,-53,1.08,.11*wind,still?1:ramp((h-.05)/.31));
  place(g,-5,-58,0,1);g.transform(1,.09*wind,0,1,0,0);
  poly(g,ink,[1,-3,-11,-6,-30,-1,-21,0,-26,5,-11,2,1,4]);
  poly(g,red,[0,-2,-11,-5,-26,-2,-16,0,-22,3,-11,1,0,3]);
  B.line(g,-11,-4,-24,-2,1,fire,1);g.restore();
  for(var j=0;j<3;j++){
    var retract=j===n-1?kick:0;
    place(g,(j-1)*18,-7,.39,1);
    g.scale(.42+.58*r-.49*retract,1);
    stamp(g,'cannon',-4,-7,20,14,cannon);g.restore();
  }
}
function blast(g){
  poly(g,red,[-4,0,9,-9,8,-4,24,-6,15,-2,35,2,14,4,21,10,7,5,5,9]);
  poly(g,fire,[-3,0,6,-5,6,-2,17,-4,13,0,29,2,10,3,14,6,3,4]);
  poly(g,white,[-2,0,12,-2,9,0,20,2,6,2,7,4]);
}
function burst(g){
  B.spark(g,0,0,9,fire,1);B.spark(g,0,0,6,cream,1);
  B.spark(g,4,-6,2.5,white,1);
}
// 반동으로 포신이 밀려도 포구에서 탄흔까지 이어진다. 빗나갈 때는 포구만 밝힌다.
function broadside(g,a,v,back){
  var n=a.shots.length,shot=n&&a.shots[n-1],dt=n?v.gclk-shot.at:0;
  if(!back&&(!shot||dt>=.36))return;
  var h=v.gclk-a.at,b=berth(v,a),still=v.calmN,small=M.compact(v),big=a.big,fin=big&&a.fin;
  var kick=still||!n?0:1-ramp(dt/.3),rise=still?1:out(h/(big?.38:.29)),wind=still?0:sin(h*7);
  var roll=big?wind*.035-.087*kick:.29-(1-rise)*.84-.54*kick;
  var x=b.x-b.s*b.k*((1-rise)*24+(big?5:10)*kick),y=b.y+b.k*((1-rise)*9-2*kick);
  var mx=big?(n-2)*18+10-5*kick:29,my=(big?-3-2*kick:-4)+roll*mx;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((dt-.25)/.51);
    place(g,x,y,0,b.k);g.scale(b.s,1);
    if(back){
      g.save();g.transform(1,roll,0,1,0,0);
      if(big)ship(g,h,n,kick,wind,still);
      else pistol(g,h,still,!shot);
      g.restore();
      if(big){
        stroke(g,-48,4,38,4,-2,8,sea,foam);
        stroke(g,-42,6,28,6,3,4,blue,white);
        if(!small)stroke(g,22,4,45,-6-kick*8,9,5,sea,foam);
      }
      g.restore();return;
    }
    if(!still){
      var puff=out(dt/.36);
      if(!small){
        g.save();g.globalAlpha*=.85*(1-ramp(dt/.36));
        smoke(g,mx+13*puff,my-10*puff,.48+.9*puff);
        smoke(g,mx-2,my-18*puff,.34+.6*puff);g.restore();
      }
      if(dt<.2){
        place(g,mx,my,.42,(fin?1.37:.9)*(1-ramp(dt/.2)));
        stamp(g,'fire',-5,-10,41,21,blast);g.restore();
      }
    }
    g.restore();
    if(dt>=.3)return;
    var k=still?.5:ramp(dt/.3);
    for(var i=0;i<shot.hits.length;i++){
      var w=shot.hits[i];
      var dx=x+b.s*mx*b.k-w.x,dy=y+my*b.k-w.y;
      if(!small&&i<12)stroke(g,w.x+dx*(1-k),w.y+dy*(1-k),w.x,w.y,-4*(1-k),(fin?5:3)*(1-k),fire,cream);
      place(g,w.x,w.y,0,(fin?1.45:1)*(1-k));
      stamp(g,'burst',-11,-11,22,22,burst);g.restore();
    }
  }finally{g.restore();}
}
// 배와 권총은 사람 뒤에, 불길과 포탄 자국만 앞에 놓는다.
X.kind('smokeKeel',{L:1,draw:function(g,p,f,time,v){
  if(!p.a.cut&&!v.sim.result)broadside(g,p.a,v,false);
}});
function loss(g,ally){
  for(var j=0;j<(ally?1:2);j++){
    poly(g,ink,[-6,-3,0,-1,6,-3,6,0,0,4,-6,0]);
    poly(g,ally?foam:fire,[-5,-2,0,0,5,-2,5,0,0,3,-5,0]);g.translate(0,-3);
  }
}
X.kind('smokeWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  broadside(g,a,v,true);
  if(a.fog===null)return;
  var d=v.gclk-a.fog,still=v.calmN,small=M.compact(v),r=still?1:out(d/.29),n=a.shots.length;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((v.gclk-a.shots[n-1].at-.38)/.52);
    for(var i=0;i<a.weak.length;i++){
      var w=a.weak[i],b=v.vu[w.id];
      if(!b||!b.smudge||b.smudge.a!==a||!M.worn(v,b,'smudge'))continue;
      place(g,b.x*16+8,b.y*16+14,0,w.ally?.77:1);
      var drift=still?0:sin(d*6+i)*1.8;
      smoke(g,drift,-2+3*r,.63+.5*r);
      if(!small&&d<.64)smoke(g,-5*r,2-8*r,.66*(1-ramp((d-.27)/.37)));
      g.translate(0,2+r*2);stamp(g,w.ally?'ally':'enemy',-7,-7,14,12,loss,w.ally);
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
    var a=p.keel;if(!a||!a.fin||a.cut||v.sim.result)return;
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
