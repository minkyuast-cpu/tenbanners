// 검은 칼 비. 네 자루는 한 줄을 가르고, 각성하면 유리 세 면이 번갈아 열려 세 번씩 내린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,stroke=P.stroke,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,ink='#0b112a',blue='#193b69',sea='#098d9c',ice='#69fff4';
var plum='#53205b',coral='#ff6974',gold='#ffbd49',cream='#fff3a9',white='#f6ffff';
// 피해, 발 묶기, 표식은 서로 다른 사건이다. 맞지 않은 칸에서는 바닥에 자국을 남기지 않는다.
function read(c,events,i){
  var a=c.rain,t=a.taps[a.taps.length-1],ids=events[i].ids||[];
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(ids.indexOf(e.id)<0)continue;
    var w=c.V.vu[e.id];
    if(!w||w.u.veil)continue;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&e.type!=='reflect')t.hits.push([w.x*16+8,w.y*16+9]);
    if(e.t==='wiHold'&&e.by===a.id)a.held.push(e.id);
    if(e.t==='status'&&e.s==='mark')a.marks.push(e.id);
  }
  if(t.hits.length){
    c.sfx(a.fin?'quakeHit':'swoosh');
    if(a.fin)c.shake(a.big?.27:.15).stop(a.big?.05:.03).light(c.cx,c.cy,39,a.big?gold:ice,.5,.24);
  }
}
function tap(c,last){
  var a=c.rain;
  a.fin=last;a.at=c.V.gclk;
  a.taps.push({at:a.at,hits:[]});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hela',big),{guest:'hela',own:1,tier:big?5:4,
    motion:big?'유리칼을 세 번씩 세 줄로 내리기':'검은 칼 네 자루를 줄지어 쏘기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.dim(.38).castPose(big?gold:ice).sfx('runeTick');
      var span=c.e.dur+.97;
      var a=M.bindCast(c,'rain',read,{big:big,ang:c.ang,x:c.ux*16+8,y:c.uy*16+8,tiles:c.tiles,
        taps:[],held:[],marks:[],fin:false});
      c.fx('glassRain',{x:c.cx,y:c.cy,a:a,dur:span});
      c.fx('glassLock',{x:c.cx,y:c.cy,a:a,dur:span});
    },
    pulse:function(c){tap(c,false);},beat:function(c,i,last){tap(c,last);},
    cancel:M.cancelCast
  });
});
// 칼끝이 원점이다. 검은 등과 얇은 반사면이 방향을 알려 준다.
function blade(g,big,small){
  poly(g,ink,[1,0,-16,-4,-20,-2,-23,-5,-22,0,-23,5,-20,2,-16,4]);
  poly(g,big?plum:blue,[-1,0,-16,-3,-20,0,-16,3]);
  poly(g,big?coral:sea,[-1,0,-16,3,-14,.4]);
  poly(g,big?gold:ice,[-1,0,-16,-3,-19,-1,-15,-1.6]);
  poly(g,white,[-1,0,-14,.4,-16,3]);
  if(!small){
    poly(g,big?gold:ice,[-15,0,-18,-2,-21,0,-18,2]);
    poly(g,white,[-17,0,-18,-2,-20,0]);
  }
}
// 한 면마다 세 번 열리는 삼각 창. 마지막엔 비어 있는 테만 접힌다.
function prism(g,x,y,k,turn,small){
  place(g,x,y,turn,k);
  for(var i=0;i<3;i++){
    g.rotate(2*pi/3);
    poly(g,ink,[-10,6,0,-12,2,-6,-4,5]);
    poly(g,i?coral:gold,[-8,5,0,-10,0,-5,-4,4]);
    poly(g,cream,[0,-10,-1,-5,-8,5]);
    if(!small)B.spark(g,0,-10,2.4,white,1);
  }
  g.restore();
}
function contact(g,a,p,age,small){
  var f=out(age/.2);
  for(var i=0;i<p.hits.length;i++){
    var w=p.hits[i],x=w[0],y=w[1];
    place(g,x,y,a.big?pi*.6:a.ang-.58,1-f*.7);
    stroke(g,-8,3,8,-2,-2,4,a.big?coral:sea,a.big?cream:ice);
    if(!small)B.spark(g,0,0,5,white,1);
    g.restore();
  }
}
X.kind('glassRain',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.taps.length,d=v.gclk-a.at,still=v.calmN,small=M.compact(v),i,j,t,u,x,y;
  if(a.fin&&d>.58)return;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.21)/.35);
    if(!a.big){
      // 네 번의 타격은 빠르다. 같은 화면에 모여도 칼 네 자루가 서로 다른 높이를 지난다.
      place(g,a.x,a.y,a.ang,1);
      var len=a.tiles.length*16;
      if(!n){place(g,14,0,0,.78);blade(g,false,small);g.restore();}
      for(i=Math.max(0,n-(small?1:4));i<n;i++){
        t=(v.gclk-a.taps[i].at)/.31;if(t>=1)continue;
        u=still?.64:out(t);x=12+(len-12)*u;y=(i%2?1:-1)*(i<2?8:4)*(1-u*.65);
        place(g,x,y,0,(1-ramp((t-.67)/.33))*.94);
        if(!small&&x>20)stroke(g,-Math.min(x,46),-y,-14,0,y,4,sea,ice);
        blade(g,false,small);g.restore();
      }
      g.restore();
    }else{
      var s=cos(a.ang)<-.1?-1:1,tilt=((Math.max(n,1)-1)%3-1)*.42;
      var turn=still?0:(n-(1-out(d/.15)))*(2*pi/9);
      prism(g,a.x+s*12,a.y-12,1.24,turn,small);
      // 타격 간격이 긴 세 묶음 사이는 다음 칼날을 가늘게 세워 둔다.
      for(j=0;j<a.tiles.length;j++){
        var cell=a.tiles[j],vert=Math.abs(sin(a.ang))>.8;
        x=cell[0]*16+8;y=cell[1]*16+13;
        var ang=vert?pi*.21+tilt*.65:pi*.5+tilt;
        if(vert&&j%2)ang=pi-ang;
        var lift=still?5:n?11*ramp((d-.12)/.12)*(a.fin?0:1):9;
        u=still?.6:n?out(d/.18):0;
        var scale=a.fin?1.08-.54*ramp(d/.38):.69+.2*(1-u);
        place(g,x-lift*cos(ang),y-lift*sin(ang),ang,scale);
        if(!small&&n&&u<1)stroke(g,-29,0,-15,0,1,3*(1-u),coral,cream);
        blade(g,true,small);
        if(!small&&a.fin&&d<.36){
          for(i=-1;i<=1;i+=2){
            var h=out(d/.36);
            place(g,-4-13*sin(pi*h),i*(4+6*h),i*h*4,1-h);
            poly(g,i>0?cream:ice,[-5,-1,1,0,3,3]);g.restore();
          }
        }
        g.restore();
      }
    }
    if(n&&d<.2)contact(g,a,a.taps[n-1],still?.06:d,small);
  }finally{g.restore();}
}});
function target(v,id){
  var w=v.vu[id];return w&&!w.gone&&!w.u.dead&&!w.u.veil?w:null;
}
X.kind('glassLock',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var d=v.gclk-a.at,k=v.calmN?1:out(d/.23),i,j,w,x,y;
  g.save();
  try{
    if(!a.fin){
      var b=a.tiles[a.tiles.length-1];
      if(b)stroke(g,a.x,a.y+6,b[0]*16+8,b[1]*16+14,0,3,ink,a.big?gold:ice);
      return;
    }
    g.globalAlpha*=1-ramp((d-.54)/.4);
    for(i=0;i<a.held.length;i++){
      w=target(v,a.held[i]);if(!w||w.u._wHoldT<=v.sim.t)continue;
      x=w.x*16+8;y=w.y*16+14;
      for(j=-1;j<=1;j+=2){
        place(g,x+j*(11-k*5),y,0,1);g.scale(j,1);
        poly(g,ink,[-6,3,2,2,2,-6,-2,-2]);
        poly(g,a.big?gold:ice,[-5,2,1,1,1,-4,-1,0]);
        g.restore();
      }
    }
    for(i=0;i<a.marks.length;i++){
      w=target(v,a.marks[i]);if(!w||!w.u.st.mark)continue;
      x=w.x*16+8;y=w.y*16+16;
      poly(g,ink,[x-5,y-1,x,y+1,x+5,y-1,x,y+5]);
      poly(g,a.big?coral:ice,[x-4,y,x,y+2,x+4,y,x,y+4]);
    }
  }finally{g.restore();}
}});
// 표식이 남은 자리에서만 빈 창을 접어 작은 유리 조각으로 거둔다.
M.solo.hela={floor:0,delay:.33,span:.69,
  scene:function(g,p){
    if(!p.rain||p.rain.cut||p.rain.taps.length)return;
    stroke(g,p.x-7,p.y+6,p.x+7,p.y+6,-3,3,ink,p.aw?gold:ice);
  },
  draw:function(g,p,t,v){
    var a=p.rain;if(!a||a.cut||!a.fin)return;
    for(var i=0;i<a.marks.length;i++){
      var w=target(v,a.marks[i]);if(!w||!w.u.st.mark)continue;
      var k=ramp((t-i*.035)/.78);
      prism(g,w.x*16+8,w.y*16+16+7*sin(pi*k),.63*(1-k),pi*k,true);
    }
  }
};
})(DS);
