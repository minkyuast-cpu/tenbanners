// 칼 드로고. 석양에 일어선 말은 땅에 남긴 잔상이다. 칼은 실제로 베인 자리에서만 빛난다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,out=P.out,ramp=P.ramp,poly=P.poly,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#211a28',clay='#7e392e',red='#be4b28',sun='#ff9650',sand='#ffcf74',ivory='#fff8cb';
function read(c,events,i){
  var a=c.dune,v=c.V,e=events[i],id=e.ids&&e.ids[0],w=v.vu[id];
  if(!w||w.gone||w.u.veil)return;
  var hit=false,crack=false;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.id!==id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0)hit=true;
    if(h.t==='buff'&&h.s==='def'&&h.p<0&&w.u.buffs.def&&w.u.buffs.def.p===h.p)crack=true;
  }
  if(crack)M.clasp(c,w,'buffs','def',seam);
  if(!hit)return;
  var b={at:v.gclk,x:w.x*16+8,y:w.y*16+8};
  a.cuts.push(b);
  if(e.last){
    a.end=b;
    c.boom('slash').sfx('crit').shake(a.big?.42:.32).stop(a.big?.08:.052);
    if(!c.calm)c.light(w.x,w.y,36,sand,.65,.23);
  }else if(a.cuts.length%2)c.sfx('sword');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('drogo',big),{guest:'drogo',tier:big?5:4,own:1,
    motion:big?'다섯 번 엇베고 고삐를 당겨 크게 올려베기':'뛰어들며 한 칼에 갑옷 가르기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.51:.22).castPose(sun).sfx('charge');
      var a=M.bindCast(c,'dune',read,{big:big,s:c.dx<0?-1:1,x:c.ux*16+8,y:c.uy*16+9,
        tx:c.cx*16+8,ty:c.cy*16+8,span:c.e.dur,cuts:[]});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('duneStep',{a:a,dur:a.span+.69});
        c.fx('duneSteel',{a:a,dur:a.span+.79});
      }
    },cancel:M.cancelCast
  });
});
// 팔꿈치와 발목을 따로 접고 뒷발로 땅을 찬다. 먼 쪽 다리는 해가 비쳐 붉다.
function leg(g,x,y,upper,lower,far){
  var kx=x+cos(upper)*8,ky=y+sin(upper)*8,px=kx+cos(lower)*7,py=ky+sin(lower)*7;
  var c=far?clay:ink;
  poly(g,c,[x-2.8,y,x+2.4,y-1,kx+1.5,ky,kx-.9,ky+1]);
  poly(g,c,[kx-.9,ky,kx+1.5,ky-.7,px+1,py,px+2.7,py+1.6,px-.8,py+1.3,px-.9,py]);
  g.fillStyle=far?red:sun;g.fillRect(px-.6,py-.4,1.9,.75);
}
function stallion(g,r,t,leap){
  g.save();g.translate(-9,4);g.rotate(-.66*r);g.translate(9,-4);
  var h=sin(t),b=sin(t+.9);
  leg(g,-9,2,1.65-.53*h+.8*leap,1.6+.65*b+.4*leap,true);
  leg(g,7,2,1.44-.64*h-r*1.23-leap*.56,1.58+.56*b+r*.73-leap,true);
  // 꼬리 끝은 두 갈래로 갈라져 바람에 휜다.
  P.stroke(g,-10,-2,-31,5-3*h,10,5,ink,clay);
  P.stroke(g,-10,-3,-29,3-4*h,5,5,ink,ink);
  poly(g,ink,[-14,0,-13,-5,-9,-7,1,-5,6,-6,10,-14,14,-17,18,-20,17,-16,21,-14,25,-9,23,-6,19,-7,16,-10,14,-7,13,0,10,5,3,6,-6,4,-11,6]);
  poly(g,clay,[-13,-3,-9,-6,-2,-4,7,-4,13,-14,10,-5,4,0,-3,-2,-10,-1]);
  poly(g,ink,[15,-16,8,-14,2,-15,7,-12,0,-10,5,-9,-2,-6,8,-7]);
  poly(g,sun,[-14,-3,-11,-7,-8,-7,0,-5,-9,-6,-12,-5]);
  poly(g,sand,[15,-16,18,-16,24,-11,18,-14]);
  g.fillStyle=ivory;g.fillRect(19,-12.7,1.7,.85);
  P.stroke(g,22,-8,3,-5,5,1.35,red,sun);
  leg(g,-9,1,1.25+.49*h+.32*leap,2.1-.51*b+.54*leap,false);
  leg(g,9,1,1.42+.51*h-r*1.48-leap*1.17,1.52-.42*b+r*.45-leap*.87,false);
  poly(g,clay,[-10,-2,-5,-4,-3,1,-8,4,-6,0]);
  g.restore();
}
function sunset(g,z){
  oval(g,0,0,z,z,red);oval(g,0,-1,z-1,z-1,sun);
  oval(g,0,-4,z*.79,z*.79,sand);
  poly(g,ivory,[-z*.84,-6,-z*.26,-7,z*.66,-6,-z*.5,-5]);
  for(var i=0;i<3;i++){
    var y=6+i*5,x=Math.sqrt(z*z-y*y);
    poly(g,clay,[-x,y,x,y-.4,x*.38,y+1,-x*.85,y+1+i]);
  }
}
X.kind('duneStep',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,s=a.s,b=a.big,small=M.compact(v),still=v.calmN;
  var rise=b?ramp(t/.24):1,q=still?0:ramp(b?(t-.49)/.4:t/.46);
  // 오른 발을 디디는 동안은 뒤편에 남겨, 뛰어든 기수와 다리가 겹치지 않는다.
  var x=a.x+(a.tx-a.x)*(.39+.19*q)-s*6,y=a.y+(a.ty-a.y)*q-7;
  var fade=1-ramp((t-a.span)/(b?.44:.6));
  if(fade<=0)return;
  g.save();g.translate(x,y);g.scale(s,1);
  g.globalAlpha=fade*(small?.45:.83);
  if(!small){
    P.place(g,-2,-11,0,.83+.17*rise);sunset(g,b?34:29);g.restore();
    var k=sin(q*pi);
    g.translate(-1,-7*k-6);g.scale(1.23,1.23);
    stallion(g,rise*(1-q),t*15,k);
  }else{
    // 움직임 줄이기는 뒤에서 솟거나 달리지 않고 낮은 해와 칼집만 남긴다.
    oval(g,-2,0,16,5,clay);P.stroke(g,-28,2,7,0,-4,3,sun,sand);
  }
  g.restore();
}});
// 쇠의 반사광이 칼끝을 먼저 지나고, 넓은 등은 조금 늦게 먼지로 흩어진다.
function moon(g,r,w,start,end,c,h){
  var n=Math.ceil((end-start)*11);
  if(n<1)return;
  for(var j=0;j<3;j++){
    var outer=r-j*.54;
    g.beginPath();g.arc(0,0,outer,start,end);
    for(var i=n;i>=0;i--){
      var t=i/n,angle=start+(end-start)*t;
      var d=outer-w*(j===0?1:j===1?.82:.34)*sin(pi*t)*(.62+t*.52);
      g.lineTo(d*cos(angle),d*sin(angle));
    }
    g.closePath();g.fillStyle=j===0?ink:j===1?c:h;g.fill();
  }
}
function blade(g,a,b,t,small,still){
  var k=still?.75:out((t+.036)/.23),leave=still?0:ramp((t-.22)/.42),r=a.big?66:55;
  g.save();g.translate(b.x,b.y);g.scale(a.s,1);
  g.rotate(a.big?-.54:.58);g.translate(-r+4,0);
  g.globalAlpha=(1-ramp((t-.26)/.4))*(small?.74:1);
  var from=-1.46+1.24*leave,to=1.29*k;
  moon(g,r,a.big?12:9,from,to,a.big?sun:sand,ivory);
  if(!small){
    moon(g,r-9,4,from+.18,to-.32,red,sun);
    moon(g,r+3,1.7,from+.6,to+.08,ivory,ivory);
    for(var i=0;i<4;i++){
      var angle=to-.12-i*.15,reach=r+6+i*2;
      P.stroke(g,reach*cos(angle),reach*sin(angle),(reach+1)*cos(angle-.1),(reach+1)*sin(angle-.1),.6,1.5,sun,ivory);
    }
    var d=cos(to)*r,h=sin(to)*r;
    P.stroke(g,d,h,d-14,h+11,-2,2,sun,ivory);
    P.stroke(g,r-27,1,r+22,0,1,2.2*(1-leave),sun,ivory);
  }
  g.restore();
}
function chip(g,x,y,turn,scale){
  P.place(g,x,y,turn,scale);
  poly(g,ink,[-4,-3,3,-2,5,1,-1,4,-4,2]);
  poly(g,clay,[-3,-2,2,-1,3,1,-1,3,-3,2]);
  poly(g,sun,[-4,-3,2,-2,3,-1,-2,0]);
  g.fillStyle=sand;g.fillRect(-2,.5,1.3,1.3);
  g.restore();
}
X.kind('duneSteel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN;
  for(var i=a.cuts.length-1;i>=0;i--){
    var b=a.cuts[i],t=v.gclk-b.at;
    if(b===a.end){
      if(t<.66)blade(g,a,b,t,small,still);
      if(!small&&t<.53){
        for(var j=0;j<4;j++){
          var u=t/.53;
          chip(g,b.x+a.s*(9+j*7)*out(u),b.y-4-(10+4*j)*sin(u*pi)+13*u,u*(3+j),1-u);
        }
      }
    }else{
      if(t>.18||small&&i!==a.cuts.length-1)break;
      var q=still?.4:out(t/.18);
      g.save();g.translate(b.x,b.y);g.scale(a.s,i%2?-1:1);
      g.globalAlpha=still?.69:1-t/.18;
      g.rotate((i-2)*.35);g.translate(-17,0);
      moon(g,19+i,4,-1.36,.26+q,red,ivory);g.restore();
    }
  }
}});
// 금 간 두 갑옷 조각은 허리에 매달렸다가 다음 피격에 벌어진다.
function seam(g,a,w,v){
  var k=w.hit&&!v.calmN?sin(pi*Math.max(0,w.hit.t)):0;
  chip(g,-5-k*1.7,-5-k,.21+k*.42,.69);
  chip(g,-3.8,-2.2+k,-.08-k*.26,.52);
}
M.solo.drogo={floor:1,delay:.09,span:.7,
  scene:function(g,p){
    var a=p.dune;if(a&&!a.cut&&!a.end)P.stroke(g,a.x,a.y+7,a.tx,a.ty+6,-3,1.5,clay,sand);
  },
  draw:function(g,p,t){
    var a=p.dune,b=a&&a.end;if(!b||a.cut)return;
    var x=b.x,y=b.y+7;
    for(var j=0;j<4;j++){
      var u=ramp(t+j*.04);
      P.stroke(g,x+a.s*(4+u*30),y+j*1.6,x-a.s*(20+56*u),y+6-j*3,-j*4,5*(1-u),clay,j%2?red:sun);
    }
  }
};
})(DS);
