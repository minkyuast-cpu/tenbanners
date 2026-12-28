// 먼저 땅을 얼리고 안쪽 불길이 얼음 지붕을 깨뜨린다. 긴 여진 동안 시전자가 옮겨 가도 금은 겨눈 칸에 남는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,pi=Math.PI;
var navy='#182862',deep='#3a7ac8',blue='#438eff',ice='#a8e4ff',aqua='#51f6fa',pale='#effbff',
    ash='#731832',red='#e8401c',flame='#ff9a2a',gold='#ffe27a',cream='#fffdd7';
// 구석에서 범위가 잘릴 때 없는 칸에는 벽을 더 세우지 않는다.
function field(a,tiles){
  if(!tiles||!tiles.length)return;
  a.tiles=tiles;a.row=[];
  var best=Infinity,cx,cy;
  for(var i=0;i<tiles.length;i++){
    var q=tiles[i],d=(q[0]-a.cx)*(q[0]-a.cx)+(q[1]-a.cy)*(q[1]-a.cy);
    if(d<best){best=d;cx=q[0];cy=q[1];}
  }
  a.x=cx*16+8;a.y=cy*16+10;
  for(var j=0;j<tiles.length;j++)if(tiles[j][1]===cy)a.row.push((tiles[j][0]-cx)*16);
}
function read(c,events,i){
  var a=c.kiln,v=c.V,e=events[i],ids=e.ids||[];
  var b={at:v.gclk,hits:[]};a.taps.push(b);
  if(e.last){a.end=b;field(a,e.tiles);}
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type==='magic'&&!w.u.veil)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+9});
    if(!e.last)continue;
    if(h.t==='status'&&h.s==='slow'){
      var st=w.u.st.slow;
      if(st&&st.p===0&&(!c.ally||st.by===a.id))M.clasp(c,w,'st','slow',boots);
    }
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.drain[h.id]=-h.v;
    if(h.t==='knock'&&!w.u.veil&&(w.tx!==h.x||w.ty!==h.y))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+12,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  var x=c.cx,y=c.cy,big=a.big;
  if(!e.last){
    if(a.taps.length===1)c.sfx('iceBreak');
    if(!c.calm)c.light(x,y,33,ice,.52,.2);
    return;
  }
  c.boom(big?'boom':'iceBreak');
  if(b.hits.length)c.shake(big?.45:.28).stop(big?.08:.05);
  if(c.calm)return;
  if(big){
    c.flash(gold,.08).fx('shock',{x:x,y:y,r:60,c:flame,c2:ice,w:3,dur:.6});
    c.fx('stain',{x:x,y:y+.3,r:40,c:'#8a8a92',dur:1.2});
  }
  c.burst(x,y-.4,[flame,gold,pale,ice],big?22:12,{spd:big?70:50,up:big?40:30,life:big?.7:.5});
  c.light(x,y,50,big?flame:ice,.8,.45);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('shoto',big),{guest:'shoto',own:1,tier:big?5:4,
    motion:big?'얼음 지붕을 불로 터뜨려 밀어내기':'땅을 가른 뒤 얼음과 불로 벽 세우기',
    cast:function(c){
      var col=big?flame:ice;
      D.WI_FXH.con(c);c.dim(c.e.dur+.12).castPose(col).sfx('freeze');
      if(!c.calm)c.pose('hop',c.e.fall,big?5:3).light(c.ux,c.uy-1,big?38:28,col,.55,c.e.fall);
      var a=M.bindCast(c,'kiln',read,{big:big,s:c.dx<-.01||Math.abs(c.dx)<.01&&c.u.face<0?-1:1,
        ox:c.ux*16+8,oy:c.uy*16+13,cx:c.cx,cy:c.cy,span:c.e.dur,pose:c.v&&c.v.skp,
        first:c.e.fall+M.beatTimes(c.S)[0],taps:[],push:[],drain:Object.create(null)});
      field(a,c.tiles);
      if(c.on||a.tiles.some(function(p){return c.vis(p[0],p[1]);})){
        c.fx('kilnFault',{a:a,dur:a.span+1.28});
        c.fx('kilnSky',{a:a,dur:a.span+1.15});
      }
    },
    mark:function(c,e){c.kiln.first=e.dur;field(c.kiln,e.tiles);},
    cancel:function(c){
      M.cancelCast(c);
      if(c.v&&c.v.skp===c.kiln.pose)c.v.skp=null;
    }
  });
});
function star(g,x,y,z){
  place(g,x,y,.18,z);
  poly(g,pale,[0,-1,.19,-.15,.77,0,.17,.13,0,1,-.17,.16,-.78,0,-.17,-.14]);g.restore();
}
// 얼음 안쪽 두 면에 불빛이 비친다. 녹을 때는 아래부터 갈라져 옆으로 기운다.
function prism(g,x,y,r,w,h,warm,small){
  place(g,x,y,r,1);g.scale(w,h);
  poly(g,navy,[-1,0,-.8,-.67,-.3,-1,.5,-.68,1,-.15,.84,0]);
  poly(g,deep,[-.9,-.06,-.68,-.65,-.26,-.94,.4,-.66,.89,-.12,.66,-.03]);
  poly(g,ice,[-.9,-.06,-.68,-.65,-.26,-.94,.4,-.66,.03,-.15]);
  poly(g,pale,[-.68,-.65,-.26,-.94,.4,-.66,-.26,-.55]);
  if(!small){
    poly(g,aqua,[-.26,-.55,.4,-.66,.02,-.18,-.4,-.12]);
    poly(g,blue,[-.39,-.13,.02,-.18,.55,-.4,.68,-.22,-.12,-.04]);
    poly(g,warm?gold:pale,[-.25,-.83,-.35,-.17,-.49,-.12]);
  }
  g.restore();
}
function blaze(g,x,y,w,h,t,small){
  var f=sin(t*13+x*.37)*.35;
  place(g,x,y,0,1);g.scale(w,h);
  poly(g,ash,[-1,0,-1.14,-.38,-.72,-.27,-.79,-.63,-.34,-.48,f,-1.08,.45,-.67,.38,-.38,.83,-.59,1.13,-.18,.9,0]);
  poly(g,red,[-.93,-.05,-.92,-.29,-.56,-.19,-.62,-.53,-.3,-.37,f,-1,.34,-.63,.24,-.33,.78,-.5,.99,-.1,.67,-.03]);
  poly(g,flame,[-.75,-.03,-.6,-.29,-.29,-.18,f*.77,-.7,.32,-.28,.62,-.41,.83,-.05,.26,-.02]);
  poly(g,gold,[-.52,-.03,-.19,-.29,.04,-.21,.27,-.47,.56,-.1,.31,-.03]);
  if(!small)poly(g,cream,[-.32,-.04,-.12,-.23,.36,-.04]);
  g.restore();
}
function wall(g,a,v,t,d,small){
  var still=v.calmN,b=a.big,n=a.taps.length;
  var melt=d==null?0:ramp((d-(b?.58:.69))/.35);
  if(melt>=1)return;
  var u=still?.71:out(t/a.first),tall=b?36:32;
  if(!a.end){
    var crest=still?.78:n?.76+.43*out((t-a.first)/(a.span-a.first)):(b?.46:.72)*u;
    for(var j=-1;j<=1;j++){
      var h=tall*crest*(j===0?1.14:.74);
      prism(g,7*j,2,.39*j,8,h,b&&n,small);
    }
    if(!small)star(g,-3,3-tall*crest*1.09,4+2*crest);
    if(b&&n)blaze(g,4*a.s,3,6,8+18*crest,t,small);
  }
  if(!n)return;
  var split=still?.7:a.end?out(d/.2):0;
  for(var i=0;i<a.row.length;i++){
    var center=a.row[i],far=Math.abs(center)/32;
    for(var s=-1;s<=1;s+=2){
      var x=center+4*s,side=x*a.s<0,cold=side||!a.end;
      if(small&&center!==0&&s!==Math.sign(center))continue;
      var seed=sin(x*.38),h=(tall-14*far+5*seed)*(1-melt);
      if(!a.end)h*=still?.42:(.36+.19*seed)*out((t-a.first-.14*far)/.27);
      else h*=split;
      if(h<1)continue;
      var width=small?9:6.6,y=3+(s>0?3:0);
      if(cold)prism(g,x,y,x*.003*(1+melt),width,h,b&&a.end,small);
      else blaze(g,x,y,width,h,still?0:t,small);
      if(!small&&a.end){
        var hop=(t*1.74+x*.17)%1;hop-=Math.floor(hop);
        var px=x+sin(hop*pi)*5,py=y-h-16*hop;
        if(side)star(g,px,py,(1-hop)*4);
        else poly(g,gold,[px-2,py+4,px+1,py-3,px+1,py+1]);
      }
    }
  }
}
// 시전자의 발밑에서 예고한 칸까지 뻗는 균열. 양쪽에서 피어오르는 불꽃도 같은 금을 따라간다.
function fissure(g,a,t,still,small){
  var dx=a.x-a.ox,dy=a.y-a.oy,len=Math.hypot(dx,dy),q=still?1:out(t/a.first);
  place(g,a.ox,a.oy,Math.atan2(dy,dx),1);
  g.beginPath();g.moveTo(0,0);
  for(var j=1;j<=8;j++)g.lineTo(len*j*q/8,j===8?0:j%2?-2:2);
  g.lineJoin='bevel';g.strokeStyle=navy;g.lineWidth=5;g.stroke();
  g.strokeStyle=ice;g.lineWidth=2;g.stroke();
  if(!small)star(g,len*q,0,5);
  g.restore();
}
X.kind('kilnFault',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compact(v),still=v.calmN,t=still?a.first*.75:v.gclk-a.at;
  var d=a.end&&v.gclk-a.end.at;
  if(!a.end)fissure(g,a,t,still,small);
  place(g,a.x,a.y,0,1);
  g.save();g.globalAlpha*=d==null?.54:.6*(1-ramp((d-.46)/.71));
  for(var i=0;i<a.tiles.length;i++){
    var tile=a.tiles[i],x=tile[0]*16+8-a.x,y=tile[1]*16+10-a.y;
    var hot=a.end&&x*a.s>0,up=still?1:out((t-a.first*.16-(Math.abs(x)+Math.abs(y))*.004)/.32);
    if(up<=0)continue;
    place(g,x,y,0,up);
    poly(g,hot?ash:deep,[-8,2,-3,-1,-4,-6,1,-1,7,-5,5,0,7,4,2,3,-1,7,-2,3]);
    poly(g,hot?gold:aqua,[-7,2,0,-1,5,-4,3,-1,6,3,2,1,-1,5,-1,1]);
    g.restore();
  }
  g.restore();
  g.restore();
}});
// 맞은 자리에서만 얼음 조각을 튕긴다. 밀리지 않은 적에게는 뒤로 뻗는 자취가 없다.
X.kind('kilnSky',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compact(v),n=a.taps.length,still=v.calmN,t=still?a.first*.75:v.gclk-a.at;
  place(g,a.x,a.y,0,1);
  if(a.big&&!still&&(!a.taps.length||v.gclk-a.taps[0].at<.4)){
    var elapsed=a.taps.length?.5+v.gclk-a.taps[0].at:Math.min(t,.5);
    g.save();X.KINDS.shoto_dome.draw(g,{r:36,tb:.5,lean:small,dur:1},elapsed,t,v,0,0);g.restore();
  }
  wall(g,a,v,t,a.end&&v.gclk-a.end.at,small);g.restore();
  if(still)return;
  for(var i=n-1;i>=0;i--){
    var b=a.taps[i],d=v.gclk-b.at;
    if(d>.36)break;
    var u=out(d/.36),s=i%2?1:-1;
    for(var j=0;j<b.hits.length;j++){
      var h=b.hits[j],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
      var x=h.x+s*9*u,y=h.y-10*sin(pi*u);
      if(b===a.end&&(h.x-a.x)*a.s>0)blaze(g,x,y,4*(1-u),16*(1-u),d,true);
      else prism(g,x,y,s*u*2,4*(1-u),11*(1-u),false,true);
      if(!small)star(g,h.x,h.y,(1-u)*8);
    }
  }
  if(a.end){
    var age=v.gclk-a.end.at;
    if(age<.38)for(var j=0;j<a.push.length;j++){
      var q=a.push[j],o=v.vu[q.id];if(!o||o.gone||o.u.veil)continue;
      var k=out(age/.24);
      stroke(g,q.x,q.y,q.x+q.dx*k,q.y+q.dy*k,3,8*(1-age/.38),flame,cream);
    }
  }
}});
// 느려진 병사가 걸을 때 발목의 얼음이 양쪽으로 갈라진다. 실제로 깎인 게이지만 아래로 흘린다.
function boots(g,a,w,v){
  var small=M.compact(v),still=v.calmN,d=v.gclk-a.end.at;
  var step=!still&&w.t<1?sin(pi*w.t):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var bite=still?0:1-ramp(d/.38);
  for(var s=-1;s<=1;s+=2){
    var x=s*(4.3+1.6*step-hit);
    place(g,x,.6,s*(.32+.43*step),1);g.scale(2.7,5.5+3*bite+2*hit);
    poly(g,navy,[-1,0,-.7,-.69,.21,-1,.92,-.56,.88,0]);
    poly(g,blue,[-.78,-.14,-.6,-.62,.19,-.86,.72,-.54,.66,-.13]);
    poly(g,ice,[-.6,-.62,.19,-.86,.72,-.54,-.48,-.19]);g.restore();
  }
  stroke(g,-6,-1,6,-1,2,2.3,deep,aqua);
  if(!small&&d<.59&&a.drain[w.u.id]){
    var k=ramp(d/.59),len=7*(1-k);
    place(g,0,-10+10*k,0,len);poly(g,gold,[-1,-1,0,-.4,1,-1,0,.31]);g.restore();
  }
}
// 지붕이 깨지면 얼음과 불길 사이에서 수증기가 양쪽으로 말려 올라간다.
M.solo.shoto={floor:0,delay:.11,span:.91,
  scene:function(g,p){
    var a=p.kiln;if(!a||a.cut||a.end)return;
    var h=sin(p.h*pi),s=a.s;
    prism(g,p.x+s*8,p.y+5,.32*s,4,6+7*h,false,true);
    if(a.big)blaze(g,p.x-s*8,p.y+5,4,7+8*h,p.t,true);
  },
  draw:function(g,p,t,v){
    var a=p.kiln;if(!a||!a.end||!M.visibleCaster(v,a)||v.calmN)return;
    var small=M.compact(v);
    for(var s=-1;s<=1;s+=2){
      var side=s*a.s,z=side<0?ice:flame;
      for(var j=0;j<(small?1:3);j++){
        var d=sat((t-.11*j)*1.28);if(!d||d>=1)continue;
        var x=a.x+s*(5+42*out(d)),y=a.y-8-(23+j*6)*d-20*sin(d*pi);
        var k=sin(pi*d);
        stroke(g,a.x+8*s,a.y+3,x,y,-24*s,(9-j)*k,z,pale);
        place(g,x,y,-s*(.7+d*2),k);
        poly(g,side<0?blue:red,[-6,2,1,-8,5,2,1,6]);
        poly(g,side<0?pale:gold,[-5,2,1,-7,1,4]);g.restore();
      }
    }
  }
};
})(DS);
