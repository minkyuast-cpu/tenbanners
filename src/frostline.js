// 달을 비추는 빙판과 그 위로 떨어지는 칼. 예고 칸은 남아도 타격과 발목의 얼음은 맞은 사람만 따른다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,stroke=P.stroke,oval=P.oval,place=P.place;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#121a48',night='#242b70',indigo='#493da3',plum='#8855cb',lilac='#ceabff',
  sea='#1959ad',blue='#318cdd',aqua='#31dfef',frost='#a8efff',snow='#e3ffff',white='#fff',
  gold='#ffc455',sun='#fff3b6';
// 모서리에서는 예고 칸의 평균이 겨눈 칸보다 안쪽이다. 잘리지 않은 쪽에서 반경을 거슬러 찾는다.
function field(a,tiles,m){
  if(!tiles||!tiles.length)return;
  var left=m.w,right=-1,top=m.h,bottom=-1;
  for(var i=0;i<tiles.length;i++){
    var t=tiles[i];
    left=Math.min(t[0],left);right=Math.max(t[0],right);
    top=Math.min(t[1],top);bottom=Math.max(t[1],bottom);
  }
  a.tiles=tiles;
  a.x=8+16*(left?left+2:right-2);
  a.y=10+16*(top?top+2:bottom-2);
}
function read(c,events,i){
  var a=c.frostline,e=events[i],v=c.V,ids=e.ids||[];
  if(!e.last)return;
  a.end={at:v.gclk,hits:[]};field(a,e.tiles,v.sim);
  for(++i;i<events.length;i++){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='status'&&h.s==='slow'){
      var st=w.u.st.slow;
      if(st&&st.p===0&&(!c.ally||st.by===a.id))M.clasp(c,w,'st','slow',skates);
    }
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.drain[h.id]=-h.v;
    if(w.u.veil)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type==='magic')
      a.end.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+11});
    if(h.t==='knock'&&(w.tx!==h.x||w.ty!==h.y))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+12,dx:16*(h.x-w.tx),dy:16*(h.y-w.ty)});
  }
  c.boom('iceBreak');
  if(a.end.hits.length)c.shake(a.big?.45:.27).stop(a.big?.09:.046);
  if(a.big&&!c.calm)c.sfx('slam');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('rukia',big),{guest:'rukia',own:1,tier:big?5:4,
    motion:big?'보름달을 가른 칼로 빙판 깨기':'초승달을 그려 발밑 얼리기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.37).castPose(frost).sfx('frost');
      var a=M.bindCast(c,'frostline',read,{big:big,source:c.v,s:c.dx<-.01||Math.abs(c.dx)<.01&&c.u.face<0?-1:1,
        span:c.e.dur,ox:c.ux*16+8,oy:c.uy*16+5,push:[],drain:Object.create(null)});
      field(a,c.tiles,c.V.sim);
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('frostMirror',{a:a,dur:a.span+1.34});
        c.fx('frostDrop',{a:a,dur:a.span+1.24});
      }
    },
    mark:function(c,e){c.frostline.span=e.dur;field(c.frostline,e.tiles,c.V.sim);},
    cancel:M.cancelCast
  });
});
function star(g,x,y,r,col){
  place(g,x,y,.13,r);
  poly(g,col,[0,-1,.18,-.2,.84,0,.18,.16,0,1,-.16,.16,-.84,0,-.18,-.2]);g.restore();
}
// 뾰족한 수정의 안쪽에 반대편 모서리가 비친다.
function crystal(g,x,y,angle,w,h,big){
  place(g,x,y,angle,1);g.scale(w,h);
  poly(g,ink,[-1,-.11,-.86,-.67,-.25,-1.06,.78,-.69,1,-.13,.41,0,-.54,0]);
  poly(g,big?indigo:sea,[-.83,-.14,-.74,-.65,-.25,-1,.66,-.66,.86,-.15,.3,-.05,-.45,-.05]);
  poly(g,big?blue:aqua,[-.83,-.14,-.74,-.65,-.25,-1,.08,-.54,-.16,-.28]);
  poly(g,big?lilac:frost,[-.25,-1,.66,-.66,.86,-.15,.44,-.4,.08,-.54]);
  poly(g,aqua,[.08,-.54,.44,-.4,.86,-.15,.12,-.26,-.35,-.15]);
  poly(g,white,[-.74,-.65,-.25,-1,.66,-.66,.08,-.54]);
  poly(g,snow,[-.71,-.64,-.52,-.61,-.83,-.14]);g.restore();
}
// 발목 사이에 얇은 얼음이 걸린다. 걸을 때는 뒤꿈치를 잡아당기고 평타 때는 발을 디딘 쪽에 서리가 쏠린다.
function skates(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,l=!calm&&w.lunge,h=!calm&&w.hit;
  var walk=calm||w.t>=1?0:sin(pi*w.t)*(step===1?1:-1);
  var push=l?sin(pi*sat(l.t)):0,hit=h?sin(pi*sat(h.t)):0;
  var dx=push*(l?l.dx*(w.u.face<0?-1:1):0),dy=push*(l?l.dy:0);
  stroke(g,-6,0,6,0,1.6,3,sea,white);
  for(var s=-1;s<=1;s+=2){
    var lift=Math.max(0,walk*s)*2;
    var x=s*(3.5+push*2)+dx*2,y=.7-lift+dy;
    crystal(g,x,y,s*(.48+hit*.48)+.24*walk-.36*dx,2.45,4+lift+3*hit+push*(s>0?3:1),a.big);
  }
  if(!M.compact(v)){
    if(walk||push)stroke(g,-4,0,-6-6*(Math.abs(walk)+push),-2+walk,2,2,blue,snow);
    if(hit)star(g,6,-5,4*hit,snow);
  }
}
// 물결이 잠잠해진 뒤 칼끝에서부터 금이 퍼진다. 남은 얼음은 흩어질 때까지 겨눈 칸 안에만 둔다.
function lake(g,a,t,land,small){
  var b=a.big,n=small?7:13;
  var spread=a.end?1:.1+.9*out(t*.96);
  place(g,a.x,a.y,0,spread);g.scale(a.s,1);
  oval(g,0,0,40,40,ink);oval(g,-1,-2,40,39,b?night:sea);
  poly(g,b?indigo:blue,[-40,0,0,-41,40,0,0,25]);
  poly(g,b?sea:aqua,[-36,1,-8,-19,32,-3,3,14,-25,8]);
  poly(g,b?blue:frost,[-17,-4,11,-18,18,-10,-4,4,20,-4,8,9,-21,0]);
  if(!small){
    for(var i=0;i<8;i++){
      var x=cos(i*7+t*2)*5,s=5+i*1.6,y=-23+i*5.4;
      stroke(g,x-s,y,x+s,y-1,1,1.7,i%2?blue:lilac,white);
    }
  }
  if(a.end)for(var j=0;j<n;j++){
    var v=out(land*4.8-j%3*.12),sg=j%2?1:-1;
    if(v<=0)continue;
    place(g,0,0,(j+.09*sin(j*7))*pi*2/n,v);
    var d=35+6*cos(j*43);
    poly(g,ink,[0,0,14,sg*3,16,-sg*2,22,0,d,-sg*3,20,sg*2,18,0,17,sg*6]);
    poly(g,snow,[0,0,14,sg*3,16,-sg*2,22,0,d,-sg*3,20,sg,17,-sg,15,sg*4]);
    if(!small)poly(g,aqua,[21,0,d-5,sg*6,d-11,sg,22,sg*3]);
    g.restore();
  }
  g.restore();
}
X.kind('frostMirror',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compact(v),b=a.big;
  var t=still?.7:sat((v.gclk-a.at)/a.span),d=a.end?v.gclk-a.end.at:-1;
  var land=a.end?(still?.27:d):0,fade=a.end?ramp((d-.58)/.68):0;
  if(fade===1)return;
  g.save();g.globalAlpha*=(a.end?.91:.67)*(1-fade);
  g.save();g.beginPath();
  for(var i=0;i<a.tiles.length;i++){
    var q=a.tiles[i];
    g.rect(q[0]*16,q[1]*16,16,16);
  }
  g.clip();lake(g,a,t,land,small);g.restore();
  if(!small){
    var r0=33+4*out(land*3.3);
    place(g,a.x,a.y,0,1);g.scale(a.s,.76);
    g.beginPath();g.arc(0,0,r0,-pi,-pi+2*pi*(a.end?1:t));
    g.strokeStyle=b?lilac:aqua;g.lineWidth=2;g.stroke();
    g.beginPath();g.arc(0,0,r0-2,-pi,-pi+2*pi*(a.end?1:t));
    g.strokeStyle=white;g.lineWidth=1;g.stroke();g.restore();
  }
  g.restore();
}});
// 동그란 달은 두 조각으로 나눠 그린다. 칼이 닿은 뒤에만 금을 따라 양옆으로 벌어진다.
function moon(g,big,split){
  if(!big){
    g.beginPath();g.arc(0,0,16,.7,4.74);g.bezierCurveTo(-11,-3,-4,7,12,10);
    g.fillStyle=frost;g.fill();g.strokeStyle=ink;g.lineWidth=2;g.stroke();
    g.beginPath();g.arc(0,0,14,.91,4.23);g.bezierCurveTo(-12,4,0,9,9,11);
    g.fillStyle=white;g.fill();star(g,4,-3,5,sun);return;
  }
  for(var s=-1;s<=1;s+=2){
    place(g,s*split*24,split*split*14,s*split*.74,1);
    g.beginPath();g.moveTo(0,-23);g.lineTo(-3,-6);g.lineTo(2,-3);g.lineTo(-2,5);
    g.lineTo(1,8);g.lineTo(0,23);g.lineTo(s*24,23);g.lineTo(s*24,-23);g.closePath();g.clip();
    oval(g,0,0,20,20,ink);oval(g,0,0,18.5,18.5,aqua);
    oval(g,0,-1,17.5,17.5,frost);oval(g,-1.5,-2,15.8,15.8,snow);
    poly(g,white,[-15,-7,-10,-14,0,-17,9,-13,0,-12,-6,-8]);
    oval(g,-11,1,4.2,4,lilac);oval(g,-10.4,1.7,3.5,3.4,frost);
    oval(g,-6,6,1.7,1.7,lilac);oval(g,8,-9,2,2,frost);
    poly(g,lilac,[1,14,7,8,9,8,13,3,16,1,14,7,9,11]);
    g.restore();
  }
}
function blade(g,big,shine,small){
  poly(g,ink,[0,1,-6,-11,-6,-30,-3,-35,3,-35,6,-30,6,-11]);
  poly(g,big?indigo:sea,[0,-1,-5,-12,-5,-29,0,-34,5,-29,5,-12]);
  poly(g,big?lilac:frost,[0,-2,0,-30,5,-29,4,-12]);
  poly(g,aqua,[0,-2,-5,-12,-4,-29,0,-26]);
  poly(g,white,[0,-2,-5,-12,-4,-29,-3,-12]);
  poly(g,snow,[0,-5,-1,-23,0,-30,1,-21]);
  poly(g,ink,[-3,-31,-3,-43,3,-43,3,-31]);
  g.fillStyle=big?gold:frost;g.fillRect(-2,-43,4,12);
  for(var j=0;j<3;j++)poly(g,night,[-2,-42+j*3,2,-40+j*3,2,-38+j*3,-2,-40+j*3]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[0,-33,6,-34,15,-39,13,-32,8,-28,0,-28]);
    poly(g,big?gold:aqua,[0,-32,7,-33,13,-37,10,-32,6,-29,0,-29]);
    poly(g,snow,[1,-32,7,-33,13,-37,10,-34,7,-32]);
    if(big&&!small)crystal(g,6,-32,s*.8,3.4,10,false);
    g.restore();
  }
  poly(g,ink,[0,-36,5,-31,0,-25,-5,-31]);
  poly(g,big?lilac:blue,[0,-34,3,-31,0,-27,-3,-31]);star(g,0,-31,2.1,white);
  crystal(g,0,-42,0,3.7,6,big);
  if(shine>0)star(g,-4,-8-18*shine,5*shine,sun);
}
function orbit(g,a,t,d,small,still){
  var b=a.big,k=d<0?0:ramp((d-.09)/.54),rise=still?1:out(t*2.5);
  if(k>=1)return;
  var x=b?-17:-8,y=b?-43:-44;
  place(g,x,y+9*(1-rise),0,.31+.69*rise);g.globalAlpha*=1-k;
  if(!small){
    for(var i=0;i<(b?13:6);i++){
      var a0=i*2.4,r=21+11*sin(i*1.97)*sin(i*1.97);
      star(g,r*cos(a0),r*sin(a0)*.65,(1.6+sin(i+t*8))*(1-k),i%3?snow:sun);
    }
  }
  moon(g,b,still?0:k);
  if(!small){
    for(var j=0;j<3;j++){
      var l=15+9*j,shift=t*8-8+j*4;
      stroke(g,-l+shift,j*3+7,l+shift,j*3+4,-2,2.9,blue,frost);
    }
  }
  g.restore();
}
// 0.5초의 예고와 뒤의 준비 동작을 합친 시간이 끝나기 전에는 칼끝을 땅에 닿게 하지 않는다.
function swing(g,a,t,d,small,still){
  var big=a.big,land=d>=0,lift=ramp(t/.57),fall=ramp((t-.68)/.32);
  var angle=big?-.13:-.86,reach=big?1.07:.99;
  var r=-2.24+(angle+2.24)*lift,scale=(.31+.69*lift)*reach;
  var ox=(a.ox-a.x)*a.s+3,oy=a.oy-a.y;
  var x=(ox-37*scale*sin(r))*(1-lift),y=(oy+37*scale*cos(r))*(1-lift)+lift*(-16+12*fall);
  if(land){
    var recoil=still?0:sin(pi*sat(d/.26)),sink=still?0:ramp((d-.11)/.27);
    if(sink>=1)return;
    x=0;y=3+recoil*3;r=angle+(big?.08:.25)*recoil;scale=reach*(big?1.15:1)*(1-.12*recoil);
    g.globalAlpha*=1-sink;
    if(!small){
      for(var s=-1;s<=1;s+=2)stroke(g,0,1,s*49,2-12*recoil,s*(-19+18*recoil),7*(1-ramp(d/.28)),aqua,white);
    }
  }else if(!small){
    var charge=sin(t*pi);
    stroke(g,ox,oy,x,y,-29,8*charge,blue,frost);
    stroke(g,ox-4,oy-4,x+3,y-2,-18,3*charge,big?plum:aqua,white);
  }
  place(g,x,y,r,scale);blade(g,big,land?0:t,small);g.restore();
}
// 각 타격의 위치와 실제로 밀린 거리를 나눈다. 막혀서 제자리에 남은 적 뒤에는 자국을 긋지 않는다.
function impacts(g,a,v,d,small){
  if(d>.42)return;
  var k=out(d/.29),h=sin(pi*sat(d/.42));
  for(var i=0;i<a.push.length;i++){
    var q=a.push[i],w=v.vu[q.id];if(!w||w.gone||w.u.veil)continue;
    stroke(g,q.x,q.y,q.x+q.dx*k,q.y+q.dy*k,2,h*8,blue,white);
  }
  for(var j=0;j<a.end.hits.length;j++){
    var p=a.end.hits[j],z=v.vu[p.id];if(!z||z.gone||z.u.veil)continue;
    var s=j%2?1:-1;
    crystal(g,p.x+s*6*k,p.y+4*k,-s*.61,3*h,10*h,a.big);
    if(!small)star(g,p.x-s*8*k,p.y-10*h,5*h,white);
  }
}
X.kind('frostDrop',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var still=v.calmN,small=M.compact(v),t=still?.72:sat((v.gclk-a.at)/a.span),d=a.end?v.gclk-a.end.at:-1;
  place(g,a.x,a.y,0,1);g.scale(a.s,1);
  orbit(g,a,t,d,small,still);
  g.save();swing(g,a,t,d,small,still);g.restore();
  if(d>=0){
    var q=still?.35:sat(d/.97),k=1-ramp((d-.57)/.4);
    if(k>0){
      g.globalAlpha*=k;
      for(var j=-1;j<=1;j+=2){
        var n=small?2:3;
        for(var i=0;i<n;i++){
          var arc=sin(pi*q),x=j*(15+i*7+q*12+13*arc),y=2+q*q*13-arc*(27+9*(i%3));
          crystal(g,x,y,j*(.46+q*(2+i)),(3.6-i*.35)*(.23+.77*arc),9+i,a.big);
        }
      }
    }
  }
  g.restore();
  if(d>=0&&!still)impacts(g,a,v,d,small);
}});
// 각성에서는 얼음층의 옆면이 드러난다. 터져 나온 층은 안쪽부터 기울어져 다시 가라앉는다.
M.solo.rukia={floor:1,delay:.035,span:1.13,
  scene:function(g,p){
    var a=p.frostline,w=a&&a.source;if(!w||w.u.dead||w.u.veil||w.gone||a.cut||a.end)return;
    var x=w.x*16+8,y=w.y*16+10;
    stroke(g,x-5*a.s,y,x+8*a.s,y-7,-7*a.s,3,blue,snow);
    star(g,x+8*a.s,y-7,2+4*p.h,white);
  },
  draw:function(g,p,t,v){
    var a=p.frostline;if(!a||!a.end||!M.visibleCaster(v,a))return;
    place(g,a.x,a.y,0,1);
    for(var j=0;j<a.tiles.length;j++){
      var q=a.tiles[j],x=q[0]*16+8-a.x,y=q[1]*16+10-a.y;
      if(Math.abs(x)+Math.abs(y)!==32||y>0)continue;
      var u=sat((t-.055*Math.abs(x)/16)*1.14),up=out(u*3.6),fall=ramp((u-.4)/.6),k=up*(1-fall);
      if(k<.01)continue;
      var s=x<0?-1:1;
      place(g,x+s*fall*6,y+5*fall,s*(.42+fall*.83)*Math.abs(x)/32,.58+.42*k);
      var h=k*(31+Math.abs(x)*.41);
      poly(g,ink,[-11,0,-9,-h*.84,2,-h-3,11,-h*.72,8,0]);
      poly(g,indigo,[-9,-1,-8,-h*.81,2,-h-1,9,-h*.7,7,-1]);
      poly(g,blue,[-8,-1,-8,-h*.8,1,-h*.58,-2,-h*.16]);
      poly(g,aqua,[1,-h*.58,9,-h*.7,4,-h*.27,-5,-h*.18]);
      poly(g,frost,[-8,-h*.81,2,-h,9,-h*.7,1,-h*.58]);
      poly(g,white,[-8,-h*.81,2,-h,9,-h*.7,1,-h*.83]);
      poly(g,snow,[-8,-h*.81,-6,-h*.74,-8,-1]);
      poly(g,snow,[1,-h*.58,4,-h*.64,-5,-h*.23,-2,-h*.27,-8,-1,-4,-h*.27]);
      crystal(g,-8,2,-.35,5,h*.46,true);crystal(g,8,3,.54,4,h*.37,false);
      if(fall<.5)star(g,2,-h,6*k,white);
      g.restore();
    }
    g.restore();
  }
};
})(DS);
