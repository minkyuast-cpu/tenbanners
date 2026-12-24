// 삼합기 끝수. 셋의 원래 공격과 발동 시각은 두고 마지막에 누구를 겨눌지만 정한다.
(function(){
'use strict';
var DS=globalThis.DS;
var shapes={dia:'마름모',ring:'고리',line:'일직선',wall:'두 줄',cross:'십자'};
function mode(f) {
  if(!f || !shapes[f.area])return '';
  return f.at==='pick'?'pick':f.at==='foe'?'foe':'';
}
DS.trioScope=function(s){
  return s && s.tri && s.duet && s.mode==='scn' && !s.expRound ? mode(s.tri.e.fin) : '';
};
function center(s){
  var x=0,y=0,n=0;
  s.trioUnits().forEach(function(u){if(!u.dead){x+=u.x;y+=u.y;n++;}});
  return n?{x:Math.round(x/n),y:Math.round(y/n)}:null;
}
function present(s,v){
  return v && v.side==='enemy' && !v.dead && !v.gone && !v.veil && !(v._invT>s.t);
}
function ready(s,v){return present(s,v) && v.aggro;}
function dist(a,b){return Math.abs(a.x-b.x)+Math.abs(a.y-b.y);}
// 원래 삼합기가 적 무리를 찾는 범위 안에서만 따라간다. 큰 적은 가장 가까운 발칸을 쓴다.
DS.trioLock=function(s,id,cen){
  if(DS.trioScope(s)!=='foe' || !cen)return null;
  var v=s.byId[id];
  if(!ready(s,v))return null;
  var at=DS.fpNear(v,cen.x,cen.y);
  if(dist(at,cen)>DS.TRIO_CFG.near+3)return null;
  return {x:at.x,y:at.y,u:v};
};
// 고리는 중심이 비어 있다. 원래 맞던 적이 있으면 그대로 두고, 헛칠 때나 직접 겨눈 때만
// 안쪽 테두리에 적을 걸친다. 같은 수가 걸리면 전장 밖으로 덜 잘리는 쪽을 고른다.
DS.trioRim=function(s,c,by,manual){
  var T=s.tri,f=T.e.fin,st=T.st,inner=Math.max(1,DS.trioN4(f.r,st)-1);
  var v=c.u,best=c,high=-1;
  if(!ready(s,v))return c;
  function weigh(x,y,original){
    if(!s.inb(x,y))return false;
    var tiles=s.trioTiles(f,st,x,y,by);
    var hit=s.trioVict(tiles,f,st,{x:x,y:y}).filter(function(u){return ready(s,u);});
    if(original && hit.length && (!manual || hit.indexOf(v)>=0))return true;
    if(hit.indexOf(v)<0)return false;
    var score=hit.length*100+tiles.length;
    if(score>high){high=score;best={x:x,y:y};}
    return false;
  }
  if(weigh(c.x,c.y,true))return c;
  for(var i=-inner;i<=inner;i++){
    var j=inner-Math.abs(i);
    weigh(c.x+i,c.y+j,false);
    if(j)weigh(c.x+i,c.y-j,false);
  }
  return best;
};
// 6개 지점 지정 기술은 땅을, 나머지는 적을 잡는다. 미리 보기는 판정 함수만 읽는다.
DS.trioSight=function(s,t,held){
  var kind=DS.trioScope(s);
  if(!kind || !t || !s.inb(t.x,t.y) || s.trioWhy())return null;
  var T=s.tri,f=T.e.fin,by=f.by!=='all' && s.trioMem(f.by),cen=center(s),c=t,mark=null;
  if(!by || by.dead)by=s.trioBest();
  if(kind==='foe'){
    if(held!=null)c=DS.trioLock(s,held,cen);
    else {
      var limit=1.22;
      c=null;
      s.trioFoes().forEach(function(v){
        var p=DS.fpNear(v,t.x,t.y),dx=p.x+.5-(t.fx==null?t.x+.5:t.fx),dy=p.y+.5-(t.fy==null?t.y+.5:t.fy);
        var d=dx*dx+dy*dy;
        if(d>=limit)return;
        var lock=DS.trioLock(s,v.id,cen);
        if(lock){limit=d;c=lock;}
      });
    }
    if(!c)return null;
    mark=c.u;
    if(f.area==='ring')c=DS.trioRim(s,c,by,true);
  }
  var tiles=s.trioTiles(f,T.st,c.x,c.y,by);
  // 겨눌 수 있는 적과 범위에 함께 휘말리는 적을 구분한다.
  var hits=s.trioVict(tiles,f,T.st,c).filter(function(v){return present(s,v);});
  if(!hits.length || (mark && hits.indexOf(mark)<0))return null;
  return {x:c.x,y:c.y,shape:shapes[f.area],tiles:tiles,hits:hits,mark:mark,order:mark?{focus:mark.id}:{x:c.x,y:c.y}};
};

if(typeof document==='undefined')return;
DS.trioDragHelp=function(f){
  return mode(f)==='foe'?' 본편에서는 단추를 적에게 끌어 놓으면 마무리 때 그 적을 따라가요.':
    mode(f)==='pick'?' 본편에서는 단추를 칠 곳까지 한 번에 끌어도 돼요.':'';
};
// 손을 뗄 때까지는 게이지도 명령도 바꾸지 않는다. 전투가 흐르면 현재 발칸으로 그림만 다시 그린다.
DS.trioDrag=function(button,ui,read){
  var g=DS.G,hand=null,timer=0,skip=false,layer,canvas,note;
  var gold='#ffd373',mint='#6af5df';
  function valid(h){
    return g.sim===h.s && g.view===h.view && h.s.tri===h.tri && !h.s.trioWhy() &&
      !button.hidden && !g.ending && !g.aim && !ui.aim && !document.querySelector('.ov:not(.ghost)');
  }
  function cancel(){
    clearTimeout(timer);
    if(hand)skip=true;
    hand=null;
    if(layer)layer.remove();
    button.classList.remove('tr-aiming');
  }
  function draw(h,q){
    var V=h.view,r=V.cv.getBoundingClientRect(),z=16*V.k;
    if(!layer){
      layer=document.createElement('div');layer.className='tr-sight';layer.setAttribute('aria-hidden','true');
      canvas=document.createElement('canvas');note=document.createElement('div');
      layer.appendChild(canvas);layer.appendChild(note);
    }
    if(!layer.isConnected)button.parentNode.appendChild(layer);
    var d=Math.min(2,window.devicePixelRatio||1);
    if(canvas.width!==Math.round(r.width*d)||canvas.height!==Math.round(r.height*d)){
      canvas.width=Math.round(r.width*d);canvas.height=Math.round(r.height*d);
    }
    var ctx=canvas.getContext('2d');
    ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,r.width,r.height);
    var y=h.y-r.top,low=document.getElementById('bot').getBoundingClientRect().top-r.top;
    var top=document.getElementById('top').getBoundingClientRect().bottom-r.top;
    note.style.top=Math.round(y<(low+top)/2?low-61:top+10)+'px';
    note.classList.toggle('below',y<(low+top)/2);
    if(!q){
      note.textContent=DS.trioScope(h.s)==='foe'?'적 위에 놓기 · 표시 없으면 취소':'공격할 칸에 놓기 · 표시 없으면 취소';
      return;
    }
    var title=q.mark?q.mark.name:'지점 지정';
    var info=title+' · '+q.shape+' · 지금 '+q.hits.length+'명';
    if(note.textContent!==info)note.textContent=info;
    var color=q.mark?gold:mint;
    ctx.lineJoin='round';
    q.tiles.forEach(function(t){
      var p=V.screenOf(t[0],t[1]),x=p.x-z/2+1,y=p.y-z/2+1;
      ctx.fillStyle=q.mark?'rgba(255,180,37,.28)':'rgba(21,224,203,.28)';
      ctx.fillRect(x,y,z-2,z-2);
      ctx.strokeStyle='#151626ac';ctx.lineWidth=3;ctx.strokeRect(x,y,z-2,z-2);
      ctx.strokeStyle=color;ctx.lineWidth=1.4;ctx.strokeRect(x,y,z-2,z-2);
    });
    q.hits.forEach(function(v){
      var p=V.screenOf(v.x+((v.fw||1)-1)/2,v.y-.62),a=v===q.mark?8:5;
      ctx.beginPath();ctx.moveTo(p.x-a,p.y-7);ctx.lineTo(p.x,p.y-4);ctx.lineTo(p.x+a,p.y-7);ctx.lineTo(p.x,p.y+2);ctx.closePath();
      ctx.strokeStyle='#141423';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle=v===q.mark?'#fff6bc':color;ctx.fill();
    });
    var b=button.getBoundingClientRect(),c=V.screenOf(q.x,q.y);
    ctx.beginPath();ctx.moveTo(b.left+b.width/2-r.left,b.top+b.height/2-r.top);ctx.lineTo(c.x,c.y);
    ctx.strokeStyle=color;ctx.setLineDash([5,6]);ctx.lineWidth=1.8;ctx.stroke();ctx.setLineDash([]);
    ctx.beginPath();ctx.arc(c.x,c.y,z*.55,0,Math.PI*2);ctx.strokeStyle='#111427';ctx.lineWidth=4;ctx.stroke();
    ctx.strokeStyle=color;ctx.lineWidth=2;ctx.stroke();
  }
  function aim(h,held){
    var el=document.elementFromPoint(h.x,h.y);
    if(el!==h.view.cv)return null;
    var t=h.view.tileAt(h.x,h.y);
    return DS.trioSight(h.s,t,held);
  }
  function move(h,e){
    h.x=e.clientX;h.y=e.clientY;
    var q=aim(h);
    h.id=q && q.mark && q.mark.id;
    h.pt=q && q.order;
    draw(h,q);
  }
  button.addEventListener('click',function(e){
    if(skip && e.detail!==0){e.preventDefault();e.stopImmediatePropagation();}
    skip=false;
  },true);
  button.addEventListener('pointerdown',function(e){
    if(e.button!==0 || !e.isPrimary)return;
    cancel();skip=false;
    var s=g.sim,can=DS.trioScope(s) && !s.trioWhy() && !g.aim && !ui.aim;
    var h=hand={pointer:e.pointerId,x:e.clientX,y:e.clientY,view:g.view,s:s,tri:s&&s.tri,can:can};
    if(can)button.setPointerCapture(e.pointerId);
    timer=setTimeout(function(){
      if(h!==hand || h.drag || s!==g.sim)return;
      h.read=true;skip=true;read();
    },480);
  });
  button.addEventListener('pointermove',function(e){
    var h=hand;
    if(!h || h.pointer!==e.pointerId || !h.can || h.read)return;
    if(!h.drag){
      if(Math.hypot(e.clientX-h.x,e.clientY-h.y)<12)return;
      clearTimeout(timer);skip=true;h.drag=true;button.classList.add('tr-aiming');
    }
    if(!valid(h))return cancel();
    move(h,e);
  });
  button.addEventListener('pointerup',function(e){
    var h=hand;
    if(!h || h.pointer!==e.pointerId)return;
    clearTimeout(timer);hand=null;
    if(!h.drag)return;
    var q=null;
    if(valid(h)){
      if(Math.hypot(e.clientX-h.x,e.clientY-h.y)>4)move(h,e);
      if(h.pt)q=aim(h,h.id);
    }
    cancel();
    if(!q)return;
    if(DS.Audio && DS.Audio.unlock)DS.Audio.unlock();
    ui.fire(q.order);
  });
  ['pointercancel','lostpointercapture','pointerleave'].forEach(function(type){
    button.addEventListener(type,function(e){
      if(hand && e.pointerId===hand.pointer && (type!=='pointerleave'||!hand.can))cancel();
    });
  });
  window.addEventListener('blur',cancel);
  window.addEventListener('resize',cancel);
  document.addEventListener('visibilitychange',cancel);
  ui.dragTick=function(){
    var kind=DS.trioScope(g.sim);
    if(button.dataset.direct!==kind)button.dataset.direct=kind;
    if(!hand)return;
    if(!g.sim || hand.s!==g.sim || hand.tri!==g.sim.tri || (hand.drag&&!valid(hand)))return cancel();
    if(hand.drag)draw(hand,hand.pt&&aim(hand,hand.id));
  };
};
})();
