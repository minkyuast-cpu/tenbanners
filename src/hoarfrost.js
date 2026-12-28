// 얼음 창으로 눈밭을 갈라 땅에 박힌 날을 꺼낸다. 검병이 태어난 자리에만 새 창이 남는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sin=Math.sin,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#101630',iron='#233861',lapis='#235b99',blue='#339ad3',rim='#73e7ff',snow='#f4ffff',
    violet='#6854b2',lilac='#c8b9ff';
// 속이 비친 채 갈라진 날과 뒤로 굽은 갈고리. 반대쪽은 어두운 쇠로 무게를 잡는다.
function spear(g,b,small){
  g.fillStyle=ink;g.fillRect(-18,-2,40,4);g.fillStyle=lapis;g.fillRect(-17,-1,38,2);
  g.fillStyle=rim;g.fillRect(-16,-1,34,.8);
  poly(g,ink,[-21,0,-14,-4,-11,0,-14,4]);poly(g,blue,[-20,0,-14,-2,-14,1]);
  poly(g,ink,[11,-3,19,-4,25,-7,42,0,25,6,19,4,11,3,14,0]);
  poly(g,lapis,[14,-2,24,-5,40,0,24,5,19,2]);
  poly(g,rim,[14,-2,25,-6,40,0,23,0]);poly(g,snow,[18,-3,25,-6,39,-.2,25,-3]);
  poly(g,blue,[22,0,40,0,24,4,26,2]);poly(g,snow,[22,1,39,0,26,2]);
  poly(g,ink,[13,0,20,-3,27,0,20,3]);poly(g,b?lilac:rim,[16,0,20,-1.7,24,0,20,1.7]);
  if(b){
    for(var i=-1;i<=1;i+=2){
      poly(g,ink,[22,3*i,8,11*i,12,4*i,9,2*i,15,i]);
      poly(g,violet,[20,3*i,10,9*i,14,4*i,12,2*i]);
      poly(g,lilac,[22,3*i,9,10*i,14,5*i]);
    }
  }
  if(!small)for(var n=-1;n<=1;n++){
    g.fillStyle=ink;g.fillRect(8+3*n,-3,3,6);
    g.fillStyle=n?blue:snow;g.fillRect(8+3*n,-2,1.6,4);
  }
}
function arm(g,a,w,v,front,name,pose,step){
  var l=!v.calmN&&w.lunge,b=a.big,f=!v.calmN&&step?(step===1?1:-1):0;
  var hit=!v.calmN&&pose==='hit',t=l?sat(l.t/.64):0,k=sin(pi*t);
  if(!front){
    var tip=-11+f+3*k;
    poly(g,ink,[-2,-11,tip,-6+f,tip+3,-5+f,-12,hit?-5:1,-3,-3]);
    poly(g,b?violet:lapis,[-2,-10,tip+1,-6+f,-6,-6,-10,-1,-3,-5]);
    poly(g,b?lilac:rim,[-2,-10,tip,-6+f,-4,-7]);return;
  }
  var h=M.wrist(a,name,v.calmN?'':pose),theta=l?Math.atan2(l.dy,Math.abs(l.dx)):0;
  place(g,h.x,h.y,theta,1);
  if(k>.06){
    stroke(g,-4,-5,12+6*k,0,4,3,lapis,rim);
    if(b)stroke(g,-1,4,12+5*k,0,-2,2,violet,lilac);
  }
  place(g,3*k,0,hit?-1.45:l?-.86*(1-out(t*2))-.38*ramp((t-.6)/.4):-.81+f*.21,b?.315:.275);
  spear(g,b,true);g.restore();g.restore();
}
function read(c,ev,i){
  var a=c.hoar,v=c.V,e=ev[i],j,h;
  a.n++;a.tap=v.gclk;a.pts.length=0;
  // 여진이 이동 중에도 남으므로 첫 타가 정한 자리에 창이 꽂힌다.
  for(j=i+1;j<ev.length;j++){
    h=ev[j];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='spawn')M.issueSword(c,h,arm);
    if(h.t!=='hit'||h.by!==a.id||h.v<=0||h.series&&h.series!==c.qid||!e.ids||e.ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    a.hits++;a.pts.push(w.x*16+8,w.y*16+10);
  }
  if(e.t!=='beat')return;
  if(!e.last){c.sfx('iceBreak').shake(.16);return;}
  a.end=a.tap;
  c.sfx('curse').boom('iceBreak').light(c.ux,c.uy,49,rim,.74,.46)
    .shake(a.big?.41:.25).stop(a.big?.082:.05).flash(rim,.06);
}
[false,true].forEach(function(b){
  X.reg(D.wiUlt('nightking',b),{guest:'nightking',own:1,tier:b?5:4,
    motion:b?'얼음 절벽을 여섯 번 갈라 검병 셋에게 창 건네기':'눈보라를 두 번 갈라 검병 둘에게 얼음 창 건네기',
    cast:function(c){
      D.WI_FXH.con(c);
      var a=M.bindCast(c,'hoar',read,{big:b,issued:[],pts:[],n:0,hits:0,s:c.dx<-.01?-1:1,
        x:c.ux*16+8,y:c.uy*16+10,times:M.beatTimes(c.S)});
      c.dim(c.e.dur+.87).castPose(rim).sfx('freeze').light(c.ux,c.uy,30,rim,.54,c.S.beats[0]);
      if(!c.V.calmN)c.pose('rise',c.S.beats[0],b?5:3);
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('hoarBank',{a:a,dur:c.e.dur+1.28});
        c.fx('hoarHook',{a:a,dur:c.e.dur+.77});
      }
    },cancel:M.cancelCast
  });
});
// 바람이 지나가는 뒤쪽에만 눈을 켠다. 바닥에 금이 가고 양쪽 얼음 절벽이 기울어진다.
function cliff(g,i,k,b){
  var h=(i===1?38:i?28:21)*k,r=b?8:6;
  poly(g,ink,[-r,0,-r+1,-h*.54,-r-2,-h*.64,2,-h,r,-h*.42,r+2,-3,3,2]);
  poly(g,lapis,[-r+1,-1,-r+2,-h*.6,2,-h+2,4,-h*.58,0,0]);
  poly(g,blue,[-r,-h*.62,2,-h+1,0,-h*.6,-3,-h*.34]);
  poly(g,b?lilac:rim,[2,-h,r-1,-h*.45,3,-h*.2,2,-h*.56,-1,-h*.36]);
  poly(g,snow,[-r,-h*.63,2,-h,0,-h*.71,-2,-h*.72,-5,-h*.54]);
  poly(g,iron,[-r,-1,2,-h*.47,-1,-h*.19,r+1,-h*.34,r,-1]);
  poly(g,rim,[-r,-3,0,-h*.32,-2,-h*.16]);
}
X.kind('hoarBank',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.big,dt=v.gclk-a.at,d=a.end==null?-1:v.gclk-a.end,still=v.calmN,lean=M.compact(v);
  var k=still?1:out(dt/.45),pop=still?1:out(d/.21),n=lean?6:18;
  place(g,a.x,a.y,0,1);
  var alpha=g.globalAlpha*(1-ramp((d-.57)/.62));g.globalAlpha=alpha*.77*k;
  P.oval(g,0,2,b?64:51,b?31:25,ink);
  g.globalAlpha=alpha*.61*k;
  for(var j=0;j<n;j++){
    var x=((j*43+(still?0:dt*39))%151-75)*-a.s,y=(j*17)%53-28;
    stroke(g,x-17,y,x+14,y-4,4,j%3?6:12,iron,lapis);
    if(!lean&&Math.abs(x)>23&&j%3)stroke(g,x+5,y+3,x+19,y+2,1,.8,blue,snow);
  }
  // 검병이 나오기 직전, 눈보라 뒤에 가려졌던 눈빛이 한 쌍씩 드러난다.
  if(!lean){
    g.globalAlpha=alpha*ramp((dt-.13)/.46)*(1-ramp((d-.06)/.41));
    for(j=0;j<7;j++){
      x=(j-3)*18;y=-27+(j%3)*4;
      P.oval(g,x,y,6,2.4,ink);
      g.fillStyle=rim;g.fillRect(x-3.5,y-.8,2.2,1.6);g.fillRect(x+1.3,y-.8,2.2,1.6);
    }
  }
  g.globalAlpha=alpha;
  for(var s=-1;s<=1;s+=2){
    for(j=0;j<3;j++){
      var up=still?1:out((dt-.08*j)/.54)*(.36+sat(a.n/(b?6:2))*.64);
      var dx=28+j*9+pop*(3+j*3);
      place(g,s*dx,9-j*3,s*(.12+j*.15+pop*.37),b?1:.79);
      g.scale(s,1);cliff(g,j,up,b);g.restore();
      if(a.n)stroke(g,0,4,s*dx,11+j*3,6-j*6,1+pop*2,lapis,rim);
    }
  }
  g.restore();
}});
X.kind('hoarHook',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var dt=v.gclk-a.at,d=a.end==null?-1:v.gclk-a.end,still=v.calmN,b=a.big;
  var j=a.n,l=j?a.times[j-1]:0,r=a.times[j],k=r==null?1:sat((dt-l)/(r-l)),s=a.s*(j%2?-1:1);
  // 왼쪽에서 끝난 날은 같은 자리에서 되돌아간다. 마지막 타격 뒤에는 사라지는 동안 각도를 고정한다.
  var ang=still?-.62:-pi+.24+(pi-.48)*ramp(k),q=j?sat((v.gclk-a.tap)/.23):1;
  if(r==null){s=-s;ang=-.24;}
  if(d<.25){
    place(g,a.x,a.y-1,0,b?1.15:.98);g.scale(s,1);
    g.globalAlpha*=1-ramp(d/.24);
    if(!still&&k>.04&&!M.compact(v)){
      var from=ang-Math.min(1.55,ang+pi-.24);
      g.beginPath();g.arc(0,0,39,from,ang);g.arc(0,0,32,ang,from,true);
      g.closePath();g.fillStyle=blue;g.fill();
      g.beginPath();g.arc(0,0,39,from,ang);g.strokeStyle=snow;g.lineWidth=1.2;g.stroke();
    }
    g.rotate(ang);spear(g,b,false);g.restore();
  }
  if(q>=1)return;
  g.save();g.globalAlpha*=1-q;
  for(var i=0;i<a.pts.length;i+=2){
    var x=a.pts[i],y=a.pts[i+1];
    stroke(g,x-9*s,y-7,x+s*(10+7*q),y+3,4,5,blue,snow);
    if(b&&!M.compact(v))stroke(g,x+4,y-10,x-3,y+7,2,3,violet,lilac);
  }
  g.restore();
}});
// 마지막 타격에 부서진 얼음은 실제로 일어선 병사 수만큼만 날아간다.
M.solo.nightking={floor:0,delay:.02,span:.81,draw:function(g,p,t,v){
  var a=p.hoar;if(!a||a.cut||a.end==null)return;
  for(var i=0;i<a.issued.length;i++){
    var w=v.vu[a.issued[i].id],r=w&&M.worn(v,w);
    if(!r||r.a!==a)continue;
    var s=i-1,k=ramp((t-.05*i)/.84),q=sin(pi*k);
    var x=a.x+s*37,y=a.y-17;
    var cx=x+(w.x*16+10-x)*k,cy=y+(w.y*16+4-y)*k-q*(13+5*s);
    place(g,cx,v.skillPreview?Math.max(v.cam.y+38,cy):cy,-1.55+.42*s+(.74-.42*s)*k,.83-.54*k+.21*q);
    spear(g,a.big,false);g.restore();
  }
}};
})(DS);
