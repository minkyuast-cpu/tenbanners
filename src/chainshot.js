// 쇠갈고리의 위협과 화약 연기는 첫 박자에만. 실제 피해가 난 칸으로만 불꽃을 보낸다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var pi=Math.PI,cos=Math.cos,sin=Math.sin,stamp=P.stamps(true),box=P.rect;
var ink='#100f24',plank='#512432',oak='#a9512c',red='#c72437',gold='#ffbb37',cream='#fff1bb';
var blue='#245382',steel='#8ccfe3',sky='#eaffff',sea='#088f9a',foam='#64fff6',fire='#ff551b';
function ring(g,x,y,r,col,w){
  g.beginPath();g.arc(x,y,r,0,pi*2);g.strokeStyle=col;g.lineWidth=w;g.stroke();
}
function read(c,evs,i){
  var a=c.port,shot=a.shots[a.shots.length-1],ids=evs[i].ids||[];
  while(++i<evs.length){
    var e=evs[i];if(M.beatBoundary(e.t))break;
    var b=c.V.vu[e.id];if(!b||b.u.veil)continue;
    if(!shot&&e.t==='buff'&&e.s==='atk'&&e.p<0){
      (b.u.side===c.u.side?a.smoke:a.fear).push(e.id);
      M.claspLoss(c,b,evs,i,trace);
    }
    if(shot&&e.t==='hit'&&(!e.series||e.series===c.qid)&&e.by===c.u.id&&e.v>0&&e.type!=='reflect'&&ids.indexOf(e.id)>=0)
      shot.hits.push([b.x*16+8,b.y*16+12]);
  }
}
function fireGun(c,last){
  var a=c.port;
  a.shots.push({at:c.V.gclk,hits:[]});
  c.sfx(last&&a.big?'boom':'hf_gun');
  if(last){a.done=true;c.shake(a.big?.32:.17).stop(a.big?.055:.03);}
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('captainhook',big),{tier:big?5:4,guest:'captainhook',own:1,
    motion:big?'포문 네 곳이 차례로 열리고 닻이 내린다':'쇠갈고리를 걷고 권총 두 발 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(.39).castPose(gold).sfx('sword');
      var a=M.bindCast(c,'port',read,{big:big,side:c.u.side==='enemy'?-1:1,smoke:[],fear:[],shots:[],done:false});
      var dur=c.e.dur+.83;
      c.fx('gunport',{x:c.ux,y:c.uy,a:a,dur:dur});
      c.fx('saltflash',{x:c.ux,y:c.uy,a:a,dur:dur});
    },
    pulse:function(c){fireGun(c,false);},
    beat:function(c,i,last){
      if(i===0){c.port.warn=c.V.gclk;c.sfx('tellTick');}
      else fireGun(c,last);
    },
    cancel:M.cancelCast
  });
});
// 갈고리의 등과 날을 한 곡선에서 깎아 끝으로 갈수록 얇아지게 한다.
function hook(g){
  function edge(c,w){
    g.beginPath();g.moveTo(-16,9-w);g.lineTo(4,9-w);
    g.bezierCurveTo(19-w,9-w,21-w,-9+w,8,-13+w*.5);
    g.lineTo(10,-12+w);g.lineTo(-1,-14);g.lineTo(10,-19-w*.35);
    g.bezierCurveTo(31+w,-16,29+w,13+w,6,13+w);
    g.lineTo(-16,13+w);g.fillStyle=c;g.fill();
  }
  edge(ink,5);edge(blue,3);edge(steel,1);
  stroke(g,-14,8,17,4,6,3,sky,sky);
  stroke(g,24,1,11,-18,8,3,steel,sky);
  poly(g,ink,[-37,-1,-11,-1,-9,21,-36,20,-31,14,-35,8]);
  poly(g,red,[-33,1,-12,1,-11,18,-32,18,-29,13,-32,7]);
  box(g,-18,0,6,19,gold);box(g,-17,2,3,8,cream);
  poly(g,plank,[-29,12,-19,13,-19,17,-31,17]);
  ring(g,-24,6,2,gold,2);
}
function sweep(g,a,v,x,y,t){
  var still=v.calmN,back=ramp((t-(a.big?.43:.41))/.24);
  if(back===1)return;
  var w=v.W/v.k,h=v.H/v.k,k=Math.min(a.big?1.17:1,w/154,h/119);
  var l=v.cam.x,top=v.cam.y,b=dock(v,x,y);
  // 본편은 기술명 위를 긁고, 위아래에 나란히 띄운 도감은 칼끝이 화면 안에 남게 한다.
  var dy=Math.max(top+26*k,b.up?b.y-52*k:y-86*k);
  var q=still?.64:out((t-.07)/.36),cx=-29+65*q,cy=still?0:9*sin(q*pi);
  place(g,Math.max(l+71*k,Math.min(l+w-71*k,x)),dy,0,k);g.scale(a.side,1);
  g.globalAlpha*=1-back;
  if(!still&&q>0){
    stroke(g,-68,-5,cx+3,cy-5,21*q,9,plank,cream);
    stroke(g,-58,5,cx,cy+3,19*q,4,red,gold);
  }
  place(g,cx,cy-(still?0:back*13),still?0:.26-q*.57-.39*back,1);
  stamp(g,'hook',-38,-23,71,46,hook);
  if(!still&&q>.4&&!M.compact(v)){
    var d=sin(pi*ramp((t-.16)/.27));
    stroke(g,7,-17-10*d,7,-17+10*d,0,4*d,cream,sky);
    stroke(g,7-11*d,-17,7+11*d,-17,0,3*d,gold,cream);
  }
  g.restore();g.restore();
}
function flint(g){
  poly(g,ink,[-22,10,-14,0,-16,-7,20,-7,20,2,-4,3,-7,10,-17,14]);
  poly(g,oak,[-20,10,-13,-1,9,-1,7,2,-6,2,-10,9,-17,12]);
  poly(g,gold,[-20,8,-16,13,-19,14,-22,10]);
  box(g,-14,-6,34,5,blue);box(g,-11,-6,29,1,sky);box(g,16,-7,4,7,gold);
  for(var j=0;j<2;j++)box(g,1+7*j,-6,2,5,gold);
  ring(g,-4,4,3,ink,2.5);ring(g,-4,4,3,gold,1);
  box(g,-17,-10,4,8,ink);box(g,-19,-11,7,4,gold);
  box(g,-7,-5,5,5,gold);box(g,-6,-4,3,3,cream);
}
// 네 포문을 옆에서 본다. 붉은 덮개가 접힌 뒤 포신이 앞으로 나오고 불을 뿜는 한 문만 밀린다.
function hull(g){
  poly(g,ink,[-69,-24,-47,-21,-42,-15,42,-15,70,-24,55,1,37,16,-37,16,-58,5]);
  poly(g,oak,[-65,-21,-48,-19,-44,-13,42,-13,65,-20,53,0,36,13,-37,13,-56,4]);
  poly(g,plank,[-57,-5,56,-5,42,8,-43,8]);
  poly(g,gold,[-67,-23,-46,-20,-43,-15,42,-15,68,-23,65,-19,44,-12,-45,-12,-49,-17,-65,-19]);
  box(g,-44,-15,87,1,cream);box(g,-42,7,85,3,gold);
  for(var i=0;i<4;i++){
    var x=i*20-30;
    box(g,x-9,-11,18,18,ink);box(g,x-8,-10,16,16,plank);
  }
  for(i=0;i<3;i++)box(g,-60+i*5,-15+i,3,5,cream);
  stroke(g,44,3,62,-14,6,4,red,gold);
}
// 뱃머리의 악어가 일제 사격을 따라 입을 벌리고 마지막 한 발에 이빨을 맞문다.
function jaw(g,top){
  var green='#286257',light='#70ba87';
  poly(g,ink,[-3,4,0,-8,4,-11,10,-8,21,-7,27,-9,30,-6,29,2,6,3]);
  poly(g,green,[-1,3,1,-7,5,-9,9,-6,22,-5,26,-7,28,-5,28,0,6,1]);
  poly(g,light,[0,-3,4,-9,11,-6,21,-5,26,-7,28,-4,7,-4]);
  if(top){
    oval(g,6,-5,3.5,3.5,ink);oval(g,6,-5,2.2,2.3,gold);box(g,6,-7,1,4,ink);
    box(g,25,-6,2,2,ink);
  }
  for(var j=0;j<4;j++){
    var x=(top?8:11)+5*j;
    poly(g,cream,[x,0,x+4,0,x+2,5]);
  }
}
function gun(g,fired){
  poly(g,ink,[-8,8,-8,0,8,0,8,8]);box(g,-6,1,11,6,blue);box(g,-5,1,2,6,steel);
  oval(g,0,0,9,8,ink);oval(g,0,0,8,7,fired?steel:gold);
  oval(g,0,1,6,5.4,ink);stroke(g,-5,-3,5,-3,-4,2,cream,sky);
  oval(g,0,2,3,2,fired?blue:fire);
}
function spray(g){
  poly(g,blue,[-26,-2,0,0,6,-7,6,-1,20,-11,16,-3,27,-3,14,4,-15,6]);
  poly(g,sea,[-26,-2,1,-1,4,-6,5,0,21,-12,16,-2,26,-4,11,2,-12,4]);
  poly(g,sky,[-26,-2,6,-1,21,-12,11,-2,21,-3,9,0,-10,1]);
}
function wave(g,k){
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);g.translate(29+7*k,12);g.scale(1,1+.52*k);
    stamp(g,'wave',-27,-13,55,20,spray);g.restore();
  }
  stroke(g,-42,13,43,13,6,6,sea,foam);
}
function smoke(g){
  oval(g,0,0,10,6,blue);oval(g,0,-4,6,5,steel);
  oval(g,-6,-1,4,4,sky);oval(g,6,0,5,5,steel);
  stroke(g,-4,-7,5,-6,-3,2,sky,sky);
}
function mark(g){
  poly(g,ink,[-7,-4,0,-2,7,-4,7,0,0,6,-7,0]);
  poly(g,red,[-6,-3,0,-1,6,-3,6,-1,0,4,-6,-1]);
  stroke(g,-5,-2,4,-2,5,2,gold,cream);
}
// 손목의 갈고리와 화약 연기는 약해진 공격을 가리킨다. 약화가 끝나거나 교체되면 함께 걷는다.
function trace(g,a,b,v,front,name,pose){
  if(a.cut||v.sim.result)return;
  var h=M.wrist(b.smudge,name,pose),attack=!v.calmN&&pose==='atk';
  g.translate(h.x,h.y);
  if(a.fear.indexOf(b.u.id)>=0){
    g.rotate(attack?.4:0);g.scale(.13,.13);
    stamp(g,'hook',-38,-23,71,46,hook);
  }else{
    g.translate(attack?-3:0,attack?-2:0);g.scale(.37,.37);
    stamp(g,'smoke',-12,-10,24,18,smoke);
  }
}
// 아래쪽의 빈자리를 먼저 쓴다. 화면 끝의 시전자만 그 반대에 배를 띄운다.
function dock(v,x,y){
  var l=v.cam.x,t=v.cam.y,w=v.W/v.k,h=v.H/v.k,k=Math.min(1.08,w/155,h/129);
  var up=t+h-y<50*k,py=y+(up?-54:51)*k;
  return {x:Math.max(l+72*k,Math.min(l+w-72*k,x)),y:Math.max(t+26*k,Math.min(t+h-19*k,py)),k:k,up:up};
}
function flash(g){
  poly(g,red,[-12,1,-6,-3,-8,-14,-3,-10,0,-22,4,-8,10,-13,7,-2,14,2,4,4,0,8,-4,4]);
  poly(g,fire,[-9,0,-5,-2,-7,-9,-2,-6,0,-18,3,-5,9,-9,6,-2,11,0,3,2,0,6,-3,1]);
  poly(g,cream,[-6,0,-2,-2,0,-13,2,-2,6,0,0,3]);
}
function blaze(g,x,y,size,angle){
  if(size<.03)return;
  place(g,x,y,angle,size);stamp(g,'flash',-13,-23,28,32,flash);g.restore();
}
function guns(g,a,v,x,y){
  var b=dock(v,x,y),still=v.calmN,small=M.compact(v),n=a.shots.length,shot=n&&a.shots[n-1];
  var t=v.gclk-a.at,d=n?v.gclk-shot.at:0,fade=a.done?ramp((d-.21)/.43):0;
  var kick=!still&&n?(1-ramp(d/(a.big?.18:.28)))*(a.done?1:.77):0;
  var rise=still?1:out((t-.06)/(a.big?.23:.41)),mx,my,angle=b.up?pi:0;
  if(fade===1||!rise)return;
  place(g,b.x,b.y,0,b.k);g.scale(a.side,1);g.globalAlpha*=(1-fade)*rise;
  if(a.big){
    var roll=still?0:.024*sin(9*t)+.065*kick*(n<3?-1:1),heave=11*(1-rise)+kick*3+fade*8;
    g.save();g.transform(1,roll,0,1,0,heave);
    stamp(g,'hull',-70,-25,142,43,hull);
    for(var i=0;i<4;i++){
      var px=i*20-30,fired=!!a.shots[i],open=still||fired?1:ramp((t-.06-i*.14)/.2);
      var r=i===n-1?kick:0,py=1-(b.up?-1:1)*(8*open-7*r);
      place(g,px,py,b.up?pi:0,(i===3?1.16:1)*(.66+.34*open-.35*r));
      stamp(g,fired?'cold':'gun',-10,-9,20,18,gun,fired);g.restore();
      var h=17*(1-open);
      box(g,px-8,-11,16,h,red);box(g,px-6,-11,2,h,fire);box(g,px-8,-11+h,16,1,gold);
      if(i===n-1){mx=px;my=py+roll*px+heave;}
    }
    var gape=still||a.done?0:out((t-.23)/.45);
    place(g,43,-18,-.06-.38*gape,1);
    stamp(g,'snout',-4,-12,35,19,jaw,true);g.restore();
    place(g,43,-14,-.06,1);g.scale(1,-.69);
    stamp(g,'jaw',-4,-12,35,19,jaw,false);g.restore();
    g.restore();wave(g,kick);
  }else{
    var turn=b.up?.49+.36*kick:-.53-.32*kick+.6*(1-rise),scale=1.26;
    var ox=-42-5*kick-5*(1-rise),oy=(b.up?5:-10)+6*(1-rise)+fade*5;
    place(g,ox,oy,turn,scale);stamp(g,'flint',-23,-12,45,27,flint);
    for(i=0;i<n;i++)box(g,1+i*7,-6,2,5,steel);
    g.restore();
    mx=ox+scale*(20*cos(turn)+3*sin(turn));my=oy+scale*(20*sin(turn)-3*cos(turn));
    angle=turn+pi/2;
  }
  if(n&&!still&&d<.34){
    var puff=out(d/.34);
    if(!small){
      place(g,mx+12*puff*sin(angle),my-13*puff*cos(angle)-4*puff,0,.42+puff);
      g.globalAlpha*=1-ramp(d/.34);stamp(g,'smoke',-12,-10,24,18,smoke);g.restore();
    }
    blaze(g,mx,my,(a.done?1.36:.89)*(1-ramp(d/.19)),angle);
  }
  g.restore();
  if(!n||d>=.23)return;
  var k=still?.37:ramp(d/.23);
  for(i=0;i<shot.hits.length;i++){
    var hit=shot.hits[i],dx=b.x+a.side*mx*b.k-hit[0],dy=b.y+my*b.k-hit[1];
    if(!still&&i<(small?1:12))
      stroke(g,hit[0]+dx*(1-k),hit[1]+dy*(1-k),hit[0],hit[1],(i%2?1:-1)*4*(1-k),(a.done?5:3)*(1-k),fire,cream);
    blaze(g,hit[0],hit[1],(a.done?.89:.61)*(1-k),0);
  }
}
X.kind('gunport',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  sweep(g,a,v,x,y,v.gclk-a.at);
}});
X.kind('saltflash',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  guns(g,a,v,x,y);
  var t=a.warn==null?-1:v.gclk-a.warn;
  if(t<0||t>=.64)return;
  for(var j=0;j<2;j++){
    var ids=j?a.smoke:a.fear;
    for(var i=0;i<ids.length;i++){
      var b=v.vu[ids[i]];
      if(!b||!b.smudge||b.smudge.a!==a||!M.worn(v,b,'smudge'))continue;
      place(g,b.x*16+8,b.y*16+14,0,j?.8:1);
      g.globalAlpha*=1-ramp((t-.32)/.32);
      if(j)stamp(g,'smoke',-12,-10,24,18,smoke);
      else stamp(g,'fear',-8,-5,16,12,mark);
      g.restore();
    }
  }
}});
// 포신을 거두자 뱃전의 닻이 떨어진다. 물에 닿은 뒤에만 양옆으로 물살이 갈린다.
M.solo.captainhook={floor:1,delay:.28,span:.89,
  scene:function(g,p){
    if(!p.port||p.port.cut||p.port.warn!=null)return;
    stroke(g,p.x-10,p.y+9,p.x+10,p.y+9,5,3,ink,gold);
  },
  draw:function(g,p,t,v){
    var a=p.port;if(!a||!a.done||a.cut||v.sim.result)return;
    var b=dock(v,p.x,p.y),fall=ramp(t/.52),splash=out((t-.46)/.54);
    place(g,b.x,b.y,0,b.k);
    place(g,0,-9+15*fall+8*splash,-.47*a.side*(1-fall),1.14);
    box(g,-2,-21,4,25,ink);box(g,-1,-19,2,22,gold);
    ring(g,0,-20,4,ink,5);ring(g,0,-20,4,cream,2);
    box(g,-12,-12,24,4,ink);box(g,-11,-12,22,2,gold);
    stroke(g,-18,-5,18,-5,23,9,ink,steel);
    for(var j=-1;j<=1;j+=2)poly(g,blue,[j*18,-8,j*20,1,j*12,-2]);
    g.restore();
    if(splash>0)wave(g,sin(pi*splash)*2);
    g.restore();
  }
};
})(DS);
