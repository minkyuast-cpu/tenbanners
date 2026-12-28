// 날 둘을 벌려 던지고 한데 맞물려 내리찍는다. 금은 맞은 자리에, 돌아온 날은 손목에 남는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#190f22',dark='#35334d',iron='#586681',silver='#aac6dc',snow='#effdff',
    rust='#8b3020',red='#e84a1d',fire='#ff912d',gold='#ffcd4b',cream='#ffffb9';
var debris=[iron,rust,gold,silver];
function read(c,ev,i){
  var e=ev[i],a=c.slag,v=c.V,b={at:v.gclk,hits:[],push:[]},big=a.big;
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(e.last&&h.id===a.id){
      if(h.t==='buff'&&big)M.wearEvent(c,ev,i,'def',carry);
      if(h.t==='taunt')M.readTaunt(c,h,null,big?null:carry);
    }
    if(h.t!=='hit'&&h.t!=='knock')continue;
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    var z={id:h.id,x:w.x*16+8,y:w.y*16+8};
    if(h.t==='hit'&&h.type==='phys'&&h.by===a.id&&h.v>0)b.hits.push(z);
    if(h.t==='knock'&&!h.pull&&(w.x!==h.x||w.y!==h.y)){
      z.dx=(h.x-w.x)*16;z.dy=(h.y-w.y)*16;b.push.push(z);
    }
  }
  if(e.t!=='beat')return;
  if(!e.last){
    if(b.hits.length){
      c.sfx('quakeHit').shake(big&&!e.i?.3:.18);
      if(!c.calm)for(var j=0;j<b.hits.length&&j<4;j++){
        z=b.hits[j];c.burst(z.x/16-.5,z.y/16-.2,debris,c.lite?1:2,{spd:66,up:74,life:.5,grav:190,size:3});
      }
    }
    if(e.i===2&&!c.calm){
      c.pose(big?'hop':'back',a.times[a.times.length-1]-c.S.beats[2],big?18:7).sfx('charge');
      a.pose=c.v&&c.v.skp;
    }
    return;
  }
  if(!b.hits.length)return;
  c.boom('quakeHit').shake(big?.45:.28).stop(big?.09:.06);
  if(c.calm)return;
  var x=a.cx/16-.5,y=a.cy/16-.5;
  c.lunge(a.dx,a.dy).light(x,y,44,gold,.75,.3).spray(x,y-.2,debris,big?18:12,-pi/2,2.6,{spd:125,up:44,life:.55,size:2});
  if(big)c.flash(gold,.09);
  c.fx('shock',{x:x,y:y+.2,r0:6,r:big?58:40,w:5,c:gold,dust:iron,dur:.5});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('gimli',big),{guest:'gimli',tier:big?5:4,own:1,
    motion:big?'땅을 찍고 도끼날로 팔을 감싸기':'도끼를 굴려 세 번 찍고 크게 내려치기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.45).castPose(gold).sfx(big?'leap':'swoosh');
      if(!c.calm)c.pose(big?'hop':'back',c.S.beats[0],big?26:5).light(c.ux,c.uy,34,gold,.5,.4);
      var o=c.e.from||[c.ux,c.uy],end=c.tiles[c.tiles.length-1]||o;
      var dx=end[0]-o[0],dy=end[1]-o[1],l=Math.hypot(dx,dy);
      var a=M.bindCast(c,'slag',read,{x:o[0]*16+8,y:o[1]*16+8,cx:c.cx*16+8,cy:c.cy*16+8,
        dx:l?dx/l:c.dx,dy:l?dy/l:c.dy,len:16*l,s:dx<0?-1:1,big:big,
        times:M.beatTimes(c.S),taps:[],calls:[],pose:c.v&&c.v.skp});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('slagQuake',{a:a,dur:c.e.dur+1.45});
      c.fx('slagRoll',{a:a,dur:c.e.dur+.86});
    },
    cancel:function(c){
      M.cancelCast(c);if(c.v&&c.v.skp===c.slag.pose)c.v.skp=null;
    }
  });
});
// 굽은 은날 안에 뜨거운 쇠심이 보인다. 날이 벌어질 때도 자루의 마름모 못은 고정한다.
function jaw(g,big,small){
  poly(g,ink,[-6,0,5,0,8,7,19,6,15,15,7,21,-3,22,-13,19,-21,11,-11,10,-7,7]);
  poly(g,silver,[-5,2,4,2,7,9,16,8,13,14,6,19,-3,20,-12,17,-17,12,-9,12,-5,8]);
  poly(g,snow,[-16,12,-6,16,4,16,12,12,16,8,13,14,6,19,-3,20,-12,17]);
  poly(g,big?rust:iron,[-5,2,4,2,8,10,14,9,6,15,-4,16,-13,13,-7,11]);
  poly(g,ink,[-4,2,4,2,6,10,10,10,3,14,-4,13,-8,12,-4,9]);
  poly(g,big?fire:silver,[-4,6,0,9,4,6,4,10,0,13,-4,10]);
  if(!small)poly(g,big?cream:snow,[-2,9,0,10,3,8,1,12]);
}
function pin(g,big){
  poly(g,ink,[-10,0,-1,-9,8,0,-1,9]);
  poly(g,gold,[-8,0,-1,-7,6,0,-1,7]);
  poly(g,cream,[-8,0,-1,-7,5,-1,-1,-4]);
  poly(g,big?red:dark,[-5,0,-1,-4,3,0,-1,4]);
  poly(g,big?cream:snow,[-3,0,-1,-2,1,0,-1,2]);
}
function shaft(g){
  poly(g,ink,[-38,0,-34,-5,-30,-3,-8,-4,7,-4,12,0,7,4,-8,4,-30,3,-34,5]);
  poly(g,rust,[-35,0,-33,-3,-28,-2,6,-2,9,0,6,2,-32,2]);
  poly(g,fire,[-33,-2,5,-2,8,0,-33,0]);
  for(var j=-33;j<-7;j+=7){
    g.fillStyle=j===-33?gold:ink;g.fillRect(j,-3,2,6);
  }
}
function axe(g,big,split,small){
  shaft(g);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    if(split){
      stroke(g,0,1,0,11+split*15,-7,7,red,cream);
      g.translate(-4*split,split*13);g.rotate(.58*split);
    }
    jaw(g,big,small);g.restore();
  }
  pin(g,big);
}
// 반 바퀴씩 구를 때마다 반대편 날로 바닥을 짚는다. 각성은 처음 높게 띄웠다가 되감아 올린다.
function roll(g,a,v,w){
  var T=a.times,n=T.length-1,t=v.gclk-a.at,big=a.big,small=M.compact(v),still=v.calmN;
  var d=a.end?v.gclk-a.end.at:-1;
  if(d>=(big?.52:.57)||still&&a.end)return;
  var k=sat(t/T[n-1]),last=a.taps[n-1],fade=0;
  var z=big?.9:.84,split=0,turn=0,h=10,along=0,arc=0;
  if(still){
    along=a.len*.56;turn=-.54;h=17;split=big?.4:0;
  }else if(big&&t<T[2]){
    var lift=sat(t/T[2]);arc=sin(pi*lift);
    along=a.len*(.09+.53*lift);h=13+32*arc;turn=-1.32+(2*pi+1.32)*lift;
    split=.72*arc;z=.74+.16*lift;
  }else if(!last){
    var q=big?sat((t-T[2])/(T[n-1]-T[2])):k;
    along=a.len*(big?.62+.29*q-.31*sin(pi*q):.08+.83*q);
    turn=big?2*pi*q:pi*(3*q-1);arc=Math.abs(sin(turn));
    h=12+arc*10;split=big?.3*arc:0;
  }else{
    // 빠른 재생으로 여러 박자가 같이 와도 마지막 타격 전에는 땅에 꽂지 않는다.
    var u=a.end?1:sat((v.gclk-last.at)/(T[n]-T[n-1]));
    var raise=out(u*(big?2.4:2)),down=big?ramp((u-.62)/.38):ramp((u-.38)/.62);
    along=a.len*(.91-(big?.69:.5)*raise+(big?.41:.22)*down);
    h=12+(big?27:18)*raise-(big?32:23)*down;
    turn=(big?-1.95:-1.23)*(raise-down)+.44*down;split=big?raise*(1-down):0;
    z+=raise*(big?.29:.17)+down*(big?.23:.15);
    if(d>=0){
      var pull=ramp((d-.17)/(big?.33:.39));
      turn+=.09*sin(d*28)*(1-pull)-pull*(big?.77:pi*2+.85);
      h+=sin(pi*pull)*15;split=big?pull:0;z*=1-pull*.67;fade=pull;
    }
  }
  var x=a.x+a.dx*along,y=a.y+a.dy*along-h;
  if(!big&&fade){x+=(w.x*16+8+(w.u.face<0?-8:8)-x)*fade;y+=(w.y*16+8-y)*fade;}
  place(g,x,y,0,z*(small?.77:1));g.scale(a.s,1);g.rotate(turn);g.globalAlpha*=1-fade;
  if(!small&&d<.13){
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,s);
      g.globalAlpha*=d<0?1:.75*(1-d/.13);
      stroke(g,29,-13,0,23,20,8,s>0?fire:iron,s>0?cream:snow);
      g.restore();
    }
  }
  axe(g,big,split,small);g.restore();
}
// 바위 위, 옆, 갈라진 속살은 한 층씩 모아 그린다. 흔들림이 그쳐도 땅에는 식어 가는 금이 남는다.
function ridge(g,a,d,small){
  var n=small?2:5;
  for(var j=0;j<4;j++){
    g.beginPath();
    for(var i=0;i<n;i++)for(var s=-1;s<=1;s+=2){
      var f=(i+.5)/n,l=(a.len+12)*f,m=d-.12*Math.abs(f-.56)*2;
      if(m<=0||m>.83)continue;
      var k=out(m/.19)*(1-ramp((m-.26)/.56)),r=(small?6:7)*k;
      var gap=s*(9+13*k),x=a.x+a.dx*l-a.dy*gap,y=a.y+a.dy*l+a.dx*gap+6;
      var h=k*(14+(i*7+s*3+7)%16),b=x-a.dy*s*7*k,u=y-h;
      if(j===0){
        g.moveTo(x-r,y);g.lineTo(b-r,u+1);g.lineTo(b+1,u-5);g.lineTo(b+r,u);g.lineTo(x+r,y);g.lineTo(x,y+3);
      }else if(j===1){
        g.moveTo(x,y+1);g.lineTo(b,u+2);g.lineTo(b+r-1,u);g.lineTo(x+r-1,y);
      }else if(j===2){
        g.moveTo(b-r,u+1);g.lineTo(b+1,u-4);g.lineTo(b+r,u);g.lineTo(b,u+3);
      }else{
        g.moveTo(b-r,u+1);g.lineTo(b+2,u+2);g.lineTo(x-r*.57,y-.42*h);g.lineTo(b-r*.47,u+5);
      }
      g.closePath();
    }
    g.fillStyle=j===0?ink:j===1?iron:j===2?silver:gold;g.fill();
  }
}
X.kind('slagQuake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||v.calmN)return;
  var mark=a.taps[a.taps.length-1];
  if(!mark||!mark.hits.length)return;
  if(!a.end){
    var age=(v.gclk-mark.at)/.44;
    if(age>=1||M.compact(v))return;
    g.save();g.globalAlpha*=1-ramp(age);
    for(var i=0;i<mark.hits.length;i++){
      var z=mark.hits[i];
      place(g,z.x,z.y+6,(i%2?1:-1)*.25,.6+.5*out(age));
      poly(g,ink,[-12,0,-3,-1,-5,-5,1,-1,10,-3,3,1,9,8,0,3,-4,9,-3,2]);
      poly(g,fire,[-9,0,2,0,7,7,0,2,-3,7,-2,1]);
      g.restore();
    }
    g.restore();return;
  }
  var d=v.gclk-a.end.at,big=a.big,small=M.compact(v),q=out(d/.15),cool=1-ramp((d-.47)/.87);
  if(!cool)return;
  place(g,a.x,a.y+5,Math.atan2(a.dy,a.dx),1);g.globalAlpha*=cool;
  g.translate(5,0);g.scale((a.len+5)/70,(big?1.13:.66)*q*cool);
  poly(g,rust,[0,0,12,-9,21,-4,28,-13,41,-5,57,-11,55,-5,75,0,58,6,65,13,40,8,33,16,17,5,12,9]);
  poly(g,ink,[1,0,12,-7,23,-3,28,-10,40,-3,55,-8,52,-3,74,0,55,6,57,9,39,6,33,13,17,3,13,7]);
  g.globalAlpha*=1-ramp((d-.36)/.38);
  poly(g,fire,[1,0,21,-2,36,2,53,-4,47,0,74,0,52,3,47,2,35,9,24,2]);
  poly(g,cream,[4,0,19,-1,34,4,52,0,37,7,22,1]);
  g.restore();
  if(big&&d<.97)ridge(g,a,d,small);
}});
// 사이 타격은 각자 다른 날 자국을 찍는다. 실제로 밀린 경우에만 흙이 뒤로 튄다.
X.kind('slagRoll',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  roll(g,a,v,w);
  if(v.calmN)return;
  var small=M.compact(v),i=a.taps.length;
  while(i--){
    var b=a.taps[i],last=b===a.end,d=v.gclk-b.at;
    if(d>(last?.36:.14))break;
    var q=out(d/.23);
    for(var j=0;j<b.push.length;j++){
      var z=b.push[j];
      stroke(g,z.x,z.y+6,z.x+q*z.dx,z.y+q*z.dy+7,-4,(1-q)*12,rust,gold);
    }
    if(d>(last?.23:.14))continue;
    var h=(1-ramp(d/(last?.23:.14)))*(last?1.16:.85)*(small?.79:1);
    if(!b.hits.length)continue;
    for(var k=0;k<(small?1:2);k++){
      g.beginPath();
      for(j=0;j<b.hits.length;j++){
        z=b.hits[j];var target=v.vu[z.id];
        if(!target||target.gone||target.u.veil)continue;
        place(g,z.x,z.y+3,(i%3-1)*.65*a.s+(j%2?.19:-.19),h*(k?.63:1));
        g.moveTo(-10,-5);g.lineTo(-2,-2);g.lineTo(-1,-15);g.lineTo(2,-4);g.lineTo(8,-9);
        g.lineTo(3,0);g.lineTo(10,3);g.lineTo(1,2);g.lineTo(-1,6);g.lineTo(-3,1);
        g.closePath();g.restore();
      }
      g.fillStyle=k?cream:small?snow:fire;g.fill();
    }
  }
}});
// 도발 중에는 손도끼를 들고, 방어가 오른 동안은 두 날을 팔에 포개 받친다.
function carry(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var hand=M.wrist(a,name,pose),still=v.calmN;
  var walk=!still&&w.t<1?sin(pi*w.t)*(step===2?-1:1):0;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,l=!still&&w.lunge,sw=l?sin(pi*sat(l.t)):0;
  var angle=hand.angle-.82+walk*.21+hit*.57;
  if(sw){
    var turn=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=sw*Math.atan2(sin(turn),cos(turn));
  }
  place(g,hand.x,hand.y,angle,hand.z*(.32+.11*sw+.05*hit));
  if(sw&&!M.compact(v))stroke(g,-13,-29,54,2,-24*sw,11*sw,fire,cream);
  if(!a.big){
    g.translate(22+sw*6,0);axe(g,false,0,true);
  }else{
    // 평타 때 팔에서 날이 미끄러져 나가고 그 사이로 짧은 자루가 펴진다.
    var reach=out(sw);
    g.translate(7+hit*4+21*reach,5*(1-reach));g.rotate((.64+hit*.32)*(1-reach));
    if(reach){g.save();g.scale(reach,1);shaft(g);g.restore();}
    else poly(g,ink,[-13,-10,9,-10,15,0,9,10,-13,10,-8,0]);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(1,s);g.rotate(-.32*hit);jaw(g,true,true);g.restore();
    }
    pin(g,true);
  }
  g.restore();
}
M.solo.gimli={floor:0,delay:.29,span:.64,
  scene:function(g,p){
    var a=p.slag;if(!a||a.cut||a.end)return;
    place(g,a.x,a.y+4,Math.atan2(a.dy,a.dx),1);
    for(var s=-1;s<=1;s+=2)stroke(g,6,0,a.len+6,0,19*s,4*sin(p.h*pi),rust,gold);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.slag,w=a&&M.visibleCaster(v,a),r=w&&M.worn(v,w);
    if(!a||!a.end||!r||r.a!==a||v.calmN)return;
    var q=ramp(t),x=w.x*16+8+(w.u.face<0?-5:5),y=w.y*16+7;
    for(var s=-1;s<=1;s+=2){
      var fx=a.cx-a.dy*23*s,fy=a.cy+a.dx*23*s;
      var u=fx+(x-fx)*q+12*s*sin(pi*q),h=fy+(y-fy)*q-22*sin(pi*q);
      if(!M.compact(v))stroke(g,fx,fy,u,h,-16*s,7*sin(pi*q),red,cream);
      place(g,u,h,s*(1-q)*3,.8-.52*q);
      g.scale(a.s,s);jaw(g,true,true);g.restore();
    }
  }
};
})(DS);
