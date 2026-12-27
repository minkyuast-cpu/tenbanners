// 이제마. 두 번 따르는 청자 약탕기와 차례로 열리는 네 칸 약장.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,pi=Math.PI;
var ink='#1b1832',clay='#9a4140',wood='#572743',gold='#feb94d',ivory='#fffbdb';
var pine='#08555c',celadon='#3fc5ab',aqua='#a8ffdb',leaf='#9af85d',blue='#72cfff';
var dyes=[leaf,blue,'#ff7871',gold];
function dose(c,events,i){
  var a=c.brew,id=events[i].ids||[],list=Object.create(null);
  a.n++;a.mark=c.V.gclk;
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(id.indexOf(e.id)<0)continue;
    var u=c.V.vu[e.id];if(!u||u.gone||u.u.veil||u.u.side!==c.u.side)continue;
    if(e.t==='cleanse'&&a.big)list[e.id]=blue;
    if(e.t==='heal'&&e.v>0&&!e.drain&&!list[e.id])list[e.id]=leaf;
  }
  a.gifts=list;
  if(Object.keys(list).length)c.sfx(a.n===a.count?'heal':'chant');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('leejema',big),{guest:'leejema',tier:big?5:4,own:1,
    motion:big?'약장 네 칸에서 한 가지씩 약 꺼내기':'청자에 달인 약 두 번 따르기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.61:.32).castPose(celadon);
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,left=x-(v.cam?v.cam.x:0),top=y-(v.cam?v.cam.y:0);
      // 숫자 바로 위를 피해서 넓은 쪽에 둔다. 위쪽이 좁으면 아래로 내린다.
      var side=v.W/v.k-left>=left?1:-1;
      var a=M.bindCast(c,'brew',dose,{big:big,n:0,count:c.S.tempo.count,mark:v.gclk,
        x:x,y:y,s:side,ox:x+side*36,oy:y+(top<56?33:-31),gifts:{}});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);}))
        c.fx('fourRemedies',{a:a,dur:c.e.dur+.72});
    },cancel:M.cancelCast
  });
});
function sprig(g,x,y,h,col){
  place(g,x,y,0,h);
  stroke(g,0,2,4,-13,-2,1.6,pine,leaf);
  stroke(g,1,-4,-6,-10,-2,4,pine,col);
  stroke(g,2,-6,10,-11,3,4,celadon,col);
  stroke(g,3,-9,2,-17,-1,3,pine,col);
  g.restore();
}
function pot(g,q,small){
  place(g,0,0,-q*.49,1);
  for(var j=0;j<2;j++){
    g.strokeStyle=j?gold:ink;g.lineWidth=j?1.9:4.2;g.beginPath();g.arc(0,0,13,pi,pi*2);g.stroke();
  }
  poly(g,ink,[-9,-7,-15,-8,-20,-13,-16,-13,-7,-11]);
  poly(g,aqua,[-9,-8,-15,-9,-18,-12,-7,-10]);
  oval(g,0,0,13,10,ink);oval(g,0,-1,12,9,pine);oval(g,-1,-2,11,8,celadon);
  oval(g,0,-7,10,3,ink);oval(g,0,-8,9,2,gold);oval(g,0,-9,7,2,pine);oval(g,0,-11,2,2,ivory);
  stroke(g,-11,0,-2,-5,-4,3,aqua,ivory);
  stroke(g,-12,1,11,1,7,2,pine,gold);
  if(!small)for(var i=-1;i<2;i++)stroke(g,i*5-2,1,i*5+2,-4,-2,3,pine,ivory);
  g.restore();
}
// 서랍 앞판을 낮춰 약재가 보이게 한다.
function chest(g,n,q,small){
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[0,-14,15,-14,15,14,11,14,11,11,0,11]);
    poly(g,wood,[0,-12,14,-12,14,10,0,10]);
    poly(g,gold,[0,-14,17,-15,15,-12,0,-12]);
    for(var i=0;i<2;i++){
      var k=(s===1?1:0)+i*2,open=k<n,active=k===n-1;
      var h=open?(active?5-3*q:2):0,y=10*i-10;
      place(g,7,y,0,1);
      g.fillStyle=ink;g.fillRect(-6,0,12,9);
      if(open){
        oval(g,0,h,5,2,dyes[k]);
        if(!small)sprig(g,0,h,active?.7-.4*q:.3,dyes[k]);
      }
      g.translate(h*.26,h);
      g.fillStyle=active?gold:clay;g.fillRect(-5.4,0,10.8,7);
      g.fillStyle=active?wood:ink;g.fillRect(-4.4,1,8.8,5);
      oval(g,0,3.5,1.8,1.8,open?dyes[k]:gold);
      g.restore();
    }
    g.restore();
  }
}
X.kind('fourRemedies',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||!a.n)return;
  var calm=v.calmN,small=M.compact(v),q=calm?.32:ramp((v.gclk-a.mark)/.49);
  var pour=calm?.5:Math.sin(q*pi),k=a.n-1,col=a.big?dyes[k]:aqua;
  g.save();g.globalAlpha*=sat((1-f)*6);
  if(!small){
    if(a.big)stroke(g,a.ox,a.oy+8,a.x,a.y+5,a.s*(14+8*pour),2+3*pour,pine,col);
    else{
      var ang=pour*.49,dx=19*Math.cos(ang)+12*Math.sin(ang),dy=19*Math.sin(ang)-12*Math.cos(ang);
      stroke(g,a.ox-a.s*dx,a.oy+dy,a.x,a.y+5,-a.s*10,5*pour,celadon,ivory);
    }
  }
  place(g,a.ox,a.oy,0,small?.71:1);
  if(a.big){
    chest(g,a.n,q,small);
    if(!small&&q<1){
      place(g,(k%2?7:-7)*(1+q),-6+10*(k>>1)-q*12,.4*q,1);
      g.globalAlpha*=1-q;sprig(g,0,0,.88,col);g.restore();
    }
  }else{
    g.scale(a.s,1);pot(g,pour,small);
  }
  g.restore();
  for(var id in a.gifts){
    var u=v.vu[id];if(!u||u.gone||u.u.dead||u.u.veil||!v.onScreen(u.x,u.y))continue;
    var x=u.x*16+8,y=u.y*16+12;
    place(g,x,y,0,1);
    if(!calm)g.globalAlpha*=1-.66*q;
    for(var j=-1;j<=1;j+=2){
      stroke(g,j*10,-5,j,-1,4*j,3.6,pine,a.gifts[id]);
      if(!small)sprig(g,j*(9+3*q),-1-q*6,.55-.2*q,a.gifts[id]);
    }
    g.restore();
  }
  g.restore();
}});
M.solo.leejema={floor:1,delay:.01,span:.69,
  scene:function(g,p){
    var a=p.brew;if(!a||a.cut)return;
    var n=a.n;
    for(var i=0;i<n;i++){
      var x=a.ox+(i-(a.count-1)*.5)*7;
      oval(g,x,a.oy+18,2.7,1.9,ink);oval(g,x,a.oy+18,1.9,1.3,a.big?dyes[i]:aqua);
    }
  },
  draw:function(g,p,t){
    var a=p.brew;if(!a||a.cut||a.n!==a.count)return;
    place(g,a.ox,a.oy,0,1);
    for(var j=0;j<4;j++){
      g.rotate(pi*.5);
      var x=14+out(t)*13;
      stroke(g,x,-16,x,15,-9,4*(1-t),pine,dyes[j]);
      sprig(g,x,1+6*t,.68*(1-t),dyes[j]);
    }
    g.restore();
  }
};
})(DS);
