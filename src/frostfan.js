// 첫바람에 맺힌 얼음은 적을 따라간다. 각성하면 여섯 번 새로 겨눈다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,ink='#14173b',cobalt='#214bb6',sea='#0789ae';
var ice='#69f9ff',white='#f5ffff',violet='#8767ed',pink='#ffafeb';
var copper='#a54031',gold='#ffad31',sun='#fff4a5';
function read(c,events,i){
  var a=c.frost,e=events[i],b={at:c.V.gclk,hits:[]},ids=e.ids||[];
  a.beats.push(b);
  if(e.last)a.end=b.at;
  // 시한 표적은 첫 판정에서 정해진다. 피해량이 0이더라도 다음 판정에는 들어갈 수 있다.
  if(!a.big&&!e.last)a.tags=ids;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.t!=='hit'||h.by!==a.id||h.type==='reflect'||!(h.v>0)||ids.indexOf(h.id)<0)continue;
    var w=c.V.vu[h.id];
    if(w&&!w.gone&&!w.u.veil&&w.u.side!==a.side)b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+14});
  }
  if(!b.hits.length)return;
  if(e.last)c.boom('iceBreak').shake(a.big?.24:.14).stop(.04);
  else c.sfx(a.big?'runeTick':'freeze');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('douma',big),{guest:'douma',tier:big?5:4,own:1,
    motion:big?'얼음꽃 여섯 잎을 차례로 피우기':'금빛 부채로 얼음 붙여 터뜨리기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?.53:.37).castPose(ice).sfx('wind');
      var v=c.V,x=c.ux*16+8,y=c.uy*16+8,s=c.u.face<0?-1:1;
      // 위로 뜨는 피해 숫자와 겹치지 않게 옆에 띄운다. 가장자리라면 안쪽으로 뒤집는다.
      var left=x-v.cam.x,width=v.W/v.k,z=M.compact(v)?.73:1;
      if((s===1?left:width-left)<86*z)s=-s;
      var ox=Math.max(v.cam.x+33*z,Math.min(v.cam.x+width-33*z,x-55*s*z));
      var a=M.bindCast(c,'frost',read,{big:big,side:c.u.side,s:s,x:x,y:y,z:z,
        ox:ox,oy:Math.max(v.cam.y+34*z,Math.min(v.cam.y+v.H/v.k-34*z,y-36*z)),
        on:c.on,wind:c.e.dur,beats:[],tags:[]});
      if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);}))
        c.fx('frostFan',{a:a,dur:a.wind+.81});
    },cancel:M.cancelCast
  });
});
// 여덟 폭은 핀 하나를 중심으로 접힌다. 폭의 양쪽 면이 빛을 다르게 받는다.
function fan(g,open,tilt,small){
  var da=.025+.126*open,w=32*Math.tan(da);
  place(g,0,13,tilt,1);
  for(var i=0;i<8;i++){
    place(g,0,0,(i-3.5)*2*da,1);g.scale(w,1);
    poly(g,ink,[-1.1,-33,0,-35,1.1,-33,.35,-11,0,2,-.35,-11]);
    poly(g,copper,[-1,-32,0,-34,1,-32,.32,-12,0,1,-.32,-12]);
    poly(g,gold,[-1,-32,0,-34,.93,-32,.31,-13,0,-12,-.31,-13]);
    poly(g,sun,[-1,-32,0,-34,0,-12,-.31,-13]);
    poly(g,sea,[-.86,-29,0,-31,.86,-29,.6,-22,0,-17,-.6,-22]);
    poly(g,ice,[-.86,-29,0,-31,0,-17,-.6,-22]);
    if(!small)poly(g,white,[-.46,-28,0,-30,0,-24]);
    g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*8*da,1);
    poly(g,ink,[-2,3,-1,-34,1,-34,2,3]);poly(g,gold,[-1,2,0,-33,1,2]);
    g.restore();
  }
  oval(g,0,0,4,4,ink);oval(g,0,0,3,3,gold);oval(g,-.5,-.5,1.5,1.5,sun);
  place(g,0,3,-tilt*1.35,1);
  poly(g,ink,[0,-1,4,10,0,13,-4,10]);poly(g,copper,[0,0,3,10,0,12,-3,10]);
  poly(g,pink,[0,0,1,8,-2,10]);oval(g,0,3,2,1.2,gold);
  g.restore();g.restore();
}
// 가운데 매서운 파랑을 남기고, 끝으로 갈수록 하늘과 흰색에 가까운 얼음.
function crystal(g,odd,small){
  poly(g,ink,[0,2,-7,-12,-6,-18,0,-27,6,-18,7,-12]);
  poly(g,cobalt,[0,1,-6,-12,-5,-18,0,-25,5,-18,6,-12]);
  poly(g,odd?violet:sea,[0,0,0,-15,5,-18,6,-12]);
  poly(g,odd?pink:ice,[0,-25,5,-18,0,-14,0,-3,-6,-12,-5,-18]);
  poly(g,white,[0,-25,0,-14,-4,-18]);
  if(!small)poly(g,white,[-6,-12,-5,-18,-3,-10,0,-3]);
}
function flower(g,a,t,still,small){
  var n=a.beats.length,age=n?t-a.beats[n-1].at:0;
  var split=still||a.end==null?0:ramp((t-a.end-.17)/.46);
  var turn=still?0:(t-a.at)*.34;
  place(g,0,0,turn,1);
  for(var i=0;i<6;i++){
    var k=still?1:i===n-1?.35+.65*out(age/.18):1;
    place(g,0,0,i*pi/3,1);
    if(i<n){
      g.translate(0,-5-16*split);g.rotate(split*1.7);
      g.scale(k*(1-split),k*(1-split));
      crystal(g,i%2,small);
      if(!small){
        for(var s=-1;s<=1;s+=2){
          place(g,0,-6,s*1.03,.36);crystal(g,0,true);g.restore();
        }
        if(i===n-1)B.spark(g,0,-24,6,white,1-ramp(age/.24));
      }
    }else{
      poly(g,ink,[0,-13,-3,-20,0,-25,3,-20]);
      poly(g,ice,[0,-16,-1.7,-20,0,-24,1.7,-20]);
    }
    g.restore();
  }
  poly(g,ink,[0,-10,9,-5,9,5,0,10,-9,5,-9,-5]);
  poly(g,copper,[0,-9,8,-4,8,4,0,9,-8,4,-8,-4]);
  poly(g,gold,[0,-9,8,-4,4,3,0,7,-8,4,-8,-4]);
  poly(g,sun,[0,-9,4,-3,0,6,-8,-4]);
  B.spark(g,0,-1,6,white,1);g.restore();
}
// 첫바람 뒤 남은 시간을 발치의 금빛 테로 보인다. 마지막에 얼음이 깨질 자리는 미리 정하지 않는다.
function seals(g,a,v,b,still,small){
  var wait=still?.6:ramp((v.gclk-b.at)/Math.max(.01,a.wind-b.at+a.at));
  for(var i=0;i<a.tags.length;i++){
    var w=v.vu[a.tags[i]];
    if(!w||w.gone||w.u.veil||w.u.dead||w.u.side===a.side)continue;
    place(g,w.x*16+8,w.y*16+14,0,1);
    g.scale(1,.48);
    g.beginPath();g.arc(0,0,8,0,pi*2);
    g.strokeStyle=ink;g.lineWidth=4;g.stroke();g.strokeStyle=ice;g.lineWidth=2;g.stroke();
    g.beginPath();g.arc(0,0,8,-pi/2,pi*(2*wait-.5));g.strokeStyle=gold;g.stroke();
    g.restore();
    if(!small)for(var s=-1;s<=1;s+=2){
      place(g,w.x*16+8+s*6,w.y*16+16,s*.44,.15+.12*wait);
      crystal(g,0,true);g.restore();
    }
  }
}
function impact(g,b,age,last,odd,small,still){
  var k=still?.52:out(age/(last?.36:.22));
  if(k>=1)return;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];
    place(g,h.x,h.y,0,1);
    for(var j=-1;j<=1;j+=2){
      if(!last&&j!==(odd?1:-1))continue;
      place(g,j*(4+k*5),-4*k,j*(.25+.84*k),(last?.55:.39)*(1-k*.49));
      crystal(g,odd,true);g.restore();
    }
    if(!small)B.spark(g,0,-4,8*(1-k),white,1);
    g.restore();
  }
}
X.kind('frostFan',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var n=a.beats.length,b=a.beats[n-1],t=v.gclk,age=b?t-b.at:0;
  var last=a.end!=null,small=M.compact(v),still=v.calmN;
  g.save();
  if(last)g.globalAlpha*=1-ramp((age-.28)/.46);
  if(a.on){
    var lift=still?0:sin((t-a.at)*5)*2;
    if(!small&&(!last||age<.26)){
      var power=b?1-ramp(age/.28):0;
      stroke(g,a.ox,a.oy+7,a.x,a.y+3,31,2+3*power,sea,ice);
      if(power>0)stroke(g,a.ox,a.oy+4,a.x+12*a.s,a.y-1,6,5*power,cobalt,white);
    }
    place(g,a.ox,a.oy+lift,0,small?Math.min(a.z,.73):a.z);g.scale(a.s,1);
    if(a.big)flower(g,a,t,still,small);
    else{
      var turn=last?-.1+.76*out(age/.23):-.48+.38*out((t-a.at)/.22);
      var open=last?1-.9*ramp((age-.15)/.35):.08+.92*out((t-a.at)/.32);
      fan(g,still?1:open,still?0:turn,small);
    }
    g.restore();
  }
  if(b){
    if(!a.big&&!last)seals(g,a,v,b,still,small);
    if(age<(last?.36:.22))impact(g,b,age,last,n%2,small,still);
  }
  g.restore();
}});
// 마지막 타격이 닿은 자리만 갈라지고, 흰 얼음 조각이 떨어진다.
M.solo.douma={floor:1,delay:.08,span:.66,
  scene:function(g,p){
    var a=p.frost;if(!a||a.cut||p.landed)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x-12*s,p.y+8,p.x+8*s,p.y+6,6*s,3,cobalt,ice);
  },
  draw:function(g,p,t,v){
    var a=p.frost;if(!a||a.cut||a.end==null||M.compact(v))return;
    var hits=a.beats[a.beats.length-1].hits,k=out(t);
    for(var i=0;i<hits.length;i++){
      var h=hits[i];
      for(var s=-1;s<=1;s+=2){
        place(g,h.x+s*12*k,h.y-19*k+24*t*t,s*k*4,.27*(1-t));
        crystal(g,s>0,true);g.restore();
      }
    }
  }
};
})(DS);
