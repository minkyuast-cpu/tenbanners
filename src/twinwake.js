// 엇갈리는 두 물살. 고리의 출발만 미리 재고, 실제 닿은 곳에서 방향을 틀어 돌아온다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,sat=D.stellar.brush.sat,place=P.place,stroke=P.stroke,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#101b44',deep='#294ca1',blue='#368bff',aqua='#49dbf7',ice='#dbffff',bronze='#b8542b',sun='#ffcc59';
function read(c,ev,i){
  var a=c.tide,v=c.V,e=ev[i],b={at:v.gclk,hits:[],points:[]};
  if(e.from){
    a.x=e.from[0]*16+8;a.y=e.from[1]*16+1;
    if(e.ids)a.targets=e.ids;
  }
  a.taps.push(b);
  if(e.last)a.end=b;
  for(++i;i<ev.length;i++){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||e.ids&&e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&h.type==='magic'&&(!h.series||h.series===c.qid)){
      b.hits.push(h.id);
      if(!w.u.veil){
        b.points.push({x:w.x*16+8,y:w.y*16+2});
        if(!v.calmN)c.burst(w.x,w.y-.3,[ice,aqua,sun],e.last?5:2,{spd:70,up:23,life:.26,size:2});
      }
    }
    if(a.big&&e.last&&h.t==='status'&&h.s==='slow'){
      var st=M.activeStatus(c,w,ev,i,0);
      if(st){M.clasp(c,w,'st','slow',cuff);w.snare.full=st.t;}
    }
  }
  if(!M.visibleCaster(v,a)||!b.hits.length)return;
  if(e.last){
    c.boom('zap').shake(a.big?.36:.24).stop(a.big?.07:.05).light(e.from[0],e.from[1],40,aqua,.74,.27);
    c.fx('shock',{x:e.from[0],y:e.from[1]+.2,r0:6,r:a.big?45:32,w:2.5,c:blue,dur:.38});
  }else if(e.t==='beat')c.boom('shieldSlam').shake(.17);
}
function cast(c){
  var big=!!c.S.wa;
  D.WI_FXH.con(c);c.dim(c.e.dur+.53).castPose(aqua).sfx('magic').light(c.ux,c.uy-.4,28,blue,.55,c.e.dur);
  M.windup(c,'rise',c.S.beats[0],3);
  var a=M.bindCast(c,'tide',read,{big:big,x:c.ux*16+8,y:c.uy*16+1,times:M.beatTimes(c.S),taps:[],targets:[]});
  c.who(false,function(x,y,n,u){if(!u.veil)a.targets.push(u.id);},10);
  if(c.on||c.tiles.some(function(q){return c.vis(q[0],q[1]);}))c.fx('wi_doom_shangchi',{a:a,dur:c.e.dur+.85});
}
D.WI_DOOM_FX.kinds.shangchi='wi_doom_shangchi';
D.WI_VFX.doom_shangchi={cast:cast,cancel:M.cancelCast};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('shangchi',big),{tier:big?5:4,own:1,guest:'shangchi',
    motion:big?'두 물살로 엇갈려 치고 적의 발목을 감기':'고리를 둘씩 쏘고 양팔로 거두기',cast:cast,cancel:M.cancelCast});
});
// 뒷발에 걸린 물살은 발을 뗄 때 들리고, 몸을 내밀 때 길게 풀린다.
function cuff(g,a,w,v,front,name,pose,step){
  var t=sat(w.u.st.slow.t/w.snare.full),walk=v.calmN?0:step===1?1:step===2?-1:0;
  var pull=v.calmN?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0;
  var dx=-2*pull,dy=walk*1.5;
  g.save();g.globalAlpha*=ramp(t*7);
  stroke(g,-6+dx,-2-dy,6,-2+dy,5+pull,3.4,ink,aqua);
  stroke(g,6,-2+dy,-5+dx,-2-dy,3,2.1,deep,ice);
  if(!M.compact(v))stroke(g,-1,-.2,-10-5*pull,1.5-dy,2,2.4,blue,aqua);
  g.fillStyle=sun;g.fillRect(dx,-1,2,2);g.restore();
}
// 모서리를 깎아 낸 강철과 한쪽 이음쇠. 뒤집힐 때 빛을 받는 면도 바뀐다.
function hoop(g,x,y,tilt,angle,z,hot){
  place(g,x,y,angle,z);g.scale(1,tilt);
  g.lineCap='round';
  function edge(r,w,c,lo,hi){
    g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,0,r,lo,hi);g.stroke();
  }
  edge(5.7,4.4,ink,.25,6.04);
  edge(5.7,2.8,hot?bronze:deep,.25,6.04);
  edge(6.3,1.55,hot?sun:aqua,.25,6.04);
  edge(5.7,1.65,ice,3.4,5.42);
  edge(5.1,.9,hot?sun:blue,.55,2.58);
  g.fillStyle=bronze;g.fillRect(4,-2,4,4);
  g.fillStyle=sun;g.fillRect(5,-2,3,3);g.fillStyle=ice;g.fillRect(6,-2,2,1);
  g.restore();
}
X.kind('wi_doom_shangchi',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,lean=M.compactCast(v),t=v.gclk-a.at,back=a.end?v.gclk-a.end.at:0;
  var big=a.big,n,j,s,b,k,d,angle,x,y;
  for(j=0;j<10;j++){
    n=big?j:j>>1;s=j%2?1:-1;b=a.taps[n];
    var row=j>>1,go=still?.65:b?1:ramp((t-a.times[n]+.17)/.17);
    var turn=still?0:ramp((back-.2-row*.05)/.43);
    if(turn>=1)continue;
    k=b&&!still?out((v.gclk-b.at)/.28):0;
    angle=row*pi/5+(s<0?pi:0)+(big?s*.59*go:.51)+(big?s*1.15:-.74)*k;
    d=big?57:48;
    var sx=a.x+cos(angle)*d,sy=a.y+sin(angle)*d*.58;
    var hx=(w.x*16+8)+s*(6+row*1.7),hy=w.y*16+3-row*1.35;
    var tx=sx,ty=sy,hit=0;
    if(!still&&b&&b.points.length){
      var aim=b.points[j%b.points.length];tx=aim.x;ty=aim.y;hit=1-k;
    }else if(!still&&!b&&a.targets.length){
      var target=v.vu[a.targets[j%a.targets.length]];
      if(target&&!target.gone&&!target.u.dead&&!target.u.veil){tx=target.x*16+8;ty=target.y*16+2;}
    }
    var arc=sin(pi*go)*s;
    x=hx+(tx-hx)*go+arc*(big?19:5);
    y=hy+(ty-hy)*go-arc*(big?24:12);
    x+=(sx-x)*k;y+=(sy-y)*k;
    x+=(hx-x)*turn;y+=(hy-y)*turn+s*sin(pi*turn)*(big?21:11);
    if(!still&&!lean&&go>.15){
      var len=.38+.35*turn;
      stroke(g,x+(a.x-x)*len,y+(a.y-y)*len,x,y,s*(big?19:7),3*(1-turn),deep,big?aqua:blue);
    }
    hoop(g,x,y,still?.65:.69+.18*sin(row+9*t),still?angle:angle+s*t*4,
      (.55+go*.55+.27*hit)*(1-turn*.68)*ramp((1-turn)*5),j%3===0);
  }
}});
// 마지막 타격의 두 파도가 한 번 바깥으로 부딪친 다음 발밑으로 말려든다.
M.solo.shangchi={delay:.025,span:.75,floor:0,
  scene:function(g,p){
    var a=p.tide;if(!a||a.cut||a.end)return;
    var l=1-a.taps.length/a.times.length;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*6,p.y-5,p.x+s*22,p.y-10*l,9*s,5*l,deep,ice);
  },
  draw:function(g,p,t,v){
    var a=p.tide;if(!a||!a.end||!a.end.hits.length||!M.visibleCaster(v,a))return;
    var d=18+44*out(t*4)-50*ramp((t-.32)/.68),r=1-ramp((t-.52)/.48);
    for(var s=-1;s<=1;s+=2){
      place(g,a.x,a.y+7,s*.12,1);g.scale(s,1);
      stroke(g,-6,2,d,-18+15*t,42*r,14*r,deep,blue);
      stroke(g,0,4,d,-17+15*t,40*r,6*r,aqua,ice);
      stroke(g,d-1,-16+15*t,d-16*r,-20+13*t,16*r,7*r,blue,ice);
      for(var j=1;j<5;j++){
        g.fillStyle=j%2?ice:aqua;g.fillRect(d+3*j-10*t,-8-j*3-11*sin(pi*t+j*.5),2*r,3*r);
      }
      g.restore();
    }
  }
};
})(DS);
