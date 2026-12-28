// 땅을 찍는 두 번의 돌창과, 세 줄의 창을 거둬 모은 돌주먹. 판정이 지난 자리에는 금만 남는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var out=P.out,ramp=P.ramp,pi=Math.PI,spark=D.stellar.brush.spark;
var ink='#1c1829',basalt='#433952',slate='#85768b',bone='#ebcea3',rim='#fff1c7';
var rust='#c85030',gold='#ffb738',blue='#1678bc',sky='#69f8ff',leaf='#65ffbd';
function wave(c,ev,i){
  var a=c.quarry,e=ev[i],b={at:c.V.gclk,layer:e.i,hits:[]},ids=e.ids||[];
  a.waves.push(b);
  a.x=e.from[0]*16+8;a.y=e.from[1]*16+14;
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=c.V.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    if(w.u.side===c.u.side){
      if(e.last&&a.big&&h.t==='gauge'&&h.by===a.id&&h.v>0)a.gifts.push(h.id);
      continue;
    }
    if(ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type!=='reflect')
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+14});
    if(e.last&&h.t==='knock')a.to[h.id]=[h.x*16+8,h.y*16+14];
    if(e.last&&h.t==='gauge'&&h.by===a.id&&h.v<0)a.loss[h.id]=-h.v;
  }
  if(!b.hits.length)return;
  if(e.last)c.boom('quakeHit').shake(a.big?.31:.19).stop(a.big?.062:.038);
  else if(e.t==='beat')c.sfx('wallUp');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('edward',big),{guest:'edward',tier:big?5:4,own:1,
    motion:big?'세 겹 돌창을 접어 큰 돌주먹으로 찍기':'두 겹 돌창 뒤에 돌손 내리기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.castPose(sky).dim(big?.72:.46).sfx('zap');
      var v=c.V,x=c.ux*16+8,y=c.uy*16+14,left=x-v.cam.x,width=v.W/v.k;
      // 숫자가 떠오르는 중앙 위쪽은 비워 둔다. 돌이 뭉치는 곳만 화면 안에 놓는다.
      var dir=left>width*.5?-1:1,z=(big?1:.78)*(M.compact(v)?.69:1);
      var a=M.bindCast(c,'quarry',wave,{big:big,x:x,y:y,wind:c.e.dur,dir:dir,z:z,
        ox:x+dir*Math.min(57,Math.max(left,width-left)-26*z),
        oy:Math.max(v.cam.y+65*z,Math.min(v.cam.y+v.H/v.k-5*z,y+44*z)),
        waves:[],to:Object.create(null),loss:Object.create(null),gifts:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))
        c.fx('stonePress',{a:a,dur:a.wind+.72});
    },cancel:M.cancelCast
  });
});
// 돌마디가 하나씩 돌아서 서로 맞물린다.
function block(g,x,y,w,h,glint){
  place(g,x,y,0,1);
  poly(g,ink,[-w+3,-h,w-2,-h,w+1,-h+4,w,h-3,w-3,h,-w,h-1,-w-1,-h+4]);
  poly(g,basalt,[-w+1,-h+5,w-1,-h+2,w-2,h-3,-w+2,h-2]);
  poly(g,slate,[-w+1,-h+4,0,-h+1,w-3,0,w-5,h-5,-w+2,h-4]);
  poly(g,bone,[-w+1,-h+4,-w+3,-h+1,w-3,-h+1,w-5,-h+5,-w+4,-h+7,-w+2,h-4]);
  if(glint)stroke(g,-w+1,h-3,w-2,h-5,0,2,sky,rim);
  g.restore();
}
function fist(g,form,fold,hot){
  block(g,0,-12,16,12,hot);
  for(var j=0;j<4;j++){
    var dx=j-1.5,k=ramp(form*2.2-j*.34);
    if(!k)continue;
    place(g,dx*(9+5*(1-k)),(1-k)*10-17+fold*3,dx*(1-fold)*.24,k);
    block(g,0,-6,4.6,8,hot);block(g,0,-18+16*fold,4.4,7,true);
    g.restore();
  }
  place(g,-15+5*fold,-9,.8+fold*.65,1);block(g,0,-4,6,10,hot);g.restore();
  poly(g,ink,[-7,-9,0,-15,7,-9,0,-3]);
  poly(g,hot?gold:blue,[-5,-9,0,-13,5,-9,0,-5]);spark(g,0,-9,3,rim,1);
}
function erupt(g,a,h,b,t,lean,still){
  var dx=h.x-a.x,dy=h.y-a.y,d=Math.hypot(dx,dy),r=Math.atan2(dy,dx);
  var k=still?.64:out(t/.12)*(1-ramp((t-.13)/.19));
  place(g,h.x,h.y,r,1);
  stroke(g,-d,0,-d*.4,3,1,2,basalt,sky);
  stroke(g,-d*.4,3,4,0,-2,2,ink,sky);
  var l=8+b.layer*3+(a.big?3:0);
  if(k>0){
    place(g,2,0,(b.layer%2?1:-1)*.34,k);
    poly(g,ink,[-2,-3,l*.48,-5,l+3,0,l*.53,5,-2,4]);
    poly(g,bone,[0,-2,l*.52,-3,l,0,0,2]);
    poly(g,slate,[0,0,l,0,l*.5,3,0,2]);
    stroke(g,0,-2,l,0,-1,2,blue,sky);
    if(!lean)poly(g,sky,[-1,-3,3,-2,2,4,1,3]);
    g.restore();
  }
  g.restore();
}
function split(g,a,h,q){
  var to=a.to[h.id],loss=a.loss[h.id];
  if(to){
    var dx=to[0]-h.x,dy=to[1]-h.y;
    if(dx||dy){
      place(g,h.x,h.y,Math.atan2(dy,dx),1);
      var d=Math.hypot(dx,dy)*q;
      stroke(g,0,0,d*.45,-4,0,4,ink,rust);stroke(g,d*.45,-4,d,0,0,3,rust,gold);
      g.restore();
    }
  }
  if(loss){
    var x=to?to[0]:h.x,y=to?to[1]:h.y;
    place(g,x,y+5*q,0,.55+loss*.012);
    poly(g,ink,[-6,-4,0,-2,6,-4,0,4]);poly(g,gold,[-5,-3,0,0,5,-3,0,2]);g.restore();
  }
}
X.kind('stonePress',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.waves.length,b=a.waves[n-1],still=v.calmN,lean=M.compact(v);
  var t=v.gclk-a.at,dt=a.end==null?-1:still?.12:v.gclk-a.end;
  var f1=still?1:ramp((t-.07)/(a.wind*.65)),fold=still?1:ramp((t/a.wind-.5)*3);
  var lift=still?0:dt<0?16*fold*(1-ramp((t-a.wind+.14)/.14)):0;
  g.save();g.globalAlpha*=1-ramp((dt-.22)/.4);
  if(t<.25){
    var z=still?0:13*(1-out(t/.14));
    for(var j=-1;j<=1;j+=2)stroke(g,a.x+j*(z+3),a.y-12,a.x+j*z,a.y,4*j,4,blue,sky);
  }
  place(g,a.ox,a.oy-lift,0,a.z);g.scale(-a.dir,1);
  if(f1)fist(g,f1,fold,dt>=0);g.restore();
  if(dt>=0){
    stroke(g,a.ox,a.oy,a.x,a.y,8,5,blue,sky);
    if(!lean)spark(g,a.ox,a.oy,9*(1-ramp(dt/.28)),rim,1);
    for(var k=0;k<b.hits.length;k++)split(g,a,b.hits[k],still?1:out(dt/.17));
  }else if(b){
    var age=v.gclk-b.at;
    if(age<.33||still)for(var i=0;i<b.hits.length;i++)erupt(g,a,b.hits[i],b,age,lean,still);
  }
  g.restore();
}});
M.solo.edward={floor:1,delay:.025,span:.77,
  scene:function(g,p){
    var a=p.quarry;if(!a||a.cut||p.landed)return;
    for(var j=0;j<(a.big?3:2);j++){
      var r=14+j*9;
      g.beginPath();g.ellipse(a.x,a.y,r,r*.55,0,0,pi*2);g.strokeStyle=a.waves.length&&j<=a.waves[a.waves.length-1].layer?sky:bone;g.lineWidth=.85;g.stroke();
    }
  },
  draw:function(g,p,t,v){
    var a=p.quarry;if(!a||a.cut||a.end==null)return;
    var q=out(t),b=a.waves[a.waves.length-1];
    for(var i=0;i<b.hits.length;i++){
      var h=b.hits[i],d=Math.atan2(h.y-a.y,h.x-a.x);
      place(g,h.x,h.y,d,1);
      for(var j=-1;j<=1;j+=2)stroke(g,0,0,6+q*19,j*(4+6*q),j*4,4*(1-t),rust,gold);
      g.restore();
    }
    for(var k=0;k<a.gifts.length;k++){
      var w=v.vu[a.gifts[k]];if(!w||w.gone||w.u.dead||w.u.veil)continue;
      var x=w.x*16+8,y=w.y*16+14;
      stroke(g,a.x,a.y,x,y,16,4*(1-q),blue,leaf);
      place(g,x,y+7*(1-q),0,1);
      poly(g,ink,[-8,4,0,-5,8,4,0,1]);poly(g,leaf,[-6,2,0,-3,6,2,0,-1]);g.restore();
    }
  }
};
})(DS);
