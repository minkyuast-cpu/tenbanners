// 나팔의 첫 울림이 다르다. 공격은 붉은 깃발로, 보호막은 성벽으로 보인다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,oval=P.oval,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp;
var ink='#14142f',rust='#943c24',brass='#ffaf22',sun='#fff195',white='#ffffee';
var red='#fa3744',wine='#802049',sky='#58ddff',sea='#2267ad',deep='#133464';
function read(c,events,i){
  var a=c.horn,e=events[i],ids=e.ids||[],v=c.V;
  a.n++;a.mark=v.gclk;a.last=!!e.last;
  var guard=false,call=false;
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;
    // 주변 적은 아군 명단에 없다. 장비의 도발과 구별한다.
    if(e.t==='taunt'&&e.id===a.id&&e.sk&&!e.g)a.foes=e.ids.slice();
    if(ids.indexOf(e.id)<0)continue;
    var w=v.vu[e.id];if(!w||w.gone||w.u.veil||w.u.side!==c.u.side)continue;
    if(e.t==='cleanse')a.clean.push(e.id);
    if(e.t!=='buff'||e.p<=0||(e.s!=='atk'&&e.s!=='shd'))continue;
    a[e.s].push({id:e.id,buff:w.u.buffs[e.s]});
    if(e.s==='shd')guard=true;else call=true;
  }
  if(guard){a.lock=v.gclk;c.sfx('wallUp');}
  if(call){a.lift=v.gclk;c.sfx('shout');}
  a.blue=guard;
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('boromir',big),{guest:'boromir',own:1,tier:big?5:4,
    motion:big?'성벽 위로 깃발 두 개 펼치기':'깃발을 든 뒤 성벽 세우기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.56:.34).castPose(big?sky:brass).sfx('wind');
      // 나팔은 위쪽 빈 곳에, 성벽은 발밑에 둔다. 위아래가 좁으면 둘 다 화면 안으로 당긴다.
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,left=x-v.cam.x,width=v.W/v.k,s=left>width/2?-1:1;
      var foot=Math.min(v.cam.y+v.H/v.k-6,y+44);
      var a=M.bindCast(c,'horn',read,{x:x,y:foot,s:s,height:Math.min(1,Math.max(.7,(foot-y-21)/23)),
        hx:x+s*Math.min(52,(s<0?left:width-left)-25),hy:Math.max(v.cam.y+18,y-32),
        n:0,big:big,on:c.on,atk:[],shd:[],clean:[],foes:[]});
      if(c.on)c.fx('hornRampart',{a:a,dur:c.e.dur+.96});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))
        c.fx('hornCall',{a:a,dur:c.e.dur+.96});
    },cancel:M.cancelCast
  });
});
function live(v,id){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y)?w:null;
}
function active(v,h,k){
  var w=live(v,h.id),b=h.buff;
  return w&&b&&w.u.buffs[k]===b&&b.t>0&&b.p>0?w:null;
}
function any(a,v,k){
  for(var i=0;i<a[k].length;i++)if(active(v,a[k][i],k))return true;
  return false;
}
// 굽은 몸통에 얇은 금속 띠를 감고 나팔 입구의 테와 속을 따로 기울인다.
function horn(g,big,blue,q,small){
  var lit=blue?sky:sun,c=blue?sea:red;
  g.beginPath();g.moveTo(22,-9);
  g.bezierCurveTo(13,4,0,6,-14,-14);
  g.lineTo(-18,7);g.bezierCurveTo(-4,20,16,15,25,-7);g.closePath();
  g.strokeStyle=ink;g.lineWidth=3;g.stroke();g.fillStyle=rust;g.fill();
  g.beginPath();g.moveTo(22,-9);g.bezierCurveTo(13,5,0,6,-14,-14);
  g.lineTo(-17,5);g.bezierCurveTo(-4,16,14,13,22,-9);g.fillStyle=brass;g.fill();
  stroke(g,-15,-11,19,-5,25,6,sun,white);
  for(var i=0;i<2;i++){
    place(g,i?11:-4,i?6:4,i?.46:-.44,1);
    var h=i?4:7;
    g.fillStyle=ink;g.fillRect(-3,-h,6,h*2);
    g.fillStyle=big?sea:wine;g.fillRect(-2,-h,4,h*2-1);
    g.fillStyle=big?sky:sun;g.fillRect(-2,-h,1,h*2-2);
    g.restore();
  }
  poly(g,ink,[19,-10,21,-14,28,-7,25,-4]);
  poly(g,sun,[20,-10,21,-12,26,-7,25,-5]);
  place(g,-16,-3,.2,1+.09*q);
  oval(g,0,0,8,13,ink);oval(g,0,0,7,12,brass);oval(g,-1,0,6,11,sun);
  oval(g,-1,0,5,10,ink);oval(g,1,0,3,7,c);oval(g,2,-2,1.6,4,lit);
  if(!small)B.spark(g,-4,-9,3+2*q,white,1);
  g.restore();
}
function standard(g,x,lift,wind,big){
  var h=(big?29:21)*lift,w=18*lift;
  place(g,x,-h,0,1);
  g.fillStyle=ink;g.fillRect(-1.8,-2,3.6,h+2);
  g.fillStyle=brass;g.fillRect(-1,-2,1.5,h+2);
  poly(g,wine,[0,0,w,-2+wind,w*.72,4+wind,w,9+wind,0,11]);
  poly(g,red,[0,0,w,-2+wind,w*.72,4+wind,w*.88,6+wind,0,8]);
  poly(g,sun,[0,0,w,-2+wind,w*.85,wind,0,2]);
  oval(g,0,-2,2,2,brass);g.restore();
}
function tower(g,x,y,k){
  place(g,x,y,0,k);
  poly(g,ink,[-8,0,-7,-11,-9,-13,-9,-21,-3,-21,-3,-17,2,-17,2,-21,9,-21,9,-13,7,-11,8,0]);
  poly(g,sea,[-7,-1,-6,-12,6,-12,7,-1]);
  poly(g,sky,[-7,-1,-6,-12,1,-12,1,-1]);
  poly(g,white,[-8,-13,-8,-20,-4,-20,-4,-16,3,-16,3,-20,8,-20,8,-13]);
  g.fillStyle=ink;g.fillRect(-1,-9,2,6);g.restore();
}
X.kind('hornRampart',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.n)return;
  var small=M.compact(v),hold=any(a,v,'shd'),fly=any(a,v,'atk'),big=a.big;
  var up=hold?(v.calmN?1:.15+.85*out((v.gclk-a.lock)/.26)):0;
  var k=fly?(v.calmN?1:.21+.79*out((v.gclk-a.lift)/.23)):0;
  place(g,a.x,a.y,0,small?.72:1);g.scale(1,a.height);g.globalAlpha*=B.sat((1-f)*5);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    if(k)standard(g,big?31:23,k,v.calmN?0:2*Math.sin((v.gclk-a.lift)*14+s),big);
    if(up){
      g.scale(1,up);
      poly(g,ink,[0,1,34,-3,34,-15,0,-10]);
      poly(g,deep,[0,0,33,-4,33,-13,0,-9]);
      poly(g,sky,[0,-9,33,-14,33,-11,0,-7]);
      if(!small)for(var i=1;i<5;i++){
        g.fillStyle=sea;g.fillRect(i*6,-6-i*.74,4,5);
      }
      if(big)tower(g,28,-3,.85);
    }
    g.restore();
  }
  if(up)tower(g,0,1,up*(big?1:.79));
  g.restore();
}});
X.kind('hornCall',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.n)return;
  var small=M.compact(v),k=v.calmN?.44:ramp((v.gclk-a.mark)/.46),q=Math.sin(Math.PI*k);
  g.save();g.globalAlpha*=B.sat((1-f)*5);
  if(a.on){
    place(g,a.hx,a.hy,0,small?.72:1);g.scale(a.s,1);g.rotate(v.calmN?0:.12*q);
    if(k<1){
      var x=-22-17*k;
      stroke(g,x,-18,x,14,16,6*q,a.blue?sea:rust,a.blue?sky:sun);
      if(!small)stroke(g,x+6,-14,x+6,11,12,3*q,a.blue?sky:brass,white);
    }
    horn(g,a.big,a.blue,q,small);g.restore();
  }
  var i,w,s,caster=live(v,a.id);
  for(i=0;i<a.foes.length;i++){
    w=live(v,a.foes[i]);
    if(!w||!caster||w.u.hate!==a.id||w.u.hateT<=v.sim.t)continue;
    // 바로 위 칸의 적은 표시를 살짝 비켜서 아군 얼굴을 가리지 않는다.
    var dx=caster.x-w.x,dy=caster.y-w.y,above=dy>0&&Math.abs(dx)<.5;
    place(g,w.x*16+8+(above?6:0),w.y*16+(above?12:14),Math.atan2(dy,dx),.83);
    poly(g,wine,[5,0,-3,-4,-1,0,-3,4]);poly(g,brass,[4,0,-2,-3,0,0,-2,3]);
    g.restore();
  }
  for(i=0;i<a.atk.length;i++){
    w=active(v,a.atk[i],'atk');if(!w)continue;
    stroke(g,w.x*16+3,w.y*16+17,w.x*16+14,w.y*16+11,3,4,red,sun);
  }
  for(i=0;i<a.shd.length;i++){
    w=active(v,a.shd[i],'shd');if(!w)continue;
    stroke(g,w.x*16,w.y*16+12,w.x*16+16,w.y*16+12,10,5,sea,sky);
  }
  if(a.clean.length){
    var r=v.calmN?.5:ramp((v.gclk-a.lock)/.45);
    for(i=0;r<1&&i<a.clean.length;i++){
      w=live(v,a.clean[i]);if(!w)continue;
      for(s=-1;s<=1;s+=2)stroke(g,w.x*16+8,w.y*16+14,w.x*16+8+s*13,w.y*16+10-18*r,s*10,6*(1-r),sky,white);
    }
  }
  g.restore();
}});
M.solo.boromir={floor:1,delay:.06,span:.84,
  scene:function(g,p){
    var a=p.horn;if(!a||a.cut||p.landed)return;
    stroke(g,a.hx-20,a.hy+18,a.hx+20,a.hy+18,8,3,brass,sun);
  },
  draw:function(g,p,t,v){
    var a=p.horn;if(!a||a.cut||!a.last||!any(a,v,'atk'))return;
    // 두 깃발 끝에서 천이 풀려 나가다 성벽 양옆으로 내려앉는다.
    var z=M.compact(v)?.72:1;
    place(g,a.x,a.y,0,z);g.scale(1,a.height);
    for(var s=-1;s<=1;s+=2){
      var x=s*47,y=-25,dx=24*out(t),dy=30*ramp(t)-8;
      stroke(g,x,y,x+s*dx,y+dy,s*17,10,wine,red);
      stroke(g,x,y-2,x+s*dx,y+dy,s*17,2,brass,sun);
    }
    g.restore();
  }
};
})(DS);
