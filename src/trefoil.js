// 서로 다른 칼집에서 빼낸 세 날. 마지막에 방어가 깎인 사람의 갑옷과 그 칼의 빛을 한 쌍으로 남긴다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#17132e',gold='#ffbc40',pale='#fff7c8',white='#faffff';
var edge=['#53ffe0','#ffc75a','#e897ff'],steel=['#096565','#b8373b','#702bb6'];
function read(c,ev,i){
  var v=c.V,e=ev[i],a=c.trefoil,b=M.readBreach(c,ev,i,plate,fan);
  if(!b||!M.visibleCaster(v,a)||!b.main)return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  var target=b.hits[b.group%b.hits.length],x=(target.x-8)/16,y=(target.y-6)/16;
  if(e.last)c.boom('soroCut').shake(a.big?.45:.31).stop(a.big?.09:.065);
  else c.sfx(b.group?'slash':'whirl').shake(a.big?.15:.11);
  if(v.calmN||!v.onScreen(x,y))return;
  if(!b.group||e.last)c.lunge(a.dx,a.dy);
  if(e.last&&!M.compactCast(v)){
    c.flash(pale,a.big?.095:.065);
    if(a.big)c.wash(steel[2],.095,.73);
  }
  c.light(x,y,e.last?44:27,edge[b.group%3],e.last?.78:.48,e.last?.34:.14);
  c.spray(x,y,edge,M.compactCast(v)?3:e.last?a.big?18:12:6,a.angle+(e.last?0:pi),.94,
    {spd:e.last?131:82,up:24,life:e.last?.48:.25,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('soro',big),{guest:'soro',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'돌리던 세 칼을 나란히 쏘아 갑옷 가르기':'세 칼을 세모로 맞물려 갑옷 가르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.48).castPose(edge[0]).sfx('swoosh');
      var a=M.bindBreach(c,'trefoil',big,read);
      if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      M.windup(c,'sink',c.S.beats[0],big?4:3);
      if(!c.calm)c.fx('wi_guest_soro',{a:a,L:0,dur:c.e.dur+1.37});
      c.fx('wi_guest_soro',{a:a,dur:c.e.dur+.89});
    }
  });
});
function bar(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 등은 검고 날은 밝다. 끝으로 갈수록 한 층씩 깎아 올리고 손잡이에는 세 색의 매듭을 단다.
function blade(g,j,l,k,small){
  var c=edge[j],d=steel[j];
  poly(g,ink,[-11,-2,-2,-2,-2,-6,3,-6,4,-3,l-11,-3,l-11,-4,l+3,-4,l-4,2,4,3,3,6,-2,6,-2,2,-11,2]);
  poly(g,d,[3,-2,l-10,-2,l-10,-3,l,-3,l-6,1,3,2]);
  poly(g,c,[3,-1,l-9,-1,l-1,-3,l-6,1,3,2]);
  poly(g,white,[4,1,l-6,0,l,-3,l-5,2,4,2]);
  bar(g,gold,-1,-5,3,10);bar(g,c,-10,-1,8,2);bar(g,d,-2,-2,5,4);bar(g,pale,-1,-1,3,2);
  if(small)return;
  bar(g,gold,-11,-2,2,4);bar(g,ink,-7,-1,1,2);bar(g,ink,-4,-1,1,2);
  var x=4+k*(l-6),r=sin(pi*k)*5;
  bar(g,white,x-1,-r,2,r*2);bar(g,white,x-r,-1,r*2,2);
}
// 대각선으로 끊어진 철편. 맞을 때 위아래로 벌어지고 다시 칼을 휘두르면 밑 조각이 먼저 들린다.
function plate(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),k=still||!step?0:step===1?1:-1;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,l=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,h.x*.69+.6*k,h.y*.64-2+.35*k,h.angle+.14*k+.32*l-.38*hit,h.z);
  var r=.4+hit*1.6+.66*l;
  for(var s=-1;s<=1;s+=2){
    place(g,r*s,r*s-.85*l,s===1?pi-.34*l:.12*hit,.85);
    poly(g,ink,[-4,-3,1,-4,4,-3,0,0,1,0,-4,3]);
    poly(g,'#526088',[-3,-2,1,-3,3,-3,-1,0,-3,2]);
    poly(g,edge[a.big?2:0],[-4,2,-1,-1,0,-1,4,-3,1,0,-4,3]);
    bar(g,pale,-2,-2,1,1);g.restore();
  }
  g.restore();
}
// 한 명이라도 금이 남아 있을 때만 손목에 세 날을 달아 둔다. 걸을 땐 포개고 평타에는 공격 방향으로 편다.
function fan(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),l=!still&&w.lunge;
  var k=still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t)),hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var p=l?sin(pi*sat(l.t)):0,theta=h.angle-.78+.34*k-.61*hit;
  if(p){
    var aim=Math.atan2(l.dy||0,(l.dx||0)*(w.u.face<0?-1:1))-theta;
    theta+=p*Math.atan2(sin(aim),cos(aim))+.48*sin(2*pi*l.t);
  }
  var z=still?1:ramp((v.gclk-a.end.at-.29)/.21);
  if(!z)return;
  place(g,h.x,h.y+.6*k+hit,theta,z*h.z);
  var spread=.21+.08*a.big+.41*p-.08*hit;
  for(var j=0;j<3;j++){
    place(g,0,(j-1)*1.2,(j-1)*spread,.44);
    if(p&&!M.compact(v))stroke(g,6,7,38,0,12,7*p,steel[j],edge[j]);
    blade(g,j,(j===1?29:23)+11*p,0,true);g.restore();
  }
  g.restore();
}
function visible(v,id){var w=v.vu[id];return w&&!w.gone&&!w.u.veil;}
// 한 화면에 여러 타가 들어오면 가장 최근에 닿은 세 날을 겹쳐 그린다. 자리를 뜬 적에게 지난 자국을 옮기지 않는다.
function contact(g,a,v,small){
  for(var i=a.taps.length-1;i>=0&&i>=a.taps.length-(small?1:3);i--){
    var b=a.taps[i],q=(v.gclk-b.at)/(a.end===b?.23:.105);
    if(q>=1)break;
    var j=i%3,z=1-q,k=a.end===b?1.27:1;
    for(var n=0;n<b.hits.length;n++){
      var h=b.hits[n];if(!visible(v,h.id))continue;
      place(g,h.x,h.y,a.angle+(j-1)*.97+.24,k);g.globalAlpha*=z;
      stroke(g,-13,-2,14,1,3,4*z,edge[j],white);g.restore();
    }
    if(b.blocks.length)for(n=0;n<b.blocks.length;n++){
      h=b.blocks[n];if(!visible(v,h.id))continue;
      bar(g,pale,h.x-1,h.y-4*z,2,8*z);bar(g,white,h.x-4*z,h.y-1,8*z,2);
    }
  }
}
// 세 자루가 한 손에 모였다가 한 자루씩 앞으로 나온다. 각성하면 칼끝이 다음 칼의 꼬리를 따라간다.
function whirl(g,a,b,q,small){
  var big=a.big,n=b?b.n+1:0,k=(n+q)/a.times.length,r=out(k*3.6);
  if(big)g.translate(8+(a.len-12)*k,0);
  for(var j=0;j<3;j++){
    var s=j-1,alpha=big?j*2*pi/3+pi*(k*3.66-.36):s*(.44+.54*r)+sin(k*pi*4+j)*.21;
    var x=big?0:4+10*r+16*sin(pi*sat((k*3.7-j)/1.45));
    place(g,x,big?0:s*3,alpha,.62+.38*r);
    if(big){
      if(!small)stroke(g,-14,-37,42,-1,-35,11,steel[j],edge[j]);
      stroke(g,1,-33,42,-2,-23,8,edge[j],white);
    }else if(!small){
      stroke(g,4,0,46,-1,19*s,9,steel[j],edge[j]);
    }
    blade(g,j,big?42:35,q,small);g.restore();
  }
  if(big){bar(g,ink,-5,-5,10,10);bar(g,gold,-3,-3,6,6);bar(g,pale,-2,-2,4,4);}
}
// 기본은 세모의 꼭짓점에서 세 칼이 잠긴다. 각성은 길 양옆을 벌리며 칼등의 빛이 끝까지 빠져나간다.
function finish(g,a,t,small){
  var big=a.big,k=out(t/.19),fade=ramp((t-.25)/.49),d=a.len*.6;
  if(fade===1)return;
  g.globalAlpha*=1-fade;
  if(!big)g.translate(d,0);
  for(var j=0;j<3;j++){
    var s=j-1,c=edge[j],l;
    if(big){
      l=a.len+27;
      // 가운데 날부터 발밑으로 빠져야 돌진 직후에도 금이 간 갑옷과 다음 공격이 보인다.
      var low=s?0:ramp((t-.11)/.24);
      place(g,-21+15*k+20*fade+18*low,s*(8+12*k+12*fade)+8*low,s*.054,1);
      g.globalAlpha*=1-.66*low;
      if(!small)stroke(g,-28,0,l+16,0,12*s,13,steel[j],c);
      stroke(g,-23,0,l+18,0,3*s,9,c,white);
    }else{
      l=57;
      place(g,0,0,pi+j*2*pi/3+.42*(1-k)+.55*fade,1);
      g.translate(-30-12*(1-k),10+7*k+13*fade);
      stroke(g,-23,0,l+13,0,7,10,steel[j],c);
      if(!small)stroke(g,-22,-4,l+6,-3,10,3,c,white);
    }
    g.scale(1,.92+.32*k-.52*fade);blade(g,j,l,sat(t/.38),small);g.restore();
  }
}
function floor(g,a,b,t,v){
  if(!a.end)return;
  var k=out(t/.25),fade=ramp((t-.27)/1.03);
  if(fade===1)return;
  g.save();g.globalAlpha*=1-fade;
  if(a.land)stroke(g,a.x,a.y+7,a.land.x,a.land.y+7,4,5,ink,edge[0]);
  for(var i=0;i<b.push.length;i++){
    var h=b.push[i];if(!visible(v,h.id))continue;
    stroke(g,h.x,h.y,h.x+k*h.dx,h.y+k*h.dy,-3,4,steel[2],pale);
  }
  if(b.hits.length&&!M.compactCast(v)){
    place(g,a.x,a.y+7,a.angle,1);
    for(i=0;i<3;i++){
      var s=i-1,d=s*(a.big?15:7)*k;
      stroke(g,4,d*.6,a.len+10*k,d,7*s,(1-fade)*3,ink,edge[i]);
    }
    g.restore();
  }
  g.restore();
}
// 도구만 그릴 때도 같은 세 칼과 칼집을 쓴다.
function rack(g,big,turn){
  for(var j=-1;j<=1;j++){
    place(g,4,2*j,j*.57+turn,.65);blade(g,j+1,big?33:24,0,true);g.restore();
  }
}
X.kind('wi_guest_soro',{L:1,draw:function(g,p,f,time,v,x,y){
  if(!p.a){
    place(g,x,y,Math.atan2(p.dy,p.dx),1);
    rack(g,p.up,p.still?0:f*pi);g.restore();return;
  }
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var n=a.taps.length,b=a.taps[n-1],t=v.gclk-(b?b.at:a.at),still=v.calmN,small=M.compactCast(v);
  if(!p.L){if(!still)floor(g,a,b,t,v);return;}
  if(a.end&&(still||t>=.76))return;
  if(!still)contact(g,a,v,small);
  place(g,a.x,a.y,a.angle,1);g.scale(1,a.s);
  if(still)rack(g,a.big,0);
  else if(!a.end)whirl(g,a,b,sat(t/(a.times[n]-(a.times[n-1]||0))),small);
  else if(b.hits.length)finish(g,a,t,small);
  g.restore();
}});
M.solo.soro={floor:0,delay:.08,span:.86,
  scene:function(g,p){
    var a=p.trefoil,w=a&&a.source;
    if(!w||w.gone||w.u.dead||w.u.veil||a.cut||a.end)return;
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2)stroke(g,-18,s*6,a.len+3,0,19*s,4,steel[0],edge[0]);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.trefoil;
    if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    // 실제로 갈라진 갑옷에서만 금속 조각이 날아오른다.
    for(var i=0;i<a.broken.length;i++){
      var id=a.broken[i],w=v.vu[id],r=w&&M.worn(v,w,'splinter');
      if(!r||r.a!==a)continue;
      for(var s=-1;s<=1;s+=2){
        var q=sat((t-.055*(i%3))/.88);if(!q||q===1)continue;
        var x=8+16*w.x+a.dx*q*21-s*a.dy*q*23,y=8+16*w.y-31*sin(q*pi)+s*q*19;
        place(g,x+s*12*q,y,s*(i+6*q),1-q*.76);
        poly(g,ink,[-5,-3,1,-5,5,-3,1,0,2,1,-4,4]);
        poly(g,edge[(i+1)%3],[-4,-2,2,-4,-1,0,-3,2]);
        bar(g,pale,-3,-2,2,1);g.restore();
      }
    }
  }
};
})(DS);
