// 방패를 꽂은 자리에 칼등을 맞댄다. 가운데 박힌 호박빛 돌에서 동료들의 작은 방패가 풀려 나온다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#15172e',dark='#1a2d65',blue='#1857c1',sky='#33bafa',silver='#829cc6',ice='#a9eeff',white='#fffff3';
var copper='#974027',amber='#f3801c',gold='#ffd055',sun='#fff5a2',red='#ed2446';
function read(c,ev,i){
  var v=c.V,a=c.steelVow,ids=ev[i].ids||[];
  a.end=v.gclk;
  while(++i<ev.length){
    var e=ev[i];if(M.beatBoundary(e.t))break;
    var w=v.vu[e.id];
    if(e.t==='taunt'&&e.id===a.id&&e.sk&&!e.g&&e.ids)a.call=e.ids.slice();
    if(!w||w.gone)continue;
    if(e.t==='hit'&&e.v>0&&e.by===a.id&&e.type!=='reflect'&&!w.u.veil&&ids.indexOf(e.id)>=0)
      a.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+8});
    // 겨눈 적과 방패를 받은 동료가 서로 다르다. 이미 더 두꺼운 보호막이 있어도 남은 양은 그쪽을 따른다.
    if(e.t!=='buff'||e.s!=='shd'||e.p<=0||w.u.side!==c.u.side)continue;
    if(M.ward(c,w,e,guard))a.allies.push(e.id);
  }
  if(a.hits.length)c.boom('shieldSlam').sfx('slash').shake(a.big?.39:.24).stop(a.big?.063:.038);
  if(a.allies.length)c.sfx('shieldUp');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('brienne',big),{guest:'brienne',own:1,tier:big?5:4,
    motion:big?'칼을 휘두르고 방패를 열어 동료 감싸기':'방패를 꽂고 둘레를 한 번에 베기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.79:.36).castPose(ice).sfx('guard');
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,s=c.u.face<0?-1:1,left=x-v.cam.x,right=v.W/v.k-left;
      if((s<0?left:right)<70)s=-s;
      var a=M.bindCast(c,'steelVow',read,{x:x,y:y,s:s,big:big,span:c.e.dur,hits:[],allies:[],call:[],
        reach:Math.min(47,Math.max(18,(s>0?right:left)-22))});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('vowSteel',{a:a,dur:c.e.dur+1.21});
        c.fx('vowEdge',{a:a,dur:c.e.dur+.95});
      }
    },cancel:M.cancelCast
  });
});
function glint(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,white,[0,-1,.14,-.15,.82,0,.12,.15,0,1,-.14,.15,-.82,0,-.14,-.15]);g.restore();
}
// 방패의 양쪽 판과 안쪽 가죽을 따로 그린다. 곡면 양옆을 따라 은테와 못이 한 계단씩 내려간다.
function half(g,big,lit){
  poly(g,ink,[-1,-23,6,-19,13,-19,14,-16,17,-15,16,1,13,1,13,7,10,7,10,11,0,21,-1,20]);
  poly(g,silver,[0,-21,6,-17,12,-17,13,-14,15,-14,14,-1,11,-1,11,6,8,6,8,10,0,19]);
  poly(g,lit?ice:blue,[0,-18,7,-15,13,-14,12,-3,10,-2,9,5,0,16]);
  poly(g,lit?blue:dark,[0,-18,6,-15,12,-14,11,-4,8,-4,8,3,0,13]);
  poly(g,lit?sky:blue,[0,-17,9,-13,5,-9,7,-5,0,10]);
  poly(g,ink,[0,10,7,3,12,2,10,6,7,6,0,16]);
  poly(g,big?gold:ice,[0,11,6,5,10,4,6,7,0,15]);
  poly(g,white,[0,-21,6,-18,12,-18,13,-15,10,-16,6,-16]);
  poly(g,lit?white:ice,[0,-10,8,-13,7,-9,6,-6,9,-8,8,-5,0,1]);
  if(big){
    poly(g,ink,[8,-15,16,-22,18,-22,17,-13,13,-11]);
    poly(g,amber,[10,-15,17,-21,15,-13]);
    poly(g,sun,[10,-15,17,-21,14,-16]);
  }
  g.fillStyle=ink;g.fillRect(11,-12,3,3);g.fillRect(10,-1,3,3);
  g.fillStyle=gold;g.fillRect(11,-12,2,2);g.fillRect(10,-1,2,2);
  g.fillStyle=white;g.fillRect(11,-12,1,1);g.fillRect(10,-1,1,1);
}
function boss(g,big){
  poly(g,ink,[-7,-1,-7,-6,0,-12,7,-6,7,-1,0,7]);
  poly(g,copper,[-6,-2,-6,-5,0,-10,6,-5,6,-2,0,5]);
  poly(g,gold,[-6,-2,-6,-5,0,-10,6,-5,1,-1,0,5]);
  poly(g,sun,[-6,-4,0,-10,5,-5,0,-8]);
  poly(g,ink,[-4,-4,0,-8,4,-4,0,2]);
  poly(g,big?red:amber,[-3,-4,0,-7,3,-4,0,0]);
  poly(g,white,[-3,-4,0,-7,1,-4,-1,-3]);
}
function sword(g,big,small){
  poly(g,ink,[-12,0,-9,-3,3,-2,5,-5,28,-4,38,0,28,4,5,5,3,2,-9,3]);
  poly(g,silver,[5,0,6,-4,27,-3,36,0,27,3,6,4]);
  poly(g,white,[6,-4,27,-3,36,0,6,0]);
  poly(g,ice,[5,3,26,2,36,0,27,3,6,4]);
  poly(g,big?red:blue,[7,0,11,-2,28,0,11,2]);
  poly(g,ink,[-1,-2,1,-9,6,-11,4,-4,6,0,4,4,6,11,1,9,-1,2]);
  poly(g,gold,[-1,0,2,-8,5,-10,3,-4,5,0,3,4,5,10,2,8]);
  g.fillStyle=copper;g.fillRect(-9,-1,8,2);
  g.fillStyle=gold;g.fillRect(-10,-2,3,4);g.fillRect(-5,-1,1,2);
  if(!small)glint(g,27,-2,4);
}
function member(v,a,id){
  var w=v.vu[id],r=w&&M.worn(v,w,'vow');
  return r&&r.a===a?w:null;
}
function origin(g,a){
  g.save();g.translate(a.x,a.y);g.scale(a.s,1);
}
// 맨 앞 한 장은 발밑에 박힌 채 남고, 각성하면 양쪽 판이 열려 안쪽 금속이 드러난다.
X.kind('vowSteel',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,hit=a.end!=null,t=hit?v.gclk-a.end:0;
  var q=hit?1:still?.75:ramp((v.gclk-a.at)/a.span);
  var fold=a.big&&!still?ramp((t-.32)/.31):0,fade=1-ramp((t-(a.big?.81:.54))/.33);
  if(!fade)return;
  origin(g,a);g.globalAlpha*=fade;
  var x=18+(a.reach-18)*q,y=2-24*(1-q),z=small?.67:a.big?1.15:1;
  if(hit){
    var crack=still?.62:out(t/.23);
    for(var i=-1;i<=1;i+=2){
      g.save();g.translate(x,2+19*z);g.scale(i,1);
      poly(g,ink,[0,0,6,-4,11,-2,8,-1,16,0,22*crack,4,12,2,10,4,5,1,2,3]);
      poly(g,silver,[0,0,6,-3,8,-2,5,0,13,1,10,2]);
      stroke(g,0,0,18*crack,2,-1,1.5,blue,ice);
      if(!small&&t<.42){
        var h=sin(pi*t/.42);
        place(g,5+15*t,-14*h,t*8,.4+h*.6);
        poly(g,ink,[-3,1,0,-4,4,-1,1,3]);poly(g,silver,[-2,1,0,-3,2,-1]);g.restore();
      }
      g.restore();
    }
  }
  place(g,x,y,-.28*(1-q),z);
  if(fold)poly(g,copper,[-8,-3,0,-14,8,-3,0,13]);
  for(var s=-1;s<=1;s+=2){
    place(g,4.5*s*fold,0,.17*s*fold,1);g.scale(s,1);
    half(g,a.big,s===-1);g.restore();
  }
  boss(g,a.big);
  if(!small)glint(g,-2,-6,3+6*sin(pi*fold));
  g.restore();g.restore();
}});
// 칼 하나가 손목을 축으로 돌아 방패 곁에 멈춘다. 미끄러지는 빛은 칼날의 끝에서부터 좁아진다.
function turn(g,a,t,q,small,still){
  var k=still?.32:1-Math.pow(1-sat(t/.54),1.7),angle=-2.25+1.64*q+k*5.22;
  var rest=still?0:ramp((t-.39)/.22),s=small?.68:.91;
  place(g,7+(a.reach-17)*rest,6+4*rest,0,s);
  if(!small&&q>=1&&k<1){
    var c=a.big?red:blue;
    for(var j=0;j<3;j++){
      var r=38-j*4,span=(1-k*.7)*(1.71-j*.32);
      g.beginPath();g.arc(0,0,r,angle-span,angle);
      for(var i=0;i<=9;i++){
        var u=i/9,h=angle-u*span,r2=r-(4-j)*(1-u);
        g.lineTo(r2*cos(h),r2*sin(h));
      }
      g.closePath();g.fillStyle=j===0?ice:j===1?c:white;g.fill();
    }
    glint(g,36*cos(angle-span*.49),36*sin(angle-span*.49),4);
  }
  g.rotate(angle);sword(g,a.big,small);g.restore();
}
X.kind('vowEdge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,hit=a.end!=null,t=hit?v.gclk-a.end:0;
  var q=hit?1:still?.75:ramp((v.gclk-a.at)/a.span);
  origin(g,a);g.globalAlpha*=1-ramp((t-.55)/.28);
  turn(g,a,t,q,small,still);g.restore();
  if(!hit)return;
  var k=still?.25:out(t/.31),j;
  if(t<.31)for(j=0;j<a.hits.length;j++){
    var m=a.hits[j];
    place(g,m.x,m.y,Math.atan2(m.y-a.y,m.x-a.x),small?.5:.65);
    g.globalAlpha*=1-t/.31;
    poly(g,ink,[-3,4,1,-7,16+7*k,-12,6,0,8,3,-5,8]);
    poly(g,a.big?red:blue,[-2,3,2,-6,15+7*k,-11,4,0,6,2,-4,6]);
    poly(g,white,[-2,3,3,-5,15+7*k,-11]);
    glint(g,3,-2,6);g.restore();
  }
  // 도발이 다른 이에게 넘어간 적과 쓰러진 적에게는 붉은 갈고리를 남기지 않는다.
  if(t>.82||t<.08)return;
  for(j=0;j<a.call.length;j++){
    var w=v.vu[a.call[j]];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u.hate!==a.id||w.u.hateT<=v.sim.t)continue;
    place(g,w.x*16+8,w.y*16+14,Math.atan2(a.y-8-w.y*16,a.x-8-w.x*16),small?.5:.62);
    g.globalAlpha*=1-ramp((t-.52)/.3);
    poly(g,ink,[-5,-5,1,-6,8,0,1,6,-5,5,-1,0]);
    poly(g,red,[-4,-4,1,-4,6,0,1,4,-4,4,1,0]);
    poly(g,sun,[3,-2,6,0,3,2]);g.restore();
  }
}});
// 흠집이 나면 푸른 판이 위에서부터 깎여 나간다. 걸을 때는 옆으로 접고 막을 때만 달려온 쪽으로 돌린다.
function guard(g,a,w,v){
  var r=w.vow,still=v.calmN,k=sat(r.shd.p/r.full);
  var b=!still&&r.block!=null?1-ramp((v.gclk-r.block-.035)/.26):0;
  var step=!still&&w.t<1?sin(pi*w.t):0,h=!still&&w.lunge?sin(pi*w.lunge.t):0;
  var react=b&&w.react&&w.react.kind==='block'&&w.react;
  var dir=react?Math.atan2(-react.y,-react.x*(w.u.face<0?-1:1)):0;
  place(g,0,-6,dir*b,1);
  place(g,7+2*b-step,2*h,-.13+.32*step+.64*h,1+.35*b);
  g.scale(.87-.29*step,.89);
  poly(g,ink,[-5,-6,0,-8,5,-6,5,2,0,8,-5,2]);
  poly(g,a.big?gold:ice,[-4,-5,0,-7,4,-5,4,2,0,6,-4,2]);
  poly(g,dark,[-3,-4,0,-5,3,-4,3,1,0,5,-3,1]);
  poly(g,b?white:sky,[-3,2-6*k,0,1-6*k,3,2-6*k,0,5]);
  poly(g,a.big?red:gold,[-2,-1,0,-3,2,-1,0,1]);
  if(b)glint(g,4,-1,b*7);g.restore();g.restore();
}
M.solo.brienne={floor:1,delay:.22,span:.92,
  scene:function(g,p){
    var a=p.steelVow;if(!a||a.cut||a.end!=null)return;
    origin(g,a);stroke(g,1,6,a.reach,22,-7,3,blue,ice);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.steelVow;if(!a||a.cut||a.end==null)return;
    for(var i=0;i<a.allies.length;i++){
      var w=member(v,a,a.allies[i]);if(!w)continue;
      var q=ramp((t-.035*(i%4))/.72),k=sin(pi*q);
      var x=a.x+a.s*a.reach,y=a.y-1,tx=w.x*16+8,ty=w.y*16+13;
      var bend=(ty<y?-1:1)*(9+Math.abs(tx-x)*.22);
      stroke(g,x,y,tx,ty,2*bend,5,blue,ice);
      if(!M.compact(v)){
        place(g,x+(tx-x)*q,y+(ty-y)*q+k*bend,k*a.s,.49+.28*k);
        boss(g,true);glint(g,-2,-6,4+4*k);g.restore();
      }
      if(q>.65){
        place(g,tx,ty,0,q);
        poly(g,ink,[-13,-3,-6,-2,0,3,6,-2,13,-3,6,4,0,7,-6,4]);
        poly(g,gold,[-11,-2,-6,-1,0,4,6,-1,11,-2,0,6]);g.restore();
      }
    }
  }
};
})(DS);
