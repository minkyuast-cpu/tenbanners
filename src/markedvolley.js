// 여러 칸을 겨눈 화살과 등대, 마디 칼. 실제 박자와 상태만 함께 읽고 그림과 소리는 따로 만든다.
(function(D){
'use strict';
var M=D.ultMotion,sin=Math.sin,pi=Math.PI,sat=D.stellar.brush.sat;
// 칸에 쏜 화살이라 도중에 빈 칸이 생겨도 뒤쪽 촉의 색과 모양은 바뀌지 않는다.
function index(a,w){
  for(var i=0;i<a.tiles.length;i++){
    var z=a.tiles[i];
    if(z[0]===w.tx&&z[1]===w.ty)return i;
  }
  return 0;
}
// 한 박자 안에서 실제로 줄어든 양만 읽는다. 여러 명에게 맞으면 각자 맞은 자리에 떨어뜨린다.
M.drainOne=function(a,b,h){b.loss=-h.v;};
M.drainMany=function(a,b,h,w){a.loss.push({id:h.id,x:w.x*16+8,y:w.y*16+5,n:-h.v});};
M.readVolley=function(c,ev,i,brake,flag,dtype,drain){
  var a=c.motionState,v=c.V,e=ev[i];
  if(a.cut||a.end||e.sk!==c.e.sk||e.id!==a.id||e.qid!==c.qid)return;
  var b={at:v.gclk,hits:[],blocks:[],push:[],main:e.t==='beat',group:e.i},seen=Object.create(null);
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    var j=index(a,w),x=w.x*16+8,y=w.y*16+6;
    if(e.last&&h.t==='status'&&(brake&&h.s==='slow'||flag&&a.power&&h.s==='mark')&&M.activeStatus(c,w,ev,i,h.s==='slow'?0:a.power)){
      M.clasp(c,w,'st',h.s,h.s==='slow'?brake:flag);
      a.tags[h.id]=j;
      if(h.s==='mark')a.marks.push({id:h.id,x:x,y:y,j:j});
    }
    if(w.u.veil)continue;
    if(drain&&e.last&&h.t==='gauge'&&h.by===a.id&&h.v<0)drain(a,b,h,w);
    if(h.t==='hit'&&!seen[h.id]&&h.v>0&&h.by===a.id&&h.type===(dtype||c.u.dtype||'phys')&&(!h.series||h.series===c.qid)){
      seen[h.id]=true;b.hits.push({id:h.id,j:j,x:x,y:y});
    }
    if(h.t==='shd'&&h.v>0)b.blocks.push({id:h.id,x:x,y:y});
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      b.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+14,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  return b;
};
// 밀리는 동안에는 실제 몸을 따라간다. 새 이동이나 두 번째 밀침이 시작되면 첫 착지점에 자국을 남긴다.
// push는 발밑, 명중과 방패는 가슴 높이를 기록한다.
M.pushPoint=function(w,p,contact){
  if(!p)return contact;
  var x=p.x+p.dx,y=p.y+p.dy;
  if(w.skid&&Math.abs(w.tx*16+8-x)<.01&&Math.abs(w.ty*16+14-y)<.01)
    return {x:w.x*16+8,y:w.y*16+6};
  return {x:x,y:y-8};
};
M.bindVolley=function(c,key,big,read){
  var mark=c.S.eff.find(function(h){return h.s==='mark';}),f=c.e.from||[c.ux,c.uy];
  return M.bindCast(c,key,read,{source:c.v,big:big,x:f[0]*16+8,y:f[1]*16+6,
    s:c.dx<0?-1:1,tiles:c.tiles,times:M.beatTimes(c.S),pieces:c.S.tempo.pieces[0],
    taps:[],tags:Object.create(null),marks:[],power:mark&&mark.p});
};
M.firingPose=function(w,v,pose,step){
  if(v.calmN)return {walk:0,jab:0,hit:0,t:0};
  return {walk:step===1?1:step===2?-1:0,jab:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0,
    hit:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0,t:v.gclk};
};
// 화상과 표식은 풀리는 시간이 다를 수 있다. 둘 중 하나가 남은 동안 손에 열기를 남긴다.
M.readScorch=function(c,ev,i,sight,slag,sleeve){
  var a=c.motionState,e=ev[i],v=c.V,b=M.readVolley(c,ev,i,null,sight);
  if(!b)return;
  if(e.last){
    // 별개의 두 상태다. 보호막이 피해를 다 받아도 실제로 남은 화상이나 표식은 붙인다.
    for(var j=0;j<a.marks.length;j++){
      var id=a.marks[j].id,z=v.vu[id];z.seam.full=z.u.st.mark.t;
      a.links.push({id:id,slot:'seam'});
    }
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      if(h.t!=='status'||h.s!=='burn'||!e.ids||e.ids.indexOf(h.id)<0)continue;
      var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side)continue;
      var st=M.activeStatus(c,w,ev,i,a.heat);if(!st)continue;
      M.clasp(c,w,'st','burn',slag);w.cinder.full=st.t;a.links.push({id:h.id,slot:'cinder'});
    }
    M.wearLinked(c,a.links,null,sleeve);
  }
  return b;
};
// 두 기술의 끝 박자에서 실제로 빠진 게이지와 표식을 모은다. 움직임과 타격 중심은 각각 정한다.
M.readDrain=function(c,ev,i,flag,band){
  var a=c.motionState,v=c.V,b=M.readVolley(c,ev,i,null,flag,'magic',M.drainMany);
  if(!b)return;
  if(a.end){
    // 방패가 피해를 다 받아도 표식이 걸릴 수 있다. 게이지가 빈 사람에게서는 가루가 나오지 않는다.
    for(var j=0;j<a.marks.length;j++){
      var z=v.vu[a.marks[j].id];z.seam.full=z.u.st.mark.t;
    }
    M.wearLinked(c,Object.keys(a.tags),'seam',band);
  }
  return b;
};
M.readBreach=function(c,ev,i,plate,weapon){
  var v=c.V,e=ev[i],a=c.motionState,b=M.readVolley(c,ev,i);
  if(!b)return;
  b.n=a.taps.length-1;
  if(e.last){
    // 막힌 끝 칸에서 대시가 짧아지거나 아예 없는 수도 있다. 뒤에 붙은 다른 공격의 약화는 건너뛴다.
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      if(h.t==='leap'&&h.dash&&h.id===a.id)a.land={x:h.x*16+8,y:h.y*16+6};
      if(h.t!=='buff'||h.s!=='def'||!e.ids||e.ids.indexOf(h.id)<0)continue;
      var z=v.vu[h.id];if(!z||z.gone||z.u.side===c.u.side)continue;
      M.claspLoss(c,z,ev,i,plate);
      if(z.splinter&&z.splinter.a===a)a.broken.push(h.id);
    }
    M.wearLinked(c,a.broken,'splinter',weapon);
  }
  return b;
};
M.bindBreach=function(c,key,big,read){
  var a=M.bindVolley(c,key,big,read),o=c.e.from||[c.ux,c.uy],z=a.tiles[a.tiles.length-1]||o;
  var dx=z[0]-o[0],dy=z[1]-o[1],n=Math.hypot(dx,dy);
  a.len=n*16;a.dx=n?dx/n:c.dx;a.dy=n?dy/n:c.dy;
  a.angle=Math.atan2(a.dy,a.dx);a.s=a.dx<0?-1:1;a.broken=[];
  return a;
};
})(DS);
