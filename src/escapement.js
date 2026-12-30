// 큰 톱니가 돌 때마다 강철 장갑이 튀어나온다. 각성하면 마지막 한 타를 앞두고 멈춤쇠가 걸린다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,glow=D.stellar.brush.glow,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#0e102e',night='#1f2560',navy='#1f36aa',blue='#116bfa',sky='#33cfff',ice='#c0ffff',white='#fffff6',
    brass='#a45821',gold='#ffb326',sun='#fff280',ash='#475570',tin='#889fbf',steel='#d2dfed',violet='#916bff';
// 한 타에 여럿이 맞는다. 피해가 반올림으로 사라진 적과 방패에서 멈춘 적도 따로 읽는다.
function read(c,ev,i){
  var a=c.gear,v=c.V,e=ev[i],b=M.readVolley(c,ev,i,pendulum,null,'magic',M.drainMany);
  if(!b)return;
  var ids=e.ids||[],j,w,t;
  b.aim=[];
  for(j=0;j<ids.length;j++){
    w=v.vu[ids[j]];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    b.aim.push({id:ids[j],x:w.x*16+8,y:w.y*16+6});
  }
  // 한 화면에 두세 타가 겹쳐도 그중 한 번만 맞은 자리까지 불꽃이 남는다.
  for(j=0;j<b.hits.length;j++)a.lit[b.hits[j].id]={at:b.at,h:b.hits[j]};
  if(e.last){
    for(var id in a.tags){w=v.vu[id];w.snare.full=w.u.st.slow.t;}
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      if(h.t==='blink'&&h.id===a.id){
        var f=e.from||c.e.from;
        a.jump={x:f[0]*16+8,y:f[1]*16+12,tx:h.x*16+8,ty:h.y*16+12};
      }
    }
  }
  if(!M.visibleCaster(v,a))return;
  var n=a.taps.length;
  if(!e.last){
    if(a.big&&n===a.pieces-1){c.sfx('freeze');if(!M.compactCast(v))c.wash(steel,.1,.54);}
    else if(b.hits.length&&(!a.sound||v.gclk-a.sound>.094)){
      c.sfx('punch');a.sound=v.gclk;
      if(n%3===1)c.shake(.09);
    }
    return;
  }
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  c.boom('punch').shake(a.big?.46:.3).stop(a.big?.08:.052);
  if(v.calmN)return;
  for(j=0;j<b.hits.length;j++){
    t=b.hits[j];c.light(t.x/16-.5,t.y/16-.375,a.big?33:27,a.big?sun:sky,b.hits.length>2?.42:.71,.23);
  }
  if(!M.compactCast(v))c.flash(a.big?sun:ice,a.big?.1:.065);
}
function cast(c){
  var big=!!c.S.wa;
  D.WI_FXH.con(c);c.dim(c.e.dur+.39).castPose(sky).sfx('swoosh');
  var a=M.bindVolley(c,'gear',big,read);
  a.loss=[];a.lit=Object.create(null);a.boost=c.u._wiS===c.e.sk&&c.u._wiK||1;
  a.s=c.u.face<0?-1:1;
  if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  if(!c.calm)c.fx('escapement',{a:a,L:0,dur:c.e.dur+.9});
  c.fx('escapement',{a:a,L:1,dur:c.e.dur+.83});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('jotaro',big),{guest:'jotaro',own:1,tier:big?5:4,cast:cast,cancel:M.cancelCast,
    motion:big?'시곗바늘을 멈추고 마흔째 주먹 꽂기':'강철 장갑으로 열두 번 두드리기'});
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 둔화가 남은 동안만 발밑에서 작은 추가 흔들린다. 남은 시간이 짧아질수록 사슬도 짧아진다.
function pendulum(g,a,w,v){
  var f=sat(w.u.st.slow.t/w.snare.full),d=3+2*f;
  var swing=v.calmN?0:sin((v.gclk-a.end.at)*5)*.57;
  place(g,-6,-6,swing,1);
  box(g,ink,-1.5,0,3,d);box(g,a.big?gold:sky,-.5,0,1,d);
  g.translate(0,d+1);
  poly(g,ink,[-3.6,-4,3.6,-4,3.6,-2,1.5,0,3.6,2,3.6,4,-3.6,4,-3.6,2,-1.5,0,-3.6,-2]);
  box(g,a.big?gold:sky,-2.6,-3,5.2,1);box(g,a.big?gold:sky,-2.6,2,5.2,1);
  poly(g,ice,[-2*f,-2,2*f,-2,0,.3]);
  poly(g,sun,[-2,2,2,2,0,2*f-1]);g.restore();
}
// 서로 맞물리는 톱니와 세 개의 살. 바깥에서 멈춤쇠가 파고들면 색이 빠지고 축이 고정된다.
function wheel(g,x,y,r,z,lock,small){
  var dark=lock?ash:brass,col=lock?tin:gold,hi=lock?steel:sun;
  place(g,x,y,r,z);
  oval(g,0,0,18,18,ink);
  for(var i=0;i<12;i++){
    g.rotate(pi/6);
    poly(g,ink,[-5,-16,-4,-22,4,-22,5,-16]);
    poly(g,dark,[-4,-14,-3,-21,3,-21,4,-14]);
    poly(g,col,[-3,-20,2,-20,1,-15,-3,-14]);
    if(!small)box(g,hi,-3,-21,6,1.6);
  }
  oval(g,0,0,16,16,col);oval(g,0,0,13.7,13.7,night);
  for(i=0;i<3;i++){
    g.rotate(2*pi/3);
    poly(g,dark,[-2,0,-6,-15,3,-15,1,0]);
    poly(g,col,[-1,0,-3,-14,2,-14,1,0]);
    if(!small)box(g,hi,-4,-14,2,5);
    poly(g,lock?tin:blue,[4,-4,5,-11,10,-6,7,-6]);
  }
  oval(g,0,0,6,6,ink);oval(g,0,0,4.6,4.6,hi);
  poly(g,dark,[0,-3,3,0,0,3,-3,0]);g.restore();
}
function works(g,a,t,n,age,small){
  var lock=a.big&&n===a.pieces-1,end=a.end,fade=1-ramp(age/.53);
  if(!fade)return;
  var stopped=lock||end,phase=stopped?a.times[n-1]:t,run=end?out(age/.4):0;
  var theta=phase*3.7+run*2.7,step=lock?0:.14*sin(phase*32);
  var zoom=(a.big?1.16:.92)*(.75+.25*out(t/.16)+run*.26);
  place(g,a.x-21*a.s,a.y-10,0,zoom);
  g.scale(a.s,1);g.globalAlpha*=fade;
  if(!small)glow(g,0,0,40,lock?steel:blue,.57);
  if(a.big&&!small)wheel(g,16,-21,-theta*2.01,.48,lock,true);
  wheel(g,0,0,theta,1,lock,small);
  place(g,-7,-24-run*17,(lock?.23:-.24)+step,1);
  poly(g,ink,[-14,3,-5,-3,3,-4,17,-1,13,12,10,4,-7,4,-10,11]);
  poly(g,lock?steel:sky,[-12,3,-5,-2,3,-3,16,0,13,9,12,2,-8,3,-10,8]);
  poly(g,white,[-8,1,-4,-2,3,-3,10,0]);
  poly(g,ink,[-4,0,0,-5,4,0,0,5]);box(g,lock?sun:ice,-2,-2,4,4);g.restore();
  g.rotate(theta*2);
  poly(g,ink,[-2,6,-2,-18,0,-28,2,-18,2,6]);
  poly(g,lock?gold:ice,[-1,4,-1,-18,0,-26,1,-18,1,4]);
  g.restore();
}
// 여러 번 찍는 잔상과 결정타 장갑, 금니는 4배 해상도 여섯 칸까지만 쓴다.
var stamps=[];
function stamp(g,k,x,y,w,h,paint,arg,small){
  if(typeof document==='undefined'){paint(g,arg,false,small);return;}
  var tile=stamps[k];
  if(!tile){
    tile=document.createElement('canvas');
    tile.width=w*4;tile.height=h*4;
    var ctx=tile.getContext('2d');
    ctx.scale(4,4);ctx.translate(-x,-y);
    paint(ctx,arg,false,small);
    stamps[k]=tile;
  }
  g.drawImage(tile,x,y,w,h);
}
function printFist(g,big,small){
  stamp(g,(big?2:0)+(small?1:0),-22,-9,23,18,fist,big,small);
}
// 네 마디가 서로 다른 높이로 접힌 쇠장갑. 주먹 앞면이 항상 원점에 닿도록 뒤에 소매를 단다.
function fist(g,big,lock,small){
  var coat=lock?tin:blue,shade=lock?ash:navy,lit=lock?steel:sky,trim=lock?tin:big?gold:violet;
  poly(g,ink,[-21,-6,-12,-5,-10,-8,-3,-8,0,-5,0,5,-3,7,-10,8,-14,5,-21,6]);
  poly(g,shade,[-20,-5,-12,-4,-9,-7,-4,-7,-1,-5,-1,5,-10,7,-14,4,-20,5]);
  poly(g,coat,[-20,-5,-12,-4,-9,-7,-5,-7,-4,-2,-10,4,-19,1]);
  poly(g,lit,[-20,-5,-12,-4,-10,-6,-13,-1,-20,-2]);
  poly(g,ink,[-17,-6,-13,-6,-10,0,-14,6,-18,5,-15,0]);
  poly(g,trim,[-16,-5,-14,-5,-11,0,-14,5,-16,5,-13,0]);
  for(var i=0;i<4;i++){
    var x=i===1?0:i===2?-1:-2,y=-7+i*3.25;
    poly(g,ink,[x-7,y,x-1,y,x,y+2,x-1,y+4,x-7,y+4]);
    poly(g,i>1?coat:lit,[x-6,y+.6,x-1,y+.6,x-1,y+2.8,x-6,y+3.3]);
    box(g,white,x-3,y+.6,2,1.3);
  }
  poly(g,ink,[-14,2,-9,-1,-5,1,-7,4,-11,6]);
  poly(g,lit,[-12,2,-9,0,-6,1,-8,3,-11,4]);
  if(!small)box(g,white,-10,1,2,1.5);
  if(big)box(g,trim,-19,-3,1.6,6);
}
// 이 박자에 실제로 닿은 곳에서만 날이 튄다. 방패가 다 받아낸 자리는 작은 옆빛만 남긴다.
function contact(g,a,h,r,t,end,small){
  var k=end?1-ramp((t-.019)/.18):1-ramp(t/.064);
  if(!k)return;
  place(g,h.x,h.y,r,(end?a.big?1.48:1.17:.67)*k);
  var c=a.big?sun:sky;
  if(end){
    if(!small&&a.boost>=1)glow(g,0,0,22,c,.43);
    for(var j=-1;j<=1;j+=2){
      poly(g,blue,[-10,0,-6,j*7,-12,j*19,0,j*10,8,j*17,6,j*7,18,j*5]);
      poly(g,sky,[-6,0,-8,j*14,-1,j*7,8,j*13,3,j*5,18,j*3]);
      poly(g,ice,[-3,0,-6,j*11,-1,j*5,5,j*8,2,j*3,14,j*2]);
    }
  }
  if(end)g.scale(.74,.74);
  poly(g,c,[-8,0,-3,-3,-2,-11,1,-5,11,-8,6,-2,16,1,5,2,8,9,0,5,-1,13,-4,2]);
  poly(g,white,[-5,0,-2,-1,-2,-8,1,-2,10,-6,4,-1,12,1,3,2,4,6,0,3,-1,9,-2,2]);
  g.restore();
}
function find(list,id){
  for(var j=0;j<list.length;j++)if(list[j].id===id)return list[j];
}
// 장갑과 시전자가 겹치는 길은 위나 옆에서 꺾는다. 마지막에 물러날 때도 실제로 옮겨 간 곳을 비운다.
function bend(r,dx,dy){
  var reach=dx*cos(r)+dy*sin(r);
  if(reach>0&&reach<53&&Math.abs(dx*sin(r)-dy*cos(r))<16)return Math.atan2(dy,dx)+(dx<0?-1:1)*1.54;
  return r;
}
// 다섯 적이 다닥다닥 붙어 있어도 장갑은 무리 바깥에서 안으로 친다.
// 각성의 서른아홉째 타격 뒤에는 장갑을 당겨 고정했다가 마지막 박자에 푼다.
function rush(g,a,b,n,t,age,v,small,still){
  var mx=0,my=0,aim=b.aim,end=!!a.end,lock=a.big&&n===a.pieces-1;
  var draw=lock?out(age/.16):0,back=end?out((age-.055)/.38):0,fade=end?1-ramp((age-.14)/.38):1;
  if(!fade)return;
  for(var j=0;j<aim.length;j++){mx+=aim[j].x;my+=aim[j].y;}
  if(aim.length>1){mx/=aim.length;my/=aim.length;}else{mx=a.x;my=a.y;}
  for(j=0;j<aim.length;j++){
    var z=aim[j],w=v.vu[z.id];
    if(w&&(w.u.veil||!end&&(w.gone||w.u.dead)))continue;
    var h=find(b.hits,z.id),shield=find(b.blocks,z.id);
    if(end&&!h&&!shield)continue;
    var x=!end&&w?w.x*16+8:z.x,y=!end&&w?w.y*16+6:z.y;
    var dx=mx-z.x,dy=my-z.y;
    if(!dx&&!dy)dx=a.s;
    var r=Math.atan2(dy,dx)+(still?0:.19*sin((lock||end?a.times[a.pieces-2]:t)*13+j*2.31));
    if(aim.length===1)r+=pi;
    r=bend(r,z.x-a.x,z.y-a.y);
    if(end&&a.jump){
      var diff=bend(r,z.x-a.jump.tx,z.y-a.jump.ty+6)-r;
      r+=Math.atan2(sin(diff),cos(diff))*out(age/.16);
    }
    var swing=end||still?0:sin((lock?a.times[n-1]:t)*32+j*2.41);
    var size=(aim.length<3?1.23:.93)*(a.big?1.11:1);
    var space=3+(still?1:lock?draw*12:end?back*19:(5+5*swing));
    if(still){
      if(h)contact(g,a,h,r,0,false,true);
    }else{
      place(g,x,y,r,1);
      g.globalAlpha*=fade;
      var recoil=(j%2?1:-1)*(6+back*13);
      var mid=lock?tin:blue,col=lock?steel:sky;
      stroke(g,-space-39,recoil,-space-2,0,-recoil*.78,8,lock?ash:navy,mid);
      if(!small){
        if(!lock&&!end&&swing<.45){
          place(g,-19-space,recoil,Math.sign(recoil)*.19,.85);
          g.globalAlpha*=.4;printFist(g,a.big,true);g.restore();
        }
        stroke(g,-space-42,recoil-7,-space-5,-3,2,3,mid,col);
        stroke(g,-space-34,recoil+7,-space-3,2,4,2.5,col,white);
      }
      g.translate(-space,0);g.rotate(.21*back);
      var zf=size*(end?1.32:1.04-.13*swing);
      g.scale(zf,zf*(j%2?1:-1));
      if(end)printFist(g,a.big,small);else fist(g,a.big,lock&&draw>.73,small);
      if(a.boost>1&&!lock)poly(g,gold,[-18,-4,-13,0,-18,4,-16,0]);
      g.restore();
      var last=a.lit[z.id];
      if(end&&h)contact(g,a,h,r,age,true,small);
      else if(!end&&last)contact(g,a,last.h,r,v.gclk-last.at,false,small);
    }
    if(shield&&age<.21){
      place(g,shield.x,shield.y,r,still?1:1-age/.21);
      stroke(g,-3,-10,-3,10,8,5,sky,white);g.restore();
    }
  }
}
// 금니 두 길이는 여러 적에게서 같은 모양으로 떨어진다. 남은 게이지가 적으면 그 길이로 직접 그린다.
function tooth(g,z){
  if(z===1||z===.5)stamp(g,3+z*2,-2,-4,4,5,cutTooth,z);
  else cutTooth(g,z);
}
function cutTooth(g,z){
  box(g,ink,-1.7,-4*z,3.4,4*z+1);box(g,gold,-1,-3*z,2,3*z);
  box(g,white,-1,-3*z,2,1);
}
// 줄어든 게이지 한 칸마다 금니가 떨어진다. 빈 게이지에서는 나오지 않는다.
function loss(g,a,t,v){
  var f=sat(t/.61);
  if(f>=1)return;
  for(var i=0;i<a.loss.length;i++){
    var h=a.loss[i],w=v.vu[h.id];if(w&&w.u.veil)continue;
    var n=Math.ceil(h.n/10);
    for(var j=0;j<n;j++){
      var u=j-(n-1)/2;
      place(g,h.x+u*(3+f*10),h.y+9+22*f*f+2*sin(f*pi+j),u*(.23+f*1.8),1-f*f);
      tooth(g,sat(h.n/10-j));g.restore();
    }
  }
}
// 이동할 수 있었을 때만 출발과 도착 사이에 톱니 자국을 찍는다. 움직이는 사람을 따라 늘리지 않는다.
function jump(g,a,t,small){
  var q=a.jump;if(!q)return;
  var dx=q.tx-q.x,dy=q.ty-q.y,d=Math.hypot(dx,dy),fade=1-ramp((t-.08)/.41);
  if(!fade)return;
  place(g,q.x,q.y,Math.atan2(dy,dx),1);
  g.globalAlpha*=fade;
  stroke(g,0,0,d,0,1,10,night,blue);
  stroke(g,0,0,d,0,0,4,a.big?sun:sky,white);
  for(var x=6;x<d-2;x+=small?14:9){
    poly(g,a.big?gold:sky,[x-4,-6,x,-6,x+5,0,x,6,x-4,6,x+1,0]);
  }
  g.restore();
  for(var s=-1;s<=1;s+=2){
    var r=q.tx+s*(8+15*out(t/.5));
    stroke(g,q.tx,q.ty,r,q.ty-25,13*s,8*fade,blue,ice);
  }
}
X.kind('escapement',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compactCast(v),still=v.calmN,n=a.taps.length,b=a.taps[n-1];
  var t=v.gclk-a.at,age=b?v.gclk-b.at:0;
  if(a.end&&age>=(still?.32:.71))return;
  if(!p.L){
    if(still)return;
    works(g,a,t,n,a.end?age:0,small);
    if(a.end)jump(g,a,age,small);
    return;
  }
  if(!b||still&&!a.end){
    place(g,a.x+14*a.s,a.y-14,0,1);
    g.scale(a.s,1);fist(g,a.big,false,small);g.restore();return;
  }
  rush(g,a,b,n,t,still?0:age,v,small,still);
  if(a.end)loss(g,a,still?0:age,v);
}});
// 멈춤쇠가 풀리자 쪼개진 톱니가 마지막에 맞은 곳에서 튕겨 나온다.
M.solo.jotaro={floor:1,delay:.095,span:.79,
  scene:function(g,p){
    var a=p.gear,w=a&&a.source;
    if(!w||a.cut||w.u.dead||w.gone||w.u.veil||a.end)return;
    var lock=a.big&&a.taps.length===a.pieces-1,k=lock?0:sin(p.t*22);
    for(var s=-1;s<=1;s+=2){
      var x=a.x-22*a.s,y=a.y-10;
      stroke(g,x-14*a.s,y+s*7,x+16*a.s,y+18*s,s*(16+k*4),3,lock?tin:sky,white);
    }
  },
  draw:function(g,p,t,v){
    var a=p.gear,b=a&&a.end;
    if(!b||!b.hits.length||!M.visibleCaster(v,a)||M.compactCast(v))return;
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],w=v.vu[h.id];if(w&&w.u.veil)continue;
      for(var s=-1;s<=1;s+=2){
        var r=s*(.8+i*1.26),d=9+out(t)*29,x=h.x+cos(r)*d,y=h.y+sin(r)*d*.66-13*sin(t*pi)+t*t*24;
        place(g,x,y,r+t*s*3,1-t*t);
        poly(g,ink,[-8,-3,-2,-4,-2,-7,3,-7,4,-3,8,-3,7,3,-6,4]);
        poly(g,brass,[-7,-2,0,-3,0,-6,2,-6,3,-2,7,-1,6,2,-5,3]);
        poly(g,gold,[-7,-2,0,-3,0,-6,2,-6,3,-2,7,-1,-4,1]);
        box(g,sun,-4,-2,5,1.4);g.restore();
      }
    }
  }
};
})(DS);
