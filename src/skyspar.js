// 쌍날개 활공기. 하강할 때 펼쳤던 금속 깃판은 충돌 뒤 접혀 동료의 팔을 감싼다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sin=Math.sin,pi=Math.PI,out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat;
var ink='#100e29',dark='#1d3169',blue='#215aec',sky='#1bc3ff',ice='#a8fbff',white='#fffeef',
    plum='#522795',violet='#ae71ff',silver='#91acd1',fire='#ff5b22',gold='#ffbf46';
function read(c,ev,i){
  var v=c.V,a=c.skySpar,e=ev[i],b={at:v.gclk,hits:[]};
  a.beats.push(b);
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type==='phys'&&!w.u.veil&&e.ids&&e.ids.indexOf(h.id)>=0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(e.last&&h.t==='buff'&&h.s==='shd'&&h.p>0&&w.u.side===c.u.side&&M.lastBuff(ev,i)&&M.ward(c,w,h,clasp))
      a.allies.push(h.id);
  }
  if(e.last){
    a.end=b;
    // 여진 사이에 이동할 수 있다. 마지막에 날개가 돌아갈 자리는 지금의 위치를 기준으로 삼는다.
    a.px=c.u.x*16+8;a.py=c.u.y*16+8;
    if(a.allies.length)c.sfx('shieldUp');
  }
  if(!b.hits.length)return;
  if(e.last){
    c.boom('meteorHit').shake(a.big?.42:.28).stop(a.big?.06:.04);
    if(!c.calm)c.light(c.cx,c.cy,39,ice,.67,.28);
  }else c.sfx('wind').shake(.14);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sam',big),{tier:big?5:4,guest:'sam',own:1,
    motion:big?'세 번 내리꽂고 강철 날개를 나누기':'급강하 뒤 날개 접어 동료 감싸기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.25).castPose(ice).sfx('leap');
      if(!c.calm)c.pose('rise',.2,6);
      var times=M.beatTimes(c.S);
      for(var i=0;i<times.length;i++)times[i]+=c.e.fall||0;
      var a=M.bindCast(c,'skySpar',read,{big:big,times:times,beats:[],allies:[],s:c.dx<0?-1:1,
        x:c.cx*16+8,y:c.cy*16+8,px:c.ux*16+8,py:c.uy*16+8});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('sparDive',{a:a,dur:c.e.dur+1.11});
        c.fx('sparEcho',{a:a,dur:c.e.dur+.7});
        c.at(times[0]*.4,function(){if(!a.cut&&!a.end)c.sfx('fallWhistle');});
      }
    },cancel:M.cancelCast
  });
});
function glint(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,white,[0,-1,.18,-.18,1,0,.18,.18,0,1,-.18,.18,-1,0,-.18,-.18]);g.restore();
}
// 관절 끝의 동력축. 뜨거운 심지와 찬 바깥 고리를 나눠 그린다.
function rotor(g,big,hot){
  poly(g,ink,[-10,-4,-4,-9,5,-9,11,-3,11,3,5,9,-4,9,-10,4]);
  poly(g,big?violet:sky,[-8,-3,-3,-7,4,-7,9,-2,9,2,4,7,-3,7,-8,3]);
  poly(g,dark,[-6,-2,-3,-6,3,-6,7,-2,7,2,3,6,-3,6,-6,2]);
  poly(g,fire,[-5,0,0,-5,6,0,0,5]);
  poly(g,hot?white:gold,[-4,0,0,-3,5,0,0,3]);
}
// 앞전은 한 몸으로 움직이고 뒷전의 깃판은 축마다 따로 접힌다. 접은 판의 끝은 둥근 방벽이 된다.
function rig(g,big,fold,power,small){
  var n=small?3:5;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    for(var i=n-1;i>=0;i--){
      var k=i/(n-1),len=52-21*k,dy=2+3*k;
      place(g,-k*6,dy,1.68+k*.91-fold*(.57+1.47*k),1);
      g.scale(1-.28*fold,small?1.44:1);
      poly(g,ink,[0,-5,len*.76,-6,len+3,-1,len-7,6,12,5,0,2]);
      poly(g,big?plum:dark,[3,-3,len*.76,-4,len,-1,len-8,4,12,3]);
      poly(g,i%2?silver:ice,[4,-3,len*.76,-4,len,-1,len-12,-1]);
      poly(g,big?violet:blue,[5,0,len-5,0,len-8,3,12,3]);
      poly(g,white,[len-12,-4,len-4,-2,len-8,-1,len-16,-1]);
      if(!small){
        poly(g,power>.45?ice:sky,[10,-1,len-10,-1,len-14,1,12,1]);
        poly(g,gold,[len-18,0,len-14,0,len-18,3,len-22,3]);
      }
      g.restore();
    }
    place(g,2,0,1.71-.58*fold,1-.26*fold);
    poly(g,ink,[0,-6,18,-9,35,-7,49,0,18,1,0,5]);
    poly(g,silver,[0,-4,18,-7,35,-5,45,-1,16,-1,0,3]);
    poly(g,white,[0,-4,18,-7,35,-5,17,-4]);
    poly(g,big?gold:blue,[5,-1,20,-5,32,-4,19,-2]);
    if(!small)glint(g,33,-5,2+5*power);
    g.restore();g.restore();
  }
  if(!fold){
    stroke(g,-5,0,-34-power*18,0,0,9,big?plum:blue,ice);
    stroke(g,-5,0,-24-power*11,0,0,5,sky,white);
  }
  rotor(g,big,power>.58);
}
X.kind('sparDive',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.beats.length,fin=a.end,small=M.compact(v),still=v.calmN,s=a.s;
  var scale=small?.57:a.big?1.08:.9,at=v.gclk-a.at,tip=a.big?violet:sky;
  if(!fin){
    var t0=n?a.times[n-1]:0,r=still?.66:sat((at-t0)/(a.times[n]-t0));
    var turn=n===1?-s:s,dist=n?33:Math.min(68,Math.max(21,Math.abs(a.x-a.px)));
    var rise=n?sin(pi*r):1-r*r,dx=-turn*dist*rise,dy=-(n?31:36)*rise;
    var angle=n?1.03+(1-r)*.94:.75+r*.23;
    place(g,a.x+dx,a.y+dy-4,0,scale*(1-(n?.24:.4)*rise));g.scale(turn,1);g.rotate(angle);
    if(!small&&r>.32)for(var j=-1;j<=1;j+=2)
      stroke(g,-80,j*26,-5,j*18,-7*j,4,tip,ice);
    rig(g,a.big,0,r,small);g.restore();return;
  }
  var d=v.gclk-fin.at;if(d>1.06)return;
  var q=still?1:ramp((d-.05)/.41),fold=still?1:ramp((d-.14)/.37);
  var x=a.x+(a.px+s*16-a.x)*q,y=a.y-4+(a.py-a.y)*q-23*sin(q*pi);
  place(g,x,y,0,scale);g.scale(s,1);g.rotate((1-q)*1.12);
  g.globalAlpha*=1-ramp((d-.68)/.37);
  if(fold>.32){
    g.save();g.globalAlpha*=.56*fold;
    stroke(g,8,-37,8,37,-37,7,blue,ice);
    stroke(g,12,-30,12,30,-22,3,tip,white);g.restore();
  }
  rig(g,a.big,fold,1-ramp(d/.7),small);
  g.restore();
}});
X.kind('sparEcho',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.beats[a.beats.length-1];if(!b||!b.hits.length||a.cut)return;
  var d=v.gclk-b.at,small=M.compact(v),k=v.calmN?.53:out(d/.43);
  if(d>.46)return;
  place(g,a.x,a.y+4,0,.45+.64*k);g.globalAlpha*=1-ramp(d/.46);
  g.beginPath();g.ellipse(0,0,37,20,0,0,pi*2);g.lineWidth=3.5;g.strokeStyle=blue;g.stroke();
  g.lineWidth=1.5;g.strokeStyle=ice;g.stroke();g.restore();
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],r=Math.atan2(h.y-a.y-5,h.x-a.x);
    place(g,h.x,h.y,r,small?.53:.87);g.globalAlpha*=1-ramp(d/.32);
    stroke(g,-4,0,8+14*k,0,1,6,fire,gold);
    if(!small)stroke(g,1,0,8+6*k,-12,-3,4,sky,white);
    glint(g,2,0,7*(1-k));g.restore();
  }
}});
// 실제 보호막이 줄어든 동료는 바깥 깃부터 빠진다. 한쪽은 추진기, 다른 쪽은 손목에 고정한다.
function clasp(g,a,w,v){
  var r=w.vow,still=v.calmN,k=sat(r.shd.p/r.full),small=M.compact(v),big=a.big;
  var b=still||r.block==null?0:1-ramp((v.gclk-r.block-.04)/.29);
  var step=!still&&w.t<1?sin(pi*w.t):0,l=!still&&w.lunge,h=l?sin(pi*l.t):0;
  var turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var n=k>.65?3:k>.24?2:1,tint=big?violet:sky;
  place(g,0,-6,0,w.u.id===a.id?1.1:.87);
  for(var i=0;i<n;i++){
    place(g,-5,2-i*1.6,.17+.33*i-.39*step+.32*h,.82+k*.21);
    poly(g,ink,[1,-2,-5,-4,-11,-4,-8,1,1,2]);
    poly(g,i%2?tint:silver,[0,-1,-5,-3,-10,-3,-7,0,-1,1]);
    poly(g,white,[-2,-1,-9,-3,-7,-3,-4,-2]);g.restore();
  }
  if(step||h)stroke(g,-6,1,-16-6*step-4*h,1,1,4,tint,ice);
  g.rotate(turn);
  if(h)stroke(g,4,2,22+h*4,0,-3,5,blue,ice);
  place(g,7+10*h+2*b,-1+2*step,.18*step,.84+.17*k+.32*b);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);g.rotate(-.41*h+.31*b);
    poly(g,ink,[-3,0,-4,-4,-1,-7,4,-2,4,0]);
    poly(g,big?gold:ice,[-2,0,-3,-4,-1,-6,3,-2,3,0]);
    poly(g,big?plum:blue,[-2,-2,-1,-5,2,-2]);g.restore();
  }
  place(g,0,0,0,.37);rotor(g,big,b||h);g.restore();
  if(!small&&h)glint(g,4,0,5*h);
  if(b)stroke(g,0,-10,0,11,-15,4,tint,white);
  g.restore();g.restore();
}
M.solo.sam={floor:0,delay:.32,span:.92,
  scene:function(g,p){
    var a=p.skySpar;if(!a||a.cut||a.end)return;
    stroke(g,a.x-23,a.y+4,a.x+25,a.y+4,15,2,blue,ice);
  },
  draw:function(g,p,t,v){
    var a=p.skySpar;if(!a||a.cut||!a.end)return;
    var small=M.compact(v);
    for(var i=0;i<a.allies.length;i++){
      var w=v.vu[a.allies[i]],r=w&&M.worn(v,w,'vow');
      if(!r||r.a!==a)continue;
      var x=a.px+25*a.s,y=a.py-5,tx=w.x*16+8,ty=w.y*16+4;
      var q=ramp((t-(i%4)*.05)/.52),k=sin(pi*q),bend=(ty<y?-1:1)*16;
      if(q<1&&!small){
        place(g,x+q*(tx-x),y+q*(ty-y)+k*bend,k*2,.4+.32*k);
        rotor(g,true,true);g.restore();
      }
      if(q>.51){
        place(g,tx,ty,0,.5+.5*q);
        stroke(g,-13,3,13,3,-28,5,blue,ice);
        if(!small)stroke(g,-11,2,11,2,-23,2,violet,white);
        glint(g,0,-11,6*q);g.restore();
      }
    }
  }
};
})(DS);
