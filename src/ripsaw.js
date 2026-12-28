// 톱바퀴를 돌리는 쇠사슬. 마지막에 적을 긁던 바퀴가 되감겨 방패가 된다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sin=Math.sin,pi=Math.PI,sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out;
var ink='#180f22',iron='#343049',steel='#8999b4',edge='#d8f5ff',white='#fffdeb',
    red='#c11237',rust='#84152f',fire='#ff5621',gold='#ffbc26',hot='#fff281';
function read(c,events,i){
  var e=events[i],v=c.V,a=c.ripsaw,b={at:v.gclk,hits:[],pushed:[]};
  a.teeth++;a.bite=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(h.id===a.id){
      if(!e.last)continue;
      if(h.t==='leap'&&h.dash)a.dash=[h.x,h.y];
      if(h.t==='taunt')a.taunt=h.ids;
      if(h.t==='buff'&&h.s==='shd'&&h.p>0&&M.lastBuff(events,i)&&M.ward(c,w,h,guard))c.sfx('shieldUp');
    }else if(!w.u.veil&&e.ids&&e.ids.indexOf(h.id)>=0){
      if(h.t==='hit'&&h.series===c.qid&&h.by===a.id&&h.v>0&&h.type==='phys')b.hits.push(h.id);
      // 벽 앞에서는 밀기 사건만 오고 칸이 그대로다.
      if(h.t==='knock'&&(h.x!==w.tx||h.y!==w.ty))b.pushed.push(h.id);
    }
  }
  if(e.last)a.end=v.gclk;
  if(!b.hits.length)return;
  if(e.last){
    c.boom('slash').shake(a.big?.4:.26).stop(a.big?.078:.045);
    if(!c.calm)c.light(c.cx,c.cy,39,gold,.67,.31);
  }else if(a.teeth===1)c.boom('fireRoar').shake(.16);
  else if(a.teeth%7===0&&v.gclk-(a.sound||a.at)>.14){a.sound=v.gclk;c.sfx('zap');}
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('denji',big),{tier:big?5:4,guest:'denji',own:1,
    motion:big?'쌍톱을 엇갈려 긋고 두 바퀴로 막기':'톱바퀴를 되감아 방패로 쓰기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.62:.4).castPose(gold).sfx('charge');
      var o=c.e.from||[c.ux,c.uy],t=c.tiles[c.tiles.length-1]||o;
      var dx=t[0]-o[0],dy=t[1]-o[1];
      var a=M.bindCast(c,'ripsaw',read,{big:big,x:o[0]*16+8,y:o[1]*16+8,ang:Math.atan2(dy,dx),
        len:Math.hypot(dx,dy)*16,span:c.e.dur,teeth:0,taunt:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('sawRail',{a:a,dur:a.span+1.08});
        c.fx('sawBite',{a:a,dur:a.span+.72});
      }
    },cancel:M.cancelCast
  });
});
function live(v,a){
  var w=v.vu[a.id];return !a.cut&&!v.sim.result&&w&&!w.gone&&!w.u.dead&&!w.u.veil;
}
// 바깥 갈고리는 회전하고 볼트의 반사광은 위에 머문다. 남은 보호막에 따라 날이 안으로 들어간다.
function saw(g,x,y,size,r,big,small,k){
  place(g,x,y,0,size);
  var n=small?7:11,h=12+5*k,i;
  g.save();g.rotate(r);
  oval(g,0,0,12,12,ink);
  for(i=0;i<n;i++){
    g.rotate(2*pi/n);
    poly(g,ink,[9,-5,h+1,-3,h+2,4,h-3,2,10,6]);
    poly(g,big?gold:steel,[10,-3,h,-2,h+1,2,h-3,1,10,4]);
    poly(g,big?hot:white,[10,-3,h,-2,h+1,2,h-1,0]);
  }
  oval(g,0,0,11,11,big?red:edge);oval(g,0,0,9.5,9.5,ink);
  for(i=0;i<3;i++){
    g.rotate(2*pi/3);
    poly(g,big?fire:red,[1,-3,6,-7,9,-4,8,3,6,-1,1,3]);
    poly(g,big?white:gold,[1,-3,6,-7,9,-4,6,-5]);
    if(!small)oval(g,6,-3,1,1,ink);
  }
  g.restore();
  oval(g,0,0,5,5,ink);oval(g,0,0,3.7,3.7,big?gold:fire);
  oval(g,-.6,-.9,2,2,white);g.restore();
}
function belt(g,d,t,big,small){
  if(d<=0)return;
  poly(g,ink,[0,-3,d,-3,d,3,0,3]);
  poly(g,fire,[0,-1.8,d,-1.8,d,1.8,0,1.8]);
  for(var i=(t*89)%9;i<d;i+=9){
    place(g,i,0,0,1);
    poly(g,iron,[-4,-2,3,-3,5,0,3,3,-4,2,-5,0]);
    poly(g,big?gold:edge,[-4,-2,3,-3,4,-1,-3,-.5]);
    if(!small)oval(g,1,0,1,1,white);g.restore();
  }
}
// 5칸의 공격선과 사람이 멈춘 칸은 다르다. 두 쇠사슬이 닫힐 때만 서로 자리를 바꾼다.
X.kind('sawRail',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!live(v,a))return;
  var small=M.compact(v),still=v.calmN,t=still?0:v.gclk-a.at,u=still?.74:sat(t/a.span),
      age=a.end==null?0:v.gclk-a.end,back=still?0:ramp((age-.08)/.56),open=still?1:out(u*4),
      y=a.big?(8+13*sin(pi*u))*(1-2*ramp((u-.72)/.28)):7,spin=still?0:9*t+a.teeth*.22;
  if(age>1.03)return;
  var stop=a.dash?Math.hypot(a.dash[0]*16+8-a.x,a.dash[1]*16+8-a.y):0;
  place(g,a.x,a.y+3,a.ang,1);g.globalAlpha*=1-ramp((age-.39)/.64);
  var end=a.len*open;
  stroke(g,0,0,end+7,0,0,6,rust,fire);
  stroke(g,1,0,end+7,0,0,2,gold,white);
  for(var s=a.big?-1:1;s<=1;s+=2){
    var dx=a.len*(.08+.92*u)+(s<0?-6:0)*sin(u*pi),dy=s*y*open;
    dx+=(stop-dx)*back;dy*=1-back;
    place(g,0,0,Math.atan2(dy,dx),1);
    belt(g,Math.hypot(dx,dy),t,a.big,small);g.restore();
    var z=(small?.63:a.big?1.15:1.02)*(.59+.41*open)*(1-.71*back);
    if(!small)stroke(g,dx-31,dy+s*18,dx+10,dy,-s*12,7*z,red,hot);
    saw(g,dx,dy,z,s*spin,a.big,small,1);
  }
  g.restore();
}});
function chips(g,x,y,t,size){
  place(g,x,y,0,size);
  for(var i=0;i<5;i++){
    var u=(t+i*.37)%1,k=1-u,xx=-(13+i*3)*u,yy=-(4+i%3*9)*u+10*u*u;
    stroke(g,xx+9*k,yy+3*k,xx,yy,0,2.6*k,i%2?fire:gold,white);
  }
  g.restore();
}
X.kind('sawBite',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,b=a.bite;if(!b||!live(v,a))return;
  var age=v.gclk-b.at,small=M.compact(v),fin=a.end!=null,k=v.calmN?.5:out(age/.32);
  if(fin&&!small&&age>.1&&age<.66){
    // 도발당한 적만 발밑에 작은 이빨이 생겨 돌진한 쪽을 가리킨다.
    var target=v.vu[a.id],q=(age-.1)/.56;
    for(var i=0;i<a.taunt.length;i++){
      var foe=v.vu[a.taunt[i]];if(!foe||foe.gone||foe.u.dead||foe.u.veil)continue;
      place(g,foe.x*16+8,foe.y*16+15,Math.atan2(target.y-foe.y,target.x-foe.x),sin(q*pi));
      poly(g,ink,[-4,-4,6,0,-4,4,-1,0]);
      poly(g,gold,[-2,-2,4,0,-2,2,0,0]);g.restore();
    }
  }
  if(age>(fin?.48:.12))return;
  for(var j=0;j<b.hits.length;j++){
    var id=b.hits[j],w=v.vu[id];if(!w||w.gone||w.u.veil)continue;
    var sign=v.calmN?1:(j+a.teeth)%2?-1:1;
    place(g,w.x*16+8,w.y*16+8,a.ang,small?.61:1);
    g.globalAlpha*=1-ramp(age/(fin?.48:.12));
    if(!small)chips(g,3,3,4*(v.gclk-a.at)+.16*j,fin?1.28:.8);
    if(fin){
      g.rotate(sign*.88);
      stroke(g,-15+8*k,0,12+12*k,0,2,6,red,white);
      if(b.pushed.indexOf(id)>=0)stroke(g,-6,10,13+12*k,-14,-4,6,fire,hot);
    }else stroke(g,-5,sign*6,6,-sign*6,1,3,gold,white);
    g.restore();
  }
}});
// 앞축이 평타 방향으로 튀어나가고, 뒤축은 지면에 남는다. 방패가 약해지면 차례로 덮개가 벗겨진다.
function guard(g,a,w,v){
  var r=w.vow,still=v.calmN,small=M.compact(v),k=sat(r.shd.p/r.full);
  var t=still?0:v.gclk-a.end,l=!still&&w.lunge,h=l?sin(pi*l.t):0,
      step=!still&&w.t<1?sin(pi*w.t):0,block=still||r.block==null?0:1-ramp((v.gclk-r.block-.04)/.29);
  var turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var spin=t*2.7+(l?l.t*4:0)+(step?w.t*3.59:0)-block*2;
  if(a.big){
    if(step||h)stroke(g,-7,0,-17-9*step-6*h,-1,1,4,fire,hot);
    saw(g,-7,-3+step,.23+.057*k,spin,true,true,k);
  }
  place(g,0,-6,turn,1);
  var d=9+7*h+step-1.7*block,y=2+step-4*h;
  place(g,1,2,Math.atan2(y-2,d),1);belt(g,d,t,a.big,true);g.restore();
  if(h)stroke(g,6,-5,d+4,7,-13,7*h,red,hot);
  if(!small&&step)chips(g,d,7,t*4,.59*step);
  place(g,d,y,-.32*h,.86+.18*k+.28*block+.24*h);
  saw(g,0,0,a.big?.433:.38,spin,a.big,true,k);
  for(var i=-1;i<=1;i++){
    if(k<(i+1)*.34)continue;
    place(g,0,0,i*(.69+.37*block),1);
    poly(g,ink,[4,-3,8,-4,10,-1,9,3,4,3,6,0]);
    poly(g,a.big?gold:edge,[5,-2,8,-3,9,0,8,2,6,2,7,0]);
    poly(g,fire,[7,-2,9,0,7,1]);g.restore();
  }
  if(block){
    stroke(g,6,-12,6,12,-13,5*block,fire,white);
    if(!small)chips(g,10,0,t*4,block);
  }
  g.restore();g.restore();
}
M.solo.denji={floor:0,delay:.06,span:.88,
  scene:function(g,p){
    var a=p.ripsaw;if(!a||a.cut||a.end!=null||p.t>.35)return;
    var pull=sin(pi*sat(p.t/.3));
    place(g,a.x,a.y+2,a.ang,1);
    stroke(g,2,2,-9-16*pull,-3-6*pull,2,3,ink,edge);
    place(g,-9-16*pull,-3-6*pull,.21,1);
    poly(g,ink,[-3,-7,2,-6,2,6,-3,7]);
    poly(g,fire,[-2,-6,1,-5,1,5,-2,6]);g.restore();g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.ripsaw;if(!a||a.end==null||!live(v,a))return;
    var w=v.vu[a.id],r=M.worn(v,w,'vow');if(!r||r.a!==a)return;
    var x=w.x*16+8,y=w.y*16+6,k=ramp(t*1.63),small=M.compact(v);
    // 30타 끝에 펼쳐진 두 줄이 실제 착지한 자리로 돌아와 한 겹씩 잠긴다.
    for(var s=-1;s<=1;s+=2){
      place(g,x,y,a.ang+s*(.71-k*.56),small?.73:1);g.scale(1,s);
      var reach=(1-k)*Math.hypot(a.x+a.len*Math.cos(a.ang)-x,a.y+a.len*sin(a.ang)-y),dy=24-10*k;
      stroke(g,reach+20,-dy-19*(1-k),-20,-dy,22+15*k,10,red,gold);
      stroke(g,reach+15,-dy-18*(1-k),-14,-dy,18+13*k,4,fire,white);
      for(var i=0;i<4;i++){
        place(g,0,0,i*.48-.41,1);
        var b=-24+(k*11)-3*sin(pi*t);
        poly(g,ink,[-4,b+3,-4,b-2,4,b-7,4,b+2]);
        poly(g,i%2?fire:gold,[-3,b+2,-3,b-1,3,b-5,3,b+1]);
        poly(g,white,[-3,b-1,3,b-5,2,b-3]);g.restore();
      }
      g.restore();
    }
  }
};
})(DS);
