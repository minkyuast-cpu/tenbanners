// 여러 칸을 겨눈 화살과 등대, 마디 칼. 실제 박자와 상태만 함께 읽고 그림과 소리는 따로 만든다.
(function(D){
'use strict';
var M=D.ultMotion;
// 칸에 쏜 화살이라 도중에 빈 칸이 생겨도 뒤쪽 촉의 색과 모양은 바뀌지 않는다.
function index(a,w){
  for(var i=0;i<a.tiles.length;i++){
    var z=a.tiles[i];
    if(z[0]===w.tx&&z[1]===w.ty)return i;
  }
  return 0;
}
M.readVolley=function(c,ev,i,brake,flag,dtype){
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
    if(h.t==='hit'&&!seen[h.id]&&h.v>0&&h.by===a.id&&h.type===(dtype||c.u.dtype||'phys')&&(!h.series||h.series===c.qid)){
      seen[h.id]=true;b.hits.push({id:h.id,j:j,x:x,y:y});
    }
    if(h.t==='shd'&&h.v>0)b.blocks.push({id:h.id,x:x,y:y});
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      b.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+14,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  return b;
};
M.bindVolley=function(c,key,big,read){
  var mark=c.S.eff.find(function(h){return h.s==='mark';}),f=c.e.from||[c.ux,c.uy];
  return M.bindCast(c,key,read,{source:c.v,big:big,x:f[0]*16+8,y:f[1]*16+6,
    s:c.dx<0?-1:1,tiles:c.tiles,times:M.beatTimes(c.S),pieces:c.S.tempo.pieces[0],
    taps:[],tags:Object.create(null),marks:[],power:mark&&mark.p});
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
