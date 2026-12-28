// 샹크스. 칼코등이에서 날개가 펼쳐지고 벤 뒤에는 깃을 아군의 칼로 나눠 준다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin;
var ink='#200d24',steel='#4e3046',pale='#fff9e0',gold='#ffc14f',deep='#690e25',red='#f22c46',hot='#ff8164';

function read(c,events,i){
  var a=c.plume,v=c.V,e=events[i],b={at:v.gclk,hits:[],drain:[]};
  a.beats.push(b);if(e.last)a.end=b;
  // 중간 타에는 대상 목록이 없다. 같은 시전자가 실제로 낸 피해만 따라간다.
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0&&!w.u.veil&&w.u.side!==c.u.side&&(!e.ids||e.ids.indexOf(h.id)>=0))
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(!e.last)continue;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0&&!w.u.veil&&w.u.side!==c.u.side)b.drain.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(h.t==='leap'&&h.id===a.id&&h.dash)b.leap={x:h.x*16+8,y:h.y*16+8};
    if(h.t==='buff'&&M.bestow(c,events,i,'atk',carry))a.allies.push(h.id);
  }
  if(a.end&&a.allies.length)c.at(.3,function(){
    if(M.visibleCaster(v,a))c.ring(c.v.x,c.v.y,a.big?52:36,gold,{dur:.5,rise:6}).sfx('buff');
  });
  if(!b.hits.length)return;
  if(!e.last){
    if(e.t==='beat'){
      if(a.big){
        if(!e.i&&!c.calm)c.wash(deep,.10,.9);
        if(!c.calm){c.pose('sink',.15,4);a.pose=c.v.skp;}
        c.sfx('shanksHaki').shake(.24);
      }
      else{if(!e.i){c.sfx('swoosh');if(!c.calm)c.lunge();}c.sfx('slash').shake(.14);}
      if(!c.calm)for(var j=0;j<Math.min(b.hits.length,a.big&&e.i?1:3);j++){
        var h1=b.hits[j];
        c.burst(h1.x/16-.5,h1.y/16-.7,[red,ink,gold],a.big?3:4,{spd:55,up:34,life:.4,size:2});
      }
    }
    return;
  }
  var big=a.big,last=b.hits[b.hits.length-1],x=last.x/16-.5,y=last.y/16-.5;
  c.boom(big?'yoruCut':'quakeHit').shake(big?.45:.3).stop(big?.09:.06);
  if(c.calm)return;
  c.pose('back',.2,7).lunge();
  if(b.leap)c.ghost(0,0,red,.4,.5);
  if(big)c.flash('#ffd9d2',.1).streak(8,a.angle,red,.4,.25);
  c.light(big?c.cx:x,big?c.cy:y,44,gold,.7,.3);
  c.fx('crack',{x:x,y:y+.3,r:big?26:22,n:7,c:red,dur:2});
  c.fx('uf_scar',{x:a.x/16-.5+a.dx*.6,y:a.y/16-.15+a.dy*.6,a:a.angle-(big?a.s*.16:0),len:a.len,w:2.2,c:red,c2:gold,grow:.15,dur:2.4});
  c.spray(x,y,[red,gold,ink],big?16:12,a.angle,.9,{spd:130,up:46,life:.55,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('shanks',big),{guest:'shanks',own:1,tier:big?5:4,
    motion:big?'검붉은 번개를 모아 가르고 칼깃 나누기':'칼에서 날개를 펼쳐 세 번 내리치기',
    cast:function(c){
      D.WI_FXH.con(c);
      var times=M.beatTimes(c.S),rise=big?.62:.40;
      c.dim(c.e.dur+.45).castPose(red).sfx(big?'dark':'leap');
      if(!c.calm)c.pose('rise',rise,big?5:4);
      var a=M.bindCast(c,'plume',read,{big:big,times:times,beats:[],allies:[],pose:c.v&&c.v.skp,
        x:c.ux*16+8,y:c.uy*16+8,angle:c.ang,dx:c.dx,dy:c.dy,s:c.dx<-.01?-1:1,len:c.tiles.length*16});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('plumeWake',{a:a,dur:c.e.dur+1.1});
      c.fx('plumeEdge',{a:a,dur:c.e.dur+.62});
      if(!big||c.calm)return;
      c.light(c.ux,c.uy-.5,40,red,.5,rise).ring(c.ux,c.uy,40,red,{inv:1,dur:rise});
      c.at(.38,function(){
        if(!M.visibleCaster(c.V,a)||a.end)return;
        c.fx('star',{x:c.ux+a.s*.2,y:c.uy-.55,s:9,c:pale,dur:.24});c.sfx('guard');
      });
      c.at(times[times.length-1]-.48,function(){
        if(!M.visibleCaster(c.V,a)||a.end)return;
        c.pose('back',.44,8).sfx('swoosh');a.pose=c.v.skp;
      });
    },cancel:function(c){
      M.cancelCast(c);if(c.v&&c.v.skp===c.plume.pose)c.v.skp=null;
    }
  });
});
// 칼날 길이 62. 넓은 쪽이 붉고 등은 은빛이다. 검은 칼은 깃 네 쌍이 차례로 접힌다.
function feather(g){
  poly(g,ink,[0,0,5,-4,24,-4,13,2,2,3]);
  poly(g,gold,[0,0,6,-3,24,-4,12,1,4,2]);
  poly(g,red,[0,0,8,-2,21,-3,10,1]);
}
function blade(g,big,fold,small){
  poly(g,ink,[-13,-2,46,-4,65,-11,57,0,42,4,-13,2]);
  poly(g,big?red:pale,[2,-1,47,-3,64,-10,55,-1,37,3,2,2]);
  poly(g,big?steel:'#df5556',[2,-1,47,-3,60,-8,48,-1,6,2]);
  poly(g,big?ink:deep,[2,-1,36,-2,20,0,2,1]);
  poly(g,pale,[4,2,39,2,57,-2,45,3,4,4]);
  poly(g,gold,[-14,0,-10,-2,-4,0,-10,2]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    for(var j=small?0:big?3:1;j>=0;j--){
      place(g,3,j*1.2,2.6-j*.36+fold*.32,(big?.94:.74)-j*.1);
      feather(g);g.restore();
    }
    poly(g,gold,[0,0,4,11,7,9,4,2,12,0]);g.restore();
  }
  poly(g,ink,[-3,0,2,-5,9,0,2,5]);poly(g,gold,[-2,0,2,-4,8,0,2,4]);poly(g,red,[0,0,2,-2,6,0,2,2]);
}
// 옛 날개와 번개는 전투원과 체력 막대 아래에 그린다.
function accent(g,v,name,p,x,y,d,dur){
  if(d<0||d>=dur)return;
  g.save();p.sd=23;p.dur=dur;X.KINDS['shanks_'+name].draw(g,p,d/dur,v.time,v,x,y);g.restore();
}
X.kind('plumeWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var x=a.x,y=a.y,t=v.gclk-a.at,b=a.beats,n=b.length,z=a.end,d=z?v.gclk-z.at:-1;
  var big=a.big,s=a.s,lean=M.compact(v),still=v.calmN,mid=a.len*.5;
  if(d>=1.1)return;
  if(still){
    place(g,x,y,a.angle,1);stroke(g,0,4,a.len+8,4,0,4,deep,gold);g.restore();
    place(g,x+s*5,y-4,-pi/2+s*.24,s*.55);blade(g,big,0,true);g.restore();return;
  }
  if(big){
    if(b[1])accent(g,v,'haki',{r:92,lean:lean},x,y,v.gclk-b[1].at,.86);
    accent(g,v,'gather',{a:-pi/2-s*.3,r:66},x,y,t-a.times[a.times.length-1]+.48,.52);
    if(z)accent(g,v,'line',{a:a.angle-s*.16,len:190,w:9},x+a.dx*mid,y+a.dy*mid,d,.95);
  }else{
    accent(g,v,'wings',{r:38},x,y,t,.62);
    if(b[0])accent(g,v,'dive',{a:a.angle,len:a.len-2,r:34},x,y-10*sin(pi*ramp((v.gclk-b[0].at)/.42)),v.gclk-b[0].at,.44);
    if(z)accent(g,v,'fall',{s:s,r:44},x+a.dx*(a.len-6),y+a.dy*(a.len-6),d,.50);
  }
  // 힘을 실어 들어 올린 뒤 무게로 돌아 내려온다. 빈 칸으로 옮겨 간 거리만큼 자루도 따라간다.
  if(d>.47)return;
  var lift=ramp(t/(big?.54:.23)),load=big?ramp((t-1.08)/.51):0;
  var swing=z?out(d/.16):0,recover=z?ramp((d-.17)/.29):0;
  var recoil=n&&!z?1-out((v.gclk-b[n-1].at)/.19):0;
  var up=-pi/2+s*(1.16-1.47*lift+.32*recoil-.22*load);
  var dir=s>0?a.angle:a.dy?pi*2+a.angle:pi;
  var turn=up+(dir-(s<0?pi*2:0)+s*.32-up)*swing;
  var tx=x+s*(6-8*load+3*recoil),ty=y-4-4*lift-5*load;
  if(z&&z.leap){
    tx+=(z.leap.x-x)*swing;ty+=(z.leap.y-y)*swing;
    stroke(g,x,y+5,tx,ty+6,7,6*(1-recover),red,gold);
  }
  if(z){tx+=a.dx*8*swing;ty+=a.dy*8*swing+swing*7;}
  var scale=(big?.43+lift*.31+n*.013+load*.04+.28*swing:.39+lift*.36)*(1-.78*recover);
  place(g,tx,ty,turn-s*.48*recover,scale);g.scale(1,s);g.globalAlpha*=1-recover;
  if(!lean)stroke(g,-12,0,-26-11*lift,-11+sin(t*13)*6,6,5,red,hot);
  blade(g,big,(big?.16*Math.floor(n/2)+.36*load:0)+recover,false);g.restore();
}});
X.kind('plumeEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.beats.length;if(!n)return;
  var b=a.beats[n-1],d=v.gclk-b.at;if(d>.38)return;
  var still=v.calmN,q=still?.4:out(d/.31),s=a.s*(n%2?1:-1);
  g.save();g.globalAlpha*=1-q;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],k=6+q*9;
    stroke(g,h.x-k,h.y-s*6,h.x+k,h.y+s*6,2*s,a.end?5:3,red,pale);
  }
  if(a.end)for(i=0;i<b.drain.length;i++){
    h=b.drain[i];place(g,h.x-a.s*(3+4*q),h.y+5+10*q,0,1);
    poly(g,gold,[-3,-3,0,-1,3,-3,0,2]);g.restore();
  }
  g.restore();
}});
// 공격 강화가 남아 있을 때만 손목을 따라 움직인다. 보폭에 따라 칼을 눕히고 평타를 따라 휘두른다.
function carry(g,a,w,v,front,name,pose,step){
  var hand=M.wrist(a,name,pose),still=v.calmN,l=!still&&w.lunge,k=l?sin(pi*l.t):0;
  var walk=!still&&w.t<1?sin(pi*w.t):0,u=w.u,own=u.id===a.id;
  var turn=l?Math.atan2(l.dy,l.dx*(u.face<0?-1:1)):0;
  var angle=((own?-1.10:-.88)+hand.angle+walk*(step===2?.26:.57))*(1-k)+(turn+.12)*k;
  place(g,hand.x,hand.y,angle,hand.z*(own?(a.big?.35:.28):.18)*(1+k*.42));
  if(k)stroke(g,1,2,64,-10,-36*k,20*k,red,pale);
  if(own&&!M.compact(v))stroke(g,-10,0,-14+walk*11,-24-walk*19,12,7,deep,red);
  blade(g,a.big,k,!own);g.restore();
}
M.solo.shanks={floor:1,delay:.12,span:.78,
  scene:function(g,p){
    var a=p.plume;if(!a||a.cut||a.end)return;
    place(g,a.x,a.y,a.angle,1);
    for(var s=-1;s<=1;s+=2)stroke(g,6,s*4,a.len+6,s*6,s*6,1.6,deep,gold);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.plume;if(!a||!a.end||!M.visibleCaster(v,a)||v.calmN)return;
    for(var i=0;i<a.allies.length;i++){
      var w=v.vu[a.allies[i]],r=w&&M.worn(v,w,'rally');if(!r||r.a!==a)continue;
      var q=ramp((t-.045*(i%4))/.82),arc=sin(q*pi),d=a.len*(1-.19*(i%4));
      var x=a.x+a.dx*d,y=a.y+a.dy*d,dx=w.x*16+8-x,dy=w.y*16+5-y;
      var px=x+q*dx,py=y+q*dy-arc*(14+i%3*7);
      stroke(g,px,py,x+dx,y+dy,-arc*11,4*arc,deep,red);
      place(g,px,py,Math.atan2(dy,dx)+arc,.78*arc);feather(g);g.restore();
    }
  }
};
})(DS);
