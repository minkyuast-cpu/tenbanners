// 킹. 커지는 심장 소리에 맞춰 풀무가 오므라든다. 처음 나눈 창은 시전자가 쓰러져도 가호만큼 남는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#171127',iron='#393957',silver='#cedafb',wine='#7d1737',red='#ff1944',pink='#ff8e8b';
var bronze='#a64a20',amber='#ff8726',gold='#ffbf2d',sun='#ffe974',white='#fffee3',mint='#67ffd8';
function read(c,events,i){
  var a=c.pump,v=c.V,e=events[i],b={at:v.gclk,heal:[],clean:[],gauge:[]},seen=Object.create(null);
  a.beats.push(b);if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.dead||w.u.side!==c.u.side)continue;
    if(h.t==='heal'&&h.v>0&&!h.drain)b.heal.push(h.id);
    if(h.t==='gauge'&&h.v>0&&h.by===a.id)b.gauge.push(h.id);
    if(h.t==='cleanse')b.clean.push(h.id);
    // 같은 묶음 뒤에서 덮어쓴 강화는 세기와 대상이 같아도 이번 창과 무관하다.
    if(a.beats.length===1&&h.t==='buff'&&h.s==='atk'&&!seen[h.id]){
      seen[h.id]=true;
      if(M.bestow(c,events,i,'atk',carry))a.party.push(h.id);
    }
  }
  if(!M.visibleCaster(v,a))return;
  c.boom(e.last?'quakeHit':'boom').shake(e.last?(a.big?.33:.23):.13);
  if(e.last)c.sfx('heal');
  if(!v.calmN)c.light(c.v.x,c.v.y-2,e.last?42:29,e.last?gold:red,e.last?.58:.35,e.last?.51:.24);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('king',big),{guest:'king',own:1,tier:big?5:4,
    motion:big?'큰 나팔을 네 번 울려 세 갈래 창 펼치기':'심장이 두 번 뛰며 붉은 창 나누기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(.26).castPose(big?gold:red);
      var a=M.bindCast(c,'pump',read,{source:c.v,big:big,s:c.u.face<0?-1:1,beats:[],times:M.beatTimes(c.S),party:[]});
      c.fx('pulseBox',{a:a,dur:c.e.dur+1.12});
    },cancel:M.cancelCast
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function heart(g,x,y,k,c){
  place(g,x,y,0,k);
  poly(g,ink,[0,-6,4,-10,9,-10,13,-6,13,0,0,13,-13,0,-13,-6,-9,-10,-4,-10]);
  poly(g,c,[0,-3,5,-8,8,-8,11,-5,11,-1,0,10,-11,-1,-11,-5,-8,-8,-5,-8]);
  poly(g,white,[-9,-2,-9,-5,-7,-7,-5,-6]);g.restore();
}
function glint(g,x,y,k,c){
  place(g,x,y,0,k);
  poly(g,c,[0,-10,2,-2,8,0,2,2,0,10,-2,2,-8,0,-2,-2]);
  poly(g,white,[0,-7,1,-1,6,0,1,1,0,7,-1,1,-6,0,-1,-1]);g.restore();
}
// 창자루의 회전축은 쥔 손. 찌를 때 양쪽 날이 벌어지고 맞으면 충격으로 뒤로 접힌다.
function carry(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(w.rally,name,still?'':pose),l=!still&&w.lunge;
  var hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0,walk=!still&&w.t<1?sin(pi*w.t)*(step===2?-1:1):0;
  var thrust=l?sin(pi*sat(l.t)):0,angle=-1.04+.5*h.angle+.2*walk-.47*hit;
  if(l){
    var turn=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=Math.atan2(sin(turn),cos(turn))*thrust;
  }
  var b=a.beats[a.beats.length-1],kick=still?0:sin(pi*sat((v.gclk-b.at)/.34));
  place(g,h.x,h.y,angle,(a.big?.43:.4)*h.z*(1+.15*thrust+.11*kick-.1*hit));
  var x=12+5*thrust-2*hit;
  box(g,ink,-9,-2.1,x+11,4.2);box(g,gold,-8,-.85,x+10,1.7);
  g.translate(x,0);
  poly(g,red,[0,0,-8-3*walk,8,-7,4,-15,5+6*walk+5*hit-4*thrust,-8,0]);
  if(a.big)for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*(.18*thrust-.17*hit),1);g.scale(1,s);
    poly(g,ink,[-3,1,3,8,17,8,10,3,5,3,4,0]);
    poly(g,gold,[0,1,4,6.5,13,6.5,9,4.5,4,4.5,3,1]);g.restore();
  }
  poly(g,ink,[-2,0,6,-5,22,0,6,5]);poly(g,a.big?gold:red,[0,0,6,-3.3,18,0,6,3.3]);
  poly(g,white,[3,0,6,-2.9,18,0]);box(g,ink,-2,-4,5,8);box(g,kick>.08||thrust>.08?white:red,-1,-2.5,3,5);
  if(thrust&&!M.compact(v))stroke(g,7,-5,33,0,-4,5*thrust,a.big?gold:red,white);
  g.restore();
}
// 화면 위쪽 끝에선 아래로 옮긴다. 앞줄 병사의 체력 줄까지 비우도록 가용 높이를 먼저 잰다.
function seat(v,w,a){
  var x=w.x*16+8,y=w.y*16+8,top=y-v.cam.y,W=v.W/v.k,H=v.H/v.k,under=top<46&&H-top>top;
  var k=Math.min(.91,W/(a.big?145:96),Math.max(.43,((under?H-top:top)-31)/(a.big?40:36)));
  var r=(a.big?65:44)*k;
  return {x:Math.max(v.cam.x+r,Math.min(v.cam.x+W-r,x)),y:y+(under?1:-1)*(29+18*k),k:k};
}
// 양끝의 풀무가 접히면 나팔 끝으로 공기가 밀려 나간다. 각성은 네 번째에 네 칸 모두 불이 켜진다.
function bellows(g,big,n,q,small){
  var x=34-9*q,d=(x-12)/4;
  box(g,ink,8,-10,31,21);box(g,iron,11,-8,27,17);
  for(var i=0;i<4;i++){
    var j=12+d*i;
    poly(g,ink,[j,-7,j+d*.5,-10,j+d,-7,j+d,8,j+d*.5,11,j,8]);
    poly(g,i<n?red:wine,[j,-6,j+d*.48,-9,j+d*.48,9,j,6]);box(g,pink,j,-6,1,8);
  }
  box(g,ink,x-1,-12,6,24);box(g,gold,x,-10,3.5,20);box(g,white,x,-10,1.5,17);
  box(g,ink,x+3,-4,39-x,8);box(g,silver,x+4,-2,37-x,3);
  if(!big){
    box(g,ink,37,-8,6,16);box(g,red,38,-6,4,12);box(g,white,39,-6,2,4);return;
  }
  place(g,34,0,-.08-.17*q,1);
  poly(g,ink,[0,-4,10,-6,23,-16,24,16,10,6,0,4]);
  poly(g,bronze,[1,-3,11,-5,22,-13,22,13,11,5,1,3]);
  poly(g,gold,[1,-3,11,-5,22,-13,22,6,10,2,1,1]);
  poly(g,white,[2,-2,12,-4,21,-11,21,-7,12,-2]);
  oval(g,23,0,7,16,ink);oval(g,23,0,5.6,14.7,sun);oval(g,24,0,4.2,12.6,wine);
  oval(g,24,0,2.6,6+4*q,q>.44?white:amber);g.restore();
  if(!small){
    box(g,ink,11,8,26,7);box(g,bronze,12,9,24,5);
    for(i=0;i<4;i++)box(g,i<n?sun:ink,13+6*i,10,4,3);
  }
}
function pump(g,a,d,still,small){
  var n=a.beats.length,span=a.end?.63:a.times[n]-a.times[n-1],f=sat(d/span);
  var q=still?.48:out((d+.012)/.12)*(1-ramp((f-.22)/.7)),big=a.big;
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    bellows(g,big,n,q,small);
    if(!small&&d<.42){
      var t=out(d/.42),x=(big?60:42)+t*16;
      for(var i=-1;i<=1;i++)stroke(g,x,i*6,x+14*(1-t),i*(12+6*t),i*3,4*(1-t),big?gold:red,white);
    }
    g.restore();
  }
  place(g,0,0,0,.91+.12*q);
  if(!small){
    place(g,0,0,a.s*(n-1+f)*pi/6,1);
    for(var k=0;k<12;k++){g.rotate(pi/6);box(g,ink,-3,-17,6,4);box(g,big?gold:silver,-2,-16,4,3);}
    g.restore();
  }
  oval(g,0,0,15,15,ink);oval(g,0,0,13.6,13.6,big?gold:silver);
  oval(g,0,0,11.6,11.6,ink);oval(g,0,1,10.7,10.7,wine);
  heart(g,0,-.3,.68+.23*q,red);
  poly(g,white,[-10,0,-4,0,-2,-3,0,2,3,-6,5,0,10,0,10,1,4,1,3,-1,0,6,-2,0,-3,1,-10,1]);
  g.restore();
}
// 박자마다 실제로 회복한 사람에게만 작은 심장. 풀린 상태와 찬 게이지는 위치와 색으로 구별한다.
function signs(g,b,d,v){
  if(d>.38)return;
  var u=v.calmN?.47:sat(d/.38),q=out(u),lists=[b.heal,b.gauge,b.clean],count=0;
  g.save();g.globalAlpha*=1-ramp((u-.57)/.43);
  for(var k=0;k<3;k++)for(var i=0;i<lists[k].length;i++){
    var w=v.vu[lists[k][i]];
    if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
    place(g,w.x*16+8,w.y*16+8,0,1);g.scale(w.u.face<0?-1:1,1);
    if(!k)heart(g,-10,-2-7*q,.29+.08*q,mint);
    if(k===1)poly(g,sun,[-5,12-3*q,0,8-3*q,5,12-3*q,0,11-3*q]);
    if(k===2)glint(g,10,-5-7*q,.75,'#c69cff');
    g.restore();
    if(++count>=(M.compact(v)?6:16)){g.restore();return;}
  }
  g.restore();
}
// 풀무의 관을 발밑까지 뻗는다. 공기가 차오른 부분만 부풀었다가 다음 박자에 가라앉는다.
function pipes(g,r,x,y,d,big,small){
  var q=small?0:sin(pi*sat(d/.42)),z=r.k;
  for(var s=-1;s<=1;s+=2){
    var a=r.x+s*26*z,b=r.x+s*(43+5*q)*z,c=x+s*9;
    g.beginPath();g.moveTo(a,r.y);
    g.bezierCurveTo(b,r.y,b,y,c,y);
    g.strokeStyle=ink;g.lineWidth=(4.5+q)*z;g.stroke();
    g.strokeStyle=big?bronze:iron;g.lineWidth=(2.8+q)*z;g.stroke();
    if(!small){
      g.strokeStyle=big?gold:pink;g.lineWidth=1.1*z;g.stroke();
    }
  }
}
// 기계는 병사 뒤에, 맥박은 발밑에 눕힌다. 커져도 얼굴과 체력 줄을 가로지르지 않는다.
function wave(g,x,y,u,big,last){
  var r=(last?big?86:70:54)*out(u)+9,h=last?14:8;
  place(g,x,y+5,0,1);g.globalAlpha*=1-ramp((u-.51)/.49);g.lineJoin='round';
  g.beginPath();g.moveTo(-r,0);
  for(var i=0;i<2;i++){
    var s=i?-1:1,z=-r*.34*s;
    g.quadraticCurveTo(-r*.86,-r*.36*s,-r*.3,z);
    g.lineTo(-9,z);g.lineTo(-6,z-4);g.lineTo(-3,z+4);g.lineTo(0,z-h);
    g.lineTo(4,z+h*.6);g.lineTo(7,z-3);g.lineTo(10,z);g.lineTo(r*.3,z);
    g.quadraticCurveTo(r*.86,-r*.36*s,r,0);g.scale(-1,1);
  }
  g.strokeStyle=ink;g.lineWidth=4.6;g.stroke();
  g.strokeStyle=big?gold:red;g.lineWidth=3.1;g.stroke();
  g.strokeStyle=white;g.lineWidth=1.15;g.stroke();g.restore();
}
X.kind('pulseBox',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),b=a.beats[a.beats.length-1];if(!w||!b)return;
  var d=v.gclk-b.at,small=M.compact(v);
  if(v.onScreen(w.x,w.y)&&(!a.end||d<.71)){
    var r=seat(v,w,a),fade=a.end&&!v.calmN?ramp((d-.29)/.42):0;
    g.save();g.globalAlpha*=.78*(1-fade);
    pipes(g,r,w.x*16+8,w.y*16+13,d,a.big,small);g.restore();
    if(!v.calmN&&d<.56)wave(g,w.x*16+8,w.y*16+8,d/.56,a.big,!!a.end);
    place(g,r.x,r.y,0,r.k);g.globalAlpha*=1-fade;
    pump(g,a,d,v.calmN,small);g.restore();
  }
  signs(g,b,d,v);
}});
// 각성의 마지막 숨이 양 나팔에서 돌아 나와 아직 들고 있는 창에 닿는다.
M.solo.king={floor:1,delay:.03,span:1.06,
  scene:function(g,p){
    var a=p.pump,w=a&&a.source;if(!w||w.gone||w.u.dead||w.u.veil||a.cut)return;
    var u=sat((p.t-p.mark)/.41);if(u>=1)return;
    for(var s=-1;s<=1;s+=2)glint(g,p.x+s*(38+out(u)*30),p.y-4-8*u,1.4*(1-u),a.big?gold:red);
  },
  draw:function(g,p,t,v){
    var a=p.pump,w=a&&a.end&&M.visibleCaster(v,a);
    if(!w||M.compact(v)&&!D.direction.finishPreview(v))return;
    var r=seat(v,w,a),count=0;
    for(var i=0;i<a.party.length;i++){
      var z=v.vu[a.party[i]],item=z&&M.worn(v,z,'rally');
      if(!item||item.a!==a||!v.onScreen(z.x,z.y))continue;
      var s=(count%2?-1:1)*a.s,u=sat(t*1.39-.047*count++),q=sat(u/.72);
      var x=r.x+s*56*r.k,y=r.y-4*r.k,tx=z.x*16+8+(z.u.face<0?-9:9),ty=z.y*16-1;
      if(q<1){
        var dx=tx-x,dy=ty-y,reach=s*(23+count*2),k=4*q*(1-q);
        var px=x+q*dx+k*reach,py=y+q*dy+k*(6*count-11);
        var back=Math.max(0,q-.17),b=4*back*(1-back);
        stroke(g,x+back*dx+b*reach,y+back*dy+b*(6*count-11),px,py,-8*s,4.4,gold,white);
        heart(g,px,py,.34+.11*k,count%2?red:gold);
      }else if(u<1){
        var fan=sin(pi*(u-.72)/.28);
        for(var j=-1;j<=1;j++)stroke(g,tx,ty,tx+j*10*fan,ty-(19-4*j*j)*fan,j*5,3*fan,gold,white);
        glint(g,tx,ty,fan,gold);
      }
      if(count===7)break;
    }
  }
};
})(DS);
