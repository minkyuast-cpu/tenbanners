// 꽃가지 끝에서 두 발씩, 금속 접시에 여덟 번 바늘을 대고 아홉 번째에 쪼갠다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#32172b',red='#be1741',rose='#ff4570',blush='#ffa4b0',milk='#fff3df',leaf='#418254',pine='#1d4345';
var crust='#853620',amber='#d96b20',honey='#ffb439',light='#ffe689',tin='#73879e',silver='#e0f5ee';
function read(c,ev,i){
  var a=c.sugar,v=c.V,e=ev[i],b={at:v.gclk,hits:[]};
  a.taps.push(b);if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.series===c.qid&&!w.u.veil)
      b.hits.push({x:w.x*16+8,y:w.y*16+10});
    if(!e.last||h.t!=='status'||(h.s!=='slow'&&h.s!=='mark'))continue;
    var sign=w.u.st[h.s];
    if(!sign||sign.t<=0||c.ally&&sign.by!==a.id)continue;
    if(h.s==='slow')M.clasp(c,w,'st','slow',feet);
    else if(a.big&&sign.p===a.power){
      M.clasp(c,w,'st','mark',flake);
      a.marked.push(h.id);
    }
  }
  if(!b.hits.length)return;
  if(e.last){
    c.boom(a.big?'iceBreak':'arrow').sfx('hit').shake(a.big?.45:.28).stop(a.big?.09:.06);
    if(!v.calmN){
      c.light(a.x/16-.5,a.y/16-.5,44,a.big?honey:blush,.56,.35);
      c.fx('shock',{x:c.ux,y:c.uy+.2,r0:9,r:a.big?64:50,w:4,c:a.big?light:rose,dust:a.big?amber:blush,dur:.5});
    }
  }else if(e.t==='beat')c.boom(a.big?'press':'arrow').shake(.13);
}
[false,true].forEach(function(big){
  var key=D.wiUlt('youngi',big);
  X.reg(key,{guest:'youngi',tier:big?5:4,own:1,
    motion:big?'우산을 따라 바늘로 금을 내고 설탕 쪼개기':'두 발씩 쏠 때마다 다른 가지에 꽃 피우기',
    cast:function(c){
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,mark=c.S.eff.find(function(o){return o.s==='mark';});
      // 화면 위가 아니라 시전자 옆이 넓다. 왼쪽 끝에선 오른쪽으로 가지를 뻗는다.
      var s=x-v.cam.x<73?1:-1;
      D.WI_FXH.con(c);c.castPose(big?light:blush).dim(c.e.dur+.2).sfx('ready');
      var a=M.bindCast(c,'sugar',read,{big:big,s:s,ox:x,oy:y,x:x+s*43,y:y-26,
        taps:[],marked:[],power:mark&&mark.p,times:M.beatTimes(c.S)});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('sugarBough',{a:a,dur:c.e.dur+.74});
        c.fx('sugarStrike',{a:a,dur:c.e.dur+.63});
      }
    },cancel:M.cancelCast
  });
});
function shard(g,x,y,r,k){
  place(g,x,y,r,k);
  poly(g,ink,[-5,-4,2,-5,6,1,1,6,-4,3]);
  poly(g,amber,[-4,-3,1,-4,5,1,1,5,-3,2]);
  poly(g,light,[-4,-3,1,-4,3,0,0,3,-3,1]);
  poly(g,honey,[-3,-1,1,-3,3,0,0,3]);g.restore();
}
// 발목에 붙는 꽃잎이나 설탕은 둔화, 어깨의 갈라진 조각은 표식이다. 풀리는 시각이 다르다.
function feet(g,a,w,v,front,name,pose,step){
  var walk=v.calmN?0:step===1?1:step===2?-1:0;
  for(var i=-1;i<=1;i+=2){
    var x=i*(3.5+Math.abs(walk)),y=-.6-Math.max(i*walk,0)*1.7;
    if(a.big){
      shard(g,x,y,.37*i+walk*.7,.51);shard(g,x+i*2.1,y+.55,-walk,.32);
    }else{
      place(g,x,y,i*.42+walk*.63,.71);g.scale(i,1);
      poly(g,pine,[-4,0,-1,-3,1,-2,6,-5,4,1,-2,2]);
      poly(g,red,[-4,0,-3,-5,2,-4,1,1]);
      poly(g,blush,[-3,-1,-2,-4,1,-3,0,0]);g.restore();
    }
  }
}
function flake(g,a,w,v,front,name,pose,step){
  var j=v.calmN?0:step===1?.3:step===2?-.3:0,h=pose==='hit';
  place(g,-5,-7+j,h?-.68:.22+j,h?.94:.78);
  shard(g,-.5,0,-.47,1);poly(g,crust,[-4,-2,0,-1,2,-3,1,0,3,2,-1,0]);
  if(h)stroke(g,0,0,-8,-4,1,2,honey,milk);
  g.restore();
}
function blossom(g,x,y,rot,z,open){
  place(g,x,y,rot,z);
  for(var k=0;k<5;k++){
    g.rotate(pi*.4);place(g,0,0,0,1);
    g.scale(.52+.48*open,.65+.35*open);
    poly(g,ink,[-2,1,-9,-8,-8,-15,-3,-18,0,-16,4,-18,9,-13,8,-7,2,1]);
    poly(g,rose,[-1,0,-8,-9,-7,-14,-3,-17,0,-15,4,-17,8,-13,7,-8,1,0]);
    poly(g,blush,[-6,-10,-6,-14,-3,-16,1,-14,4,-16,7,-12,5,-7,0,-4]);
    poly(g,milk,[-5,-12,-3,-16,1,-14,4,-16,6,-13,3,-8,1,-11,-1,-7]);
    poly(g,red,[-3,-6,0,-4,2,-8,2,0,-2,1]);g.restore();
  }
  oval(g,0,0,4,4,red);stroke(g,-1,1,5,-6,1,2,honey,milk);oval(g,4,-5,2.5,2,light);g.restore();
}
var buds=[[0,0],[17,-13],[-19,-14]];
function tree(g,a,t,age,still){
  var n=a.taps.length,d=n&&!still?t+a.at-a.taps[n-1].at:.22,f=1-sat(d*6);
  place(g,a.x,a.y,0,vigor(t,age));
  g.scale(a.s,1);
  poly(g,ink,[-4,-7,4,-7,11,10,26,24,39,25,31,29,22,28,12,33,15,26,-4,11,-20,7,-26,-9,-5,3]);
  poly(g,'#90503b',[-2,-3,2,-6,9,11,21,23,30,26,19,26,0,10,-18,6,-20,-4,-5,5]);
  stroke(g,0,3,22,25,-4,2.8,crust,honey);
  for(var j=-1;j<=1;j+=2){
    place(g,0,3,0,1);g.scale(j,1);
    stroke(g,0,8,21,-14,6,6,ink,crust);
    poly(g,pine,[8,-4,15,-13,27,-12,24,-5,31,0,25,7,11,6]);
    poly(g,leaf,[13,2,16,-8,24,-10,20,-2,28,-1,24,4,13,5]);
    poly(g,'#a5c764',[18,2,24,-1,25,1,21,3]);g.restore();
  }
  for(var i=2;i>=0;i--){
    var q=buds[i],fired=n>i*2;
    blossom(g,q[0],q[1],.18*i,(i===0?.93:.61)*(fired?1+(n<=i*2+2?f*.24:0):.65),fired?1:0);
  }
  g.restore();
}
function vigor(t,age){return (.22+.78*out(t/.18))*(1-.5*P.ramp((age-.18)/.4));}
var pinholes=[[-16,-3],[-13,-10],[-8,-14],[0,-16],[10,-14],[15,-8],[17,-3],[1,7]];
function umbrella(g){
  // 아래에서 보고도 손잡이와 살이 구분되도록 챙의 아랫선을 어둡게 한다.
  poly(g,ink,[-19,0,-16,-9,-11,-14,-4,-17,-1,-17,0,-20,2,-17,6,-17,13,-12,17,-6,19,0,13,-2,7,0,1,-2,1,12,3,15,7,14,9,10,11,11,10,16,7,18,2,18,-2,14,-2,-2,-8,0,-13,-2]);
  poly(g,light,[-17,-2,-13,-10,-7,-14,1,-16,9,-13,15,-7,17,-2,13,-4,7,-2,0,-4,-7,-2,-13,-4]);
  poly(g,honey,[-13,-6,-8,-12,2,-15,-4,-8,-7,-3]);
  poly(g,amber,[1,-15,8,-12,14,-6,8,-3,5,-9]);
  stroke(g,-1,-2,2,16,2,1.8,honey,milk);
  stroke(g,1,15,10,11,5,2.5,amber,light);
}
function press(g,a,t,age,still,compact){
  var n=a.taps.length,cut=age>=0,k=still?1:vigor(t,age);
  var jolt=n&&!still?sin(pi*sat((a.at+t-a.taps[n-1].at)/.102)):0;
  place(g,a.x,a.y+jolt*1.2,still?0:.22*(1-k),k);
  if(!cut){
    oval(g,0,1,28,26,ink);oval(g,0,-.7,27,25,tin);oval(g,0,-1,26,24,silver);
    oval(g,0,0,25,23,crust);oval(g,0,-1,24,22,amber);oval(g,-1,-2,22.5,20,honey);
    for(var j=1;j<=13;j++)oval(g,20*cos(j*2.4),17*sin(j*2.4)-1,j%3*.34+.45,.8,j%2?amber:light);
    umbrella(g);
    for(j=0;j<n;j++){
      var pt=pinholes[j];
      stroke(g,pt[0],pt[1],1.28*pt[0]+(j%2?2:-2),1.35*pt[1],2,1.9,crust,ink);
      oval(g,pt[0],pt[1],1.7,1.45,crust);oval(g,pt[0]-.3,pt[1]-.4,1,.8,ink);
    }
    var u=pinholes[Math.min(7,n)],q=n?pinholes[n-1]:[-8,-24];
    var lift=n<8?1-sat((a.times[n]-t)/.116):0;
    var dx=still?u[0]:q[0]+(u[0]-q[0])*lift,dy=still?u[1]:q[1]+(u[1]-q[1])*lift-sin(lift*pi)*6;
    place(g,dx,dy,a.s*(.98-jolt*.13),1);
    poly(g,ink,[0,0,-2,-8,-2,-31,2,-31,2,-8]);poly(g,silver,[0,-1,-1,-9,-1,-30,1,-30,1,-12]);
    oval(g,0,-31,4,4,ink);oval(g,0,-31,3.1,3.1,red);oval(g,-1,-32,1.1,1.1,milk);g.restore();
  }else{
    if(!still){
      for(var i=0;i<(compact?5:10);i++){
        var ang=2*pi*i/(compact?5:10),d=22+(27+i%4*8)*out(age*2.6);
        shard(g,cos(ang)*d,sin(ang)*d*.68+95*age*age,ang+age*7,1.55-age);
      }
    }
    place(g,0,0,still?0:-.18*sin(10*age),1.22);umbrella(g);g.restore();
  }
  g.restore();
}
X.kind('sugarBough',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var t=v.gclk-a.at,age=a.end==null?-1:v.gclk-a.end;
  if(age>.56||t>=p.dur)return;
  g.save();g.globalAlpha*=1-P.ramp((age-.19)/.37);
  if(a.big)press(g,a,t,age,v.calmN,M.compact(v));
  else tree(g,a,v.calmN?.22:t,v.calmN?-1:age,v.calmN);
  g.restore();
}});
X.kind('sugarStrike',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,n=a.taps.length;if(!n||!M.visibleCaster(v,a))return;
  var b=a.taps[n-1],d=v.gclk-b.at,end=a.end!=null,compact=M.compact(v);
  if(d>=(end?.32:.136))return;
  var pt=a.big?pinholes[Math.min(7,n-1)]:buds[(n-1)>>1];
  var x=a.x+(end&&a.big?0:pt[0]*(a.big?1:a.s)),y=a.y+(a.big&&end?0:pt[1]);
  var k=v.calmN?.6:out(d/(end?.28:.13));
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],side=h.x>x?1:-1;
    g.save();g.globalAlpha*=1-k*.84;
    if(!v.calmN&&(!compact||i<2)){
      var bend=a.big?(n%2?6:-8):0;
      stroke(g,x,y,h.x,h.y,bend,end?3.6:2,a.big?crust:red,a.big?light:blush);
      stroke(g,x,y,h.x,h.y,bend,1,milk,milk);
    }
    if(a.big){
      shard(g,h.x+side*5,h.y-4,k*side,.71);
      if(end&&!compact)shard(g,h.x-side*(4+10*k),h.y-6*sin(pi*k),-k*4,1.04-k*.4);
    }else{
      for(var j=-1;j<=1;j+=2){
        place(g,h.x+j*(4+3*k),h.y,0,j);
        poly(g,red,[-1,-6,3,-3,3,3,-1,6,1,2,1,-2]);stroke(g,1,-5,1,5,-1,1,blush,milk);g.restore();
      }
    }
    g.restore();
  }
}});
M.solo.youngi={floor:1,delay:.04,span:.63,
  scene:function(g,p){
    var a=p.sugar;if(!a||a.cut||a.end!=null)return;
    stroke(g,a.ox,a.oy+5,a.x,a.y+8,-13*a.s,a.big?3:5,a.big?tin:pine,a.big?silver:leaf);
  },
  draw:function(g,p,t,v){
    var a=p.sugar;if(!a||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.marked.length;i++){
      var w=v.vu[a.marked[i]],r=w&&M.worn(v,w,'seam');if(!r||r.a!==a)continue;
      var k=out(t),x=a.x+(w.x*16+8-a.x)*k,y=a.y+(w.y*16+12-a.y)*k;
      shard(g,x,y-13*sin(k*pi),i+5*t,1.62-k);
    }
  }
};
})(DS);
