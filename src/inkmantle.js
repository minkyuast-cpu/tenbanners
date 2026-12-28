// 접힌 외투의 주름이 한 겹씩 풀려 먹빛 깃날이 된다. 몸에 남는 옷은 공격 강화와 수명을 같이 한다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI;
var ink='#100f22',shade='#27203e',fold='#483c65',edge='#9081b4',silver='#dfd9ed';
var wine='#842542',silk='#f25e63';
function read(c,events,i){
  var a=c.mantle,v=c.V,e=events[i],ids=e.ids||[],b;
  if(e.i===0)a.start=v.gclk;
  else{
    b={at:v.gclk,n:a.waves.length,last:!!e.last,hits:[]};
    a.waves.push(b);
    if(b.last)a.end=b.at;
  }
  while(++i<events.length){
    e=events[i];if(M.beatBoundary(e.t))break;
    // 강화는 적 명단에 없는 자신에게만 온다. 더 강한 효과가 남아 새로 받지 못한 옷은 입히지 않는다.
    if(!b&&e.t==='buff'&&e.id===a.id){
      if(e.s==='atk'&&e.p>0)M.wear(c,'atk',cloth);
      if(e.s==='def'&&e.p<0)a.cost=c.u.buffs.def;
    }
    if(!b||ids.indexOf(e.id)<0)continue;
    var w=v.vu[e.id];if(!w||w.gone||w.u.veil||w.u.side===c.u.side)continue;
    if(e.t==='hit'&&e.by===a.id&&e.type!=='reflect'&&e.v>0)
      b.hits.push({id:e.id,x:w.x*16+8,y:w.y*16+7});
    if(b.last&&e.t==='knock'&&!e.pull&&(e.x!==w.tx||e.y!==w.ty))
      a.pushes.push({id:e.id,x:w.tx,y:w.ty,dx:e.x-w.tx,dy:e.y-w.ty});
  }
  if(b&&b.hits.length){
    c.sfx('slash');
    if(b.last)c.shake(a.big?.23:.15).stop(.04);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('raven',big),{guest:'raven',tier:big?5:4,own:1,
    motion:big?'망토의 깃날을 한 겹씩 풀어 네 번 베기':'접은 망토를 펼쳐 둘레 한 번 베기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.36:.28).castPose(edge).sfx('dark');
      var a=M.bindCast(c,'mantle',read,{big:big,waves:[],pushes:[]});
      c.fx('inkPleats',{a:a,x:c.ux,y:c.uy,dur:c.e.dur+.64});
      c.fx('inkEdges',{a:a,x:c.ux,y:c.uy,dur:c.e.dur+.42});
    },cancel:M.cancelCast
  });
});
// 바깥 가장자리에는 날카로운 은빛을, 안쪽에는 갈라진 결을 남긴다.
function blade(g,small,lit){
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(8,-7,19,-5);
  g.quadraticCurveTo(26,-4,34,-9);
  g.quadraticCurveTo(29,-2,22,0);g.lineTo(24,-2.5);
  g.lineTo(17,1.4);g.lineTo(18,-.5);g.quadraticCurveTo(12,4,0,0);
  g.fillStyle=ink;g.fill();
  poly(g,shade,[1,0,10,-3.6,21,-4,30,-6,20,-1,16,-.5,17,-2,10,.5]);
  poly(g,fold,[2,-.5,11,-4,21,-4.4,28,-5.2,19,-2.9,16,-3.6,17,-2.8]);
  stroke(g,2,-1,22,-4.9,-2.6,1.35,edge,lit?silver:edge);
  if(small)return;
  poly(g,lit?silver:edge,[21,-4.9,27,-5.9,34,-9,28,-5.4,24,-5]);
  poly(g,ink,[9,-1,13,-3.6,12,-1.6]);
  stroke(g,7,0,28,-4,1.4,.8,fold,lit?silver:edge);
}
// 뒤로 젖혀진 주름이 찌를 때 펴지고 맞을 때 몸에 감긴다. 방어가 깎인 동안만 안감이 찢어져 있다.
function cloth(g,a,w,v,front){
  var torn=a.cost&&w.u.buffs.def===a.cost&&a.cost.p<0&&a.cost.t>0;
  var dash=!v.calmN&&w.lunge?Math.sin(pi*sat(w.lunge.t)):0;
  var tuck=!v.calmN&&w.hit?Math.sin(pi*sat(w.hit.t)):0;
  var flare=dash*(1-tuck)-.65*tuck,small=M.compact(v);
  if(!front){
    place(g,-2,-7,.09*tuck,1);g.scale(-1,1);
    var n=a.big?3:2;
    for(var j=0;j<n;j++){
      place(g,0,0,.78-.29*j-(.28+.07*j)*flare,(.405+.024*j)*(1+.28*flare));
      g.scale(1,1.52);blade(g,small,j===n-1);g.restore();
    }
    if(torn){
      var x=12+3*flare,y=5-3*flare;
      poly(g,wine,[0,0,x-1,y-3,x+2,y,x-2,y-1,x+1,y+1,3,3]);
      stroke(g,2,1,x+2,y+1,1.4,1.9,wine,silk);
    }
    g.restore();return;
  }
  poly(g,ink,[-5,-9,-1,-6,3,-7,1,-5,-3,-4,-6,-6]);
  poly(g,fold,[-5,-9,-2,-6,2,-6,-2,-5,-6,-7]);
  poly(g,torn?silk:edge,[-5,-8,-1,-5,-4,-6,-6,-4]);
  if(!small)poly(g,silver,[-1,-6,2,-6,0,-5]);
}
// 머문 자리부터 실제 미끄러진 길이만큼만 먹물이 스민다.
function drag(g,k,w,t){
  var d=Math.hypot(k.dx,k.dy),r=16*sat(((w.x-k.x)*k.dx+(w.y-k.y)*k.dy)/(d*d))*d;
  if(r<.5)return;
  place(g,k.x*16+8,k.y*16+14,Math.atan2(k.dy,k.dx),1);
  g.globalAlpha*=1-ramp((t-.18)/.34);
  stroke(g,0,-1,r,-.5,-3,4,ink,fold);
  stroke(g,1,2,r*.91,1,2,1.7,shade,edge);
  g.restore();
}
X.kind('inkPleats',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var w=v.vu[a.id],small=M.compact(v),still=v.calmN;
  var n=a.waves.length,b=a.waves[n-1],dt=b?v.gclk-b.at:-1;
  if(a.end!=null&&!small)for(var i=0;i<a.pushes.length;i++){
    var k=a.pushes[i],z=v.vu[k.id];if(z&&!z.gone&&!z.u.veil)drag(g,k,z,dt);
  }
  if(!w||w.gone||w.u.veil||a.end!=null&&dt>.28)return;
  var lift=still?.55:out((v.gclk-a.at)/(a.big?.24:.4));
  var drop=b&&b.last?ramp(dt/.26):0;
  var flex=b&&b.hits.length&&!still?Math.sin(pi*sat(dt/.15)):0;
  var layers=a.big?Math.max(1,4-n):2;
  place(g,w.x*16+8,w.y*16+7,0,small?.87:1.24);
  g.globalAlpha*=1-drop;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    for(var j=layers-1;j>=0;j--){
      var r=-.95+lift*(.42+.365*j)+drop*.96+flex*(s===(n%2?1:-1)?.54:-.16);
      place(g,2,2,r,(.46+.51*lift)*(1-.088*j)*(1-.56*drop));
      g.scale(1,1.3);blade(g,small,j===0);g.restore();
    }
    g.restore();
  }
  g.restore();
}});
// 타격 하나에 깃날 한 쌍이 떨어져 나간다. 베인 자리의 가는 획은 다음 타에 방향을 뒤집는다.
X.kind('inkEdges',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v);
  for(var n=a.waves.length-1;n>=0;n--){
    var b=a.waves[n],t=(v.gclk-b.at)/(b.last?.29:.145);
    if(t>=1)break;
    var u=v.calmN?.43:out(t*1.3);
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],w=v.vu[h.id];if(w&&w.u.veil)continue;
      place(g,h.x,h.y,(n%2?1:-1)*(.68+i*.11),b.last?1:.76);
      g.globalAlpha*=1-ramp((t-.42)/.58);
      var x=-9+u*11,y=3+u*13;
      stroke(g,x-4,2,y,-1,3,4.5,ink,edge);
      stroke(g,x-5,1,y+1,-2,2,1.38,edge,silver);
      if(!small){
        poly(g,shade,[y-5,0,y+3,-4,y-1,0,y-7,2]);
        stroke(g,x,5,y-1,1,2,1.4,wine,silk);
      }
      g.restore();
    }
  }
}});
// 마지막에 떨어진 파편은 밀림과 별개로, 실제 베인 자리에만 남는다.
M.solo.raven={floor:1,delay:.055,span:.55,
  scene:function(g,p){
    var a=p.mantle;if(!a||a.cut||p.landed||!a.cost)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x,p.y+5,p.x+17*s,p.y+12,6*s,2,wine,silk);
  },
  draw:function(g,p,t,v){
    var a=p.mantle;if(!a||a.cut||a.end==null)return;
    var b=a.waves[a.waves.length-1];
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],w=v.vu[h.id];if(w&&w.u.veil)continue;
      var s=i%2?1:-1;
      place(g,h.x+s*(5+9*t),h.y+12*t-29*t*(1-t),s*(1+t*2),.31-.18*t);
      blade(g,false,false);g.restore();
    }
  }
};
})(DS);
