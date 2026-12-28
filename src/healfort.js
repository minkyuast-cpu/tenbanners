// 상처가 난 곳을 찾는 성루. 접어 둔 유리 덮개가 회복에 맞춰 열리고 받은 이의 어깨에 남는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,sin=Math.sin,pi=Math.PI;
var ink='#101933',iron='#19405b',tile='#19747e',patina='#4ccbb0',glass='#14a777',
    lime='#89ff99',mint='#cbffcd',sun='#fff28a',copper='#b25936',clay='#ec9d4d',white='#fffef0';
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function watch(c,ev,i){
  var a=c.healfort,v=c.V;
  M.careBeat(c,ev,i,cover);
  if(!M.visibleCaster(v,a))return;
  if(a.end)c.boom(a.big?'holy':'shieldUp').shake(a.big?.28:.17);
  else c.sfx(a.beats.length===1?'shieldUp':'heal');
  if(!v.calmN)c.light(c.v.x,c.v.y-.8,a.end?61:32,a.end?mint:lime,a.end?.68:.31,.36);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('byunggu',big),{guest:'byunggu',tier:big?5:4,own:1,
    motion:big?'성문의 빗장을 풀어 어깨에 유리 갑옷 두르기':'성문을 열어 두 번 비추기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?1.65:.97).castPose(patina);
      var a=M.bindCast(c,'healfort',watch,{big:big,beats:[],party:[],source:c.v,s:c.u.face<0?-1:1});
      c.fx('healfort',{a:a,dur:c.e.dur+.84});
    },cancel:M.cancelCast
  });
});
// 맞는 순간 어깨 앞에서 덮개가 닫힌다. 남은 세기에 따라 안쪽부터 유리 조각이 빠진다.
function cover(g,a,w,v,front,name,pose,step){
  var r=w.vow,k=sat(r.shd.p/r.full),calm=v.calmN,h=M.wrist(r,name,calm?'':pose);
  var run=calm||w.t>=1?0:sin(w.t*pi)*(step===2?-1:1);
  var swing=calm||!w.lunge?0:sin(pi*w.lunge.t);
  var hit=calm||r.block==null?0:1-ramp((v.gclk-r.block-.045)/.29);
  var open=.27+.5*swing+.24*run-.31*hit;
  place(g,3.6+.44*h.x+1.2*swing-hit,-4.7+.24*h.y+.68*run,.16*h.angle+.1*run-.25*swing,.68+.23*hit);
  var n=a.big?3:2;
  for(var i=n-1;i>=0;i--){
    var f=sat(k*n-i);
    place(g,1.5*i,3*i,-.4+open*i,1);
    poly(g,ink,[-5,0,-2,-4,3,-4,8,1,8,6,3,4,-3,4]);
    poly(g,iron,[-4,0,-1,-3,3,-3,7,1,7,4,2,3,-2,3]);
    if(f>0){
      poly(g,glass,[-2,0,0,-2,3,-2,6,1,6,3,3,2,-2,2]);
      poly(g,f>.66?lime:patina,[-3,0,0,-3,3,-3,6,0,2,-1,0,-1]);
      rect(g,0,-1,4*f,2,mint);
    }
    if(!i){rect(g,-2,-2,3,3,clay);rect(g,-1,-2,2,2,white);}
    g.restore();
  }
  if(hit)stroke(g,6,-8,6,11,12,7*hit,lime,white);
  g.restore();
}
// 기와 모서리와 여닫는 청동 빗장. 뒤쪽 접힌 창이 먼저 열려야 앞쪽 창에 가리지 않는다.
function eaves(g,w,y){
  poly(g,ink,[-w-3,y+2,-w-4,y-4,-w,y-2,-6,y-8,0,y-12,6,y-8,w,y-2,w+4,y-4,w+3,y+2,w-2,y+5,-w+2,y+5]);
  poly(g,tile,[-w-1,y+1,-5,y-7,0,y-10,6,y-6,w,y+1]);
  poly(g,iron,[1,y-9,7,y-5,w,y+1,4,y+1]);
  poly(g,patina,[-w+1,y,-5,y-7,0,y-10,-2,y-6,-9,y-1]);
  rect(g,-w,y+1,w*2,2,copper);rect(g,-w,y,w,2,clay);
  rect(g,-w-2,y-1,4,2,sun);rect(g,w-2,y-1,4,2,clay);
}
function shutter(g,rise,lit){
  poly(g,ink,[0,-7,8,-10,11,-14,14,-14,14,8,8,13,0,9]);
  poly(g,iron,[1,-6,9,-9,12,-11,12,7,8,11,1,8]);
  poly(g,lit?glass:tile,[2,-5,10,-8,10,6,7,9,2,7]);
  poly(g,lit?lime:patina,[2,-5,10,-8,10,-4,5,0,2,0]);
  rect(g,4,1,5,3,lit?mint:patina);rect(g,1,6,3,2,clay);
  if(lit)rect(g,9,-8,2,3+9*rise,white);
}
function tower(g,a,t,d,small){
  var n=a.beats.length,big=a.big,u=out(t/.34),beam=sin(pi*sat((d+.03)/.38)),end=a.end?out(d/.25):0;
  var light=1.5+4*beam+4*end;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var count=big?2:1;
    // 접이문이 성루에서 떨어져 보이지 않게 축과 두 가로장을 문짝보다 먼저 깐다.
    var arm=10*out((t-.08)/.51)+(big?10*ramp((t-.45)/.39):0);
    for(var bar=-1;bar<=1;bar+=2){
      var yy=bar*5;
      rect(g,7,yy-1,arm+4,4,ink);rect(g,7,yy,arm+4,2,copper);
      rect(g,9,yy,arm+1,1,clay);
    }
    for(var j=count-1;j>=0;j--){
      var k=ramp((t-.08-j*.37)/.39),rise=k*(1+end*.3);
      place(g,7+(j+1)*9*rise,(1-k)*5+2*j,-.85*(1-k)+j*.12,1);
      shutter(g,rise,n>1+j*2);
      g.restore();
    }
    if(!small&&beam>.01)stroke(g,8,0,16+(big?44:25)*u,3-9*end,-5,light,mint,white);
    g.restore();
  }
  poly(g,ink,[-9,-12,9,-12,9,9,13,20,13,24,-13,24,-13,20,-9,9]);
  poly(g,tile,[-7,0,7,0,7,9,11,20,-11,20,-7,9]);
  poly(g,iron,[1,0,7,0,7,9,11,20,2,20]);
  rect(g,-7,-10,14,20,glass);rect(g,-6,-9,3,17,patina);
  rect(g,-10,9,20,3,copper);rect(g,-10,9,14,2,clay);
  rect(g,-11,20,22,2,clay);rect(g,-10,20,7,1,sun);
  eaves(g,11,-11);
  rect(g,-2,-26,4,5,ink);rect(g,-1,-26,2,4,sun);
  for(var post=-1;post<=1;post+=2){
    rect(g,post*9-1,-8,3,17,ink);
    rect(g,post*9-1,-7,2,15,tile);
    rect(g,post*9-1,4,3,2,clay);rect(g,post*9-1,-6,3,2,sun);
  }
  // 2회와 5회의 진행을 성루 아래 실제로 켜진 창으로 읽는다.
  var windows=big?5:2;
  for(var i=0;i<windows;i++){
    var x=(i-(windows-1)*.5)*(big?3:6);
    rect(g,x-1,14,2,4,i<n?sun:ink);
  }
  var w=6+u*6+beam*3+end*6,h=11+beam*2+end*5;
  rect(g,-w,-3,w*2,6,lime);rect(g,-3,-h,6,2*h,lime);
  rect(g,1-w,-1.5,2*w-2,3,white);rect(g,-1.5,2-h,3,2*h-4,white);
}
function perch(w,v,a){
  var x=w.x*16+8,y=w.y*16+8,h=y-v.cam.y,H=v.H/v.k,W=v.W/v.k;
  var below=h<49&&H-h>h,z=Math.min(a.big?1.19:1,W/93,Math.max(.35,((below?H-h:h)-14)/55));
  var pad=z*(a.big?44:30);
  return {x:Math.max(v.cam.x+pad,Math.min(v.cam.x+W-pad,x+a.s*(a.big?41:30))),y:y+(below?1:-1)*(12+28*z),z:z};
}
function seen(v,id){
  var o=v.vu[id];
  if(o&&!o.gone&&!o.u.dead&&!o.u.veil&&v.onScreen(o.x,o.y))return o;
}
function tend(g,v,r,b,d,small){
  if(d>=.42)return;
  var t=v.calmN?.55:sat(d/.42),q=out(t),l=sin(pi*t),i,w;
  for(i=0;i<b.heal.length&&i<(small?4:9);i++){
    w=seen(v,b.heal[i].id);if(!w)continue;
    var x=w.x*16+8,y=w.y*16+13,k=sat(b.heal[i].n/(w.u.mhp*.23));
    if(!small)stroke(g,r.x,r.y,x,y,12,3*l,glass,mint);
    stroke(g,x-12*q,y,x+12*q,y,6,l*(3+4*k),lime,white);
  }
  for(i=0;i<b.clean.length&&i<8;i++){
    w=seen(v,b.clean[i]);if(!w)continue;
    for(var s=-1;s<=1;s+=2)rect(g,w.x*16+8+s*14*q,w.y*16+9-10*q,4*(1-t),5*(1-t),'#bc80dd');
  }
  for(i=0;i<b.gauge.length&&i<8;i++){
    w=seen(v,b.gauge[i]);if(!w)continue;
    var xx=w.x*16+8,yy=w.y*16+19-8*q;
    stroke(g,xx-7,yy,xx+7,yy,-7,4*l,clay,sun);
  }
}
X.kind('healfort',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),b=a.beats[a.beats.length-1];
  if(!w||!b)return;
  var t=v.calmN?1:v.gclk-a.at,d=v.gclk-b.at,u=v.calmN?.19:d;
  var r=perch(w,v,a),small=M.compactCast(v),z=out((t+.09)/.33),fade=a.end?ramp((d-.34)/.42):0;
  if(v.onScreen(w.x,w.y)&&fade<1){
    place(g,r.x,r.y+(1-z)*23+fade*9,0,r.z*z*(1-.25*fade));
    g.globalAlpha*=1-fade;tower(g,a,t,u,small);g.restore();
  }
  tend(g,v,r,b,d,small);
}});
M.solo.byunggu={floor:1,delay:.05,span:.91,
  scene:function(g,p){
    var a=p.healfort;if(!a||a.cut||a.end||a.source.u.dead||a.source.gone||a.source.u.veil)return;
    var q=sat((p.t-p.mark)/.7),w=sin(q*pi);
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*18,p.y+3,p.x+s*3,p.y-8*q,s*7,3*w,glass,mint);
  },
  draw:function(g,p,t,v){
    var a=p.healfort,w=a&&a.end&&M.visibleCaster(v,a);if(!w)return;
    var r=perch(w,v,a),n=0;
    for(var i=0;i<a.party.length&&n<8;i++){
      var o=seen(v,a.party[i]),ward=o&&M.worn(v,o,'vow');if(!ward||ward.a!==a)continue;
      var q=sat(t*1.28-n++*.035),d=ramp(q/.72),s=o.u.face<0?-1:1;
      var tx=o.x*16+8+s*5,ty=o.y*16+2,xx=r.x+(tx-r.x)*d,yy=r.y+(ty-r.y)*d-22*sin(pi*d);
      if(q<.72){
        place(g,xx,yy,(1-d)*s*2,.47-.19*d);shutter(g,d,true);g.restore();
      }else{
        var k=sin(pi*(q-.72)/.28);
        stroke(g,tx-11*k,ty+6,tx+11*k,ty+6,-18,5*k,lime,white);
      }
    }
  }
};
})(DS);
