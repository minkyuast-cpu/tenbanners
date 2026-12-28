// 방망이로 엽전 징을 친다. 기본은 먼저 씻고 두 번째에 무기를 준다. 각성은 첫 울림에 이미 무기를 받는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#22172e',wood='#85392a',amber='#cc6020',gold='#ffb823',sun='#ffe778',white='#fffece';
var pine='#08464b',jade='#07b57a',mint='#65fff1',violet='#b082ff',red='#ed2940';
function read(c,events,i){
  var a=c.mallet,v=c.V,e=events[i],b={at:v.gclk,heal:[],clean:[],gauge:[]};
  a.taps.push(b);
  // 같은 묶음의 뒤쪽에 똑같은 강화가 또 있으면, 그 강화는 이번 징이 준 것이 아니다.
  var seen=Object.create(null);
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.dead||w.u.side!==c.u.side)continue;
    if(h.t==='cleanse')b.clean.push(h.id);
    if(h.t==='gauge'&&h.by===a.id&&h.v>0)b.gauge.push(h.id);
    if(h.t==='heal'&&h.v>0&&!h.drain)b.heal.push(h.id);
    if(h.t==='buff'&&h.s==='atk'&&!seen[h.id]&&(a.big?a.taps.length===1:e.last)){
      seen[h.id]=true;
      if(!M.bestow(c,events,i,'atk',carry))continue;
      a.strike=b.at;a.party.push(h.id);
    }
  }
  if(!M.visibleCaster(v,a))return;
  c.sfx(e.last?'slam':'punch').shake(e.last?.3:.13);
  if(e.last)c.sfx(a.big?'coinLand':'buff');
  if(!v.calmN)c.light(c.v.x,c.v.y-1,e.last?44:26,a.big?gold:mint,e.last?.56:.31,e.last?.48:.23);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sinbi',big),{guest:'sinbi',own:1,tier:big?5:4,
    motion:big?'세 번 쳐서 창마다 불 켜고 금화 뿌리기':'징을 두드려 초록 방망이 나누기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(.21).castPose(jade);
      var a=M.bindCast(c,'mallet',read,{big:big,s:c.u.face<0?-1:1,source:c.v,
        times:M.beatTimes(c.S),taps:[],party:[]});
      c.fx('coinGong',{a:a,dur:c.e.dur+1.2});
    },cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function spark(g,x,y,k,c){
  place(g,x,y,0,k);
  poly(g,c,[0,-9,2,-2,8,0,2,2,0,9,-2,2,-8,0,-2,-2]);
  poly(g,white,[0,-6,1,-1,5,0,1,1,0,6,-1,1,-5,0,-1,-1]);g.restore();
}
function fire(g,x,y,k,r,c){
  place(g,x,y,r,k);
  g.fillStyle=c;g.beginPath();g.moveTo(0,-10);g.bezierCurveTo(-1,-5,10,-1,3,5);
  g.bezierCurveTo(-2,9,-9,2,-4,-5);g.quadraticCurveTo(-3,-2,0,-10);g.fill();
  oval(g,0,2,2.5,3.7,white);g.restore();
}
// 징과 날아가는 엽전의 같은 네모 구멍. 위쪽 금테만 빛을 받는다.
function coin(g,x,y,k,turn,large){
  place(g,x,y,0,k);
  var f=.11+.89*Math.abs(cos(turn));
  oval(g,1,1,1+16*f,17,ink);
  g.scale(f,1);
  oval(g,0,0,16.6,16.6,ink);oval(g,0,0,15.4,15.4,amber);
  oval(g,-.7,-1,14.7,14.5,white);oval(g,0,0,13.8,13.8,gold);
  if(large){
    oval(g,0,0,12,12,wood);oval(g,0,.6,11.1,10.7,sun);
    oval(g,0,-.6,10.4,9.8,amber);oval(g,.6,.5,9.4,9,gold);
    for(var i=0;i<4;i++){
      g.rotate(pi/2);
      poly(g,wood,[0,-11,2.4,-8,0,-6,-2.4,-8]);
      poly(g,white,[0,-11,1.7,-8,0,-7,-1.7,-8]);
    }
  }
  box(g,sun,-5,-4,10,10);box(g,wood,-5,-5,10,9.5);box(g,ink,-3.5,-3.4,7,7);
  poly(g,white,[-13,-5,-6,-14,-3,-14,-12,-2]);g.restore();
}
// 손잡이 끝을 축으로 돌린다. 실제 무기에는 작은 크기에서도 남는 금테와 두꺼운 매듭만 쓴다.
function mallet(g,big,small){
  var rim=big?gold:jade,lit=big?white:mint;
  // 손에 든 것은 한 부대가 오래 함께 그리므로 손잡이와 양쪽 테를 한 번씩만 칠한다.
  if(small){
    box(g,ink,-6,-3,28,6);box(g,gold,-4,-1.6,25,3.2);
    box(g,ink,15,-12,16,24);box(g,rim,17,-10,12,20);
    box(g,pine,16,-5,14,10);box(g,lit,17,-10,12,2);
    poly(g,big?white:sun,[17,0,23,-5,29,0,23,5]);box(g,big?red:pine,21,-2,4,4);
    return;
  }
  box(g,ink,-6,-3,31,6);box(g,wood,-5,-2,30,4);box(g,gold,-5,-2,30,1.6);
  box(g,ink,-6,-3.5,6,7);box(g,rim,-5,-2.5,4,5);
  for(var i=0;i<4;i++)poly(g,i%2?red:wood,[-1+3*i,-2,2+3*i,-2,4+3*i,2,1+3*i,2]);
  box(g,sun,11,-3,3,6);
  place(g,23,0,0,1);
  poly(g,ink,[-8,-9,-6,-12,6,-12,8,-9,7,0,8,9,6,12,-6,12,-8,9,-7,0]);
  box(g,pine,-6,-9,12,18);box(g,jade,-2,-8,6,16);box(g,mint,3,-9,2,18);
  for(var s=-1;s<=1;s+=2){
    box(g,ink,-8,s*8-3,16,6);box(g,rim,-7,s*8-2,14,4);box(g,lit,-6,s*8-2,11,1.6);
  }
  poly(g,ink,[-7,0,0,-7,7,0,0,7]);poly(g,big?gold:sun,[-5,0,0,-5,5,0,0,5]);
  box(g,big?red:pine,-2,-2,4,4);g.restore();
}
function carry(g,a,w,v,front,name,pose,step){
  var still=v.calmN,q=M.wrist(w.rally,name,still?'':pose),l=!still&&w.lunge;
  var t=still?1:v.gclk-a.strike,walk=!still&&w.t<1?sin(pi*w.t)*(step===2?-1:1):0;
  var swing=l?sin(pi*l.t):0,angle=-.98+q.angle*.6+.32*walk;
  if(l){
    var turn=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=swing*(Math.atan2(sin(turn),cos(turn))-.42*cos(pi*l.t));
  }
  var k=(a.big?.405:.36)*q.z*(1+.23*swing+.21*sin(pi*sat(t/.32)));
  place(g,q.x,q.y,angle,k);
  if(swing&&!M.compact(v)){
    stroke(g,3,-23,23,0,-14,10*swing,a.big?gold:jade,white);
    fire(g,22,-12,1.1*swing,.4,a.big?gold:mint);
  }
  mallet(g,a.big,true);
  if(a.big)poly(g,red,[-3,0,-10,10+5*walk,-11,6,-15,8-3*swing]);
  g.restore();
}
// 아파트의 양 날개. 마지막 울림이 있어야 꼭대기 층까지 불이 들어온다.
function skyline(g,n,t,small){
  for(var s=-1;s<=1;s+=2)for(var i=0;i<(small?1:2);i++){
    var rows=i?4:6,h=rows*6+4,x=s*(i?63:44),up=out((t+.085-.035*i)/.29);
    place(g,x,0,0,1);g.scale(1,up);
    box(g,ink,-10,-h,20,h);box(g,'#4d548a',-9,-h+1,18,h-2);
    box(g,'#262955',4,-h+1,5,h-2);box(g,'#8782bf',-10,-h,20,2);
    box(g,ink,-6,-h-3,8,3);box(g,violet,-6,-h-3,8,1);
    for(var j=0;j<rows;j++){
      var y=-7-j*6;
      box(g,ink,-8,y,11,5);
      for(var b=0;b<2;b++)if((j+b*2+i)%rows<n*rows/3){
        box(g,(j+b+i)%3?gold:mint,-7+b*5,y+1,4,3);
        if(!small)box(g,white,-7+b*5,y+1,4,1);
      }
      if(!small)box(g,violet,5,y+1,2,2);
    }
    g.restore();
  }
}
// 징이 보이지 않는 위쪽 끝에서만 아래에 건다. 좁은 미리 보기에서는 체력 줄 위로 올린다.
function rack(v,w,a){
  var x=w.x*16+8,y=w.y*16+8,cam=v.cam,top=y-cam.y,below=top<49;
  var k=Math.min(1,Math.max(.38,(below?v.H/v.k-top-24:top-27)/45));
  var r=(a.big?74:49)*k,left=cam.x,right=left+v.W/v.k;
  if(x>=left&&x<=right)x=Math.max(left+r,Math.min(right-r,x));
  return {x:x,y:y+(below?21+k*45:-27),k:k};
}
function gong(g,a,t,d,still,small){
  var n=a.taps.length,last=!!a.end,part=n<a.times.length?a.times[n]-a.times[n-1]:.4;
  var raise=still?.67:out((d-.024)/.16)*(last?1:1-.94*ramp((d/part-.64)/.34));
  var recoil=still?0:sin(27*d)*(1-ramp(d/.25))*(last?5:3),s;
  if(a.big)skyline(g,n,still?1:t,small);
  // 붉은 끈 두 가닥으로 매달아 맞은 방향으로 튕긴다.
  var x=15+recoil,h=-18-Math.abs(recoil)*.36;
  for(s=-1;s<=1;s+=2){
    box(g,ink,15+s*21-2.5,-38,5,38);box(g,wood,15+s*21-1.4,-37,3,37);
    box(g,sun,15+s*21-2,-6,4,3);
    stroke(g,15+s*12,-38,x+s*8,h-11,0,4,wood,red);
  }
  poly(g,ink,[-12,-43,1,-40,30,-40,42,-43,38,-35,-9,-35]);
  poly(g,a.big?gold:jade,[-10,-41,0,-39,30,-39,40,-41,37,-36,-8,-36]);
  box(g,a.big?white:mint,-5,-39,40,1.3);
  coin(g,x,h,.97,last&&!still?pi*ramp((d-.17)/.38):0,!small);
  var angle=-1.22-raise*(last?1.22:1.06);
  if(!small&&raise<.8)stroke(g,-32,-24,-6,-25,-15,6*(1-raise),a.big?gold:jade,white);
  place(g,-14,-2,angle,1);mallet(g,a.big,small);g.restore();
  if(still||d>=.29)return;
  var q=out(d/.29),col=a.big?gold:mint;
  spark(g,2,-20,1.6*(1-q),col);
  if(!small)for(var i=0;i<6;i++){
    var r=i*pi/3-.2;
    place(g,2,-20,r,1);
    poly(g,i%2?white:col,[4+13*q,0,6+13*q,2-2*q,7+22*q,0,6+13*q,-2+2*q]);g.restore();
  }
}
// 풀린 상태 이상, 찬 게이지와 실제로 오른 체력을 구별한다. 회복 숫자는 비워 두고 양옆과 발밑만 쓴다.
function signs(g,b,v,d){
  if(d>=.3)return;
  var lists=[b.clean,b.gauge,b.heal],t=v.calmN?.5:sat(d/.3),lift=out(t),count=0;
  g.save();g.globalAlpha*=1-ramp((t-.6)/.4);
  for(var i=0;i<3;i++)for(var j=0;j<lists[i].length;j++){
    var w=v.vu[lists[i][j]];
    if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
    place(g,w.x*16+8,w.y*16+14,0,1);g.scale(w.u.face<0?-1:1,1);
    if(i===0)spark(g,9+lift*3,-12-5*lift,.69,violet);
    if(i===1){
      g.translate(0,6-lift*4);
      poly(g,wood,[-5,2,0,-2,5,2,0,1]);poly(g,sun,[-5,0,0,-3,5,0,0,-1]);
    }
    if(i===2)fire(g,-9,-2-lift*6,.55,-.21,mint);
    g.restore();
    if(++count>=(M.compact(v)?6:16)){g.restore();return;}
  }
  g.restore();
}
// 징에서 튄 금화가 두 갈래로 퍼진 뒤 각각의 무기에 닿는다. 다른 강화로 바뀌면 남은 궤적도 거둔다.
function scatter(g,a,w,v,t){
  var r=rack(v,w,a),x=r.x+15*r.k*a.s,y=r.y-18*r.k,n=0;
  for(var i=0;i<a.party.length;i++){
    var z=v.vu[a.party[i]],item=z&&M.worn(v,z,'rally');
    if(!item||item.a!==a||!v.onScreen(z.x,z.y))continue;
    var j=n++,side=(j%2?1:-1)*a.s,u=sat(t*1.39-.051*j),q=sat(u/.75);
    var tx=z.x*16+8+(z.u.face<0?-9:9),ty=z.y*16-2;
    if(u>0&&u<1){
      var lift=4*q*(1-q),dx=x+q*(tx-x)+side*(36+j*6)*lift,dy=y+q*(ty-y)-lift*(23+3*j);
      if(q<1){
        stroke(g,dx-side*19*(1-2*q),dy-14*q,dx,dy,-7*side,4,a.big?gold:jade,white);
        if(a.big)coin(g,dx,dy,.34+.08*lift,pi*2*q,false);
        else fire(g,dx,dy,.82,side*(.89-q*2),j%2?jade:mint);
      }else{
        var k=sin(pi*(u-.75)*4);
        spark(g,tx,ty,k,a.big?gold:mint);
        fire(g,tx+side*6,ty-9+4*k,.55*k,side*.6,j%2?violet:jade);
      }
    }
    if(n>=7)break;
  }
}
// 징과 금화를 병사 뒤에 놓아 가장 가까운 아군의 회복 숫자까지 읽히게 한다.
X.kind('coinGong',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),b=a.taps[a.taps.length-1];
  if(!w||!b)return;
  var d=v.gclk-b.at,small=M.compact(v);
  if(!a.end||d<.68){
    var r=rack(v,w,a),fade=a.end?ramp((d-.3)/.38):0;
    place(g,r.x,r.y,0,r.k);g.scale(a.s,1);g.globalAlpha*=1-fade;
    gong(g,a,v.gclk-a.at,d,v.calmN,small);g.restore();
  }
  signs(g,b,v,d);
  if(a.end&&!a.big&&!small)scatter(g,a,w,v,d/.94);
}});
// 징이 울릴 때마다 땅을 타고 번지는 파문. 각성의 마지막 울림에는 지붕 끝에서 금화가 솟구친다.
M.solo.sinbi={floor:1,delay:.04,span:1.13,
  scene:function(g,p){
    var a=p.mallet,w=a&&a.source;
    if(!w||w.gone||w.u.dead||w.u.veil||a.cut||!a.taps.length)return;
    var u=sat((p.t-p.mark)/(a.end?.49:.3)),r=out(u)*(a.end?a.big?58:42:30)+7;
    g.globalAlpha*=1-u;
    g.beginPath();g.ellipse(p.x,p.y+6,r,r*.4,0,0,2*pi);
    g.strokeStyle=a.big?sun:mint;g.lineWidth=1.9;g.stroke();
    for(var s=-1;s<=1;s+=2)fire(g,p.x+s*r,p.y+5-u*6,.66,s*.7,s<0?jade:a.big?gold:violet);
  },
  draw:function(g,p,t,v){
    var a=p.mallet,w=a&&a.end&&M.visibleCaster(v,a);
    if(!w||M.compact(v)&&!D.direction.finishPreview(v))return;
    var r=rack(v,w,a);
    for(var i=0;i<12;i++){
      var u=sat(t*1.57-.058*(i%6)),s=i%2?1:-1;
      if(!u||u===1)continue;
      var x=r.x+s*r.k*(48+u*(7*i%39-18)),y=r.y+r.k*(-12+34*u-4*u*(1-u)*(13+i%5*5));
      coin(g,x,y,(.18+i%3*.05)*sin(pi*u),i+u*pi*3,false);
    }
    scatter(g,a,w,v,t);
  }
};
})(DS);
