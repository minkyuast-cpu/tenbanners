// 금잔에서 펼쳐지는 깃. 첫 기도에 이미 걸린 방어와 보호막은 뒤의 회복이 끊겨도 남는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval;
var ramp=P.ramp,out=P.out,stroke=P.stroke,sat=B.sat,spark=B.spark,pi=Math.PI,sin=Math.sin;
var ink='#27203b',brass='#8c4832',amber='#e58a37',gold='#ffcf5b',cream='#fff3ac',white='#ffffef';
var deep='#204269',cobalt='#24749e',sea='#33c1c0',ice='#b3ffec',fern='#167255',leaf='#6ef2a2';
function live(w,r,k){
  var b=r[k];return b&&b===w.u.buffs[k]&&b.t>0&&b.p>0;
}
function keep(a,w){
  var r=w.shelter;
  return live(w,r,'def')||live(w,r,'shd');
}
// 다른 동료가 준 옷과 날개는 그대로 둔다. 긴 방어와 짧은 보호막을 각자 실제로 받은 시각부터 센다.
function grant(c,w,k){
  var b=w.u.buffs[k],a=c.shelter,v=c.V;
  if(!b||b.p<=0||b.t<=0||w.u.dead)return;
  var r=w.shelter;
  if(!r||r.epoch!==v.wearEpoch)r=w.shelter={epoch:v.wearEpoch,draw:guard,keep:keep};
  r.a=a;r[k]=b;
  if(k==='shd'){r.block=null;r.open=v.gclk;}
  var z=a.gifts[w.u.id]||(a.gifts[w.u.id]={id:w.u.id});
  z[k]=b;
}
function read(c,ev,i){
  var v=c.V,a=c.shelter,e=ev[i],b={at:v.gclk,heal:[],clean:[]};
  a.pulses.push(b);
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.ids&&e.ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side!==c.u.side)continue;
    if(h.t==='buff'&&h.p>0&&(h.s==='def'||(a.big&&h.s==='shd')))grant(c,w,h.s);
    if(h.t==='heal'&&h.v>0&&!h.drain)b.heal.push({id:h.id,hp:h.v});
    if(h.t==='cleanse')b.clean.push(h.id);
  }
  if(b.heal.length)c.sfx('heal');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('heiter',big),{guest:'heiter',own:1,tier:big?5:4,
    motion:big?'금빛 날개로 감싸고 세 번 회복하기':'잔에 빛을 모아 두 번 회복하기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.32:.23).castPose(cream).sfx('holy');
      // 회복 숫자가 솟는 중앙과 동료들이 모인 쪽을 비워 둔다.
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,left=x-v.cam.x,wide=v.W/v.k,top=y-v.cam.y;
      var dx=0;
      for(var i=0;i<c.tiles.length;i++)dx+=c.tiles[i][0]-c.ux;
      var side=left<68?1:wide-left<68?-1:dx>0?-1:1;
      var z=top<52?1:Math.min(1,(top-4)/67);
      var a=M.bindCast(c,'shelter',read,{big:big,s:side,x:x,y:y,
        ox:x+side*30,oy:y+(top<52?32:-32*z),z:z,pulses:[],gifts:Object.create(null)});
      if(c.on)c.fx('votiveCup',{a:a,dur:c.e.dur+1.14});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);}))
        c.fx('votiveDew',{a:a,dur:c.e.dur+.69});
    },cancel:M.cancelCast
  });
});
// 깃가지가 벌어져도 가운데의 깃대는 고정한다. 푸른 안쪽과 금빛 겉면이 번갈아 보인다.
function quill(g,cool,small){
  var edge=cool?deep:brass,base=cool?sea:gold,lit=cool?ice:cream;
  g.beginPath();g.moveTo(0,1);g.bezierCurveTo(3,-7,10,-2,19,-11);
  g.quadraticCurveTo(17,-4,13,-2);g.lineTo(15,-2);g.quadraticCurveTo(11,3,0,1);
  g.fillStyle=edge;g.fill();
  poly(g,base,[1,0,5,-3,12,-5,17,-8,13,-3,9,-1,13,-1,8,1,2,1]);
  poly(g,lit,[2,-1,6,-3,12,-5,17,-8,11,-3,7,-2,9,-1,4,0]);
  if(!small){
    poly(g,white,[3,-1,6,-3,12,-5,9,-3]);
    poly(g,edge,[6,0,9,-1,7,1]);
    stroke(g,-2,2,15,-6,2,1,base,white);
  }
}
// 방어에는 어깨를 감싼 금테가 남고, 보호막은 실제로 피해를 받아 낸 순간에만 앞으로 접힌다.
function guard(g,a,w,v,front){
  var r=w.shelter,def=live(w,r,'def'),shield=live(w,r,'shd'),still=v.calmN,small=M.compact(v);
  var close=shield&&!still&&r.block!=null?1-ramp((v.gclk-r.block-.038)/.27):0;
  var opening=shield&&!still?1-out((v.gclk-r.open)/.26):0;
  for(var s=-1;s<=1;s+=2){
    place(g,s*3,-6,0,1);g.scale(s,1);
    if(!front){
      if(def){
        poly(g,ink,[-2,-2,3,-3,5,0,4,5,0,3]);
        poly(g,amber,[-1,-1,3,-2,4,0,3,4,0,2]);
        poly(g,cream,[0,-1,3,-2,4,0,2,0,1,1]);
      }
      if(shield){
        place(g,0,2,.15-.45*opening-.79*close,.57-.14*close);
        quill(g,true,true);
        if(!small){g.rotate(.49);g.scale(.74,.73);quill(g,false,true);}
        g.restore();
      }
    }else{
      if(def){
        poly(g,brass,[0,-2,3,-3,4,0,1,2,-2,1]);
        poly(g,gold,[0,-1,3,-2,3,0,1,1,-1,0]);
        poly(g,white,[0,-1,3,-2,1,0]);
      }
      if(shield){
        place(g,3-3.5*close,2-close,.3+close*.42,.78+.4*close);
        poly(g,deep,[-2,-4,2,-6,4,-1,1,4,-2,2]);
        poly(g,sea,[-1,-3,2,-5,3,-1,1,3,-1,2]);
        poly(g,ice,[-1,-3,2,-5,2,-2,0,1]);
        if(close>.1)spark(g,0,-1,3*close,white,close);
        g.restore();
      }
    }
    g.restore();
  }
}
// 밑받침, 술이 담긴 그릇, 손잡이, 옆으로 빛을 받는 세 면의 보석.
function cup(g,big,k,small){
  poly(g,ink,[-10,12,-7,10,-3,9,-3,0,3,0,3,9,7,10,10,12,9,15,-9,15]);
  poly(g,brass,[-9,12,-2,9,-2,1,2,1,2,9,8,11,8,14,-8,14]);
  poly(g,gold,[-8,12,-1,9,-1,1,1,1,1,10,7,12,5,13,-7,13]);
  poly(g,cream,[-8,12,-2,10,1,10,-2,12]);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[9,-10,15,-11,18,-8,17,-3,11,1,7,0,9,-3,14,-5,14,-8,9,-7]);
    poly(g,gold,[10,-9,15,-10,17,-8,16,-4,10,0,8,0,15,-5,15,-8,10,-8]);
    g.restore();
  }
  poly(g,ink,[-13,-11,13,-11,12,-5,9,0,3,4,-3,4,-9,0,-12,-5]);
  poly(g,brass,[-12,-10,12,-10,10,-4,7,0,2,3,-3,3,-9,-1]);
  poly(g,amber,[-11,-9,10,-9,7,-2,3,1,-3,2,-8,-2]);
  poly(g,gold,[-11,-9,1,-9,-3,-5,1,2,-6,0,-10,-4]);
  poly(g,cream,[-10,-9,-5,-9,-7,-4,-5,-1,-9,-4]);
  oval(g,0,-10,13,3.9,ink);oval(g,0,-10,12,3,gold);
  oval(g,0,-10,10,2.2,'#802139');oval(g,0,-9.6,9.7,1.6,'#d23953');
  oval(g,-4,-10,3.4,.56,'#ffb59a');
  if(!small){
    poly(g,cream,[-10,-6,-5,-3,0,-5,6,-3,11,-7,7,-2,0,0,-6,-2]);
    oval(g,0,6,4,2,ink);oval(g,0,6,3,1.45,gold);
  }
  poly(g,ink,[-4,-2,0,-7,4,-2,0,3]);
  poly(g,big?sea:amber,[-3,-2,0,-6,3,-2,0,2]);
  poly(g,big?ice:white,[-3,-2,0,-6,1,-3,0,-1]);
  spark(g,-8,-11,2+2*k,white,1);
}
// 긴 햇살과 짧은 햇살이 잔 뒤로 퍼진다.
function halo(g,big,small,t,pulse){
  if(!small){
    B.glow(g,0,-7,44+10*pulse,big?ice:gold,.59);
    for(var i=0;i<14;i++){
      var a=t*.28+2*pi*i/14,r=(i%2?42:61)+pulse*6;
      place(g,0,-6,a,1);g.globalAlpha*=.17;
      poly(g,cream,[0,0,r,-3,r*1.1,2]);g.restore();
    }
  }
  g.save();g.scale(1,.56);
  B.ring(g,0,-8,big?23:19,1.2,gold,.89);
  B.ring(g,0,-8,big?21:17,.65,white,.82);
  g.restore();
}
function wings(g,big,n,k,h,small){
  var cnt=small?3:big?6:4;
  for(var s=-1;s<=1;s+=2){
    place(g,s*9,-4,0,1);g.scale(s,1);
    for(var j=cnt-1;j>=0;j--){
      var f=j/(cnt-1),spread=big?.92:.69;
      var angle=.47-.52*k+f*spread-.08*h+(big?.08*(2-n):0);
      var z=(big?1.96:1.31)*(.61+.39*k)*(1-.39*f);
      place(g,4-4*f,f*3,angle,z);
      quill(g,big&&j%2===1,small);
      g.restore();
    }
    if(!small)for(j=0;j<3;j++){
      place(g,1,1+j*.9,.35*j-.22*k,.76-j*.1);quill(g,false,true);g.restore();
    }
    g.restore();
  }
}
// 잔 끝에서 떨어지는 빛을 회복한 동료에게만 나눠 따른다. 그림이 느려져도 끝점은 지금 발밑이다.
function pour(g,a,b,v,x,y,age,small){
  if(age>.58)return;
  var t=v.calmN?.22:age,head=out((t+.026)/.24),tail=ramp((t-.28)/.3);
  var count=small?8:14;
  for(var j=0;j<b.heal.length;j++){
    var h=b.heal[j],w=v.vu[h.id];
    if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
    var dx=w.x*16+8-x,dy=w.y*16+11-y,d=Math.hypot(dx,dy);
    if(d>117)continue;
    var bend=a.s*(14+4*(j%3)),power=.82+.48*sat(h.hp/126);
    var px=x,py=y;
    for(var i=0;i<=count;i++){
      var f=tail+(head-tail)*i/count,q=1-f;
      var u=x+dx*f*f*(3-2*f)-3*q*f*(bend*q-f*6*a.s);
      var z=y+dy*f-9*q*f+3*sin(pi*2*f)*q;
      if(i){
        var thick=power*(1.2+1.4*sin(pi*f))*(1-tail);
        B.line(g,px,py,u,z,thick+1.5,a.big?cobalt:brass,.77);
        B.line(g,px,py,u,z,thick,a.big?sea:amber,1);
        B.line(g,px,py,u,z,thick*.5,white,1);
      }
      px=u;py=z;
    }
    if(!small)for(var k=0;k<3;k++){
      var r=sat((t-k*.073)/.34),l=1-r;
      if(!r||r>=1)continue;
      var xx=x+dx*r*r*(3-2*r)-3*l*r*(bend*l-r*6*a.s)+(k-1)*sin(pi*r)*5;
      var yy=y+dy*r-9*l*r+3*sin(2*pi*r)*l;
      oval(g,xx,yy,1.6,2,a.big?ice:gold);oval(g,xx,yy-.4,.84,1,white);
    }
    spark(g,px,py,3.4*(1-tail),cream,1);
  }
}
X.kind('votiveCup',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.pulses.length,b=a.pulses[n-1],small=M.compact(v),still=v.calmN;
  var t=still?.6:v.gclk-a.at,age=a.end==null?0:v.gclk-a.end;
  var h=still?.6:b?1-ramp((v.gclk-b.at)/.48):0;
  var rise=out(t/.38),k=still?.87:ramp(t/.51)*(1-ramp((age-.52)/.55));
  var x=a.ox-a.s*(1-rise)*19,y=a.oy+(a.y-a.oy)*(1-rise)-2*h;
  var z=a.z*(small?.73:1)*(.66+.34*rise);
  var elapsed=b?v.gclk-b.at:1,tilt=b&&b.heal.length?(still?.23:.38*(1-ramp((elapsed-.22)/.31))):0;
  place(g,x,y,0,z);
  g.globalAlpha*=1-ramp((age-.42)/.66);
  halo(g,a.big,small,t,h);
  wings(g,a.big,n,k,h,small);
  g.save();g.rotate(-a.s*tilt);cup(g,a.big,h,small);g.restore();
  if(!small){
    for(var i=0;i<(a.big?8:4);i++){
      var j=(i*.38+t*.9)%1,dx=sin(i*4+1)*(13+22*j);
      spark(g,dx,-9-20*j,3*sin(pi*j),i%2?ice:cream,1);
    }
  }
  g.restore();
  if(b)pour(g,a,b,v,x-a.s*z*(11*Math.cos(tilt)+10*sin(tilt)),y+z*(11*sin(tilt)-10*Math.cos(tilt)),elapsed,small);
}});
// 풀린 상태 이상은 매듭 두 쪽이 갈라져 사라진다. 초록 잎은 실제로 들어온 회복량만큼 핀다.
function unbind(g,q,small){
  for(var s=-1;s<=1;s+=2){
    place(g,s*(3+11*q),-7-6*q,s*q,1-q*.62);g.scale(s,1);
    poly(g,ink,[-2,-3,4,-3,7,0,4,4,-2,3,2,0]);
    poly(g,'#bf8ee1',[-1,-2,4,-2,6,0,4,3,-1,2,3,0]);
    poly(g,white,[1,-1,4,-2,5,0,3,1]);
    if(!small)spark(g,-3,-1,3,ice,1);
    g.restore();
  }
}
function bud(g,hp,q,small){
  var amp=.69+.37*sat(hp/100);
  for(var s=-1;s<=1;s+=2){
    place(g,s*3,-2-8*q,-s*(.24+q*.72),amp);g.scale(s,1);
    poly(g,fern,[0,0,2,-4,10,-6,8,-1,3,1]);
    poly(g,leaf,[0,0,3,-3,9,-5,6,-1,2,0]);
    poly(g,ice,[1,0,4,-3,9,-5,5,-2]);
    if(!small)spark(g,9,-5,3.5*(1-q),white,1);
    g.restore();
  }
}
X.kind('votiveDew',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var b=a.pulses[a.pulses.length-1];if(!b)return;
  var small=M.compact(v),still=v.calmN,t=v.gclk-b.at;
  if(t>.62)return;
  var q=still?.47:ramp(t/.6);
  for(var i=0;i<b.heal.length+b.clean.length;i++){
    var clean=i>=b.heal.length,h=clean?null:b.heal[i];
    var w=v.vu[clean?b.clean[i-b.heal.length]:h.id];
    if(!w||w.gone||w.u.veil||w.u.dead||!v.onScreen(w.x,w.y))continue;
    place(g,w.x*16+8,w.y*16+14,0,small?.76:1);
    g.globalAlpha*=1-ramp((t-.23)/.38);
    if(clean)unbind(g,q,small);
    else bud(g,h.hp,q,small);
    g.restore();
  }
}});
M.solo.heiter={floor:1,delay:.055,span:1.07,
  scene:function(g,p){
    var a=p.shelter;if(!a||a.cut||p.landed)return;
    // 잔이 떠오른 자리에는 옅은 반사광만 남긴다.
    stroke(g,p.x-10,p.y+6,p.x+10,p.y+6,3,2,amber,cream);
  },
  draw:function(g,p,t,v){
    var a=p.shelter;if(!a||a.cut||a.end==null)return;
    var j=0;
    for(var id in a.gifts){
      var w=v.vu[id];
      if(!w||w.gone||w.u.dead||w.u.veil||!live(w,a.gifts[id],'shd')||!v.onScreen(w.x,w.y))continue;
      // 먼 동료에게는 바로 위에서 한 장씩 내려온다. 수치 위를 가로지르지 않는다.
      var s=j%2?1:-1,u=ramp((t-j%3*.067)/.86);
      var x=w.x*16+8+s*(9+5*sin(pi*u)),y=w.y*16+12-27*(1-u);
      place(g,x,y,s*(1.2-1.72*u),.57-.24*u);g.scale(-s,1);
      quill(g,j%2,true);g.restore();
      spark(g,x,y,2.2,white,1-u);j++;
    }
  }
};
})(DS);
