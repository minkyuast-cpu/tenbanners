// 본편과 기술 구경은 같은 전투 사건을 읽는다. 그림 때문에 새 공격, 대기 시간, 판정은 생기지 않는다.
(function(D) {
'use strict';
var book = Object.create(null), pen = D.stellar.brush, sat = pen.sat;
var A = D.direction = { book:book, register:function(cls, table, draw) {
  Object.keys(table).forEach(function(id) {
    var row=table[id], color=D.stellar.designs['w_'+id+'_x'];
    book[id]={cls:cls, mode:row[0], v:row[1], kind:row[2], hue:row[3]||color.hue, light:row[4]||color.light, draw:draw};
  });
}};
var MAX = 3, RECEIVERS = 5, TAIL = {avatar:.53,channel:.32,rush:.27,buff:.56,field:.54,flight:.44,trap:.47,summon:.56,strike:.33,counter:.4};
function addTarget(p,id) {
  if (!id || p.targets.length>=RECEIVERS) return;
  for (var j=0;j<p.targets.length;j++) if (p.targets[j].id===id) return;
  p.targets.push({id:id,x:p.tx,y:p.ty});
}
function aim(V,p,tiles,known) {
  if (!tiles || !tiles.length) return;
  var x=0,y=0,i,u,far=-1,end;
  for(i=0;i<tiles.length;i++) {
    x+=tiles[i][0]; y+=tiles[i][1];
    if (p.line) {
      var dx=tiles[i][0]-p.from[0],dy=tiles[i][1]-p.from[1],d=dx*dx+dy*dy;
      if(d>far){far=d;end=tiles[i];}
    }
    if(known || p.targets.length>=RECEIVERS) continue;
    u=V.sim.occ[tiles[i][1]*V.sim.w+tiles[i][0]];
    if (!u || u.side==='neutral' || (u.side===p.side)!==p.friendly || u.dead) continue;
    addTarget(p,u.id);
  }
  if (end){p.tx=end[0]*16+8;p.ty=end[1]*16+8;}
  else if (!p.self) {
    p.tx=8+16*x/tiles.length;
    p.ty=8+16*y/tiles.length;
  }
}
function start(V,e) {
  var info=V.vu[e.id],S=D.SKILLS[e.sk];
  if (!info || !S || !S.wi || S.maskOnly || (!S.ult && !S.asx) || info.u.shade) return;
  var id=S.wi, dir=book[id];
  if(!dir) return;
  var at=e.from || [info.x,info.y],x=at[0]*16+8,y=at[1]*16+8;
  var aw=!!S.wa, stop=e.dur>0?e.dur:aw?.42:.32;
  var p={id:id,sk:e.sk,caster:e.id,side:info.u.side,qid:e.qid||0,mode:dir.mode,v:dir.v,
    kind:dir.kind,aw:aw,hue:dir.hue,light:dir.light,draw:dir.draw,
    x:x,y:y,tx:x,ty:y,a:info.u.face<0?Math.PI:0,len:0,targets:[],
    from:at,line:S.tg==='dir',self:S.tg==='self',follow:S.tg==='enemy'||S.tg==='ally',friendly:S.side==='ally'||S.tg==='ally',
    t:0,f:0,h:0,tail:0,stop:stop,dur:stop+TAIL[dir.kind],count:e.beats||1,
    fall:e.fall||0,times:S.beats||null,pulse:0,beat:-1,mark:-10};
  aim(V,p,e.tiles);
  if(!V.onScreen(at[0],at[1]) && !V.onScreen((p.tx-8)/16,(p.ty-8)/16)) return;
  var list=V.scenes;
  // 여럿이 한꺼번에 쏘면 지난 여운부터 덜어 낸다.
  if(list.length>=MAX){
    var k=0;
    for(var i=1;i<list.length;i++) if(list[i].f>list[k].f)k=i;
    list.splice(k,1);
  }
  if (D.ultMotion) D.ultMotion.prepare(p,S,e);
  list.push(p);
  if(!e.qid){p.beat=0;p.mark=0;p.struck=true;}
  return p;
}
function locate(V,e) {
  for(var i=V.scenes.length-1;i>=0;i--) {
    var p=V.scenes[i];
    if(p.qid===e.qid && p.caster===e.id && p.sk===e.sk) return p;
  }
}
// 실제로 남은 가호와 그 가호를 받은 사람을 짝짓는다. 지워지거나 새 가호로 바뀌면 빛도 사라진다.
function bless(V,p,e) {
  var w=V.vu[e.id], u=w&&w.u, b=u&&u.buffs&&u.buffs[e.s];
  if(!b || b.p<=0 || u.side!==p.side || u.dead) return;
  // 체질 처방·동반 도약·소원은 표준 buff와 별개로, 실제 받은 이에게만 같은 사건을 낸다.
  if(!D.SKILLS[p.sk].eff.some(function(k){
    return (k.t==='buff' && k.s===e.s) || (k.t==='wFour' && /^(atk|def|quick)$/.test(e.s)) ||
      (k.t==='wGather' && e.s==='def') || (k.t==='wWish' && e.s==='atk');
  }))return;
  if(p.friendly || p.kind==='buff') addTarget(p,e.id);
  if(p.gifts)D.ultMotion.give(p,e.id,e.s);
  var rank=e.s==='shd'?3:e.s==='atk'||e.s==='mag'?2:1, marks=V.blessings;
  for(var i=0;i<marks.length;i++)if(marks[i].id===e.id) {
    if(marks[i].time===0 && marks[i].rank>=rank)return;
    marks.splice(i,1);break;
  }
  if(marks.length<12 && V.onScreen(w.x,w.y))marks.push({id:e.id,caster:p.caster,b:b,k:e.s,rank:rank,time:0,c:p.light,hue:p.hue});
}
A.read=function(V,events) {
  if (V.lite||V.calmN||!V.sim||!V.vu) return;
  if (!V.scenes){V.scenes=[];V.blessings=[];}
  var p=null,i,e;
  for(i=0;i<events.length;i++) {
    e=events[i];
    if(e.t==='skill') {
      p=start(V,e);
      if(e.qid)p=null;
      // 즉시 상륙은 뛰어든 사람의 방어가 먼저 오르고, 그 다음에 기술 사건이 온다.
      var prev=events[i-1];
      if(p && prev && prev.t==='wiMark' && prev.k==='gather' && prev.id===p.caster) {
        for(var b=i-2;b>=0 && events[b].t==='buff' && events[b].s==='def';b--){
          if(prev.ids.indexOf(events[b].id)>=0)bless(V,p,events[b]);
        }
      }
    } else if(e.t==='ultPulse') {
      // 첫 회복과 즉시 강화도 실제로 부여된 가호를 읽는다. 끝동작은 원래 마지막 박자에만.
      p=locate(V,e);
      if(p) { p.t=Math.max(p.t,e.at); p.mark=p.t; }
    } else if(e.t==='beat') {
      p=locate(V,e);
      if(!p)continue;
      // 타격 정지로 그림 시계가 늦어져도 이미 맞은 박자까지 따라잡는다.
      p.t=Math.max(p.t,p.fall+(p.times&&p.times[e.i]||0));
      p.beat=e.i;p.struck=true;
      if(e.ids) {
        p.targets.length=0;
        for(var j=0;j<e.ids.length && j<RECEIVERS;j++)addTarget(p,e.ids[j]);
      }
      if(!p.self && e.tiles && e.tiles.length)aim(V,p,e.tiles,!!e.ids);
      if(e.last) {
        p.landed=true;
        if(e.tiles)p.tiles=e.tiles;
        p.t=p.mark=p.stop;
      }
    } else if(e.t==='seqEnd') {
      if(e.cancel) {
        var cut=locate(V,e);
        if(cut)V.scenes.splice(V.scenes.indexOf(cut),1);
      }
      p=null;
    } else if(e.t==='atk'||e.t==='zoneTick')p=null;
    else if(p && e.t==='heal' && p.friendly && e.v>0){
      addTarget(p,e.id);
      if(p.gifts)D.ultMotion.give(p,e.id,'heal');
    }
    else if(p && e.t==='buff' && e.p>0)bless(V,p,e);
    else if(p && e.t==='hit' && e.by===p.caster && !p.friendly)addTarget(p,e.id);
  }
};
function position(V,p) {
  var v=V.vu[p.caster],i,t;
  if(v&&!v.gone) {
    p.x=v.x*16+8+(v.skp?v.skp.ox||0:0);
    p.y=v.y*16+8+(v.skp?v.skp.oy||0:0);
  }
  for(i=0;i<p.targets.length;i++){
    t=p.targets[i];v=V.vu[t.id];
    if(v&&!v.gone){t.x=v.x*16+8;t.y=v.y*16+8;}
  }
  if(p.self){p.tx=p.x;p.ty=p.y;}
  else if(p.follow&&p.targets.length){p.tx=p.targets[0].x;p.ty=p.targets[0].y;}
  var dx=p.tx-p.x,dy=p.ty-p.y;
  p.len=Math.sqrt(dx*dx+dy*dy);
  if(p.len>1)p.a=Math.atan2(dy,dx);
}
// 기술 구경만 자동 절약으로 전환되기 전에 시작한 끝동작을 마저 그린다.
// 효과 설정을 직접 바꾸면 즉시 멈춘다. 저속 상태에서 새 장면을 만들지는 않는다.
A.finishPreview=function(V){return V.skillPreview&&V.lowFx&&V.fxK===1&&!V.calmN;};
A.tick=function(V,d) {
  if(!V.scenes)return;
  // 판정이 끝나면 전투 시계가 멎어도 각성 후속 동작과 가호가 붙어 있지 않게 한다.
  if((V.sim&&V.sim.result)||V.calmN||(V.lite&&!A.finishPreview(V))){
    V.scenes.length=V.blessings.length=0;return;
  }
  var i,p,m,v;
  for(i=V.scenes.length-1;i>=0;i--){
    p=V.scenes[i];
    // 느린 화면에서도 방금 들어온 타격의 첫 프레임을 건너뛰지 않는다.
    if(!p.struck || !p.qid)p.t+=d;
    if(p.struck){p.mark=p.t;p.struck=false;}
    if(p.t>=p.dur){V.scenes.splice(i,1);continue;}
    // 첫 동작은 원래 길이로 끝낸다. 각성의 다음 동작은 마지막 판정이 난 뒤에만 열린다.
    var first=p.first||p.dur;
    p.f=sat(p.t/first);p.h=sat(p.t/p.stop);p.tail=sat((p.t-p.stop)/(first-p.stop));
    p.pulse=sat(1-(p.t-p.mark)/.16);
  }
  for(i=V.blessings.length-1;i>=0;i--){
    m=V.blessings[i];v=V.vu[m.id];m.time+=d;
    if(!v||v.gone||v.u.dead||!v.u.buffs||v.u.buffs[m.k]!==m.b||m.b.p<=0||m.b.t<=0||m.time>=2.4)
      V.blessings.splice(i,1);
  }
};
// 발밑의 작은 문장. 방패는 양쪽 날개를 닫고, 공격은 화살촉을 세우고, 그 밖의 가호는 잎이 핀다.
function emblem(g,v,m) {
  var t=m.time, r=sat(t*5), rise=1-Math.cos(t*6), c=m.c;
  g.save();
  g.translate(Math.round(v.x*16)+8,Math.round(v.y*16)+13);
  g.globalAlpha*=.9*sat((2.4-t)*2)*sat((m.b.t||0)*3);
  for(var i=0;i<2;i++) {
    g.scale(-1,1);
    g.beginPath();
    if(m.rank===3) {
      g.moveTo(0,4);g.lineTo(6,2);g.lineTo(11-r*3,-4);g.lineTo(4,0);g.lineTo(0,1);
    } else if(m.rank===2) {
      g.moveTo(1,4);g.lineTo(7,2);g.lineTo(8,-3-rise);g.lineTo(4,1);
    } else {
      g.moveTo(0,3);g.quadraticCurveTo(7,4,8,-rise);g.quadraticCurveTo(4,0,0,3);
    }
    g.closePath();g.lineWidth=1.2;g.strokeStyle='#172343';g.stroke();g.fillStyle=m.hue;g.fill();
    pen.line(g,1,3,5,2,1,c,.94);
  }
  if(m.rank===3)pen.spark(g,0,2,2,c,1);
  g.restore();
}
A.draw=function(V,g,layer) {
  if(!V.scenes||V.calmN||layer>1)return;
  if(V.lite){
    if(layer===0&&A.finishPreview(V))V.scenes.forEach(function(p){position(V,p);});
    return;
  }
  var i,p,m,v,alpha=V.scenes.length>1?.76:1;
  for(i=0;i<V.scenes.length;i++){
    p=V.scenes[i];
    if(layer!==(p.kind==='avatar'||p.kind==='field'||p.kind==='summon'?0:1))continue;
    position(V,p); // 밀림·돌진과 시전자의 몸짓까지 같은 프레임에서 읽는다.
    if (p.tail>=1) continue;
    g.save();
    try {
      g.globalAlpha*=alpha*(p.aw?.96:.88)*sat(p.t*14)*sat((1-p.tail)*2.6);
      p.draw(g,p,pen);
    } finally {g.restore();}
  }
  if(layer===1)for(i=0;i<V.blessings.length;i++){
    m=V.blessings[i];v=V.vu[m.id];
    // 같은 강화가 몸과 무기에 보이는 동안만 발밑 문장이 옷을 가리지 않게 한다.
    if(v&&v.attire&&m.caster===m.id&&v.attire.buff===m.b&&D.ultMotion.worn(V,v))continue;
    if(v&&v.rally&&m.k==='atk'&&v.rally.buff===m.b&&D.ultMotion.worn(V,v,'rally'))continue;
    if(v&&v.plate&&m.k==='def'&&v.plate.buff===m.b&&D.ultMotion.worn(V,v,'plate'))continue;
    if(v&&v.vow&&m.k==='shd'&&v.vow.shd===m.b&&D.ultMotion.worn(V,v,'vow'))continue;
    if(v&&v.bark&&m.k==='def'&&v.bark.def===m.b&&D.ultMotion.worn(V,v,'bark'))continue;
    if(v&&v.shelter&&v.shelter[m.k]===m.b&&D.ultMotion.worn(V,v,'shelter'))continue;
    if(v&&V.onScreen(v.x,v.y))emblem(g,v,m);
  }
};
})(DS);
