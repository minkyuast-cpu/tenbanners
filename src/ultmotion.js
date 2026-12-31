// 주문을 건 손과 마지막 박자 다음의 동작. 기존 시전의 좌표와 전투 시계를 읽기만 한다.
(function(D){
'use strict';
var B=D.stellar.brush, sat=B.sat, sin=Math.sin,cos=Math.cos,pi=Math.PI,tau=pi*2;
var M=D.ultMotion={solo:Object.create(null)};
// 동작 줄이기와 절약 모드에서 같은 장식만 덜어 낸다. 움직임을 멈출지는 각 그림에서 calmN으로 정한다.
M.compact=function(v){return v.calmN||v.lite||v.lowFx||v.fxK<1;};
// 구경은 둘을 함께 그려 자동 절약이 걸려도 원래 모습으로 비교한다. 직접 줄인 그림과 동작 줄이기는 그대로 둔다.
M.compactCast=function(v){return M.compact(v)&&!D.direction.finishPreview(v);};
// 한 묶음 안에 이어진 평타나 다음 기술의 효과가 앞 박자에 섞이지 않게 한다.
M.beatBoundary=function(t){
  return t==='beat'||t==='ultPulse'||t==='skill'||t==='atk'||t==='zoneTick'||t==='seqEnd';
};
// 두 타 사이에 무기를 거두는 길이만 미리 잰다. 맞는 순간과 다음 표적은 반드시 사건에서 읽는다.
M.beatTimes=function(s){
  var list=[],t=s.tempo;
  for(var i=0;i<s.beats.length;i++)for(var j=0;j<t.pieces[i];j++){
    var part=D.ultPart({tempo:t,at:s.beats,bi:i,sub:j});
    list.push(part?part.at:s.beats[i]);
  }
  return list;
};
// 중단된 기술의 자세와 어둠만 걷고, 다음 시전이나 다른 아군의 화면은 남겨 둔다.
M.cancelPose=function(c,a){
  if(c.v&&c.v.cast&&c.v.cast!==a.cast)return;
  if(c.v&&a.cast&&c.v.cast===a.cast)c.v.cast=null;
  if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
};
// 첫 박자 전에는 시전 번호로 겨눈 적을 찾는다. 이미 끝난 기술은 명중 사건에서 읽는다.
M.castTarget=function(c){
  var sq=c.V.sim&&c.V.sim.sq;
  if(sq)for(var i=sq.length-1;i>=0;i--){
    var q=sq[i];
    if(q.id===c.qid&&q.tgt)return q.tgt.id;
  }
};
// 기술 그림과 각성 뒷동작이 한 시전의 기록을 공유한다. 간소화로 장면이 없어도 판정은 읽는다.
M.bindCast=function(c,key,read,a){
  a.at=c.V.gclk;a.id=c.u.id;a.cast=c.v&&c.v.cast;a.cut=false;
  c.readBeat=read;c.motionState=c[key]=a;
  var scenes=c.V.scenes;
  if(scenes)for(var i=0;i<scenes.length;i++){
    var p=scenes[i];
    if(p.qid===c.qid&&p.caster===a.id)p[key]=a;
  }
  return a;
};
// 시전 도중 사라진 몸에는 손에 쥔 무기나 자세를 덧그리지 않는다.
// 이미 건넨 가호는 받은 병사의 상태로 따로 판단한다.
M.visibleCaster=function(v,a){
  var w=v.vu[a.id];
  if(!a.cut&&!v.sim.result&&w&&!w.gone&&!w.u.dead&&!w.u.veil)return w;
};
// 준비 자세를 이 시전에서 만들었을 때만 중단과 함께 거둔다.
M.windup=function(c,kind,dur,amp){
  if(c.calm||!c.v)return;
  c.pose(kind,dur,amp);
  c.windup=c.v.skp;
};
M.cancelCast=function(c){
  if(c.windup&&c.v.skp===c.windup)c.v.skp=null;
  var a=c.motionState;
  if(a){a.cut=true;M.cancelPose(c,a);}
};
// 남아 있는 강화에만 옷과 무기를 붙인다. 그림은 전투 자료나 저장에 넣지 않는다.
// 같은 종류의 다른 강화로 바뀌어도 예전 칼빛이 이어지지 않게 실제로 받은 가호를 기억한다.
// 같은 묶음에서 같은 힘으로 다시 걸린 가호는 뒤의 시전자가 입힌 것이다.
// 지금 보는 사건이 실제로 남은 가호일 때만 무기나 옷을 바꾼다.
M.lastBuff=function(events,i){
  var e=events[i];
  while(++i<events.length){
    var h=events[i];
    if(h.id===e.id&&h.s===e.s&&(h.t==='buff'||h.t==='buffEnd'))return false;
  }
  return true;
};
function liveBuff(u,events,i,key){
  var e=events[i];
  if(e.t!=='buff'||e.id!==u.id||e.s!==key||!(e.p>0))return;
  var b=u.buffs[key];
  if(b&&b.p===e.p&&b.t>0&&M.lastBuff(events,i))return b;
}
M.selfBuff=function(c,events,i,key){return liveBuff(c.u,events,i,key);};
M.wearEvent=function(c,events,i,key,draw){
  if(M.selfBuff(c,events,i,key))M.wear(c,key,draw);
};
M.wear=function(c,key,draw,size){
  var b=c.u.buffs[key];
  if(!b||!(b.p>0))return;
  M.wearWhile(c,function(a,w){return w.u.buffs[key]===b&&b.t>0&&b.p>0;},draw,size,b);
};
M.wearWhile=function(c,keep,draw,size,buff){
  var w=c.V.vu[c.u.id];
  if(w&&!w.gone&&c.motionState)w.attire={a:c.motionState,epoch:c.V.wearEpoch,keep:keep,draw:draw,size:size,buff:buff};
};
// 이 시전으로 남긴 약화가 한 사람에게라도 있으면 손발의 장비도 남는다.
// 한 종류는 ID 배열, 여러 종류를 함께 묶는 기술은 {id,slot} 배열을 쓴다.
M.wearLinked=function(c,targets,slot,draw){
  if(!targets.length)return;
  M.wearWhile(c,function(a,w,v){
    for(var i=0;i<targets.length;i++){
      var h=targets[i],z=v.vu[slot?h:h.id],r=z&&z[slot||h.slot];
      if(r&&r.a===a&&!z.gone&&!z.u.dead&&r.keep(a,z))return true;
    }
    return false;
  },draw);
};
function keepDodge(a,w,v){
  var b=a.guard;
  return b===w.u._wDg&&b.t>v.sim.t&&(b.n>0||!!(a.turn&&!v.calmN&&v.gclk-a.turn.at<.31));
}
// 빗나간 공격을 모두 되치지는 않는다. 남은 횟수가 줄고, 실제로 그 공격자가 맞은 경우만 무기를 뻗는다.
function turnOnMiss(v,ev,i){
  var e=ev[i],w=v.vu[e.id],a=this.a,b=a.guard;
  if(w.u._wDg!==b||w.u.dead||b.t<=v.sim.t||a.left<=b.n)return;
  var used=a.left-b.n,miss=1;
  for(var j=i+1;j<ev.length;j++)if(ev[j].t==='miss'&&ev[j].id===e.id)miss++;
  // 장비의 회피와 섞여 어느 적의 공격을 피했는지 모르면 남은 회피 수만 맞춘다.
  if(used!==miss){a.left=b.n;return;}
  a.left--;
  var q=v.vu[e.by],h=ev[i+1];
  if(!q||q.gone||q.u.veil||w.u.veil||q.u.side===w.u.side)return;
  var back=h&&h.t==='hit'&&h.by===a.id&&h.id===e.by&&h.v>0&&!h.series&&
    D.fpDist(w.u,q.u)<=2;
  a.turn={at:v.gclk,id:e.by,back:!!back,dx:(q.x-w.x)*16,dy:(q.y-w.y)*16};
}
M.dodgeGear=function(c,ev,i,draw,ally){
  var w=ally||c.v,b=w&&w.u._wDg,a=ally?{id:w.u.id,at:c.V.gclk}:c.motionState;
  if(!w||w.gone||w.u.dead||!b||b.t<=c.V.sim.t)return;
  for(var j=i+1;j<ev.length;j++){
    var h=ev[j];if(h.t==='wiMark'&&h.k==='dodge'&&h.ids.indexOf(a.id)>=0)return;
  }
  var grant=c.S.eff.find(function(e){return e.t==='wDodge';});
  if(!grant||b.ctr!==grant.ctr)return;
  a.guard=b;a.left=grant.n;
  if(ally){
    w.traces=true;
    return w.prism={a:a,draw:draw,epoch:c.V.wearEpoch,keep:keepDodge,onMiss:turnOnMiss};
  }
  M.wearWhile(c,keepDodge,draw);w.attire.onMiss=turnOnMiss;
};
// 장비 도발은 거른다. 같은 적이 다시 도발에 걸리거나 마지막 적이 쓰러지면 손에 남은 무기도 거둔다.
M.taunting=function(a,w,v){
  for(var i=0;i<a.calls.length;i++){
    var h=a.calls[i],u=v.sim.byId[h.id];
    if(u&&!u.dead&&u.hate===a.id&&u.hateT===h.until&&u.hateT>v.sim.t)return true;
  }
  return false;
};
M.readTaunt=function(c,h,ids,draw){
  var a=c.motionState,v=c.V;
  if(!h.sk||h.g||h.id!==a.id||!h.ids)return;
  for(var j=0;j<h.ids.length;j++){
    var u=v.sim.byId[h.ids[j]];
    if(u&&(!ids||ids.indexOf(u.id)>=0)&&!u.dead&&u.hate===a.id&&u.hateT>v.sim.t)
      a.calls.push({id:u.id,until:u.hateT});
  }
  if(draw&&a.calls.length)M.wearWhile(c,M.taunting,draw);
};
// 소환 명령에는 자리가 없어 나오지 못한 병사도 들어 있다. 실제로 생긴 검병에게만 이번 칼을 쥐여 준다.
function swordAlive(a,w){return w.u.owner===a.id&&w.u.life>0&&w.u.type==='m_sword';}
function equipSword(c,w,event){
  var a=c.motionState;
  if(event===a.issued[a.issued.length-1])c.onSpawn=null;
  if(a.cut||w.u.dead||!swordAlive(a,w)||a.issued.indexOf(event)<0)return;
  M.wearWhile({V:c.V,u:w.u,motionState:a},swordAlive,a.sword);
}
M.issueSword=function(c,event,draw){
  var a=c.motionState,u=c.V.sim.byId[event.id];
  if(!u||u.owner!==a.id||u.type!=='m_sword'||u.side!==c.u.side||u.role!=='summon')return;
  a.issued.push(event);a.sword=draw;c.onSpawn=equipSword;
};
// 적에게 남긴 자국은 장비와 별개다. 같은 종류가 다른 기술로 바뀌거나 풀리면 함께 걷는다.
// 같은 부위의 새 상태만 덮는다. 표시가 없는 병사는 추가 순회를 하지 않는다.
var fasten={wet:'spray',def:'splinter',slow:'snare',atk:'smudge',mark:'seam',burn:'cinder',poison:'toxin'};
var layers=Object.keys(fasten).map(function(k){return fasten[k];});
// 동료에게 나눠 준 보호막은 맞을 때마다 얇아진다. 처음 받은 양과 같은 보호막인지 따로 기억한다.
layers.push('vow','rally','plate','pace','linkage','prism');
// 아군에게 나눈 장비는 자신의 기술로 입은 옷과 별개다. 공격과 방어도 따로 거둔다.
function hasGift(a,w,v,r){return w.u.buffs[r.key]===r.buff&&r.buff.p>0&&r.buff.t>0;}
M.bestow=function(c,events,i,key,draw){
  var w=c.V.vu[events[i].id];
  if(!w||w.gone||w.u.dead||w.u.side!==c.u.side||!c.motionState)return;
  var b=liveBuff(w.u,events,i,key);
  if(!b)return;
  w.traces=true;
  return w[key==='atk'?'rally':key==='quick'?'pace':'plate']={a:c.motionState,key:key,buff:b,draw:draw,keep:hasGift,epoch:c.V.wearEpoch};
};
function hasWard(a,w){
  var b=w.vow.shd;
  return b===w.u.buffs.shd&&b.p>0&&b.t>0;
}
M.ward=function(c,w,e,draw){
  if(!w||w.gone||w.u.dead||!c.motionState)return;
  var b=w.u.buffs.shd;
  if(!b||b.p<=0||b.t<=0||Math.round(b.mx)!==e.p)return;
  w.traces=true;
  return w.vow={shd:b,full:Math.max(b.p,b.mx),epoch:c.V.wearEpoch,a:c.motionState,draw:draw,keep:hasWard};
};
// 이 박자에 건 보호막이 다른 보호막으로 교체되면 새 보호막에 이전 옷을 입히지 않는다.
function firstGift(events,i){
  var e=events[i];
  for(var j=i-1;j>=0;j--){
    var h=events[j];if(M.beatBoundary(h.t))break;
    if(h.t==='buff'&&h.s===e.s&&h.id===e.id&&h.p>0)return false;
  }
  return true;
}
M.wardEvent=function(c,w,events,i,draw){
  var e=events[i];
  if(e.t!=='buff'||e.s!=='shd'||!(e.p>0)||!M.lastBuff(events,i)||!firstGift(events,i))return;
  return M.ward(c,w,e,draw);
};
// 이미 끝난 회복량을 다시 계산하지 않고, 한 박자 안에서 실제로 받은 사람과 양을 읽는다.
M.careBeat=function(c,ev,i,guard,gift){
  var a=c.motionState,v=c.V,e=ev[i],b={at:v.gclk,heal:[],clean:[],gauge:[]};
  a.beats.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.dead||w.u.side!==c.u.side)continue;
    if(h.t==='heal'&&h.v>0&&!h.drain)b.heal.push({id:h.id,n:h.v});
    if(h.t==='cleanse')b.clean.push(h.id);
    if(gift&&gift.key==='quick'&&h.t==='mend'&&h.id===a.id)b.patient=h.tid;
    if(gift&&h.t==='buff'&&h.s===gift.key&&firstGift(ev,i)&&M.bestow(c,ev,i,gift.key,gift.draw))a.party.push(h.id);
    if(h.t==='gauge'&&h.by===a.id&&h.v>0)b.gauge.push(h.id);
    // 첫 회복에 이미 보호막이 생긴다. 같은 순간에 다른 가호로 바뀌었으면 장식을 달지 않는다.
    if(guard&&a.beats.length===1&&M.wardEvent(c,w,ev,i,guard))a.party.push(h.id);
  }
};
// 같은 묶음에서 뒤에 걸린 상태와 이미 더 센 효과가 차지한 자리는 덮지 않는다.
M.activeStatus=function(c,w,events,i,power){
  var e=events[i],b=w.u.st[e.s];
  if(!b||b.p!==power||b.t<=0||c.ally&&b.by!==c.u.id||w.u.dead)return;
  while(++i<events.length){
    var h=events[i];
    if(h.id===e.id&&(h.t==='cleanse'||h.s===e.s&&(h.t==='status'||h.t==='statusEnd')))return;
  }
  return b;
};
M.clasp=function(c,w,table,key,draw){
  if(!w||w.gone||w.u.dead||!c.motionState)return;
  var sign=w.u[table][key];
  if(!sign||sign.t<=0)return;
  var slot=fasten[key],power=sign.p,owner=sign.by;
  w.traces=true;
  w[slot]={a:c.motionState,epoch:c.V.wearEpoch,draw:draw,
    keep:function(a,v){return v.u[table][key]===sign&&sign.t>0&&sign.p===power&&sign.by===owner;}};
};
// 벽에 잘린 마름모도 원래 고른 칸을 찾는다. 가장 긴 가로줄과 세로줄이 만나는 곳이다.
M.diamondCenter=function(c,tiles){
  var xs={},ys={},x=c.cx,y=c.cy,n=0,m=0;
  for(var i=0;i<tiles.length;i++){
    var u=tiles[i][0],v=tiles[i][1];
    xs[u]=(xs[u]||0)+1;ys[v]=(ys[v]||0)+1;
    if(xs[u]>n){n=xs[u];x=u;}
    if(ys[v]>m){m=ys[v];y=v;}
  }
  return {x:x*16+8,y:y*16+8};
};
// 작은 피해가 반올림으로 사라지는 박자도 있다. 낙하와 명중, 표식과 둔화를 따로 읽는다.
M.readFall=function(c,ev,i,pin,boot,onHit){
  var a=c.motionState,v=c.V,e=ev[i],b={at:v.gclk,hits:[],drain:0};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||!e.ids||e.ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type===(a.hitType||'magic')&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid)){
      b.hits.push(h.id);
      if(onHit&&!w.u.veil&&!v.calmN)onHit(c,w,e.last);
    }
    if(!e.last)continue;
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.drain-=h.v;
    if(h.t!=='status'||!(pin&&h.s==='mark'||boot&&h.s==='slow'))continue;
    var mark=h.s==='mark',st=M.activeStatus(c,w,ev,i,mark?a.power:0);
    if(!st)continue;
    M.clasp(c,w,'st',h.s,mark?pin:boot);
    w[mark?'seam':'snare'].full=st.t;
    a[h.s].push(h.id);
  }
  return b;
};
// 같은 순간에 지워지거나 더 강한 약화에 밀린 자국은 새로 붙이지 않는다.
M.claspLoss=function(c,w,events,i,draw){
  var e=events[i],b=w.u.buffs[e.s];
  if(e.p<0&&b&&b.p===e.p&&M.lastBuff(events,i))M.clasp(c,w,'buffs',e.s,draw);
};
// 한 사람을 마법으로 쳐 공격을 낮추고, 마지막에 자리를 옮기는 두 기술의 실제 사건.
M.readBlinkLoss=function(c,events,i,lock){
  var a=c.motionState,v=c.V,e=events[i],id=e.ids?e.ids[0]:a.target;
  var b={n:a.taps.length,at:v.gclk,last:!!e.last},w=v.vu[id];
  a.taps.push(b);if(e.last)a.end=b;
  if(id!=null)a.target=id;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='blink'&&h.id===a.id){
      var src=v.vu[a.id];
      if(src)a.jump={x:src.x*16+8,y:src.y*16+9,tx:h.x*16+8,ty:h.y*16+9};
    }
    if(!w||w.gone||h.id!==id||w.u.side===c.u.side)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='magic'&&h.v>0&&!w.u.veil){
      b.hit=id;b.x=w.x*16+8;b.y=w.y*16+7;
      b.s=b.x===e.from[0]*16+8?a.s:b.x>e.from[0]*16+8?1:-1;
    }
    if(!e.last||w.u.dead)continue;
    if(h.t==='gauge'&&h.v<0&&h.by===a.id)a.drain=-h.v;
    if(h.t==='buff'&&h.s==='atk')M.claspLoss(c,w,events,i,lock);
  }
  return b;
};
M.drawTraces=function(g,w,v,x,y,spn,pose,step,scale){
  var active=false;
  for(var i=0;i<layers.length;i++){
    var slot=layers[i],r=w[slot]&&M.worn(v,w,slot);
    if(r)M.dress(g,r,w,v,x,y,true,spn,pose,step,scale);
    if(w[slot])active=true; // 은신 중이라도 풀리지 않은 표식은 다시 보인다.
  }
  w.traces=active;
};
// 다른 사람이 나눠 준 날개는 내 기술로 입은 옷과 겹쳐 쓸 수 있다.
M.worn=function(v,w,slot){
  slot=slot||'attire';
  var r=w[slot];
  if(!r)return;
  if(r.epoch!==v.wearEpoch||w.gone||w.u.dead||v.sim.result||!r.keep(r.a,w,v,r)){
    w[slot]=null;return;
  }
  if(!w.u.veil)return r;
};
// 같은 손에 쥔 장비끼리 관절 위치를 공유한다. 자세가 바뀌면 다시 계산한다.
M.wrist=function(a,name,pose){
  if(a.hand&&a.hand.name===name&&a.hand.pose===pose)return a.hand;
  var o=D.dressParse(String(name||'').split('#')[1]),act=o.act&&D.heroActSpec({wi:o.wi,age:o.g,wa:o.wa},o.act);
  var atk=pose==='atk',hit=pose==='hit',cast=pose==='cast',z=o.g==='child'?.74:o.g==='teen'?.9:1;
  var h=act&&act.hand||(atk?[48.5,42]:hit?[42,45.5]:cast?[43.5,33]:[44.5,47.5]);
  var lean=(atk?.12:hit?-.17:cast?-.05:0)+(act?act.lean:0)+(o.g==='elder'?.15:0);
  var x=h[0]-31,y=h[1]-51,dx=atk?1.2:hit?-1.6:0;
  return a.hand={name:name,pose:pose,z:z,angle:lean+(act?act.turn:0),
    x:(dx+z*(cos(lean)*x-sin(lean)*y-1))*.25,y:(z*(sin(lean)*x+cos(lean)*y-10.5)-2.5)*.25};
};
M.dress=function(g,r,w,v,x,y,front,spn,pose,step,scale){
  g.save();
  g.translate(x,y);g.scale(w.u.face<0?-scale:scale,scale);
  r.draw(g,r.a,w,v,front,spn,pose,step);
  g.restore();
};
var timing={ // 기본기 손짓, 각성 손짓, 마지막 박자 뒤 여백, 길이, 바닥에 그릴지
  rush:   ['draw strike trail','aim draw strike draw strike trail', .12,.65,0],
  strike: ['aim strike trail','draw hold strike trail', .09,.74,0],
  flight: ['draw aim strike','chant draw aim strike trail', .19,.84,0],
  field:  ['chant spell','draw chant spell lower', .14,.88,1],
  trap:   ['hold draw strike','aim hold draw strike wind', .18,.84,0],
  avatar: ['chant lift spell','chant lift spell hold lower', .08,.98,0],
  summon: ['lift spell','hold chant spell strike lower', .21,.95,0],
  buff:   ['chant lift spell','chant lift spell hold wind', .22,1.05,0],
  channel:['chant spell','draw chant spell spell lower', .05,.92,0],
  counter:['block strike','block block draw strike trail', .15,.73,0]
};
Object.keys(timing).forEach(function(k){
  var a=timing[k];a[0]=a[0].split(' ');a[1]=a[1].split(' ');
});
function ramp(x){x=sat(x);return x*x*(3-2*x);}
function out(x){x=1-sat(x);return 1-x*x*x;}
function fade(t,a,b){return sat(t/a)*sat((1-t)/(1-b));}
function poly(g,col,a) {
  g.beginPath();g.moveTo(a[0],a[1]);
  for(var i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);
  g.closePath();g.fillStyle=col;g.fill();
}
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function oval(g,x,y,w,h,c){
  g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,tau);g.fill();
}
// 곡선을 따라 폭이 바뀌는 천과 빛. 끝으로 갈수록 날을 모은다.
function stroke(g,x0,y0,x1,y1,bend,w,c,h) {
  var dx=x1-x0,dy=y1-y0,d=Math.sqrt(dx*dx+dy*dy);
  if(d<.04 || w<.02)return;
  g.save();g.translate(x0,y0);g.rotate(Math.atan2(dy,dx));
  g.fillStyle=c;g.beginPath();g.moveTo(0,0);
  g.quadraticCurveTo(d*.38,bend-w,d,0);g.quadraticCurveTo(d*.58,bend+w,0,0);g.fill();
  g.fillStyle=h;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(d*.38,bend-w,d,0);
  g.quadraticCurveTo(d*.44,bend-w*.42,0,0);g.fill();g.restore();
}
function place(g,x,y,r,s){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);}
var dark='#161931',white='#fffbe0';
// 같은 부품을 여러 명에게 찍어도 매번 경로를 다시 그리지 않는다.
// 위인마다 별도 보관하고 모양이 정해진 소수의 판에만 쓴다.
function stamps(smooth){
  var cache=Object.create(null);
  return function(g,key,x,y,w,h,draw,variant){
    var cv=cache[key];
    if(!cv){
      cv=document.createElement('canvas');cv.width=w*3;cv.height=h*3;
      var c=cv.getContext('2d');c.scale(3,3);c.translate(-x,-y);
      draw(c,variant);cache[key]=cv;
    }
    if(smooth)g.imageSmoothingEnabled=true;
    g.drawImage(cv,x,y,w,h);
  };
}
M.pen={stamps:stamps,ramp:ramp,out:out,fade:fade,poly:poly,rect:rect,oval:oval,stroke:stroke,place:place};
M.prepare=function(p,S,e){
  var k=timing[p.kind]; if(!k)return;
  p.hands=k[+p.aw];
  var solo=M.solo[p.id];
  if(solo&&solo.scene)p.draw=solo.scene;
  if(!p.aw)return;
  p.first=p.dur;
  p.motion=solo?solo.draw:finish(p,S);
  p.before=p.stop+(solo?solo.delay:k[2]);
  p.span=solo?solo.span:k[3]+.032*(p.v%4);
  p.floor=solo?solo.floor:k[4];
  p.dur=Math.max(p.first,p.before+p.span);
  p.model=D.stellar.designs['w_'+p.id+'_x'].model;
  // 예고 범위가 다시 잡히면 마지막 사건의 칸으로 갈아 끼운다.
  p.tiles=e.tiles;
  if(p.kind==='buff')p.gifts=[];
};
M.hand=function(view,v){
  for(var i=view.scenes.length-1;i>=0;i--){
    var p=view.scenes[i],a=p.hands;
    if(!a || p.caster!==v.u.id)continue;
    if(p.tail>=1 || v.u.dead || v.dying>=0 || (view.skLast && view.skLast[p.caster] && view.skLast[p.caster].e.sk!==p.sk))return;
    if(p.qid&&p.beat>=0&&p.pulse>.3)return p.kind==='channel'||p.kind==='buff'?'spell':'strike';
    var f=p.t/(p.first||p.dur);
    return a[Math.min(a.length-1,Math.floor(f*a.length))];
  }
};
M.draw=function(V,g,layer){
  if(V.calmN||((V.lite||V.lowFx)&&!D.direction.finishPreview(V)))return;
  for(var i=0;i<V.scenes.length;i++) {
    var p=V.scenes[i];
    if(!p.motion || (p.floor?0:1)!==layer || (p.qid&&!p.landed))continue;
    var t=(p.t-p.before)/p.span;
    if(t<=0||t>=1)continue;
    g.save();
    try {
      g.globalAlpha=fade(t,.12,.77)*(V.scenes.length>1?.68:1);
      p.motion(g,p,t,V);
    } finally {g.restore();}
  }
};
function target(p,i){
  if(!p.targets.length)return {x:p.tx,y:p.ty};
  return p.targets[i%p.targets.length];
}
// 맞은 순서대로 짧은 잔상을 남기고 마지막 한 줄에서 멈춘다.
function rush(g,p,t) {
  var n=3+p.v%3,ox=p.x,oy=p.y;
  for(var i=0;i<n;i++){
    var q=target(p,i),u=(t-.53*i/n)/(i===n-1?.5:.32),s=i%2?1:-1;
    if(u>0&&u<1){
      var a=Math.atan2(q.y-oy,q.x-ox)+(i===n-1?0:s*.48),r=i===n-1?22:12;
      var x=q.x+r*cos(a),y=q.y+r*sin(a),k=out(u*1.55);
      var dx=x-ox,dy=y-oy,b=sat((u-.28)*1.42);
      stroke(g,ox+dx*b,oy+dy*b,x-dx*(1-k),y-dy*(1-k),s*12,(i===n-1?10:5)*sin(pi*u),p.hue,p.light);
      B.spark(g,ox+dx*k,oy+dy*k,5*(1-u),white,1);
    }
    ox=q.x-radial(i,0);oy=q.y-radial(i,1);
  }
  function radial(j,d){return 14*cos(p.a+(j%2?.8:-.8)-d*pi/2);}
}
// 묵직한 한 방. 금이 한 줄로 맺힌 다음 양쪽의 파편이 뒤늦게 벌어진다.
function strike(g,p,t){
  var y=p.ty,x=p.tx,u=out(t*3),s=ramp((t-.33)*1.65),d=23+4*(p.v%4);
  place(g,x,y,p.a+(p.v%2?.68:-.68),1);
  B.line(g,-d,0,(u*2-1)*d,0,2.4*(1-s),white,1-s);
  B.spark(g,(u*2-1)*d,0,6*(1-s),p.light,1);
  for(var i=0;i<10;i++) {
    var a=(i%2?1:-1),m=(i%5-2)*d*.38,b=3+(i*7)%9;
    if(m>(u*2-1)*d)continue;
    place(g,m+a*4*s,a*s*b*1.8,a*s*(i%3),1-s*.79);
    poly(g,p.hue,[-7,0,4,0,7,a*2,2,a*b]);
    poly(g,p.light,[-7,0,4,0,2,a*b*.44]);
    g.restore();
  }
  g.restore();
}
// 이미 지나간 궤적이 셋으로 접혀 포물선을 그리며 각자의 도착점에 포개진다.
function flight(g,p,t) {
  var n=Math.min(5,Math.max(3,p.targets.length)),i;
  for(i=0;i<n;i++){
    var z=target(p,i),a=(t-i*.048)*1.29;
    if(a<=0||a>=1)continue;
    var side=i-(n-1)/2,h=16+5*((i+p.v)%4);
    var dx=z.x-p.x,dy=z.y-p.y,curve=side*13,ox=p.x,oy=p.y;
    for(var j=0;j<=7;j++){
      var f=sat(a-.032*(7-j)),x=p.x+dx*f+curve*sin(pi*f),y=p.y+dy*f-4*h*f*(1-f);
      if(j)B.line(g,ox,oy,x,y,.4+j*.26,j<6?p.hue:p.light,j*.11);
      if(j===7)B.gem(g,p.model,x,y,5.4,Math.atan2(y-oy,x-ox),a,p.hue,p.light,1);
      ox=x;oy=y;
    }
  }
}
// 바닥의 이음매가 일어난다. 정해진 범위에서만 안쪽에서 바깥쪽으로 한 칸씩 넘긴다.
function field(g,p,t){
  var tiles=p.tiles;
  if(!tiles || !tiles.length)tiles=p.targets.length?p.targets.map(function(z){return [(z.x-8)/16,(z.y-8)/16];}):[p.from];
  var step=Math.max(1,Math.ceil(tiles.length/36)),i;
  for(i=0;i<tiles.length;i+=step){
    var a=tiles[i],x=a[0]*16+8,y=a[1]*16+8,dx=x-p.tx,dy=y-p.ty;
    var d=Math.min(1,Math.sqrt(dx*dx+dy*dy)/66),u=(t-(p.v%2?1-d:d)*.44)*1.8;
    if(u<=0||u>=1)continue;
    var h=sin(u*pi),r=h*7.4;
    place(g,x,y+3-h*5,0,1);g.globalAlpha*=.8;
    poly(g,dark,[-r,0,0,3,r,0,r,6*h,0,9*h,-r,6*h]);
    poly(g,p.hue,[-r,0,0,-3*h,r,0,0,3*h]);
    B.line(g,-r,0,0,-3*h,1,p.light,1);B.line(g,0,-3*h,r,0,1,p.light,.8);
    if(i%3===0)B.spark(g,0,-10*h,r*.6,p.light,h);
    g.restore();
  }
}
// 한 줄기 광선이 먼저 뻗고, 양쪽을 감던 나선이 끝으로 빨려 들어간다.
function channel(g,p,t) {
  var reach=p.len<11?44:Math.min(112,p.len),n=2+p.v%3;
  place(g,p.x,p.y-3,p.len<11?-pi/2:p.a,1);
  var head=out(t*3.6)*reach,tail=ramp((t-.47)*1.9)*reach;
  for(var j=-1;j<=1;j+=2){
    var ox=tail,oy=0;
    for(var i=1;i<=23;i++){
      var f=i/23,x=tail+f*(head-tail),y=j*sin(f*pi*n-t*14)*sin(f*pi)*9*(1-t*t);
      B.line(g,ox,oy,x,y,1.95,j>0?p.hue:p.light,.84);ox=x;oy=y;
    }
  }
  stroke(g,tail,0,head,0,0,6*sin(pi*t),p.hue,white);
  B.glow(g,head,0,15,p.hue,.65);B.spark(g,head,0,6,p.light,1);
  g.restore();
}
// 가호를 실제로 건네받은 동료만 따라간다. 같은 사람에게는 방패를 먼저 보여 준다.
M.give=function(p,id,s){
  for(var i=0;i<p.gifts.length;i++)if(p.gifts[i].id===id){
    if(s==='shd')p.gifts[i].s=s;
    return;
  }
  if(p.gifts.length<5)p.gifts.push({id:id,s:s});
};
function buff(g,p,t,V){
  var gifts=p.gifts,n=gifts.length||1;
  for(var i=0;i<n;i++){
    var m=gifts[i],v=V.vu[m?m.id:p.caster];
    if(!v||v.gone||v.u.dead)continue;
    var u=sat((t-.22*i/n)*1.32),a=out(u*1.7),x=v.x*16+8,y=v.y*16+3;
    var b=p.x+(x-p.x)*a,c=p.y+(y-p.y)*a-24*sin(a*pi);
    B.glow(g,b,c,9,p.hue,.6);B.spark(g,b,c,4,p.light,1);
    if(a<1)stroke(g,p.x,p.y-4,b,c,x>p.x?-19:19,2,p.hue,p.light);
    var lift=out((u-.27)*2.1);
    if(!lift)continue;
    for(var j=-1;j<=1;j+=2){
      place(g,x,y+6-lift*5,0,lift);g.scale(j,1);
      if(m&&m.s==='shd'){
        poly(g,dark,[0,-8,9,-11,8,0,0,7]);
        poly(g,p.hue,[0,-7,8,-9,7,-1,0,6]);
        poly(g,p.light,[0,-7,8,-9,6,-6,0,-3,0,6]);
      } else if(m&&/^(atk|mag|quick)$/.test(m.s)){
        for(var r=0;r<2;r++)poly(g,r?p.hue:p.light,[0,-15+r*6,8,-7+r*6,0,-10+r*6]);
      } else {
        stroke(g,0,3,13,-10+sin(u*6)*4,5,5,p.hue,p.light);
        stroke(g,0,2,7,-14,-2,3,p.light,white);
      }
      g.restore();
    }
  }
}
// 영체의 등에서 관절이 펴지고 깃날이 한 장씩 돌아 나와 양옆을 감싼다.
function avatar(g,p,t){
  var up=out(t*3),close=ramp((t-.45)*2.3);
  place(g,p.x,p.y+3-up*6,0,.45+up*.55);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var a=17+10*up-14*close,b=-14-9*up+7*close;
    poly(g,dark,[0,-6,8,-18,a,b,a+2,b+6,6,-2]);
    poly(g,p.hue,[1,-8,8,-16,a,b+1,12,-9]);
    for(var i=5;i>=0;i--){
      var f=out(t*4-i*.23),d=18+3*(i%3);
      place(g,a,b,-1.32+i*.48+(1-f)*1.32+close*.95,f);
      poly(g,dark,[-5,0,6,-5,d+2,-3,d-7,3,1,4]);
      poly(g,p.hue,[-4,0,6,-4,d,-3,d-6,2]);
      poly(g,i%2?p.light:white,[-2,0,6,-4,d,-3,7,-2]);
      g.restore();
    }
    B.gem(g,p.model,a,b,7,0,s*t,p.hue,p.light,1);
    g.restore();
  }
  g.restore();
}
// 작은 소환물은 서로 엇갈린 높이로 솟고 접힌 날개를 펼쳐 흩어진다.
function summon(g,p,t){
  var n=2+p.v%3;
  for(var i=0;i<n;i++){
    var u=sat((t-i*.064)*1.23),v=target(p,i),s=i-(n-1)/2;
    if(!u||u===1)continue;
    var f=ramp((u-.24)*1.34),a=p.x+18*s,b=p.y-21-8*cos(s*3);
    var x=a+(v.x-a)*f,y=b+(v.y-b)*f-17*sin(f*pi),h=out(u*5)*sat(5-5*u);
    place(g,x,y,sin(u*7)*.23,h);
    for(var j=-1;j<=1;j+=2){
      g.save();g.scale(j,1);g.rotate(-.32+.85*cos(u*25+i));
      poly(g,p.hue,[0,-1,13,-5,9,3,3,4]);
      poly(g,p.light,[0,-1,13,-5,5,1,11,0,4,3]);g.restore();
    }
    B.gem(g,p.model,0,0,6,0,u*2,p.hue,p.light,1);
    g.restore();
  }
}
// 함정의 네 모서리를 교대로 조여 걸쇠를 채운다.
function trap(g,p,t){
  var close=ramp((t-.25)*5),s=out(t*5),d=14+4*(p.v%3);
  place(g,p.tx,p.ty,p.v%2?pi/4:0,s);
  for(var i=0;i<4;i++){
    g.rotate(pi/2);
    var r=d*(1-.62*close),h=out(t*4-i%2*.55);
    B.line(g,-r,-r,r*(2*h-1),-r,1.5,p.hue,.8);
    B.line(g,-r,-r,r*(2*h-1),r,.72,p.light,.9);
    poly(g,dark,[-r-3,-r-3,-r+10,-r-3,-r,-r,-r-3,-r+10]);
    poly(g,p.light,[-r-2,-r-2,-r+9,-r-2,-r+1,-r+1,-r-2,-r+9]);
    B.gem(g,p.model,-r,-r,4,pi/4,t,p.hue,p.light,1);
  }
  g.restore();
}
// 받아치는 순간 방패를 축으로 파편이 거꾸로 튕긴다.
function counter(g,p,t){
  var f=out(t*4),b=out((t-.35)*1.7),d=Math.min(68,Math.max(26,p.len));
  place(g,p.x,p.y,p.a,1);
  for(var i=-2;i<=2;i++){
    var x=10+(d-10)*(1-f+b),y=i*(5+4*b);
    stroke(g,x+(b?-12:9),y-i*b*4,x,y,0,2.9,p.hue,p.light);
  }
  place(g,10+6*b,0,0,f*(1-b));
  poly(g,p.hue,[-5,-18,3,-10,6,0,3,10,-5,18,-1,0]);
  stroke(g,-5,-18,-5,18,-17,3,p.light,white);
  B.spark(g,5,0,12*f,p.light,1);g.restore();g.restore();
}
// 같은 계열도 무기, 조준 방식에 따라 끝맺는 방향과 박자를 달리 잡는다.
function finish(p,s){
  var fx=s.fx,k=p.kind;
  if(k==='rush'){
    if(fx==='fist')return barrage;
    if(p.line && (fx==='charge'||fx==='thrust'))return slipstream;
    if(fx==='dark')return vanish;
  }
  if(k==='strike'){
    if(fx==='thunder')return fork;
    if(fx==='quake'||fx==='fist')return upheaval;
  }
  if(k==='avatar' && /^(fist|quake|slash)$/.test(fx))return gauntlet;
  if(k==='flight' && (fx==='arrow'||fx==='mark'))return fletching;
  if(k==='field' && /^(water|frost|poison|dark)$/.test(fx))return fountain;
  if(k==='channel'){
    if(fx==='water'||fx==='fire')return surf;
    if(fx==='heal'||p.self)return pillars;
  }
  if(k==='summon' && /^(fist|dark|quake)$/.test(fx))return procession;
  if(k==='trap' && /^(dark|mark|poison)$/.test(fx))return chains;
  if(k==='counter' && p.self)return parry;
  if(k==='buff' && /^(buffGold|brace|ward)$/.test(fx))return standards;
  return actions[k];
}
// 주먹은 비껴 가며 번갈아 나타나고 마지막 한 번만 오래 남는다.
function barrage(g,p,t){
  for(var i=0;i<7;i++){
    var z=target(p,i),a=(t-i*.108)/(i===6?.35:.18);
    if(a<=0||a>=1)continue;
    var s=i%2?-1:1,b=out(a*2),u=sin(a*pi);
    place(g,z.x,z.y,p.a+s*(i===6?0:.48+i*.11),i===6?1.4:.88);
    stroke(g,-41+25*a,0,-24+26*b,0,0,5*u,p.hue,white);
    g.globalAlpha*=u;g.fillStyle=p.hue;g.fillRect(-32+26*b,-4,9,8);
    for(var j=-2;j<=1;j++) {
      g.fillStyle=p.light;g.fillRect(-26+b*26,j*2.4,5-j*j*.4,1.9);
    }
    B.spark(g,2,0,u*8,white,b);g.restore();
  }
}
// 출발칸을 기준으로 맺힌 바람이 양옆으로 갈라져 선두를 따라간다.
function slipstream(g,p,t){
  var x=p.from[0]*16+8,y=p.from[1]*16+8,a=Math.atan2(p.ty-y,p.tx-x),d=Math.max(26,Math.hypot(p.tx-x,p.ty-y));
  place(g,x,y,a,1);
  for(var i=0;i<3;i++){
    var f=sat((t-i*.12)*1.32),k=out(f*1.28),v=k*d,r=sin(pi*f)*(9+i*3);
    if(!r)continue;
    for(var s=-1;s<=1;s+=2){
      stroke(g,ramp(f)*d,s*r,v,0,-s*r,5-i,p.hue,p.light);
      poly(g,i?p.light:white,[v,0,v-r,s*r*.84,v-r*.36,s*r*.19]);
    }
  }
  g.restore();
}
function vanish(g,p,t){
  for(var i=-2;i<=2;i++){
    var u=sat(t*1.46-(i+2)*.11),f=ramp(u),q=target(p,i+2);
    if(!u||u===1)continue;
    place(g,q.x+i*18*(1-f),q.y-20*sin(u*pi),i*.21,sin(pi*u));
    poly(g,dark,[-9,12,-4,-3,0,-10,5,-4,12,12,0,6]);
    stroke(g,-7,-4,8,-4,2,2,p.hue,white);
    stroke(g,-15,13,18,-12,13,4,p.hue,p.light);g.restore();
  }
}
function fork(g,p,t){
  for(var j=0;j<3;j++){
    var u=sat((t-j*.21)*1.8),x=p.tx,y=p.ty;
    if(!u||u===1)continue;
    for(var i=1;i<=7;i++){
      var a=p.tx+(j-1)*i*3+cos(i*5+j*9+Math.floor(9*u))*5,b=y-7*sat(u*15-i+1);
      B.line(g,x,y,a,b,4*(1-u),p.hue,.74);B.line(g,x,y,a,b,1.2,white,1-u);
      if(i%2)stroke(g,a,b,a+(j%2?10:-10),b-6,-4,2*(1-u),p.light,white);
      x=a;y=b;
    }
  }
}
function upheaval(g,p,t){
  for(var i=-3;i<=3;i++){
    var u=sat(t*1.41-Math.abs(i)*.13),h=sin(pi*u)*(25-4*Math.abs(i));
    if(h<.01)continue;
    place(g,p.tx+i*9,p.ty+6+Math.abs(i)*1.4-h*.54,i*.23,1);
    poly(g,dark,[-6,h*.5,-6,-h*.38,1,-h,6,-h*.22,5,h*.51]);
    poly(g,p.hue,[-6,-h*.38,1,-h,1,h*.19]);
    poly(g,p.light,[-6,-h*.38,1,-h,6,-h*.22,1,0]);g.restore();
  }
}
function gauntlet(g,p,t){
  var f=out(t*3),b=ramp((t-.36)*5),q=ramp((t-.63)*3);
  place(g,p.x,p.y,p.a,1);
  for(var s=-1;s<=1;s+=2){
    var x=9+f*10+18*b-17*q,y=s*(11+6*f-11*b);
    stroke(g,-9,s*10,x,y,s*16,9*f,p.hue,p.light);
    place(g,x,y,s*.42*(1-b),f*(1-.46*q));
    poly(g,dark,[-11,-8,5,-8,10,-2,7,9,-9,9,-4,0]);
    for(var j=-2;j<2;j++){
      var d=6-j*j;
      g.fillStyle=p.hue;g.fillRect(-3,j*4,d+4,3.5);
      g.fillStyle=p.light;g.fillRect(d-2,j*4,3,3);
    }
    B.gem(g,p.model,-6,0,6,s*.2,t,p.hue,p.light,1);g.restore();
  }
  g.restore();
}
function fletching(g,p,t){
  for(var j=-2;j<=2;j++){
    var q=target(p,j+2),u=sat((t-.06*Math.abs(j))*1.2),f=ramp(u*1.48),r=sin(pi*u);
    if(!u||u===1)continue;
    var x=p.x+f*(q.x-p.x),y=p.y+f*(q.y-p.y),a=Math.atan2(q.y-p.y,q.x-p.x);
    place(g,x,y,a,1);g.translate(0,j*14*sin(f*pi));g.rotate(j*.53*cos(f*pi));
    stroke(g,-23*r,0,0,0,0,2.5,p.hue,white);
    poly(g,p.light,[5*r,0,-5*r,3,-3*r,0,-5*r,-3]);g.restore();
  }
}
// 물기와 그림자는 칸의 중심에서 흩어졌다 같은 곳으로 가라앉는다.
function fountain(g,p,t){
  var a=p.tiles&&p.tiles.length?p.tiles:[p.from];
  for(var i=0;i<a.length;i+=Math.ceil(a.length/26)){
    var z=a[i],x=z[0]*16+8,y=z[1]*16+8,u=sat(t*1.53-(i%7)*.08);
    if(!u||u===1)continue;
    var h=sin(pi*u)*(9+(i*7)%17),d=sin(i*11+p.v)*h*.43;
    stroke(g,x,y,x+d,y-h,d,2.8,p.hue,p.light);
    oval(g,x+d,y-h,1.53,2.5,p.light);B.spark(g,x-d*.6,y-h*.65,2,white,.86);
  }
}
function surf(g,p,t){
  var d=Math.max(32,p.len),r=out(t*1.42);
  place(g,p.x,p.y,p.a,1);
  for(var j=0;j<5;j++){
    var u=sat(t*1.5-.12*j),x=d*out(u),h=sin(pi*u)*16,y=(j-2)*7;
    if(!u||u===1)continue;
    stroke(g,ramp(u)*d,y,x,y-h,12,9,p.hue,p.light);
    stroke(g,x-9,y-h+13,x+4,y-h+5,-20,5,p.light,white);
    B.spark(g,x+3,y-h,3,white,r);
  }
  g.restore();
}
function pillars(g,p,t){
  for(var i=0;i<7;i++){
    var u=sat(t*1.6-i*.1),x=p.x+(i-3)*10,y=p.y+cos(i)*5,f=sin(u*pi);
    if(!u||u===1)continue;
    var b=y-f*(23+13*(i%3));
    stroke(g,x,y,x,b,0,8*f,p.hue,p.light);B.spark(g,x,b,5*f,white,1);
  }
}
function procession(g,p,t){
  for(var i=-2;i<=2;i++){
    var u=sat(1.48*t-.1*Math.abs(i)),f=out(u*1.6),h=ramp((u-.41)*1.7);
    if(!u||u===1)continue;
    place(g,p.x+i*15*f+(p.tx-p.x)*h,p.y-11*f+(p.ty-p.y)*h,i*.13,f*(1-h));
    poly(g,dark,[-9,11,-4,-1,0,-6,6,1,9,11,0,8]);
    stroke(g,-8,11,0,-5,2,3,p.hue,p.light);
    B.gem(g,p.model,0,-5,8,i*.13,u,p.hue,p.light,1);g.restore();
  }
}
function chains(g,p,t){
  var k=out(t*3),f=ramp((t-.3)*2);
  place(g,p.tx,p.ty,p.a+pi/4+f*pi*.5,1);
  for(var i=0;i<4;i++){
    g.rotate(pi/2);
    for(var j=0;j<6;j++){
      var x=(1-k)*34+4+j*6.5+(1-f)*7,y=sin(j+t*11)*4*(1-f);
      oval(g,x,y,5,2.5,p.hue);oval(g,x,y,4,1.3,dark);
      B.line(g,x-4,y-1,x,y-2,.9,p.light,1);
    }
  }
  B.gem(g,p.model,0,0,9*f,0,f,p.hue,p.light,1);g.restore();
}
function parry(g,p,t){
  place(g,p.x,p.y,p.a+out(t)*pi,1);
  for(var i=0;i<3;i++){
    g.rotate(pi*2/3);var y=-25+sin(pi*t)*13;
    stroke(g,-17,0,18,y,-23,8,p.hue,p.light);
    stroke(g,0,0,18,y,-7,3,p.light,white);
    B.spark(g,18,y,5,white,1-t);
  }
  g.restore();
}
function standards(g,p,t,V){
  var list=p.gifts;
  for(var i=0;i<(list.length||1);i++){
    var m=list[i],v=V.vu[m?m.id:p.caster],u=sat(t*1.38-i*.071);
    if(!v||v.gone||v.u.dead||!u||u===1)continue;
    var y=v.y*16+13,x=v.x*16+1,h=y-29*out(u*2.3),w=16*out(u*2.6-.5),b=sin(14*u)*3;
    B.line(g,x,y,x,h,1,white,1);
    poly(g,p.hue,[x,h,x+w,h+b,x+w*.62,h+5+b,x+w,h+10+b,x,h+10]);
    stroke(g,x,h,x+w,h+b,3,1.6,p.light,white);
    B.gem(g,p.model,x,h,5,0,u,p.hue,p.light,1);
  }
}
var actions={rush,strike,field,flight,channel,buff,avatar,summon,trap,counter};
})(DS);
