// 두 장의 종이가 손을 모으고, 물 위를 건너온 꽃잎이 포개져 방패가 된다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sin=Math.sin,pi=Math.PI,sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out;
var ink='#201639',plum='#632151',berry='#bd326d',rose='#fa6292',pink='#ffb2c1',silk='#fff0d2',
    water='#25366b',wave='#3a75a4',ice='#73e4ed',mint='#c5ffe3',amber='#eb7332',
    gold='#ffc13c',sun='#fff79c',white='#fffff4';
// 같은 접은 선을 큰 연등과 손목의 작은 방패에 낸다. 어두운 면이 먼저 접혀 사라진다.
function leaf(g,big,small){
  poly(g,ink,[0,1,-6,-7,-7,-13,0,-24,7,-14,6,-7]);
  poly(g,big?berry:wave,[0,-1,-5,-8,-5,-13,0,-22,5,-13,5,-8]);
  poly(g,big?rose:ice,[0,-1,-5,-13,0,-22,3,-13]);
  poly(g,big?pink:mint,[0,-1,0,-22,5,-13]);
  poly(g,white,[-5,-13,0,-22,1,-19,-4,-11]);
  if(!small){
    poly(g,big?plum:water,[0,-2,0,-10,5,-13]);
    poly(g,big?gold:sun,[-2,-13,0,-18,2,-13,0,-10]);
  }
}
function flare(g,x,y,k,c){
  place(g,x,y,0,k);
  poly(g,c,[-4,0,-1,-1,0,-6,1,-1,4,0,1,1,0,6,-1,1]);
  g.restore();
}
// 받는 사람의 손목과 남은 보호량을 읽는다. 공격 때는 옆으로 모아 내밀고 막는 순간 크게 펼친다.
function fan(g,a,w,v,front,name,pose,step){
  var r=w.vow,still=v.calmN,h=M.wrist(r,name,still?'':pose),k=sat(r.shd.p/r.full);
  var walk=still||!step?0:sin(pi*sat(w.t))*(step===1?1:-1);
  var l=!still&&w.lunge,atk=l?sin(pi*sat(l.t)):0;
  var block=still||r.block==null?0:1-ramp((v.gclk-r.block-.035)/.33);
  var dx=l?l.dx*atk*(w.u.face<0?-1:1):0,dy=l?l.dy*atk:0;
  var n=a.big?5:3,angle=(.23+.2*k-.17*atk+.29*block)*(a.big?1:1.52);
  place(g,h.x+1.7+walk+dx*1.6,h.y+1.9+.54*walk+dy,.48+h.angle+.25*walk+.55*atk+dy*.38-.29*block,h.z);
  for(var i=0;i<n;i++){
    var j=i-(n-1)*.5,f=sat(k*n-Math.abs(j)*2);
    if(!f)continue;
    place(g,0,0,j*angle,(.15+.14*f+.11*block)*(1-.07*Math.abs(j)));
    leaf(g,a.big,true);g.restore();
  }
  oval(g,0,0,2,1.8,ink);oval(g,0,0,1.4,1.2,gold);
  if(block){
    stroke(g,-10,-6,10,-6,-11,5*block,gold,white);
    if(!M.compact(v))flare(g,0,-11,block,white);
  }
  g.restore();
}
function read(c,ev,i){
  var a=c.lotus,v=c.V;
  M.careBeat(c,ev,i,fan);
  if(!M.visibleCaster(v,a))return;
  var b=a.beats[a.beats.length-1];
  if(a.beats.length===1&&a.party.length)c.boom('shieldUp');
  else if(b.heal.length){if(a.end)c.boom('holy');else c.sfx('heal');}
  if(!v.calmN&&b.heal.length)c.light(c.v.x,c.v.y-1,a.end?49:36,a.big?pink:sun,a.end?.59:.31,.39);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('dukchun',big),{guest:'dukchun',tier:big?5:4,own:1,
    motion:big?'강물에 연등 넷을 띄워 꽃잎 방패 펼치기':'종이 두 장이 손을 모아 등불 밝히기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.89:.65).castPose(gold).sfx('chant');
      var a=M.bindCast(c,'lotus',read,{big:big,party:[],beats:[],s:c.u.face<0?-1:1,source:c.v});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))
        c.fx('lotusFold',{a:a,dur:c.e.dur+.89});
    },cancel:M.cancelCast
  });
});
function flame(g,h){
  poly(g,amber,[0,1,-6,-5,-4,-12,-2,-9,h*2,-21,6,-9,6,-4]);
  poly(g,gold,[0,0,-5,-5,-2,-7,h*2,-17,5,-8,4,-4]);
  poly(g,white,[0,-1,-3,-5,0,-12,3,-6,2,-3]);
}
// 앞잎과 뒷잎은 다른 각도로 열어 심지가 보이게 한다.
function lotus(g,big,u,lit,small){
  var n=small?1:2;
  for(var i=-n;i<=n;i++){
    place(g,0,0,i*(small?.72:.42)*(.36+u),1.15-.13*Math.abs(i));
    leaf(g,big,small);g.restore();
  }
  if(lit)flame(g,u-.5);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*(.72+.53*u),.72);
    leaf(g,big,small);g.restore();
  }
  poly(g,ink,[-18,-3,0,0,18,-3,12,4,0,6,-12,4]);
  poly(g,lit?gold:wave,[-15,-1,0,1,15,-1,11,2,0,4,-11,2]);
  poly(g,lit?white:ice,[-15,-1,0,1,15,-1,9,1,0,2,-9,1]);
}
// 두 장의 한지가 각각 접히고 끝이 마주 닿는다. 첫 회복보다 큰 두 번째 회복에서 양옆으로 활짝 핀다.
function prayer(g,t,end,d,small){
  var close=ramp((t-.12)/.68),open=end?out(d/.44):0;
  var angle=.53*(1-close)+1.04*open,drift=13*(1-close)+6*open;
  var glow=.57+.43*close+.55*open;
  g.save();g.globalAlpha*=.22;oval(g,0,-10,26*glow,23*glow,gold);g.restore();
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    stroke(g,2,3,35+9*open,-17,24,6,water,ice);
    if(!small){
      stroke(g,8,0,41,-29,18,3,gold,sun);
      flare(g,35,-12+6*sin(5*t),.73,sun);
    }
    place(g,drift,5,angle,1);
    poly(g,ink,[0,5,-1,-35,1,-38,4,-38,6,-36,6,-32,9,-32,11,-29,11,-26,14,-26,16,-24,16,-19,18,-17,16,-8,10,4]);
    poly(g,amber,[1,4,0,-34,3,-37,5,-35,5,-28,8,-31,10,-28,10,-21,13,-25,15,-23,14,-16,17,-17,14,-7,10,3]);
    poly(g,silk,[1,0,1,-34,3,-37,5,-35,5,-15]);
    poly(g,white,[1,-34,3,-37,3,-14,1,-9]);
    poly(g,gold,[7,-29,10,-26,12,-9,4,2,7,-16]);
    poly(g,sun,[6,-28,8,-30,9,-29,7,-13]);
    poly(g,silk,[11,-22,13,-25,14,-22,11,-11]);
    poly(g,pink,[1,1,2,-10,6,-18,9,-16,7,-6,14,-12,10,-6,7,2]);
    poly(g,ink,[0,-9,6,-19,9,-17,8,-10,5,-5,7,-15]);
    poly(g,silk,[1,0,1,-9,6,-17,8,-16,6,-9]);
    poly(g,ink,[-2,0,12,-5,17,5,12,10,-2,8]);
    poly(g,water,[0,1,11,-3,15,5,11,8,0,7]);
    poly(g,ice,[0,1,11,-3,12,0,0,3]);
    g.restore();g.restore();
  }
  if(end){
    place(g,0,7,0,.48+.77*open);lotus(g,false,open,true,small);g.restore();
  }else flare(g,0,4-27*close,.5+.76*close,white);
}
// 강의 앞뒤 두 물결을 따라 종이등이 이동한다. 지나간 회복 박자만큼 불이 켜진다.
function river(g,a,t,d,small){
  var k=out((t+.12)/.58),q=a.end?out(d/.48):0;
  var lift=sin(pi*sat((d+.025)/.46)),width=74*k;
  for(var i=-1;i<=1;i+=2){
    place(g,0,0,0,1);g.scale(i,1);
    var sway=5*sin(t*3)*i;
    g.beginPath();g.moveTo(-width,11+sway);
    g.bezierCurveTo(-width*.54,-28+sway,width*.33,15,width,-11+sway);
    g.bezierCurveTo(width*.45,29,-width*.6,-1,-width,11+sway);
    g.fillStyle=water;g.fill();
    stroke(g,-width,10+sway,0,3,-13,7,wave,ice);
    stroke(g,0,3,width,-11+sway,15,7,wave,ice);
    g.restore();
  }
  for(i=0;i<4;i++){
    var j=a.s>0?i:3-i;
    var x=(j<2?-1:1)*((j===0||j===3?60:34)+4*q)+3*sin(t*2+i);
    var y=(j===0||j===3?2:-5)+sin(x*.067+t*2)*4;
    var lit=i<a.beats.length,f=lit?1:.6;
    place(g,x*k,y-2*q,sin(t*4+i)*.15,(.4+.1*f)*k);
    lotus(g,true,lit?.66+.19*lift:.19,lit,true);
    if(lit&&!small)flare(g,-18,-23,.97+lift*.52,sun);
    g.restore();
    stroke(g,x*k-10,y+4,x*k+10,y+4,3,2,ice,white);
  }
  var scale=.78+.12*a.beats.length+lift*.12+q*.18;
  g.save();g.globalAlpha*=.18;oval(g,0,-8,31*scale,20*scale,pink);g.restore();
  place(g,0,4,0,scale);lotus(g,true,.17+.14*a.beats.length+.18*lift,true,small);
  if(!small){
    for(i=-1;i<=1;i+=2)flare(g,i*23,-19-6*lift,.86,sun);
  }
  g.restore();
}
// 화면 끝에서 켠 등불은 위아래로 빈 곳을 찾아 둔다. 아군 머리 위의 숫자를 가리지 않는다.
function bank(v,w,a){
  var x=w.x*16+8,y=w.y*16+8,h=y-v.cam.y,H=v.H/v.k,W=v.W/v.k;
  var below=h<56&&H-h>h,space=below?H-h:h;
  var z=Math.min(1,W/(a.big?158:115),Math.max(.32,(space-13)/61)),pad=(a.big?76:53)*z;
  return {x:Math.max(v.cam.x+pad,Math.min(v.cam.x+W-pad,x+(a.big?4:11)*a.s)),
    y:y+(below?1:-1)*(13+(below?42:22)*z),z:z};
}
function seen(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y))return w;
}
// 보호, 정화, 게이지, 실제로 차오른 체력은 각각 다른 대상에게 갈 수 있다.
function aid(g,v,r,b,d,small){
  if(d>.46)return;
  var q=v.calmN?.5:sat((d+.03)/.49),k=sin(pi*q),rise=out(q),w,x,y,i;
  for(i=0;i<b.heal.length&&i<(small?5:9);i++){
    w=seen(v,b.heal[i].id);if(!w)continue;
    x=w.x*16+8;y=w.y*16+14;
    if(!small)stroke(g,r.x,r.y,x,y,(x<r.x?-1:1)*13,4*k,water,mint);
    var size=sat(b.heal[i].n/(w.u.mhp*.17));
    stroke(g,x-13*rise,y,x+13*rise,y,5,4+5*k*size,wave,mint);
    flare(g,x,y-12*rise,k*(.65+size),white);
  }
  for(i=0;i<b.clean.length&&i<8;i++){
    w=seen(v,b.clean[i]);if(!w)continue;
    for(var s=-1;s<=1;s+=2){
      place(g,w.x*16+8+13*s*rise,w.y*16+9-16*rise,s*rise,.31*(1-q));
      leaf(g,true,true);g.restore();
    }
  }
  for(i=0;i<b.gauge.length&&i<8;i++){
    w=seen(v,b.gauge[i]);if(!w)continue;
    place(g,w.x*16+8,w.y*16+17-8*rise,0,k);
    poly(g,amber,[-8,1,0,-5,8,1,0,-1]);poly(g,sun,[-8,-1,0,-6,8,-1,0,-3]);g.restore();
  }
}
X.kind('lotusFold',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),b=a.beats[a.beats.length-1];
  if(!w||!b)return;
  var r=bank(v,w,a),small=M.compactCast(v),d=v.gclk-b.at,t=v.calmN?.78:v.gclk-a.at;
  var age=v.calmN?.17:d,fade=a.end?ramp((d-.35)/.41):0,show=out((t+.13)/.37);
  if(v.onScreen(w.x,w.y)&&fade<1){
    place(g,r.x,r.y+12*(1-show)-fade*5,0,r.z*show*(1-.2*fade));
    g.globalAlpha*=1-fade;
    if(a.big)river(g,a,t,age,small);
    else prayer(g,t,a.end,age,small);
    g.restore();
  }
  aid(g,v,r,b,d,small);
}});
M.solo.dukchun={floor:1,delay:.035,span:.93,
  scene:function(g,p){
    var a=p.lotus;if(!a||a.cut||a.source.gone||a.source.u.veil||a.source.u.dead||a.end)return;
    var k=sin(pi*sat((p.t-p.mark)/.48));
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*4,p.y+6,p.x+s*16,p.y-10,10*s,4*k,water,ice);
  },
  draw:function(g,p,t,v){
    var a=p.lotus,w=a&&a.end&&M.visibleCaster(v,a);if(!w)return;
    var r=bank(v,w,a),n=0;
    for(var i=0;i<a.party.length&&n<8;i++){
      var o=seen(v,a.party[i]),cover=o&&M.worn(v,o,'vow');if(!cover||cover.a!==a)continue;
      var sign=o.u.face<0?-1:1,q=sat(1.34*t-.04*n++),f=ramp(q/.76);
      var x=o.x*16+8+sign*5,y=o.y*16+4;
      if(q<.76){
        place(g,r.x+(x-r.x)*f,r.y+(y-r.y)*f-17*sin(pi*f),sign*(.43+2.7*(1-f)),.57-.28*f);
        leaf(g,true,false);g.restore();
      }else flare(g,x,y-4,sin(pi*(q-.76)/.24),sun);
    }
  }
};
})(DS);
