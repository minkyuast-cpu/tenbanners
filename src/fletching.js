// 두 번 굽는 활. 기본은 쏜 칸에 떨어지고, 각성은 첫 타에 붙은 촉이 적을 따라간다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#170f32',plum='#482464',iris='#9955ff',lilac='#e4b8ff',aqua='#68faff',white='#fffdea';
var ruby='#b4214d',red='#ff4c42',amber='#ff962d',sun='#ffef83',brass='#9d462b',smoke='#51314e';
function read(c,events,i){
  var a=c.fletch,v=c.V,e=events[i],b={at:v.gclk,hits:[]};
  // 첫 박자에 칸을 떠났다면 그 뒤에 들어온 다른 적을 쫓지 않는다.
  if(a.big&&!a.taps.length)a.lock=e.ids.slice();
  a.taps.push(b);
  if(e.last)a.end=b.at;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0){
      var hit={id:h.id,x:w.x*16+8,y:w.y*16+7};
      b.hits.push(hit);
      if(a.big&&!e.last)a.pins[h.id]=hit;
    }
    if(!e.last||h.t!=='status'||h.s!=='mark')continue;
    var mark=w.u.st.mark;
    if(mark&&mark.t>0&&mark.p===a.power&&!w.u.dead&&(!c.ally||mark.by===a.id)){
      a.marks.push(h.id);M.clasp(c,w,'st','mark',badge);
    }
  }
  if(!b.hits.length)return;
  if(e.last)c.boom(a.big?'boom':'arrow').shake(a.big?.31:.15).stop(a.big?.072:.04);
  else if(e.t==='beat')c.sfx('arrow').shake(.08);
}
function hand(w){return {x:w.x*16+8,y:w.y*16+6};}
function volley(c,a,i,start,angle){
  var z={i:i,start:start,r:angle,hit:a.plan[i]};
  a.waves.push(z);
  // 2타 사이에 걸어도 이미 날아간 화살이 손으로 되감기지 않게 시위를 놓을 때의 자리를 쓴다.
  c.at(start,function(){
    if(a.cut||a.end!=null)return;
    z.from=c.v?hand(c.v):a.origin;
    c.sfx('arrow');
  });
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('klintu',big),{guest:'klintu',tier:big?5:4,own:1,
    motion:big?'불화살을 쏘고 박힌 촉 터뜨리기':'시위를 두 번 당겨 화살 비 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.castPose(big?amber:iris).dim(big?.65:.56);
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'fletch',read,{big:big,origin:hand({x:c.ux,y:c.uy}),s:c.dx<0?-1:1,
        plan:M.beatTimes(c.S),tiles:c.tiles,power:mark.p,waves:[],taps:[],pins:Object.create(null),marks:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      if(big){
        volley(c,a,0,0,-.18);
        volley(c,a,1,a.plan[1]-.28,-.56);
        volley(c,a,3,a.plan[3]-.31,-.85);
      }else{
        volley(c,a,0,a.plan[0]-.26,-.27);
        volley(c,a,1,a.plan[1]-.28,-.62);
      }
      c.fx('fletchBed',{a:a,dur:c.e.dur+.79});
      c.fx('wi_guest_klintu',{a:a,dur:c.e.dur+.32});
      c.fx('fletchFlight',{a:a,dur:c.e.dur+.83});
    },cancel:M.cancelCast
  });
});
function flare(g,x,y,z,c){
  place(g,x,y,0,z);
  poly(g,c,[-13,0,-3,-2,-5,-6,-1,-3,0,-10,2,-2,6,-5,3,-1,13,0,3,2,5,6,1,3,0,10,-2,2,-6,5,-3,1]);
  poly(g,white,[-9,0,-1,-1,0,-7,1,-1,9,0,1,1,0,7,-1,1]);g.restore();
}
// 갈라진 깃, 쇠촉의 양날, 불씨가 들어 있는 구리 통. 뾰족한 끝이 원점이다.
function arrow(g,big){
  poly(g,ink,[-26,-2,-28,-6,-21,-5,-17,-2,-9,-2,-12,-6,-5,-4,0,0,-5,4,-12,6,-9,2,-17,2,-21,5,-28,6,-26,2]);
  for(var s=-1;s<=1;s+=2){
    poly(g,big?red:iris,[-26,5*s,-24,1*s,-17,1*s,-21,4*s]);
    poly(g,big?sun:lilac,[-26,5*s,-22,s,-20,s,-23,4*s]);
    poly(g,s<0?white:big?amber:aqua,[-10,4*s,-7,0,-1,0]);
  }
  g.fillStyle=big?amber:lilac;g.fillRect(-26,-1,19,2);
  g.fillStyle=white;g.fillRect(-24,-1,16,1);
  if(big){
    g.fillStyle=brass;g.fillRect(-15,-2,6,4);
    g.fillStyle=sun;g.fillRect(-14,-2,4,2);
    g.fillStyle=red;g.fillRect(-14,0,4,1);
  }
}
// 손잡이와 활 끝의 축 사이를 두 겹으로 깎는다. 잡아당길수록 끝이 뒤로 젖혀진다.
function limb(g,big,k,small){
  var x=-7-5*k,y=32-3*k,t=big?amber:iris,l=big?sun:aqua;
  poly(g,ink,[-2,2,4,3,9,10,8,19,x+4,y-4,x+3,y+8,x-4,y+1,x-4,y-3,-1,15,-3,9]);
  poly(g,plum,[-1,4,3,4,7,11,6,18,x+2,y-3,x,y+4,x-2,y,-1,18,1,13]);
  poly(g,t,[1,4,7,11,6,18,x,y,2,16,3,12]);
  poly(g,l,[6,10,7,13,6,18,x+1,y-2,4,17]);
  poly(g,amber,[-2,4,3,3,5,6,-2,8]);
  poly(g,sun,[-1,4,3,3,4,4,-1,6]);
  if(big){
    poly(g,ink,[5,12,13,7,12,17,4,24,-3,26]);
    poly(g,ruby,[5,14,12,9,10,17,3,23]);
    poly(g,amber,[6,15,12,9,9,16,1,23]);
    poly(g,white,[6,15,12,9,8,15]);
  }
  place(g,x,y,.42*k,1);
  poly(g,ink,[-4,-2,-2,-4,2,-4,4,-2,4,2,2,4,-2,4,-4,2]);
  poly(g,t,[-3,-1,-1,-3,2,-3,3,-1,3,2,1,3,-2,3,-3,1]);
  poly(g,white,[-3,0,-1,-3,2,-3,0,-1]);
  g.fillStyle=ink;g.fillRect(-1,-1,2,2);g.restore();
  if(!small){
    poly(g,white,[3,10,5,13,4,16,3,15]);
    if(k>.4)flare(g,x,y,.47*k,l);
  }
}
X.kind('wi_guest_klintu',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a&&a.cut)return;
  var w=a&&v.vu[a.id];if(w&&(w.gone||w.u.veil||w.u.dead))return;
  var big=a?a.big:p.up,small=v?M.compact(v):p.lean,still=v?v.calmN:p.still;
  var t=a?v.gclk-a.at:f*p.dur,dir=a?a.s:p.dx<0?-1:1,at=w?hand(w):{x:x,y:y};
  var waves=a?a.waves:[{r:-.24,start:p.dur*.56}],j=0;
  while(j+1<waves.length&&t>waves[j].start+.09)j++;
  var z=waves[j],dt=t-z.start,h=j?waves[j-1].start+.09:0;
  var k=still?.73:dt<0?ramp((t-h)/(z.start-h)):Math.max(0,1-dt/.073);
  var r=still?-.32:z.r+(dt<0?.32*(1-k):-.11*sin(48*dt)*(1-ramp(dt/.22)));
  if(dt>.38)return;
  place(g,at.x,at.y,0,1);g.scale(dir,1);g.rotate(r);g.translate(8,0);
  var scale=small?.68:big?1.04:.92;
  g.scale(scale,scale);g.globalAlpha*=1-ramp((dt-.12)/.26);
  var n=-7-15*k+(still||dt<0?0:2*sin(82*dt)*(1-ramp(dt/.18)));
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    g.beginPath();g.moveTo(n,0);g.lineTo(-7-5*k,32-3*k);
    g.strokeStyle=ink;g.lineWidth=2;g.stroke();g.strokeStyle=big?sun:aqua;g.lineWidth=1;g.stroke();
    limb(g,big,k,small);g.restore();
  }
  g.fillStyle=ink;g.fillRect(-2,-4,5,8);
  g.fillStyle=lilac;g.fillRect(-1,-3,1,6);
  if(still||dt<=0){
    place(g,n+26,0,0,1);arrow(g,big);g.restore();
    if(!small)flare(g,n+23,0,.3+.48*k,big?amber:aqua);
  }else if(dt<.12&&!small)flare(g,6,0,1-dt/.12,big?sun:aqua);
  g.restore();
}});
// 화살마다 다른 높이로 휘고, 촉의 방향은 그 자리에서의 접선을 따른다.
// 기본은 칸을 겨누므로 비어도 그쪽으로 날아간다. 꽂히는 그림은 명중 사건에서만 생긴다.
function flight(g,a,v,z,t,small){
  if(!z.from||a.taps[z.i]||v.calmN)return;
  var f=sat((t-z.start)/(z.hit-z.start)),ox=z.from.x+a.s*12*cos(z.r),oy=z.from.y+12*sin(z.r);
  var list=a.lock||a.tiles,l=a.big?sun:aqua;
  for(var j=0;j<list.length;j++){
    var w=a.lock&&v.vu[list[j]];
    if(a.lock&&(!w||w.gone||w.u.veil||w.u.dead))continue;
    var dx=(w?w.x:list[j][0])*16+8-ox,dy=(w?w.y:list[j][1])*16+7-oy;
    var u=sat(f*(1+.042*j)-.042*j),b=a.s*(j-(list.length-1)/2)*9,h=12+5*(j%3)+(a.big?13:0)+5*z.i;
    var x=ox+dx*u+4*b*u*(1-u),y=oy+dy*u-4*h*u*(1-u);
    if(!small){
      g.beginPath();g.moveTo(ox,oy);
      g.quadraticCurveTo(ox+(.5*dx+2*b)*u,oy+(.5*dy-2*h)*u,x,y);
      g.save();g.globalAlpha*=.6*u;g.strokeStyle=a.big?red:iris;g.lineWidth=3;g.stroke();
      g.strokeStyle=l;g.lineWidth=1;g.stroke();g.restore();
    }
    place(g,x,y,Math.atan2(dy-4*h*(1-2*u),dx+4*b*(1-2*u)),small?.52:.78);
    stroke(g,-40,0,-4,0,0,5,a.big?red:iris,l);
    arrow(g,a.big);g.restore();
  }
}
// 남은 시간이 줄면 도화선의 불똥이 깃에서 촉 쪽으로 내려온다.
function pin(g,a,x,y,i,k,fuse,small){
  place(g,x,y,0,1);
  g.scale(a.s,1);g.rotate(.82+.22*(i%3)+.13*(1-k)*sin(16*k));
  var z=(small?.55:.8)*(1-.28*k);
  g.scale(z,z);arrow(g,a.big);
  if(a.big){
    var x0=-25+15*fuse;
    stroke(g,-25,-1,-8,-2,-3,3,red,sun);
    flare(g,x0,-3,(small?.52:.83)+.21*fuse,amber);
  }
  g.restore();
}
function blast(g,x,y,j,d,small,still){
  if(d>.69)return;
  // 바깥의 긴 불길 사이로 검은 파편이 떨어진다. 불기둥은 뒤로 보내고 앞쪽에는 짧은 불똥만 둔다.
  var t=still?.26:sat(d/.68),k=out(t*2),h=sin(pi*t),n=small?3:7;
  place(g,x,y,0,small?.64:1);
  g.globalAlpha*=1-ramp((d-.26)/.42);
  for(var i=0;i<n;i++){
    var r=(i+j*.23)*2*pi/n,dx=cos(r)*(16+6*(i%3)),dy=sin(r)*17;
    var px=k*dx,py=k*dy-14*h+13*t*t;
    stroke(g,px*t,py*t,px,py,3*h,6*(1-t),i%2?ruby:amber,sun);
    if(!small){
      place(g,px,py,r+4*t,1);
      poly(g,ink,[-3,-1,1,-2,4,1,0,2]);poly(g,i%2?amber:red,[-3,-1,1,-2,3,0,0,1]);
      g.restore();
    }
  }
  if(t<.45)flare(g,0,0,1.74*(1-t/.45),amber);
  g.restore();
}
X.kind('fletchFlight',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,small=M.compact(v),still=v.calmN,i,j;
  for(i=0;i<a.waves.length;i++)flight(g,a,v,a.waves[i],t,small);
  if(a.big&&a.end==null&&a.lock){
    var fuse=still?.4:ramp((t-a.plan[3])/(a.plan[5]-a.plan[3]));
    for(i=0;i<a.lock.length;i++){
      var id=a.lock[i],w=v.vu[id];
      if(!w||!a.pins[id]||w.gone||w.u.veil||w.u.dead)continue;
      pin(g,a,w.x*16+8,w.y*16+7,i,1,fuse,small);
    }
  }
  for(i=Math.max(0,a.taps.length-2);i<a.taps.length;i++){
    var b=a.taps[i],d=v.gclk-b.at,k=still?.6:out(d/.32),last=b.at===a.end&&i===a.taps.length-1;
    if(d>(last?.7:.34))continue;
    for(j=0;j<b.hits.length;j++){
      var hit=b.hits[j],x=hit.x,y=hit.y;
      if(a.big&&last){
        blast(g,x,y,j,d,small,still);
        continue;
      }
      place(g,x,y,0,1);
      g.globalAlpha*=1-ramp(d/(last?.64:.34));
      if(!a.big){
        pin(g,a,0,0,j,k,0,small);
        if(last&&!small){
          var l=13+14*k;
          stroke(g,0,0,a.s*l,l,-4,5*(1-k)+1,iris,aqua);
          stroke(g,0,0,-a.s*l,l*.62,-2,4*(1-k)+1,iris,white);
        }
      }
      if(d<.25)flare(g,0,0,(1.17-k)*(small?.72:1),a.big?amber:aqua);
      g.restore();
    }
  }
}});
function plume(g,x,y,i,d,still){
  var t=still?.31:sat(d/.74),q=out(t*2.4),h=sin(pi*t);
  place(g,x,y,0,1);g.globalAlpha*=1-ramp((d-.28)/.46);
  for(var j=-1;j<=1;j++){
    var s=j||.12,r=q*(j?17:29+i%3*8),dx=s*r*(.4+.55*t),dy=-r+15*t;
    place(g,dx,dy,-.4*s+t,1);
    var z=(.2+.88*h)*(j?.7:1);
    g.scale(z,z);
    poly(g,ink,[-11,2,-11,-4,-8,-4,-8,-8,-5,-8,-5,-12,4,-12,4,-9,8,-9,8,-6,11,-6,11,3,6,3,6,8,-5,8,-5,2]);
    poly(g,smoke,[-10,1,-10,-3,-7,-3,-7,-7,-4,-7,-4,-11,3,-11,3,-8,7,-8,7,-5,10,-5,10,2,5,2,5,7,-4,7,-4,1]);
    poly(g,red,[-9,-2,-3,-1,2,-4,1,0,10,-2,5,2,5,6,-4,6,-5,1]);
    g.restore();
    stroke(g,0,0,dx,dy-6,6*s,16*(1-t),ruby,red);
    stroke(g,0,0,dx*.82,dy,5*s,11*(1-t),amber,sun);
    stroke(g,0,0,dx*.59,dy*.74,4*s,6*(1-t),sun,white);
  }
  g.restore();
}
X.kind('fletchBed',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),d=a.end==null?0:v.gclk-a.end;
  if(d>.72)return;
  var list=a.end!=null?a.taps[a.taps.length-1].hits:a.lock||a.tiles;
  for(var i=0;i<list.length;i++){
    var hit=list[i],w=a.end==null&&a.lock&&v.vu[hit];
    if(a.end==null&&a.lock&&(!w||w.gone||w.u.dead||w.u.veil))continue;
    var x=a.end!=null?hit.x:(w?w.x:hit[0])*16+8,y=a.end!=null?hit.y+7:(w?w.y:hit[1])*16+14;
    if(a.end!=null&&a.big&&!small)plume(g,x,y,i,d,v.calmN);
    var k=v.calmN?.5:out(d/.54),z=1-ramp((d-.2)/.51);
    place(g,x,y,0,1);g.globalAlpha*=z;
    oval(g,0,0,8+8*k,3+3*k,ink);
    oval(g,0,-1,7+7*k,2+2*k,a.big?red:iris);
    oval(g,0,-1,5+5*k,1+k,a.big?sun:aqua);
    if(a.end!=null&&!small){
      for(var s=-1;s<=1;s+=2){
        var dx=s*(12+k*(a.big?29:14));
        stroke(g,0,0,dx,-6,8,5-3*k,a.big?red:plum,a.big?sun:aqua);
      }
    }
    g.restore();
  }
}});
// 발목 옆에 깃을 남긴다. 표식의 교체와 해제는 clasp가 받은 실제 상태를 기준으로 삼는다.
function badge(g,a,w,v){
  place(g,5,-1,v.calmN?0:.09*sin(v.gclk*6),.68);
  poly(g,ink,[-3,1,1,-6,7,-8,5,-4,7,-4,3,0]);
  poly(g,a.big?red:iris,[-2,0,2,-5,6,-7,3,-3,5,-3,2,-1]);
  poly(g,a.big?sun:aqua,[-2,0,2,-5,6,-7]);g.restore();
}
M.solo.klintu={floor:0,delay:.14,span:.79,
  scene:function(g,p){
    var a=p.fletch;if(!a||a.cut||a.taps.length)return;
    stroke(g,p.x-3*a.s,p.y+5,p.x-26*a.s,p.y+11,4,4,plum,lilac);
  },
  draw:function(g,p,t,v){
    var a=p.fletch;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.marks.length;i++){
      var w=v.vu[a.marks[i]],m=w&&M.worn(v,w,'seam');if(!m||m.a!==a)continue;
      // 폭발에서 흩어진 불씨가 표식의 발치로 돌아온다.
      for(var s=-1;s<=1;s+=2){
        var k=ramp(t),x=w.x*16+8+s*(27-21*k),y=w.y*16+13-18*sin(t*pi);
        stroke(g,x+s*(11-9*k),y-7,x,y,s*3,4,ruby,amber);
        flare(g,x,y,.43,sun);
      }
    }
  }
};
})(DS);
