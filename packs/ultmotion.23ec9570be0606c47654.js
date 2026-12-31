
(function(D){
'use strict';
var B=D.stellar.brush, sat=B.sat, sin=Math.sin,cos=Math.cos,pi=Math.PI,tau=pi*2;
var M=D.ultMotion={solo:Object.create(null)};

M.compact=function(v){return v.calmN||v.lite||v.lowFx||v.fxK<1;};

M.compactCast=function(v){return M.compact(v)&&!D.direction.finishPreview(v);};

M.beatBoundary=function(t){
  return t==='beat'||t==='ultPulse'||t==='skill'||t==='atk'||t==='zoneTick'||t==='seqEnd';
};

M.beatTimes=function(s){
  var list=[],t=s.tempo;
  for(var i=0;i<s.beats.length;i++)for(var j=0;j<t.pieces[i];j++){
    var part=D.ultPart({tempo:t,at:s.beats,bi:i,sub:j});
    list.push(part?part.at:s.beats[i]);
  }
  return list;
};

M.cancelPose=function(c,a){
  if(c.v&&c.v.cast&&c.v.cast!==a.cast)return;
  if(c.v&&a.cast&&c.v.cast===a.cast)c.v.cast=null;
  if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
};

M.castTarget=function(c){
  var sq=c.V.sim&&c.V.sim.sq;
  if(sq)for(var i=sq.length-1;i>=0;i--){
    var q=sq[i];
    if(q.id===c.qid&&q.tgt)return q.tgt.id;
  }
};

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


M.visibleCaster=function(v,a){
  var w=v.vu[a.id];
  if(!a.cut&&!v.sim.result&&w&&!w.gone&&!w.u.dead&&!w.u.veil)return w;
};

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

function turnOnMiss(v,ev,i){
  var e=ev[i],w=v.vu[e.id],a=this.a,b=a.guard;
  if(w.u._wDg!==b||w.u.dead||b.t<=v.sim.t||a.left<=b.n)return;
  var used=a.left-b.n,miss=1;
  for(var j=i+1;j<ev.length;j++)if(ev[j].t==='miss'&&ev[j].id===e.id)miss++;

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


var fasten={wet:'spray',def:'splinter',slow:'snare',atk:'smudge',mark:'seam',burn:'cinder',poison:'toxin'};
var layers=Object.keys(fasten).map(function(k){return fasten[k];});

layers.push('vow','rally','plate','pace','linkage','prism');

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

    if(guard&&a.beats.length===1&&M.wardEvent(c,w,ev,i,guard))a.party.push(h.id);
  }
};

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

M.claspLoss=function(c,w,events,i,draw){
  var e=events[i],b=w.u.buffs[e.s];
  if(e.p<0&&b&&b.p===e.p&&M.lastBuff(events,i))M.clasp(c,w,'buffs',e.s,draw);
};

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

M.worn=function(v,w,slot){
  slot=slot||'attire';
  var r=w[slot];
  if(!r)return;
  if(r.epoch!==v.wearEpoch||w.gone||w.u.dead||v.sim.result||!r.keep(r.a,w,v,r)){
    w[slot]=null;return;
  }
  if(!w.u.veil)return r;
};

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


(function(D){
'use strict';
var T=D.bronze={},M=D.ultMotion,P=M.pen,stamp=P.stamps(true);
var place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval,out=P.out,ramp=P.ramp,rect=P.rect;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#24152b',night='#253856',red='#ea3434',wine='#8d1832',bronze='#ac511c',gold='#ffbd43',sun='#fff094',white='#fffde4',ice='#a4f3ff';

T.flurry=function(events,i){
  var e=events[i],ids=[],guard,split;
  for(var j=i+1;j<events.length&&ids.length<5;j++){
    var h=events[j];
    if(M.beatBoundary(h.t)||h.t==='wiCon')break;

    if(h.t==='shd'&&h.id!==e.id){guard=h.id;ids.push(h.id);}
    if(h.t==='hit'&&h.by===e.id&&!/^(reflect|poison|burn)$/.test(h.type)){
      if(guard!==h.id)ids.push(h.id);
      else split=h.id;
      guard=null;
    }
    if(h.t==='wiStab'&&h.id===e.id){

      if(h.i===0&&ids.length===1&&split===h.tid)ids.push(h.tid);
      guard=null;
    }
  }
  return Object.assign({},e,{thrusts:ids});
};
T.start=function(c,big){
  var dur=big?c.S.beats[0]+.82:1.04;
  if(!c.calm&&c.v)c.windup=c.v.skp;
  var a=M.bindCast(c,'bronze',null,{big:big,x:c.ux,y:c.uy,s:c.s0,marks:[],cancel:false,fin:false});
  c.fx('bronze',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:dur,a:a});
};
T.tap=function(c,last){
  var a=c.bronze,ids=a.big?c.ids:c.e.thrusts||c.ids,n=a.marks.length;
  if(!ids||!ids.length||a.cancel)return;
  for(var i=0;i<ids.length;i++){
    var id=ids[i],v=c.V.vu[id];
    if(!v||v.gone||v.u.veil||v.u.side===c.u.side)continue;
    var x=v.x,y=v.y;
    a.marks.push({id:id,x:(x-a.x)*16,y:(y-a.y)*16-2,at:c.V.gclk});
  }
  if(a.marks.length===n)return;
  a.fin=last;
  if(!last||ids.length>1)c.sfx('slash');
  if(!last){c.light(x,y,18,gold,.36,.09);return;}
  c.boom('crit').light(x,y,a.big?44:36,sun,.74,.27);
  if(!c.calm)c.shake(a.big?.39:.29).stop(a.big?.08:.065);
};
T.cancel=function(c){
  c.bronze.cancel=true;
  M.cancelCast(c);
};

function shield(g){
  oval(g,-2,0,14,15,ink);oval(g,0,0,14,15,ink);
  oval(g,0,0,12.9,13.8,gold);oval(g,0,0,11.5,12.4,bronze);
  oval(g,0,0,10.6,11.2,night);
  for(var i=0;i<8;i++){
    var a=i*pi/4;
    oval(g,cos(a)*12,sin(a)*12.9,.8,.8,sun);
    place(g,0,0,a,1);
    poly(g,i%2?gold:sun,[1,-2,9.7,0,1,2]);g.restore();
  }
  oval(g,0,0,5,5,ink);oval(g,0,0,4,4,bronze);oval(g,-.8,-1,3,3,gold);
  oval(g,-1,-2,1.6,1.3,white);
}

function hoof(g,c){
  poly(g,ink,[-3,-1,2,-1,4,7,-1,13,-4,12,0,6]);
  poly(g,c,[-2,-1,1,-1,3,7,-1,12,-2,11,1,6]);
  poly(g,gold,[-3,10,0,11,-2,14,-5,13]);
}
function horse(g,s,wave){
  poly(g,wine,[-4,-10,-12,-9,-21,-5,-15,-5,-23,3+wave*3,-11,0,-18,9,-1,3]);
  poly(g,red,[-4,-10,-15,-9,-21,-6+wave*3,-10,-7,-18,0,-6,-3]);
  for(var j=1;j>=0;j--){
    var d=(j?-1:1)*wave;
    place(g,0,6,-.7-.65*d,.9);
    var c=s<0?(j?ice:white):(j?'#576e91':night);
    stamp(g,c,-6,-2,11,17,hoof,c);g.restore();
  }
  stamp(g,s<0?'pale':'dark',-15,-17,31,30,steed,s);
  stroke(g,9,2,-19,9+wave*3,7,2,red,gold);
}
function steed(g,s){
  var pale=s<0,c=pale?white:night,h=pale?ice:'#576e91';
  poly(g,ink,[-14,10,-11,-1,-5,-10,-6,-16,0,-12,5,-12,8,-7,15,1,12,5,8,5,2,1,3,8,-4,12]);
  poly(g,c,[-13,9,-10,-1,-4,-9,-5,-14,0,-11,4,-11,7,-6,14,1,12,4,9,4,1,-1,2,7,-4,10]);
  poly(g,h,[-13,9,-7,1,-3,-4,-3,5,1,7,-4,10]);
  poly(g,gold,[-10,0,-4,4,2,3,2,6,-5,7,-11,3]);
  poly(g,red,[-4,-8,5,-10,6,-8,0,-7,9,1,11,-2,13,0,9,4]);
  poly(g,ink,[0,-7,5,-6,3,-4]);oval(g,3,-5,1,1,pale?bronze:ice);
  oval(g,12,1,.9,.7,ink);oval(g,-4,5,1.6,1.6,sun);
}

function helm(g){
  poly(g,ink,[-20,6,-20,-7,-17,-15,-10,-21,-3,-23,6,-23,13,-20,10,-9,0,-8,-8,-5,-13,1,-13,-5]);
  poly(g,wine,[-18,2,-18,-8,-14,-16,-6,-21,5,-22,11,-19,9,-10,-3,-10,-11,-5,-11,-10]);
  poly(g,red,[-18,-3,-15,-13,-8,-19,-2,-21,5,-21,11,-19,10,-14,0,-15,-8,-13,-14,-8,-12,-13]);
  poly(g,'#ff8150',[-14,-13,-7,-20,-1,-22,6,-22,11,-19,0,-20,-2,-16,-2,-20,-7,-18,-6,-14,-9,-17]);
  poly(g,sun,[-13,-11,-8,-17,-2,-20,5,-20,10,-18,9,-16,5,-18,-1,-18,-7,-16]);
  poly(g,ink,[-13,5,-11,-6,-7,-11,1,-13,9,-11,12,2,9,1,9,12,1,9,-4,5]);
  poly(g,bronze,[-11,4,-9,-6,-6,-10,1,-12,8,-10,10,0,7,-1,7,10,1,7,-4,3]);
  poly(g,gold,[-9,2,-8,-5,-4,-10,0,-11,7,-10,9,-2,3,-3,4,7,0,5,-3,-1]);
  poly(g,sun,[-5,-6,0,-11,7,-10,9,-4,6,-6,5,-9,2,-6]);
  poly(g,ink,[-3,-4,9,-2,11,5,8,5,7,0,4,2,6,9,0,1,1,-2]);
  poly(g,white,[2,-1,7,0,3,1]);
  rect(g,-7,-4,2,2,sun);rect(g,2,-10,4,2,white);
}

function armour(g){
  poly(g,ink,[-10,-11,3,-13,11,-9,10,-1,6,5,12,13,-16,11,-9,0]);
  poly(g,bronze,[-8,-9,4,-12,9,-8,7,1,-7,3]);
  poly(g,gold,[-5,-9,4,-11,9,-7,8,-4,4,-2,5,1,-3,1,1,-3]);
  poly(g,sun,[3,-10,8,-8,9,-5,5,-6]);
  poly(g,red,[-7,3,5,3,10,11,2,11,0,7,-1,11,-9,10,-7,6,-12,9]);
  rect(g,-7,2,14,2,ink);rect(g,1,2,4,2,sun);
}
function greave(g){
  poly(g,ink,[-4,0,5,0,2,12,7,15,7,17,-3,17]);
  poly(g,bronze,[-3,0,3,0,1,13,6,16,-2,16]);
  poly(g,gold,[-3,3,3,2,0,13,-2,11]);rect(g,-2,3,4,2,sun);
}
function warrior(g,lunge,flap){
  var x=-3+7*lunge;
  oval(g,0,26,27,3,'#19132880');
  for(var s=-1;s<=1;s+=2){
    place(g,s*7,9,-s*(.18+.25*lunge),1.08);
    stamp(g,'leg',-5,-1,13,19,greave);g.restore();
  }
  place(g,x,0,-.06+.23*lunge,1);
  var h=8-18*lunge+flap;
  poly(g,wine,[1,-10,-16,-14,-47,h-8,-37,h-6,-55,h+10,-27,h+4,-33,h+14,-5,9]);
  stroke(g,2,-9,-53,h+3,12,19,red,'#ff6242');
  stroke(g,-3,-6,-47,h+8,6,3,gold,sun);
  stamp(g,'body',-17,-14,30,28,armour);
  place(g,2,-20,-.08+.12*lunge,1.13);
  stamp(g,'helm',-21,-24,35,37,helm);g.restore();
  place(g,-11,-1,-.4+.6*lunge,1.07);g.scale(.61+.31*lunge,1);
  stamp(g,'shield',-17,-16,32,32,shield);
  g.restore();g.restore();
}

function point(g,big){
  poly(g,ink,[-22,0,-14,-4,-16,-8,-4,-7,19,0,-4,7,-16,8,-14,4]);
  poly(g,big?ice:gold,[-20,0,-12,-4,-14,-7,-4,-6,16,0,-4,6,-14,7,-12,4]);
  poly(g,white,[-18,0,-11,-4,-14,-7,-4,-6,16,0]);
  poly(g,big?night:bronze,[-17,0,11,0,-5,4,-12,5]);
  poly(g,gold,[-19,0,-8,-2,13,0,-8,2]);
  poly(g,wine,[-21,-2,-18,-1,-21,6,-33,12,-31,8,-41,10,-27,3]);
  stroke(g,-18,-1,-39,8,3,5,red,gold);
  rect(g,-22,-3,4,6,bronze);rect(g,-21,-3,2,4,sun);
}
function burst(g){
  for(var i=0;i<8;i++){
    place(g,0,0,i*pi/4+.19,i%2?.58:1);
    poly(g,red,[2,0,9,-4,29,0,10,4]);
    poly(g,sun,[0,-4,30,0,0,4]);
    poly(g,white,[0,-6,17,0,0,6]);g.restore();
  }
}

function spear(g,a,m,i,age,calm,small,x,y){
  var big=a.big,main=a.fin&&i===a.marks.length-1;
  var q=calm?.87:out(age/(main?.22:big?.084:.17)),back=ramp((age-(main?(big?.28:.41):big?.04:.18))/(main?.35:big?.15:.22));
  if(back>=1)return;
  var j=i%2?1:-1;
  var r=Math.atan2(m.y-y,m.x-x)+(big||main?0:j*(i<2?.74:.37));
  var len=Math.hypot(m.x-x,m.y-y),reach=(main?big?67:50:big?19:i<2?28:37)*q;
  var w=main?big?1.5:1.2:.63,tail=-len+(main?-10:q*17);
  place(g,m.x,m.y,r,1);g.globalAlpha*=1-back;
  if(!small)stroke(g,tail-7,0,reach+26*w,0,0,14*w,big?red:bronze,sun);
  rect(g,tail,-3*w,reach-tail,6*w,ink);
  rect(g,tail+1,-2*w,reach-tail,4*w,main?gold:bronze);
  rect(g,tail+1,-2*w,reach-tail,1.6*w,white);
  place(g,reach,0,0,w);
  stamp(g,main&&big?'silver':'gold',-42,-9,62,22,point,main&&big);g.restore();
  if(main){
    place(g,-len,0,0,1);
    poly(g,ink,[-10,-4,3,-5,6,-2,5,5,-12,6]);
    poly(g,bronze,[-10,-3,3,-4,5,0,3,4,-11,5]);
    for(var k=-4;k<=2;k+=3){
      rect(g,k,-3,2,7,gold);rect(g,k,-3,2,3,sun);
    }
    g.restore();
  }
  if(!calm&&(main||big)&&age<(main?.24:.12)){
    var z=age/(main?.24:.12);
    place(g,0,0,.17*q,(main?big?1.45:1:.47)*(.66+.62*q));g.globalAlpha*=1-z*z;
    stamp(g,'burst',-32,-32,64,64,burst);g.restore();
  }
  g.restore();
}
D.skfx.kind('bronze',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a,n=a.marks.length;if(!M.visibleCaster(v,a)||!a.big&&!n)return;
  var calm=v.calmN,small=M.compactCast(v),t=v.gclk-a.at,d=n?v.gclk-a.marks[n-1].at:0;
  var end=a.fin?ramp((d-(a.big?.39:.62))/.38):0,k=calm?1:out(t/.13);
  var pulse=n?1-ramp(d/.14):0;
  var push=calm?.72:a.fin?out(d/.14)-ramp((d-(a.big?.32:.43))/.32):k*.1+.28*pulse;

  var room=a.s>0?x-v.cam.x:v.cam.x+v.W/v.k-x;
  var anchor=Math.max(-40,Math.min(0,31-room))+5*push;
  place(g,x,y,0,1);
  try{
    g.globalAlpha*=1-end;
    if(a.big){
      for(var s=-1;s<=1;s+=2){
        var rush=calm?0:a.fin?push:n&&(n%2?-1:1)===s?1-ramp(d/.2):0;

        var hx=calm?29:-10+25*k+3*n+13*rush+34*end,hy=s*(29+3*push)-3+(calm?0:sin(t*22+s)*2);
        if(!small)stroke(g,-20*a.s,hy+s*4,a.s*hx,hy,7*s,10,red,gold);
        place(g,a.s*hx,hy,-.28*a.s*rush,.77+.31*k);
        g.scale(a.s,1);horse(g,s,calm?s:sin(t*21+2*s));g.restore();
      }
    }
    var sides=a.fin?n-1:n;
    for(var i=0;i<sides;i++){
      var m=a.marks[i];
      spear(g,a,m,i,v.gclk-m.at,calm,small,a.s*(a.big?-6:anchor+13),a.big?(i%2?28:-28):-4);
    }
    place(g,anchor*a.s,0,0,.94+.11*k);
    g.scale(a.s,1);warrior(g,push,calm?0:4*sin(17*t));g.restore();
    if(a.fin)spear(g,a,a.marks[n-1],n-1,d,calm,small,(anchor+10+8*push)*a.s,-5);
  }finally{g.restore();}
}});

function leaf(g){
  stroke(g,0,5,0,-6,-1,2.6,bronze,gold);
  stroke(g,0,1,6,-9,2,5,gold,sun);
  stroke(g,0,0,-4,-6,-2,3,bronze,gold);
}
function wreath(g,p,t,v){
  var a=p.bronze;if(!a||!a.fin||!M.visibleCaster(v,a))return;
  var m=a.marks[a.marks.length-1],r=16+11*out(t*2),drop=ramp((t-.6)/.4);
  place(g,a.x*16+8+m.x,a.y*16+8+m.y,0,1);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    for(var i=0;i<8;i++){
      var q=out(t*3-i*.17);if(!q)continue;
      var b=i*.38+.13,x=sin(b)*r,y=cos(b)*r;
      place(g,x+drop*(6+i),y+drop*(14-i),-b+drop,q);
      stamp(g,'leaf',-6,-10,14,16,leaf);g.restore();
    }
    g.restore();
  }
  g.restore();
}
M.solo.achilles={floor:0,delay:.08,span:.91,draw:wreath,scene:function(g,p){
  if(!p.bronze||p.bronze.cut||p.landed)return;
  for(var s=-1;s<=1;s+=2)
    stroke(g,p.x-6,p.y+6,p.x+s*(18+p.pulse*10),p.y+9,7,3,bronze,gold);
}};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var stamp=P.stamps(true),ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#241438',wine='#86183c',rose='#e43353',sea='#124277',jade='#11b7af',ice='#91fff3';
var gold='#ffc749',brass='#b05a16',white='#fffad8',violet='#8d62e4';
function star(g,x,y,r,c){
  place(g,x,y,0,r);poly(g,c,[0,-1,.22,-.22,.83,0,.22,.22,0,1,-.22,.22,-.83,0,-.22,-.22]);g.restore();
}
function lamp(g,big){
  g.beginPath();g.moveTo(-7,1);g.bezierCurveTo(-24,-10,-18,8,-9,2);
  g.strokeStyle=ink;g.lineWidth=4;g.stroke();g.strokeStyle=gold;g.lineWidth=1.9;g.stroke();
  poly(g,ink,[-9,-3,-5,-7,3,-7,8,-3,12,-4,20,-9,23,-8,16,1,7,5,4,6,9,9,-10,9,-6,6,-12,2,-13,-3]);
  poly(g,brass,[-11,-2,8,-2,14,-4,21,-8,15,0,5,5,1,6,6,8,-7,8,-3,6,-10,3]);
  poly(g,gold,[-11,-2,8,-2,14,-4,21,-8,14,-1,4,3,-4,3,-10,1]);
  poly(g,gold,[-8,-3,-4,-6,3,-6,6,-3]);oval(g,-1,-7,1.7,1.7,gold);
  poly(g,white,[-10,-2,10,-2,1,0,-8,-.5]);oval(g,-1,0,3,3,brass);
  poly(g,big?jade:rose,[-3,0,-1,-2,1,0,-1,2]);star(g,-2,-1,1.3,white);
}

function knot(g,big){
  poly(g,gold,[-10,0,-5,-2,0,-6,5,-2,10,0,5,2,0,6,-5,2]);
  poly(g,big?sea:wine,[-7,0,0,-4,7,0,0,4]);
  star(g,0,0,3.6,white);
}
function tassels(g){
  for(var i=-2;i<=2;i++){
    var y=i*4,x=8-Math.abs(i);
    stroke(g,0,y,x,y+2,1,2,brass,gold);
    oval(g,x,y+2,1.3,1.3,brass);oval(g,x,y+1.6,.95,.95,white);
  }
}

function carpet(g,a,t,small,calm){
  var n=a.n,big=a.big,d=t-a.last,L=a.len;
  var u=calm||a.fin?1:ramp(d/a.span),v=calm?0:a.fin?ramp((d-.06)/.5):0;
  var h=calm?0:sin(pi*u),tip=(n===1?1-u:u)*L;
  var start=-8+v*(L-2),end=n?L+3:8+L*u-5*u;
  var w=big?12:10,turn=n===1?1-.88*h:1,back=cos(a.angle)<-.5?-1:1;
  if(v>=1)return;
  function wave(x){
    if(calm)return 0;
    var k=(x-tip)/17;
    return back*((4+3*v)*sin((x-tip)*.105-1.4+v*3)-h*(n===2?32:n===1?22:12)/(1+k*k)-v*24);
  }
  function cloth(b,c){
    g.beginPath();
    for(var i=0;i<=36;i++){
      var s=i>18?1:-1,x=start+(end-start)*(1-Math.abs(i-18)/18),y=s*b;
      g.lineTo(x+y*.42,wave(x)+y*turn);
    }
    g.closePath();g.fillStyle=c;g.fill();
  }
  place(g,-a.dy*8,9*(1-Math.abs(a.dy)),a.angle,1);
  g.globalAlpha*=1-v;
  cloth(w+1.5,ink);cloth(w,gold);cloth(w-1,big?sea:wine);
  cloth(w-3,white);cloth(w-4,big?jade:rose);
  for(var x=start+11;x<end-7;x+=20){
    place(g,x,wave(x),0,1);g.transform(1,(wave(x+5)-wave(x-5))*.1,.42,turn,0,0);
    stamp(g,'k'+big,-11,-7,22,14,knot,big);g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    x=s>0?end:start;
    place(g,x,wave(x),0,1);g.transform(s,calm?0:sin(t*18+s)*.52,.42,turn*w/10,0,0);
    stamp(g,'tassels',-1,-9,12,22,tassels);g.restore();
  }
  if(!calm&&!a.fin){
    var y=wave(tip),dir=n===1?-1:1;
    stroke(g,tip-dir*40*u,y+back*9,tip+dir*6,y,back*11,5,gold,white);
    star(g,tip,y,small?6:10,white);
  }
  g.restore();
}
var colors={hp:jade,atk:gold,hit:rose};

function spark(g,k){
  stroke(g,-4,10,0,0,6,4,colors[k],white);
  star(g,0,0,5,colors[k]);star(g,0,0,3,white);star(g,-5,6,2,gold);
}
function gifts(g,a,v,d){
  for(var i=0;i<a.gifts.length;i++){
    var r=a.gifts[i],w=v.vu[r.id],k=r.k,u=ramp((d-.07-r.i*.19)/.65);
    if(!u||u>=1||!w||w.gone||w.u.veil||w.u.dead||(r.buff&&w.rally!==r.buff))continue;
    var b=v.calmN?0:u,s=k==='atk'?-1:1;
    place(g,w.x*16+8+s*(7+3*sin(pi*b)),w.y*16+8-10*b,0,v.calmN?.65:sin(pi*u));
    g.scale(s,1);
    stamp(g,'wish'+k,-8,-6,15,18,spark,k);g.restore();
  }
}

function spirit(g){
  for(var j=-1;j<=1;j+=2){
    place(g,0,0,0,1);g.scale(j,1);
    poly(g,ink,[0,-13,12,-10,21,-17,19,-5,15,3,9,9,0,15]);
    poly(g,sea,[0,-12,12,-9,19,-14,18,-4,10,6,0,13]);
    poly(g,jade,[0,12,8,4,14,2,12,7,7,9]);
    poly(g,ice,[0,12,8,8,13,4,10,9]);
    poly(g,ink,[0,-6,14,-8,10,2,4,6,0,8]);
    poly(g,gold,[0,-2,7,-7,15,-8,20,-15,17,-5,8,-3,3,0]);
    poly(g,white,[2,1,12,-3,8,2,4,3]);
    oval(g,6,1,.85,1.9,brass);
    poly(g,gold,[0,-8,6,-13,9,-17,9,-11,6,-7,0,-4]);
    oval(g,15,6,2,2,gold);star(g,15,9,3,white);g.restore();
  }
  poly(g,brass,[0,-18,5,-11,0,-4,-5,-11]);
  poly(g,rose,[0,-17,4,-11,0,-6,-4,-11]);star(g,-1,-12,3,white);
}
function plume(g){
  poly(g,ink,[0,5,7,-3,23,-6,36,-12,32,-3,24,3,32,1,26,8,15,10,6,8]);
  stroke(g,0,6,34,-10,6,16,sea,jade);
  stroke(g,5,5,30,3,7,9,violet,ice);
  stroke(g,7,5,34,-10,6,6,jade,white);
  star(g,26,-5,3,gold);
}
function sky(a,v,x,y){
  var l=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0,W=v.W/v.k,H=v.H/v.k;
  var z=Math.min(W/125,H/130,a.big?1.25:1.13),px=x+a.mx,py=y+a.my;
  if(Math.abs(a.dy)>.7)px+=px-l<W*.5?53:-53;
  px=Math.max(l+56*z,Math.min(l+W-56*z,px));
  var below=H>185&&py-top<H-115;
  return {x:px,y:below?py+74:Math.max(top+23*z,py-51*z-9),z:z,
    lamp:below?py+116:Math.min(top+H-15,py+33)};
}
function wishes(g,a,d,small,calm,q){
  var z=calm?1:out(d/.17),b=calm?0:sin(d*8),k=calm?1:out((d-.06)/.34);
  var up=calm?0:ramp((d-(a.big?.89:.68))/.34);
  place(g,q.x,q.lamp,0,1);
  var height=(q.y-q.lamp)*(q.y<q.lamp-50?.87+.13*k:k)*(1-up*.22),sw=4*b;
  if(!small&&k){
    var bend=q.y>q.lamp-50?16:73;
    stroke(g,2,-9,sw,height,bend*k,20*k,sea,violet);
    stroke(g,2,-9,sw,height,(bend+7)*k,9*k,jade,ice);
  }
  place(g,sw,height,0,q.z*k*(1-up));
  for(var s=-1;s<=1;s+=2){
    place(g,s*9,0,s*(.84*(1-k)-.11*b),1);
    g.scale(s*(.35+.65*k),1);
    stamp(g,'wing',-1,-13,39,25,plume);g.restore();
  }
  stamp(g,'spirit',-22,-19,44,36,spirit);g.restore();
  place(g,-22,0,calm?0:-.22*(1-z),z*1.2);
  if(!small)oval(g,-1,10,15,2,ink);
  stamp(g,'lamp'+a.big,-20,-11,45,22,lamp,a.big);g.restore();
  g.restore();
}
function burst(g,big){
  for(var i=0;i<4;i++){
    place(g,0,0,i<2?(i?-.68:.68):0,[1,1,1.33,1][i]);
    g.scale(i<2?.84:2.2,1);star(g,0,0,15,[big?jade:rose,gold,gold,white][i]);g.restore();
  }
}
X.kind('lampWish',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var t=v.gclk-a.at,d=t-a.last,calm=v.calmN,small=M.compactCast(v);
  g.save();
  try{
    g.translate(x,y);
    if(!a.fin||d<.56)carpet(g,a,t,small,calm);
    if(a.n&&d<.30){
      var u=ramp(d/.30);
      for(var i=0;i<a.hits.length;i++){
        var hit=a.hits[i],r=calm?.43:a.fin&&i===a.focus?(a.big?1.95:1.57):.61;
        place(g,hit[0],hit[1],a.n%2?.12:-.12,calm?r:r*(.55+.53*sin(pi*u)));
        g.globalAlpha*=1-u*u;
        stamp(g,'pop'+a.big,-38,-21,76,42,burst,a.big);g.restore();
      }
    }
    if(!a.fin||!a.ks.length)return;
    g.translate(-x,-y);g.globalAlpha*=1-ramp((d-(a.big?.93:.72))/.30);
    wishes(g,a,d,small,calm,sky(a,v,x,y));
    gifts(g,a,v,d);
  }finally{g.restore();}
}});

D.lampWishes=function(v,e){
  var c=v.skLast&&v.skLast[e.id],a=c&&c.lamp;
  if(a&&a.fin&&!a.cancel&&!a.ks.length&&e.ks)a.ks=e.ks.slice(0,a.big?2:1);
};

function cuff(g,a,w,v,front,spn,pose){
  var atk=!v.calmN&&pose==='atk';
  place(g,atk?5:3,-4,atk?-.7:.84,atk?.59:.36);
  stamp(g,'tassels',-1,-9,12,22,tassels);g.restore();
}
function read(c,es,i){
  if(!es[i].last)return;
  var start=i;
  while(++i<es.length&&!M.beatBoundary(es[i].t)){
    var e=es[i];
    if(e.t==='wiWish'&&e.id===c.u.id){
      var order=-1;
      for(var j=start+1;j<i;j++){
        var h=es[j];
        if(h.t==='say'&&h.id===c.u.id&&!h.sk){order++;continue;}
        var k=e.ks[order],buff=null;
        if(k==='atk'&&h.t==='buff'&&h.s==='atk')buff=M.bestow(c,es,j,'atk',cuff);
        if(buff||k==='hp'&&h.t==='heal'&&h.v>0&&!h.drain||k==='hit'&&h.t==='hit'&&h.v>0&&h.by===c.u.id)
          c.lamp.gifts.push({id:h.id,i:order,k:k,buff:buff});
      }
      return;
    }
  }
}
function strike(c,last){
  var a=c.lamp,near=Infinity;
  a.n++;a.last=c.V.gclk-a.at;a.fin=last;a.hits=[];
  c.hits(function(x,y,i,u){
    if(u.veil)return;
    var d=Math.hypot(x-c.cx,y-c.cy);
    if(d<near){near=d;a.focus=a.hits.length;}
    a.hits.push([(x-a.x)*16,(y-a.y)*16]);
  },6);
  if(!last){c.sfx('swoosh');return;}
  c.boom('holy').light(c.cx,c.cy,30,gold,.48,.31);
  if(!c.calm&&a.hits.length)c.shake(a.big?.4:.24).stop(a.big?.065:.045);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('aladdin',big),{tier:big?5:4,guest:'aladdin',own:1,
    motion:big?'양탄자가 세 번 날고 두 소원이 빛난다':'양탄자를 펴고 소원 하나 밝히기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var s=c.S,span=s.beats[0]/s.tempo.count,from=c.e.from||[c.ux,c.uy],len=0;
      c.tiles.forEach(function(tile){len=Math.max(len,Math.hypot(tile[0]-from[0],tile[1]-from[1])*16);});
      c.dim(big?.89:.47).castPose(gold).sfx('swoosh');
      var a=M.bindCast(c,'lamp',read,{last:0,n:0,big:big,fin:false,cancel:false,ks:[],hits:[],gifts:[],span:span,
        x:from[0],y:from[1],mx:(c.cx-from[0])*16,my:(c.cy-from[1])*16,dy:c.dy,len:len||16,angle:c.ang});
      c.fx('lampWish',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,a:a,dur:s.beats[0]+1.32});
    },
    pulse:function(c){strike(c,false);},beat:function(c,i,last){strike(c,last);},
    cancel:function(c){
      c.lamp.cancel=true;
      M.cancelCast(c);
    }
  });
});

function tower(g){
  poly(g,ink,[-6,0,-6,-10,-8,-12,-5,-18,0,-22,5,-18,8,-12,6,-10,6,0]);
  poly(g,jade,[-7,-12,-4,-18,0,-21,4,-18,7,-12]);
  poly(g,sea,[0,-21,4,-18,7,-12,2,-12]);
  P.rect(g,-7,-12,14,2,gold);
  for(var j=-1;j<=1;j++)oval(g,j*3.5,-5,1,2.2,gold);
  star(g,0,-22,3,white);
}
M.solo.aladdin={floor:1,delay:.1,span:1.02,
  scene:function(g,p){
    if(!p.landed&&!(p.lamp&&p.lamp.cancel))star(g,p.x-8*cos(p.a),p.y+4,4+p.h*3,gold);
  },
  draw:function(g,p,t,v){
    var a=p.lamp;if(!a||a.cancel||v.sim.result||!a.ks.length)return;
    var q=sky(a,v,a.x*16+8,a.y*16+8);
    place(g,q.x,q.y,0,q.z);
    for(var i=-1;i<=1;i+=2){
      for(var j=0;j<2;j++){
        var h=out((t-j*.13)/.31)*(1-ramp((t-.7)/.3));
        place(g,i*(31+14*j),8-h*5,0,h*(j?.69:1.04));
        stamp(g,'tower',-9,-26,18,27,tower);g.restore();
      }
    }
    g.restore();
  }
};
})(DS);


(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#20172b',wood='#65313a',plank='#cc7141',amber='#ffb55a',gold='#ffdb76',paper='#fff8d5';
var wine='#961334',red='#f93135',deep='#152859',blue='#25689e',jade='#1ba99f',mist='#89fff0';

var handled=new WeakSet();

function read(c,events,i){
  var a=c.bridgeCry,e,w,duration=0;
  if(!a.fin)return;
  if(!a.big&&events[i].from){a.x=events[i].from[0];a.y=events[i].from[1];}
  while(++i<events.length){
    e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t!=='wiHold'||e.by!==c.u.id)continue;
    handled.add(e);
    if(a.hits.indexOf(e.id)<0)continue;
    w=c.V.vu[e.id];
    if(!w||w.gone||w.u.dead||!(w.u._wHoldT>c.V.sim.t))continue;

    var j=i+1;
    for(;j<events.length;j++)if(events[j].t==='wiHold'&&events[j].id===e.id)break;
    if(j<events.length)continue;
    a.holds.push({id:e.id,dur:e.dur,until:w.u._wHoldT});
    duration=Math.max(duration,e.dur);
  }
  if(duration)c.fx('bridgepin',{holds:a.holds,mark:a.mark,dur:duration+c.V.gdt+.03});
}
D.bridgeCry={
  handled:function(e){return handled.has(e);},
  start:function(c,big){

    var z=c.e.from||[c.ux,c.uy],t=c.V.gclk,a=c.bridgeCry={x:z[0],y:z[1],big:big,
      id:c.u.id,side:c.u.face<0?-1:1,at:t,mark:t,wait:c.S.beats[0],fin:false,cancel:false,n:0,hits:[],holds:[]};
    c.readBeat=read;
    c.dim(.66).castPose(amber);
    a.cast=c.v&&c.v.cast;
    c.fx('bridgecry',{x:a.x,y:a.y,a:a,dur:a.wait+1.09});
  },
  strike:function(c,last){
    var a=c.bridgeCry;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.hits.length=0;
    c.hits(function(x,y,i,w){if(!w.veil)a.hits.push(w.id);},13);
    if(!a.hits.length)return;
    var echo=a.big&&last;
    c.boom(echo?'quakeHit':'shout').shake(echo?.33:last?.23:.14);
    if(!c.calm)c.light(a.x,a.y,34,echo?mist:amber,.4,.23);
    if(last)c.stop(echo?.052:.039);
  },
  cancel:function(c){
    var a=c.bridgeCry;a.cancel=true;
    M.cancelPose(c,a);
  }
};
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}

var sunset,skin;
function plate(w,h){
  var cv=document.createElement('canvas');
  cv.width=w*2;cv.height=h*2;
  var g=cv.getContext('2d');g.scale(2,2);return g;
}
function horizon(){
  var g=plate(98,72);g.translate(49,68);
  for(var i=-36;i<=26;i+=2){
    var r=Math.round(Math.sqrt(37*37-i*i)),y=i-27;
    if(i>9&&i%6===0)continue;
    rect(g,-r,y,r*2,2,i<-29?'#ff5b39':i<-20?'#ff7d3e':i<-9?'#ff9e4b':i<2?amber:gold);
  }
  rect(g,-46,-29,24,1,amber);rect(g,-43,-26,17,1,gold);rect(g,19,-39,23,1,red);

  poly(g,ink,[-24,-22,-10,-26,10,-26,18,-26,23,-32,28,-43,34,-46,39,-45,45,-40,44,-36,40,-36,36,-39,32,-29,29,-18,18,-14,-14,-14,-24,-16,-28,-20]);
  g.lineWidth=1.3;g.strokeStyle=amber;g.stroke();
  poly(g,ink,[21,-35,27,-43,27,-49,32,-44,34,-51,37,-44,33,-39]);
  poly(g,ink,[-23,-22,-33,-21,-44,-12,-35,-15,-44,-6,-30,-12,-23,-20]);
  for(i=0;i<4;i++){
    var x=i<2?-21+10*i:14+(i-2)*10,b=i%2?2:-3;
    poly(g,ink,[x-3,-18,x+3,-18,x+b+2,-8,x+b*2+4,0,x+b*2-2,0,x+b-3,-8]);
  }
  rect(g,-32,-1,63,2,ink);rect(g,35,-43,2,2,red);
  poly(g,red,[-15,-26,8,-25,6,-19,-5,-16,-15,-21]);
  poly(g,gold,[-14,-23,-4,-19,6,-22,-4,-17]);

  poly(g,ink,[-8,-25,-6,-34,-11,-40,-8,-45,-4,-46,-4,-50,2,-50,3,-46,8,-44,10,-39,6,-33,7,-26]);
  poly(g,ink,[-5,-48,-10,-50,-6,-52,-7,-57,-12,-62,-4,-59,-2,-65,0,-59,4,-57,5,-54,9,-53,5,-52,7,-48,2,-46,-1,-49]);
  poly(g,wine,[-4,-57,-16,-60,-23,-55,-14,-57,-18,-52,-5,-55]);
  poly(g,gold,[-8,-56,6,-56,7,-55,-8,-54]);
  rect(g,1,-54,3,2,'#ff713f');rect(g,4,-52,4,1,paper);
  poly(g,amber,[-10,-42,-6,-45,4,-45,-3,-43,-6,-40]);
  poly(g,ink,[3,-39,8,-42,13,-37,19,-36,19,-32,10,-32,6,-35]);
  rect(g,16,-37,2,5,red);
  return g.canvas;
}
function dusk(g,a,d,t,calm){
  var echo=a.big&&a.fin,k=calm?1:out((t+.04)/.16),q=!a.n||calm?0:out(d/.14)*(1-ramp((d-.21)/.38));
  var u=echo?(calm?1:out(d/.17)):0;
  g.save();g.scale(a.side,1);
  g.translate(-45,-4);g.globalAlpha*=k;
  var z=(a.big?.88:.83)+.07*u;
  g.scale(z,z);
  g.drawImage(sunset||(sunset=horizon()),-49,-68,98,72);
  place(g,3+q*7,-31,-.18+.13*q+.3*u,1);
  rect(g,-39,-2,106,4,ink);rect(g,-39,-2,102,1,gold);
  rect(g,57,-3,6,6,amber);rect(g,59,-3,2,6,ink);
  poly(g,ink,[62,-2,70,-6,80,-2,89,-5,108,0,89,1,81,5,71,2,62,4]);
  g.lineWidth=1.1;g.strokeStyle=gold;g.stroke();
  poly(g,paper,[64,-1,70,-5,80,-1,89,-4,103,0,89,-2,80,2,70,-2]);
  poly(g,red,[57,1,50,11,32-9*q,12+6*q,43,7,29,7,45,4]);
  g.restore();g.restore();
}

function drumSkin(){
  var g=plate(26,30);g.translate(13,15);
  oval(g,0,0,12,14,ink);oval(g,0,0,11,13,gold);
  oval(g,0,0,10,12,wine);oval(g,0,0,8,9.6,paper);
  for(var i=0;i<12;i++)rect(g,9*cos(i*pi/6)-.6,11*sin(i*pi/6)-.6,1.2,1.2,gold);
  poly(g,red,[-5,0,0,-6,5,0,0,6]);rect(g,-1,-1,2,2,gold);
  return g.canvas;
}
function drum(g,x,y,k,s,q,small){
  place(g,x,y,0,k);g.scale(s,1);
  poly(g,ink,[-12,18,-4,5,4,5,12,18,6,18,0,12,-6,18]);
  if(!small)poly(g,red,[4,-8,22+q*6,-17-7*q,15,-7,23+q*5,-6-5*q,7,3]);
  oval(g,2,0,13,14,ink);oval(g,3,0,11,12,red);
  g.translate(-2+q*3,0);g.scale(1-q*.16,1+.06*q);
  g.drawImage(skin||(skin=drumSkin()),-13,-15,26,30);
  g.restore();
}

function span(g,s,r,fall,bend,small){
  g.save();g.scale(s,1);g.translate(r,0);
  g.rotate(-fall*.46);
  poly(g,ink,[0,4,-r,0,-r,-10,0,-4]);
  for(var i=0;i<6;i++){
    var x=-r*(i+1)/6,y=2-i*.7-bend*sin(i*pi/6);
    rect(g,x+.4,y-8,r/6-1,7,i%2?plank:wood);
    rect(g,x+.4,y-8,r/6-1,1.4,amber);
    if(!small)rect(g,x+1,y-5,2,1,ink);
  }
  for(i=0;i<=2;i++){
    x=-i*r/3-1;y=-i*1.5;
    rect(g,x-2,y-14,4,19,ink);rect(g,x-1,y-12,1.4,15,plank);
    rect(g,x-2,y-13,4,2,gold);
  }
  g.beginPath();g.moveTo(0,-11);
  g.quadraticCurveTo(-r*.46,-6,-r*.68,-14);
  g.quadraticCurveTo(-r*.88,-11+9*fall,-r+8*fall,-14+16*fall);
  g.lineWidth=2.1;g.strokeStyle=wood;g.stroke();
  g.lineWidth=.9;g.strokeStyle=gold;g.stroke();
  g.restore();
}

function water(g,r,q,small,front){
  if(!front)oval(g,0,3,r,8,deep);
  oval(g,0,4,r*.92,front?4:6,jade);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    rect(g,5,3,r*.8,1,mist);rect(g,12,6,r*.47,1,blue);rect(g,3,8,12,1,paper);
    if(q>.01){
      var h=q*26;
      poly(g,blue,[2,3,7,-h,11,-h*.3,22,-h*.8,17,-4,33,-h*.44,25,4]);
      poly(g,mist,[3,2,7,-h,10,-h*.4,7,-h*.6,8,2,22,-h*.8,17,-4,33,-h*.44,21,2]);
      rect(g,7,-h,1.5,h*.29,paper);rect(g,20,-h*.77,2,2,paper);
      if(!small)for(var i=0;i<3;i++)rect(g,13+i*5+q*11,-h*(1.3-i*.31),2,3,paper);
    }
    g.restore();
  }
}

function waves(g,echo,d,small,calm,side){
  if(d>=.49)return;
  var u=calm?.54:out(d/.49);
  g.save();g.globalAlpha*=1-ramp((d-.19)/.3);
  for(var s=-1;s<=1;s+=2){
    if(!echo&&s!==side)continue;
    g.save();g.scale(s,1);
    for(var i=0;i<(small?1:3);i++){
      var r=echo?66-49*u+6*i:16+66*u-9*i;
      g.beginPath();
      for(var j=-8;j<=8;j++){
        var v=j*.1,x=echo?r+v*v*23:r*(1-v*v*.5)+(j%2?4:-1);
        g.lineTo(x,(echo?-2:-17)+v*(echo?42:r*.67));
      }
      g.lineJoin='bevel';g.lineWidth=7-1.5*i;g.strokeStyle=echo?blue:wine;g.stroke();
      g.lineWidth-=2;g.strokeStyle=i?echo?mist:gold:paper;g.stroke();
    }
    g.restore();
  }
  g.restore();
}
function marks(g,v,a,x,y,d,calm){
  var i,w;
  if(d<.26)for(i=0;i<a.hits.length;i++){
    w=v.vu[a.hits[i]];if(!w||w.u.veil||w.gone)continue;
    place(g,w.x*16+8-x,w.y*16+14-y,0,calm?.72:1);
    g.globalAlpha*=1-ramp(d/.26);
    poly(g,a.big&&a.fin?mist:gold,[-12,-7,-5,-2,-6,-6,0,-1,8,-6,5,-1,12,-4,6,2,-7,2]);
    g.restore();
  }
}
D.skfx.kind('bridgepin',{L:1,draw:function(g,a,f,time,v){
  if(v.sim.result)return;
  var d=v.gclk-a.mark,calm=v.calmN;
  for(var i=0;i<a.holds.length;i++){
    var b=a.holds[i],w=v.vu[b.id];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u._wHoldT!==b.until||v.sim.t>=b.until)continue;
    place(g,w.x*16+8,w.y*16+15,0,1);
    var h=calm?1:out(d/.16);
    g.globalAlpha*=ramp((b.until-v.sim.t)/.17);
    var c=b.dur>3?mist:gold;
    rect(g,-6,-1,12,3,ink);rect(g,-6,0,12*h,1,c);
    for(var s=-1;s<=1;s+=2){
      var x=s*(9-3*h);
      rect(g,x-1.5,-4,3,6,ink);rect(g,x-1,-3,2,4,wood);
      rect(g,x-1.5,-3,3,1,c);
    }
    g.restore();
  }
}});
D.skfx.kind('bridgecry',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var x=a.x*16+8,y=a.y*16+8,d=v.gclk-a.mark,t=v.gclk-a.at;
  var calm=v.calmN,small=M.compactCast(v),echo=a.big&&a.fin,r=a.big?54:46;
  var drop=a.fin?(calm?.76:ramp((d-.09)/.46)):0;
  var swell=calm||!a.n?0:sin(pi*Math.min(1,d/.39));
  var thump=calm||!a.n?0:1-ramp(d/.22),k=calm?1:.7+.3*out(t/.15);
  var w=v.vu[a.id];
  g.save();
  try{
    g.translate(x,y);
    if(a.fin)g.globalAlpha*=1-ramp((d-.55)/.41);
    if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&w.u.x===a.x&&w.u.y===a.y)dusk(g,a,d,t,calm);
    if(a.n&&a.hits.length)waves(g,echo,d,small,calm,a.side);
    g.save();g.translate(0,26);g.scale(k,1);
    g.save();g.scale(1,1+.84*drop);
    water(g,r+7,drop?0:.4*swell,small);
    g.restore();
    for(var s=-1;s<=1;s+=2){
      span(g,s,r,echo||s===a.side?drop:0,3*swell,small);
      if(a.big||s!==a.side)drum(g,s*r,-13,a.big?.96:.87,s,thump,small);
    }
    if(drop>.05){
      g.translate(echo?0:a.side*drop*11,drop*12);
      water(g,32,calm?.58:sin(pi*ramp((d-.15)/.58))*(echo?1.24:.82),small,true);
    }
    g.restore();
    if(a.n)marks(g,v,a,x,y,d,calm);
  }finally{g.restore();}
}});
M.solo.zhangfei={floor:1,delay:.08,span:.93,
  scene:function(g,p){
    var x=p.from[0]*16+8,y=p.from[1]*16+8,u=p.h;
    if(!p.aw){

      var spread=p.landed?out(1-p.pulse):1-u;
      if(p.landed&&!p.pulse)return;
      for(var side=-1;side<=1;side+=2){
        var tip=x+side*(6+24*spread);
        stroke(g,x+side*3,y+20,tip,y+12-5*spread,5,2,red,gold);
        oval(g,tip,y+12-5*spread,2,1.4,paper);
      }
      return;
    }
    if(p.landed)return;

    for(var s=-1;s<=1;s+=2){
      var d=54*sin(pi*u);
      stroke(g,x,y+21,x+d*s,y+11,-12,3,red,amber);
      oval(g,x+d*s,y+11,3,3,paper);
    }
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+40;
    var h=sin(t*pi),u=out(t/.46);

    for(var s=-1;s<=1;s+=2){
      g.save();g.translate(x,y);g.scale(s,1);
      stroke(g,0,0,48*u,-8*h,17*h,7*h,blue,mist);
      stroke(g,7,1,46*u,-16*h,20*h,3*h,mist,paper);
      for(var i=0;i<5;i++){
        var q=i/5;
        place(g,(11+32*q)*u,6*t-16*sin((.5+q)*pi*t),s*(t*5+i),h);
        rect(g,-3,-1,6,3,wood);rect(g,-3,-1,6,1,amber);g.restore();
      }
      g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out;
var ink='#14182a',slate='#373851',ash='#746775',rim='#ccaa87',sand='#ffe5a1',
  deep='#12535d',jade='#30cf93',mint='#acff92',white='#f4ffe1';

function stone(g,bright,small){
  poly(g,ink,[-10,3,-8,-6,-4,-7,-2,-12,6,-10,10,-4,8,3,3,7,-5,6]);
  poly(g,slate,[-8,3,-7,-5,-1,-8,5,-9,8,-3,6,3,2,5,-4,5]);
  poly(g,ash,[-8,2,-7,-5,-3,-6,-1,-10,5,-9,1,-4,3,-2,-5,0]);
  poly(g,rim,[-7,-4,-3,-7,-1,-10,5,-9,0,-7,-2,-5]);
  poly(g,sand,[-2,-8,-1,-10,5,-9,0,-8]);
  poly(g,deep,[-7,3,-1,-1,1,-5,6,-9,8,-4,6,0,1,2]);
  poly(g,bright?mint:jade,[-7,3,0,-2,1,-5,6,-9,4,-3,0,1]);
  poly(g,bright?white:mint,[-5,2,1,-3,2,-5,6,-9,2,-2]);
  if(!small){
    poly(g,ash,[7,-4,6,2,2,4,4,0]);
    poly(g,rim,[-8,2,-5,-1,-4,-1,-6,2]);
    poly(g,ink,[-4,-7,-1,-4,-5,-5]);
  }
}
function chip(g,big,flash){
  poly(g,ink,[-5,1,-2,-4,5,-7,14,-3,8,5,0,5]);
  poly(g,slate,[-3,1,-1,-3,5,-5,12,-3,7,3,0,3]);
  poly(g,rim,[-2,0,0,-3,5,-6,12,-3,5,-4,2,-1]);
  poly(g,flash?white:big?mint:jade,[0,2,4,-2,12,-3,7,1]);
  poly(g,flash?sand:white,[4,-1,6,-2,12,-3,7,-1]);
}
function keep(a,w,v){return a.guard===w.u._wDf&&a.guard.t>v.sim.t;}
function dress(g,a,w,v,front,name,pose,step){
  var still=v.calmN,back=a.back,dt=back?v.gclk-back.at:1;
  var hit=dt>=0&&dt<.28,k=hit&&!still?1-ramp(dt/.28):0;
  var q=M.wrist(a,name,pose),l=!still&&w.lunge,push=l?sin(pi*l.t):0;
  var walk=!still&&step?1:0,lift=still?0:sin((v.gclk-a.end)*6)*.4;
  if(!front){

    var sw=walk*.35+push*.6;
    place(g,-4.6-2*walk,-6+lift,.65+sw,q.z*.59);
    g.scale(-1,1);chip(g,a.big,hit);g.restore();
    if(a.big){place(g,-4,-3+lift,.12+sw,q.z*.51);g.scale(-1,1);chip(g,true,hit);g.restore();}
    return;
  }
  var ang=-.86+.42*walk+.9*push+q.angle*.3;
  if(hit&&!still)ang=Math.atan2(back.dy,back.dx*(w.u.face<0?-1:1));
  else if(l)ang+=(Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-ang)*push;
  var size=q.z*(.52+.16*push+.23*k),x=q.x+1+push*2,y=q.y+lift;
  place(g,x,y,ang,size);
  if(a.big){
    place(g,1,5,.66-.45*push-.84*k,.87);
    g.scale(1,-1);chip(g,true,hit);g.restore();
  }
  chip(g,a.big,hit);
  if(push&&!M.compact(v))stroke(g,10,-2,-4,-11,-8,4*push,deep,mint);
  g.restore();
  if(hit&&!still){

    var dx=back.dx*(w.u.face<0?-1:1),dy=back.dy,t=out(dt/.24);
    place(g,0,-6,0,1);
    stroke(g,dx*t*.76,dy*t*.76,dx*(.19+.81*t),dy*(.19+.81*t),-4*k,3.4*k,jade,white);
    g.restore();
  }
}
function read(c,events,i){
  var a=c.shale,v=c.V,e=events[i],b={at:v.gclk,targets:[]};
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.t==='wiMark'&&h.k==='deflect'&&h.id===a.id&&c.u._wDf){
      a.guard=c.u._wDf;
      M.wearWhile(c,keep,dress);
    }
    if(h.t!=='hit'||h.by!==a.id||h.v<=0||h.type==='reflect'||(!e.ids||e.ids.indexOf(h.id)<0))continue;
    var w=v.vu[h.id];
    if(w&&!w.gone&&!w.u.veil&&w.u.side!==c.u.side)b.targets.push({x:w.x*16+8,y:w.y*16+8});
  }
  a.beats.push(b);
  if(e.last)a.end=v.gclk;
  else if(b.targets.length)c.sfx('wind');
}
D.shale={
  start:function(c,big){
    var a=M.bindCast(c,'shale',read,{big:big,beats:[],x:c.ux*16+8,y:c.uy*16+8});
    if(c.on||c.tiles.some(function(r){return c.vis(r[0],r[1]);})){
      c.fx('shaleFloor',{a:a,dur:c.e.dur+.62});
      c.fx('shaleLift',{a:a,dur:c.e.dur+.74});
    }
  },
  rebound:function(v,e){
    var w=v.vu[e.id],target=v.vu[e.tid],r=w&&w.attire;
    if(!r||r.draw!==dress||!target||target.u.veil||!M.worn(v,w))return false;
    r.a.back={at:v.gclk,dx:(target.x-w.x)*16,dy:(target.y-w.y)*16};
    return true;
  }
};

X.kind('shaleFloor',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.beats.length,b=a.beats[n-1],t=b?v.gclk-b.at:0;
  if(t>=.55)return;
  place(g,a.x,a.y,0,1);
  g.globalAlpha*=1-ramp((t-.22)/.33);
  var r=v.calmN?30:b?18+22*out(t/.29):14;
  var N=a.big?6:4;
  for(var i=0;i<N;i++){
    place(g,0,0,i*pi*2/N+pi/4,1);
    poly(g,ink,[3,0,r*.43,-4,r*.52,-2,r,-5,r*.6,1,r*.46,0,6,2]);
    poly(g,b?mint:jade,[5,0,r*.42,-3,r*.54,-1,r,-5,r*.55,0,r*.47,-1]);
    g.restore();
  }
  g.restore();
}});
X.kind('shaleLift',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.beats.length,b=a.beats[n-1],still=v.calmN,small=M.compact(v);
  var dt=b?v.gclk-b.at:0,end=a.end!=null,go=end?(still?.5:ramp(dt/.62)):0;
  if(go>=1||still&&end&&dt>.32)return;
  var N=small?4:(a.big?8:6),jump=still?0:sin(pi*ramp(dt/.48));
  for(var i=0;i<N;i++){
    var angle=i*2*pi/N+.4+(still?0:go*.25),k=i%2?1:-1;
    var r=(a.big?32:23)+4*k+2*n+go*(a.big?33:28);
    var baseline=n?5+3*(n-(end?1:0)):1;
    var rise=still?4:baseline+(end?(19+6*k)*sin(pi*go)-14*go:(k===1?8:5)*jump);
    var x=a.x+cos(angle)*r,y=a.y+sin(angle)*r*.67;
    g.save();g.globalAlpha*=1-ramp((go-.72)/.28);
    if(!small)oval(g,x,y+3,6,2,'#16172677');
    if(!small&&go>.02)stroke(g,a.x+(x-a.x)*.42,a.y-4,x,y-rise,3*k,3,deep,mint);
    place(g,x,y-rise,still?0:angle*.8+k*(jump*.23+go*1.74),(.82+.11*k+(a.big?.12:0))*(1-go*.32));
    stone(g,b&&dt<.16,small);
    g.restore();g.restore();
  }
  if(!b||dt>.24)return;
  for(var j=0;j<b.targets.length;j++){
    var h=b.targets[j],z=still?0:out(dt/.24);
    place(g,h.x,h.y,0,1-z*.49);
    g.globalAlpha*=1-z;
    for(k=-1;k<=1;k+=2)stroke(g,0,3,12*k,-5-9*z,3*k,5,deep,white);
    g.restore();
  }
}});

M.solo.yoda={floor:0,delay:.1,span:.74,
  scene:function(g,p){
    var a=p.shale;if(!a||a.cut||a.end!=null)return;
    for(var i=-1;i<=1;i+=2){
      place(g,p.x+9*i,p.y-6,-1.58+i*(.3+p.pulse*.48),.64);
      chip(g,a.big,false);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.shale;if(!a||!M.visibleCaster(v,a)||!a.guard||!keep(a,v.vu[a.id],v))return;
    var k=ramp(t);
    for(var i=-1;i<=1;i+=2){
      var x=a.x+(p.x-a.x)*k+i*(51-45*k),y=a.y+(p.y-a.y)*k-6-26*sin(pi*k);
      place(g,x,y,-i*2.9*(1-k),1.22-.69*k);g.scale(i,1);
      chip(g,true,k>.7);g.restore();
    }
  }
};
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#0e1127',stone='#373b56',slate='#687596',chalk='#b9d2e1',foam='#f3ffff',
    sea='#1746b4',surf='#169bfa',aqua='#56fff3',abyss='#34166c',iris='#813aff',
    orchid='#ce8cff',pink='#ff6fb8';

M.readDelayed=function(c,events,i,kind,burst){
  var v=c.V,a=c.motionState,e=events[i],id=e.ids&&e.ids[0],b={i:e.i,at:v.gclk,id:id};
  a.taps.push(b);a.target=id;
  if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.id!==id||h.by!==a.id)continue;
    if(h.t==='hit'&&h.series===c.qid&&h.v>0)b.hit=h.v;
    if(e.last&&h.t==='wiDoom'){
      a.seed=h;

      var list=v.sim._wDmL||[],mark;
      for(var j=list.length-1;j>=0;j--){
        var m=list[j];
        if(m.v.id===id&&m.by.id===a.id){mark=m;break;}
      }
      a.mark=mark;
      c.fx(kind,{a:a,ctx:c,mark:mark,burst:burst,dur:h.dur+1.36});
    }
  }
  return b;
};
function read(c,events,i){
  var v=c.V,a=c.rift,e=events[i],b=M.readDelayed(c,events,i,'riftLock',breakRock),w=v.vu[b.id];
  if(e.t!=='beat'||!w||w.gone||w.u.veil)return;
  if(b.hit)c.sfx('punch').shake(e.last?(a.big?.37:.26):.12);
  if(!e.last)return;
  if(!v.calmN){
    c.lunge(c.dx,c.dy).light(w.x,w.y,a.big?41:33,a.big?orchid:aqua,.62,.34);
    if(b.hit)c.stop(a.big?.076:.052);
  }
  c.boom(a.big?'quakeHit':'water');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('garou',big),{guest:'garou',tier:big?5:4,own:1,
    motion:big?'두 주먹으로 물살을 가두고 안에서 터뜨리기':'돌주먹에 실은 물살로 바위 쪼개기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.25).castPose(big?orchid:aqua).sfx('wind');
      M.windup(c,big?'back':'sink',c.S.beats[0],big?5:3);
      var a=M.bindCast(c,'rift',read,{owner:c.u,big:big,target:M.castTarget(c),taps:[],beats:c.S.beats});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('riftWake',{a:a,dur:c.e.dur+.95});c.fx('riftFist',{a:a,dur:c.e.dur+.72});
    },cancel:M.cancelCast
  });
});


D.riftFlow=function(v,e){
  var list=v.skfx||[];
  for(var i=0;i<list.length;i++){
    var p=list[i];if(!p.burst||!p.mark)continue;
    var a=p.a,h=a.seed;
    if(e===h)return true;
    if(e.t!=='wiDoomEnd'||h.by!==e.by||h.id!==e.id||a.breakAt!=null)continue;
    if(v.sim._wDmL&&v.sim._wDmL.indexOf(p.mark)>=0)continue;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||v.sim.result||a.cut){p.dur=p.t;return true;}
    a.breakAt=v.gclk;a.x=w.x*16+8;a.y=w.y*16+8;p.dur=p.t+1.06;
    if(!v.onScreen(w.x,w.y))return true;
    p.burst(p.ctx,w,a);
    return true;
  }
  return false;
};
function breakRock(c,w,a){
  c.boom('quakeHit');
  if(!c.V.calmN){
    c.shake(a.big?.42:.28).light(w.x,w.y,a.big?42:33,a.big?pink:aqua,.7,.43);
    if(a.big)c.flash(orchid,.066);
  }
}

function fist(g,b,load,small){
  var low=b?abyss:sea,mid=b?iris:surf,light=b?orchid:aqua;
  poly(g,ink,[-21,-11,-7,-14,4,-17,13,-15,18,-6,17,10,11,15,-1,15,-10,10,-21,10,-24,-2]);
  poly(g,low,[-20,-9,-6,-12,3,-15,13,-13,16,-6,15,9,10,13,-2,13,-12,8,-20,8,-22,-2]);
  poly(g,mid,[-20,-8,-4,-12,12,-13,14,8,6,11,-5,8,-13,5,-19,6]);
  poly(g,light,[-20,-8,3,-13,-3,-8,-15,-5,-12,-1,-18,4]);
  poly(g,ink,[-22,-12,-13,-12,-11,-4,-13,10,-22,12,-26,1]);
  poly(g,stone,[-21,-10,-15,-11,-13,-4,-15,8,-21,10,-24,1]);
  poly(g,b?iris:slate,[-21,-10,-15,-11,-13,-5,-20,-3,-23,1]);
  poly(g,b?pink:chalk,[-21,-10,-15,-11,-14,-8,-22,-7]);
  poly(g,light,[-22,6,-20,0,-16,-3,-18,3]);
  for(var i=3;i>=0;i--){
    var x=(i===0?1:i===1?3:i===2?2:-1)+load*2,y=-11+i*7;
    place(g,x,y,0,1);
    poly(g,ink,[-6,-3,6,-5,13,-5,17,-2,17,3,12,5,0,4,-7,2]);
    poly(g,b?stone:slate,[-5,-2,6,-4,12,-4,15,-1,15,2,11,3,0,3,-5,1]);
    poly(g,b?iris:chalk,[-4,-2,6,-4,12,-4,14,-1,6,0,2,-1]);
    poly(g,b?orchid:foam,[5,-3,12,-4,14,-2,8,-2]);
    poly(g,b?pink:aqua,[11,3,14,-1,15,1,14,3]);
    if(!small)poly(g,ink,[2,-3,6,-4,5,-1,3,0]);
    g.restore();
  }
  place(g,-8,2,.14-.21*load,1);
  poly(g,ink,[-3,-3,2,-8,8,-8,17,-3,16,3,12,6,3,6,-2,4]);
  poly(g,stone,[-1,-3,3,-6,8,-6,15,-2,14,2,11,4,4,4,-1,2]);
  poly(g,b?iris:slate,[-1,-2,3,-6,8,-6,14,-2,10,0,5,-2,2,1]);
  poly(g,b?orchid:chalk,[2,-4,4,-6,8,-6,13,-3,7,-4,4,-2]);g.restore();
  if(load>.1){
    poly(g,light,[-17,5,-12,1,-9,3,-2,8,9,8,-2,10,-10,5]);
    if(!small)stroke(g,-22,-13,16,-14,-5,5*load,mid,foam);
  }
}

function torrent(g,b,t,z,small){
  var lo=b?abyss:sea,mid=b?iris:surf,hi=b?orchid:aqua;
  g.save();g.scale(z,1);
  var wave=sin(t*15)*4;
  poly(g,ink,[1,-11,-18,-15,-27,-11,-44,-14+wave,-38,-7,-56,1,-44,2,-45,9+wave,-16,13,1,8]);
  poly(g,lo,[1,-9,-17,-13,-26,-9,-41,-12+wave,-33,-7,-51,0,-40,0,-42,8+wave,-12,11,1,8]);
  poly(g,mid,[-2,-8,-17,-12,-23,-7,-40,-11+wave,-29,-5,-46,-1,-29,2,-37,5+wave,-18,9,-1,6]);
  poly(g,hi,[-4,-7,-16,-11,-24,-6,-40,-11+wave,-28,-4,-14,-7,-3,-2]);
  stroke(g,-43,6+wave,-1,3,-6,6,hi,foam);
  if(!small){
    stroke(g,-58,-8+wave,-13,-12,7,4,mid,hi);
    stroke(g,-46,10+wave,-8,7,9,3,hi,foam);
  }
  g.restore();
}
function debris(g,b,z){
  place(g,0,0,0,z);
  poly(g,ink,[-8,-2,-4,-7,3,-8,9,-3,5,6,-1,8,-8,4]);
  poly(g,stone,[-6,-2,-3,-5,3,-6,7,-2,4,5,-1,6,-6,3]);
  poly(g,b?iris:slate,[-6,-2,-3,-5,3,-6,7,-2,1,1,-3,0,-5,3]);
  poly(g,b?orchid:chalk,[-6,-2,-3,-5,3,-6,6,-3,1,-4]);g.restore();
}
function target(v,a){
  var w=v.vu[a.target];
  if(w&&!w.gone&&!w.u.veil)return w;
}

function rush(g,a,t,len,power,small,still){
  var i=0,b=a.big;
  while(i<a.beats.length-1&&t>a.beats[i])i++;
  var prev=i?a.beats[i-1]:0,k=still?.76:sat((t-prev)/(a.beats[i]-prev));
  var pull=1-ramp(k*1.2),side=i%2?-1:1;
  var reach=len-11+4*power,x=reach-(len+11)*pull,y=side*(5+23*pull);
  if(b){
    for(var j=-1;j<=1;j+=2){
      var r=side===j?1:.72,spread=13+pull*10;
      place(g,len-12-(len*.7+7)*pull,j*spread,-j*(.55+.29*pull),r*(.66+.19*power));
      if(j>0)g.scale(1,-1);
      if(!still)torrent(g,true,t,.57+.41*(1-pull),small);
      fist(g,true,power,small);g.restore();
    }
  }else{
    place(g,x,y,-side*(.39+.32*pull),.79+.17*power);
    if(!still)torrent(g,false,t,.46+.65*(1-pull),small);
    fist(g,false,power,small);g.restore();
  }
}
function focus(g,b,power,small){
  for(var i=0;i<(small?4:8);i++){
    g.rotate(small?pi/2:pi/4);
    var r=(i%2?16:26)*power;
    poly(g,b?pink:surf,[1,-5,r,0,5,3,-1,2]);poly(g,foam,[1,-2,r*.83,0,2,2]);
  }
}
X.kind('riftFist',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),m=target(v,a);
  if(!w||!m)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1,small=M.compactCast(v),still=v.calmN;
  if(d>=.63)return;
  var x=w.x*16+8,y=w.y*16+6,dx=m.x*16+8-x,dy=m.y*16+6-y;
  var len=Math.hypot(dx,dy),j=a.taps.length-1,tap=a.taps[j];
  var power=!still&&tap&&tap.hit?1-sat((v.gclk-tap.at)/.15):0;
  place(g,x,y,Math.atan2(dy,dx),1);
  if(d<.27){
    g.save();g.globalAlpha*=1-ramp((d-.074)/.196);
    rush(g,a,still?0:t,len,power,small,still);g.restore();
  }
  if(power){
    place(g,len,0,j*1.38,d<0?.37:.91);focus(g,a.big,power,small);g.restore();
  }
  if(!still&&d>=0){
    var q=sat(d/.63),u=out(q),h=4*q*(1-q);
    for(var i=0;i<(small?5:9);i++){
      var r=i%2?1:-1;
      place(g,len+cos(4.59*i)*39*u,r*(9+27*sin(i*2.8)*h),i+u*4,.64*(1-q*q));
      debris(g,a.big,1);g.restore();
    }
  }
  g.restore();
}});

function crest(g,b){
  poly(g,ink,[-33,15,-16,9,-6,-1,0,-13,10,-20,20,-18,26,-10,26,-3,20,-7,17,-2,13,-6,8,-3,8,6,-2,15,-17,18]);
  poly(g,b?abyss:sea,[-29,15,-14,10,-5,0,2,-12,11,-18,19,-16,24,-10,24,-6,19,-9,17,-4,13,-8,6,-4,6,5,-3,14,-19,17]);
  poly(g,b?iris:surf,[-24,15,-11,9,-3,-1,3,-12,10,-17,17,-16,23,-11,17,-7,13,-9,6,-5,2,6,-5,13]);
  poly(g,b?orchid:aqua,[-15,11,-5,1,2,-12,11,-18,19,-16,24,-10,24,-6,19,-9,17,-4,13,-8,5,-6,0,1]);
  poly(g,foam,[-6,2,3,-13,10,-18,19,-16,24,-10,18,-12,17,-8,11,-13,9,-10,6,-12,4,-7,2,-7]);
  stroke(g,-23,15,6,-3,8,3,b?pink:aqua,foam);
}
X.kind('riftWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),m=target(v,a);if(!w||!m)return;
  var t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1,still=v.calmN;
  if(d>=.86)return;
  var x=w.x*16+8,y=w.y*16+11,dx=m.x*16+8-x,dy=m.y*16+11-y;
  var q=still?1:out((t+.06)/.45),u=still?0:ramp(d/.75),r=Math.hypot(dx,dy);
  place(g,x,y,Math.atan2(dy,dx),1);
  g.globalAlpha*=1-ramp((d-.24)/.62);
  for(var i=-1;i<=1;i+=2){
    stroke(g,-9,0,r+14,0,i*q*(23+16*u),8*q,a.big?abyss:sea,a.big?orchid:aqua);
    place(g,r*.78,i*(18+8*u),i*(.22+u),q*(a.big?1.02:.78));g.scale(1,-i);
    crest(g,a.big);g.restore();
  }
  g.restore();
}});

function fault(g,b,k,still){
  var mid=b?iris:surf,light=b?pink:aqua;
  for(var i=-1;i<=1;i+=2){
    place(g,i*(1.3+1.5*k),0,.24*i*(1-k),1);g.scale(i,1);
    poly(g,ink,[-2,-14,6,-11,13,-5,14,4,9,11,-1,15,2,4,-3,0,2,-5]);
    poly(g,stone,[0,-12,6,-9,11,-4,12,3,8,9,1,12,4,4,-1,0,4,-5]);
    poly(g,b?abyss:slate,[0,-12,6,-9,11,-4,12,3,7,0,7,5,1,12,4,4,-1,0,4,-5]);
    poly(g,b?orchid:chalk,[0,-12,6,-9,11,-4,6,-5,4,-2]);
    poly(g,mid,[3,-6,8,-4,6,1,4,-1]);
    poly(g,light,[0,-11,4,-5,0,0,4,4,1,12,1,4,-2,0,2,-5]);g.restore();
  }
  if(!still){
    poly(g,light,[0,-15,1,-5,-1,-1,2,4,0,13,-1,5,-3,0,0,-6]);
    poly(g,foam,[0,-11,1,-4,-1,0,1,5,0,10,0,5,-2,0,0,-4]);
  }
}
function lock(g,b,t,small,still){
  var k=still?.55:ramp(t),h=still?0:sin(t*32)*k;
  var r=18-6*k;
  for(var i=0;i<4;i++){
    var angle=i*pi/2+(still?.71:pi*2*(t+k));
    place(g,cos(angle)*r,sin(angle)*r*.77,angle,.4);
    if(!still)stroke(g,-8,-18,0,0,-9,6,b?iris:sea,b?orchid:aqua);
    debris(g,b,small?.74:1);g.restore();
  }
  place(g,0,-18-h*.8,.09*h,.53+.14*k+.07*h);
  fault(g,b,k,still);g.restore();
}

function spout(g,t,small){
  var q=out(t/.23),close=ramp((t-.25)/.55);
  if(close>=1)return;
  place(g,0,6,0,q);g.scale(1-close*.7,1-close);
  poly(g,ink,[-12,4,-22,-9,-12,-6,-13,-24,-6,-20,-9,-44,-2,-38,2,-60,8,-39,7,-28,15,-36,11,-14,22,-20,15,-1,5,8]);
  poly(g,sea,[-10,3,-20,-8,-10,-4,-12,-22,-5,-17,-7,-41,-1,-34,2,-57,6,-39,6,-25,14,-33,9,-10,19,-17,13,-2,6,6]);
  poly(g,surf,[-8,2,-15,-5,-8,-3,-10,-17,-4,-15,-6,-38,0,-31,2,-51,4,-38,4,-22,12,-29,7,-8,17,-15,11,-3,6,4]);
  poly(g,aqua,[-6,2,-8,-13,-4,-9,-5,-33,0,-24,2,-45,4,-15,9,-22,5,-4,12,-8,6,3]);
  poly(g,foam,[-4,1,-5,-11,-1,-6,-2,-24,1,-17,2,-34,4,-10,3,-6,7,-9,4,2]);
  for(var i=-1;i<=1;i+=2){
    place(g,i*19,0,i*.19,.87);g.scale(i,1);crest(g,false);g.restore();
    if(!small)stroke(g,i*8,-3,i*30,-42,i*21,6,aqua,foam);
  }
  g.restore();
}

function collapse(g,t,small){
  var size=out((t+.04)/.19)*(1-ramp((t-.36)/.53));if(size<=0)return;
  var q=ramp((t-.14)/.48),r=32*(1-q),k=1-ramp((t-.21)/.47);
  place(g,0,0,-.27,size);
  oval(g,0,0,35*k,33*k,ink);oval(g,0,0,27*k,24*k,abyss);
  for(var i=0;i<6;i++){
    place(g,0,0,pi*i/3+q,1);
    var len=25+q*(i%2?21:40);
    poly(g,abyss,[0,-8,17,-16,len,-13,26,-8,21,1,12,-2,3,8]);
    poly(g,iris,[0,-6,18,-14,len,-13,24,-9,19,-3,12,-5,4,5]);
    poly(g,i%2?pink:orchid,[4,-6,19,-12,len,-13,22,-10,18,-6,12,-8]);
    poly(g,foam,[2,-2,15,-6,22,-4,17,-2,13,-4]);
    g.restore();
  }
  for(i=-1;i<=1;i+=2){
    place(g,i*(15+21*k-8*q),0,.14,.87*(1-q));
    g.scale(-i,1);fist(g,true,k,small);g.restore();
  }
  oval(g,0,0,r*.44,r*.44,ink);
  place(g,0,0,q*3,.53+q);focus(g,true,.45+.5*q,small);g.restore();g.restore();
}
X.kind('riftLock',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.target],small=M.compactCast(v),still=v.calmN;
  if(a.cut||v.sim.result)return;
  if(a.breakAt==null){
    if(!w||w.gone||w.u.dead||w.u.veil||!p.mark||!v.sim._wDmL||v.sim._wDmL.indexOf(p.mark)<0)return;
    var k=sat(1-(p.mark.t-v.gclk)/a.seed.dur);
    place(g,w.x*16+8,w.y*16+7,0,1);
    lock(g,a.big,k,small,still);g.restore();return;
  }
  var t=v.gclk-a.breakAt;if(t>=1.04)return;
  place(g,a.x,a.y,0,1);
  if(still){
    g.globalAlpha*=1-ramp((t-.19)/.32);
    place(g,0,-13,0,.78);fault(g,a.big,1,true);g.restore();
  }else{
    if(a.big)collapse(g,t,small);else spout(g,t,small);
    var n=small?6:a.big?14:10;
    for(var i=0;i<n;i++){
      var u=sat(t/(.72+.07*(i%5))),h=4*u*(1-u),q=out(u);
      var angle=i*pi*2/n,r=(a.big?58:46)+12*sin(i*8.4);
      var x=r*q*cos(angle),y=6+28*sin(angle)*q-(16+12*cos(i*4))*h;
      place(g,x,y,i+5.6*u,(.41+.18*cos(4*i))*(1-u*u));
      if(i%3)debris(g,a.big,1);
      else stroke(g,0,0,1,-27,8,9,a.big?orchid:aqua,foam);
      g.restore();
    }
  }
  g.restore();
}});
M.solo.garou={floor:0,delay:.13,span:.73,
  scene:function(g,p){
    var a=p.rift;if(!a||a.end||a.cut||a.owner.dead||a.owner.veil)return;
    for(var i=-1;i<=1;i+=2)
      stroke(g,p.x,p.y,p.tx,p.ty,i*(35+8*p.h),3.4,a.big?iris:sea,a.big?pink:aqua);
  },
  draw:function(g,p,t,v){
    var a=p.rift,w=a&&target(v,a);if(!w||!a.mark||a.breakAt!=null||w.u.dead||v.calmN)return;
    if(v.sim.result||!v.sim._wDmL||v.sim._wDmL.indexOf(a.mark)<0)return;

    var q=ramp(t),h=sin(pi*q);
    place(g,w.x*16+8,w.y*16+8,0,1);
    for(var i=-1;i<=1;i+=2){
      place(g,i*(49-43*q),-19*q+8*h,i*(2+q),.82-.5*q);
      stroke(g,-24,0,0,0,12,8*h,iris,pink);
      debris(g,true,1);g.restore();
    }
    g.restore();
  }
};
})(DS);





(function (D) {
'use strict';
var book = [

'kimyusin a3 b7 jeanne x22 y32 musashi k f2 gyebaek q9 g62 liubei i2 h3 caesar q6 g35 tanjiro r6 f12 jonsnow p2 s6',
'arthur s4 b12 cheokjungyeong q8 g46 seongdol p2 b6 soro a9 r27 stibu s6 a10 gandal p4 u8 bucky q18 f3 redg s3 b5',
'wolvie a8 r35 mihawk k f9 trunks r8 b13 himmel a6 b9 ichigo s4 p7 giyu q15 a10 rengoku a6 b12 junghyuk k b13',
'igris s4 b7 hooni r6 s12 batman a8 r15 wonder p3 s8 gimli s4 b10 shanks a3 b9 sasuke p2 u6 yoriichi a6 b12',
'yuta c6 u12 chahaein a8 b16 luke p2 r6 boromir y24 x42 brienne q4 g36 gamora q7 a7 puss q5 r9',

'guanyu a3 b5 zhaoyun r6 a12 leonidas x17 y28 zhangfei q5 p2 xiangyu g36 g91 achilles k j64 gwonyul s6 p12 hector g35 g65',
'lancelot q8 r8 spartacus a6 s12 baram s6 a9 tanjiru a4 r10 rokki q15 p3 akua p3 s9 mbaku p2 b5 shuri c4 c9',
'gambit s5 d11 kaido c4 b7 sabo a8 b13 stark p2 b4 byakuya c12 a48 edward s6 b10 erwin a6 s8 jinwoo p4 d9',
'bam q7 a5 hyunsu a6 b8 robin r4 a16 mando s3 p5 frodo q3 g52 okoye q6 b4 oberyn a4 r12 katakuri s6 p9',
'maul r4 a10 renji a4 b7 orm p2 c5 endorsi q5 p2 saturn g55 g114 polnareff k j32 nightking p2 u6',

'gwanggaeto s6 a15 napoleon g12 p3 alexander a4 b9 gwakjaeu q5 s3 lubu g32 g68 hannibal q4 q7 gangkamchan p2 c6 ondal q8 g41',
'donquixote q11 g48 mulan a2 s4 dalma a2 b5 taku q6 r4 skat g26 g63 jjangi r3 u7 cassie q15 p2 dpool r4 s12',
'walker q24 b4 minato r8 a16 maitogai q6 g58 buggy p2 d4 zenitsu q4 r6 yoruichi a8 r32 denji r10 a30 hani a3 b8',
'rak g28 g78 kiyoung q12 s4 flash a16 r80 woody q10 p3 donkey s3 a9 eomer s6 b10 drogo q5 b6 valkyrie k a8',
'mumen p2 b3 iida a6 r18 quicksilver r12 a36 dash a4 r14 jessie p2 s6 grievous r4 a16 kakashi q6 g25',

'genghis s3 d8 robinhood q18 f2 jangyeongsil s8 p20 jumong q8 g37 williamtell q12 g68 choemuseon p3 s9 link q6 g42 yangmanchun g41 g98',
'legolas r6 s12 odysseus p2 s6 nol k p3 youngi s6 b9 klintu p2 d6 gonan g34 g72 kate a4 s9 cyclops c6 u12',
'yelena q7 f2 usopp q12 p3 krillin s4 a12 fern r9 a24 nobara k b7 aki g43 b8 inumaki p3 u6 khun p2 s5',
'huidong q5 c5 goni s6 b10 judy q12 g38 catwoman r3 a9 nick q17 p2 riza q9 g55 hansolo q4 f5 sasha a4 p4',
'quill s4 c8 rocket s8 p16 greenarrow a5 f20 akai g62 g116 kamo q16 g44 haewonmaek a4 f12 tenten r12 d24',

'davinci s8 p15 icarus g22 b5 honggildong r4 s8 daenerys c4 u6 peterpan x18 y35 thor q12 g64 jeongpyeonggu s6 a15 seonnyeo q8 s4',
'aladdin q12 s3 earhart a6 r12 narae p2 s5 ribawi r8 a25 toni c4 c10 sera s8 p10 sam q5 p3 joaquin a4 b7',
'johnny c8 b13 vegeta c5 g6 frieza r12 a30 ochako p2 g21 mikasa a8 r20 hitsugaya s4 p8 mustang s6 b11 pororo s3 p6',
'douner q9 s4 beru r4 a12 superman q5 g38 buzz r4 c8 tinker p3 s9 carol c4 u9 storm p3 c8 kara q9 b5',
'marco q11 p3 boba s6 b9 tatsumaki a8 c15 hange s8 d12 kaitokid r8 d10 gohan c6 u10 ulquiorra q14 g66',

'yisunsin p2 s12 nelson c3 u6 jangbogo y25 x38 wanggeon q14 g42 blackbeard g33 p3 zhenghe q10 b4 hook a4 c6 sindbad q5 p4',
'popeye g22 g55 anyongbok s6 p8 haesol c4 a12 nupi g45 p2 hunk p2 b8 ppopa r8 a15 namor p2 c6 namora c3 u6',
'thing p2 b4 jinbe a6 b7 akainu s6 p16 koby a4 b6 alphonse p2 u6 todo s4 b5 panda r8 s15 gildong a6 r16',
'crong a4 s8 dooly q8 p3 shrek s3 c8 incredible q16 g57 chewie q19 b3 kizaru r9 a18 sengoku g33 g89 kisame c4 u8',
'attuma p2 s6 blackmanta c4 c10 captainhook p2 b4 tsuyu s6 p9 reiner a6 b9 colossus q11 g49 hagrid q9 s3',

'sejong s4 u8 zhugeliang s8 c15 merlin q12 g24 euljimundeok k w jeongyakyong q5 p2 newton k d2 yoda q8 p3 jeonwoochi p2 s6',
'curie c4 d9 gandalf q16 g54 byeol p2 b7 youngu q8 g29 toru c5 p7 elssa p3 u6 reed q6 b4 magneto c6 u12',
'sentry g45 b6 frieren r10 f21 law q4 q9 shoto p2 s4 megumi q7 p3 jogo s8 b12 rukia q14 g41 jongin a4 b8',
'rai q9 g63 gangrim q9 p2 harry c8 f13 hermione q4 g16 dumbledore p2 c5 wanda s6 u12 jeangrey c3 b7 endeavor c8 u15',
'zatanna p2 b3 saruman s3 p6 mcgonagall q5 s4 denken a4 b7 mera p3 s7 yamamoto c8 g112 jiraiya a4 b6',

'dracula c6 u9 faust p2 d6 nostradamus q8 p2 darthvader c6 u9 frankenstein q15 p3 wednesday p2 c4 gumiho d6 a9 medusa q12 r7',
'jekyll a10 r50 phantom p2 s6 muyeong a8 b13 narutto g32 c5 tanosu g44 p2 beida s3 a7 doom q9 u6 mystique p2 s4',
'ghost a4 r9 light g71 g119 dio r15 b31 madara g14 p2 makima q16 g54 mahito q12 c6 hisoka d2 d4 sooyoung s8 b10',
'frank q5 g25 agwi s3 b7 joker q19 b3 snape c6 b8 sauron q14 u5 orochimaru r4 a8 doflamingo r5 s10 chrollo q8 p4',
'douma d2 c6 palpatine c9 u18 bellatrix r6 c12 raven g42 s4 aura q12 p3 hela r4 s9 ryuk q8 g31',

'sunwukong a8 r72 seosan x23 y44 wusong k b5 samyeong s3 b6 luffy r20 r100 naruto s4 a16 brucelee a10 b21 choibaedal k g76',
'ali k a100 kenshiro r12 b16 bitna p3 s8 sanji a6 b11 pito r4 c8 saita g95 g115 shangchi r5 a10 beast s4 b7',
'kurt r4 s6 allmight g54 p2 jotaro r12 b40 rocklee a8 b18 akaza r12 a32 nezuko p2 s6 yor a8 r25 mori g34 b5',
'hyungseok r4 a12 ttochi s6 p8 po q13 g92 tailung a8 b13 elasti p2 s5 sakura q11 g59 neji k r128 tigress s6 b10',
'shifu a10 r20 tien c4 c8 widow q14 s4 ran a3 b7 garou s8 a16 daewi p3 b9 gyomei f10 b15',

'heojun m2 h5 nightingale h3 c6 huatuo i3 t4 janggeum i2 m5 hippocrates i2 m4 seondeok h2 t5 leejema h2 h4 simcheong t2 c4',
'schweitzer i2 m3 chopper i2 i4 onyu h3 h6 dokkaebi t2 t3 grut h2 c5 doraeng i2 i3 sue i2 h4 profx h3 c5',
'peggy x25 i2 tsunade h4 c8 brook y26 h4 king t2 t4 unohana i3 c6 anya i2 h3 leorio i2 m2 dukchun t2 h4',
'sinbi x35 i3 dokja i2 t5 genie h2 h3 olaf h3 h5 grogu i2 c4 heiter i2 t3 recoverygirl m3 m5 shoko t2 m6',
'mantis h2 c4 tamayo t3 t4 seolhwa i3 h4 byunggu m2 c5 galadriel t2 i4 dende m2 c3 josuke i3 h8'
];
var names = { j:'추격 찌르기', w:'물길 열기', f:'추격 연사', d:'시한 폭발', m:'위급 우선', r:'초고속', a:'가속 연타', b:'연타 후 일격', s:'점사', p:'여진', c:'채널링', u:'집중 폭발',
  g:'모아 치기', q:'속공', h:'지속 회복', t:'점점 큰 회복', i:'응급처치', x:'보호 먼저', y:'강화 먼저' };
function ms(n) { return Math.round(n*1000)/1000; }
function opening(e) {
  return e.t === 'cleanse' || e.t === 'wAloft' || e.t === 'taunt' || e.s === 'def' || e.s === 'shd';
}
function compose(s,code) {
  var kind=code[0], n=+code.slice(1), B=s.beats || [0], last=B.length-1;
  if (kind==='k') { s.tempo={kind:kind, name:'고유 동작'}; return; }
  if (kind==='w') {
    s.tempo={kind:kind,name:names.w,pieces:[1,1],count:1};
    s.desc='끌어당긴 뒤 자리를 떠나도 물길이 터진다. '+s.desc;
    return;
  }
  if(kind==='j') {
    var stab=s.eff.find(function(e){return e.t==='wFlurry';});
    s.beats=[n/100];
    s.tempo={kind:kind,name:names.j,pieces:[1+stab.n],count:1+stab.n,reach:stab.r};
    s.desc=names.j+' · '+s.beats[0]+'초. '+s.desc;
    return;
  }
  var buff=kind==='x'||kind==='y', single=kind==='g'||kind==='q', channel=kind==='c'||kind==='u';
  var type=s.eff.some(function(e){return e.t==='dmg';})?'dmg':'heal', heal=!buff && type==='heal';
  var groups=B.map(function(_,i){return s.eff.some(function(e){return e.t===type && (e.b||0)===i;});});
  var total=groups.filter(Boolean).length, finish=kind==='b' && total>1, j=0;

  var count=buff?2:single?1:n, pieces=groups.map(function(has){
    if(buff) return 2;
    if(!has) return 1;
    if(finish && j===total-1) return 1;
    var size=(count-(finish?1:0))/(total-(finish?1:0));
    return Math.round((++j)*size)-Math.round((j-1)*size);
  });
  var duration=single||buff?n/100:
    channel?Math.min(2.45,1.12+.087*n):
    kind==='r'?Math.min(1.14,.22+.018*n):
    kind==='a'?Math.min(1.38,.36+.038*n):
    kind==='d'?Math.min(2.28,.88+.098*n):
    kind==='f'?Math.min(1.75,.24+.073*n):
    kind==='s'?Math.min(1.75,.34+.086*n):
    kind==='p'?Math.min(1.97,.73+.14*n):
    heal?(kind==='i'?.26+.12*n:Math.min(2.3,.42+.29*n)):
    Math.max(B[last],Math.min(1.6,.59+.05*n));
  var start=groups.indexOf(true), wind=start>0?B[start-1]:0;
  if(wind) duration=Math.max(duration,wind+.15*(last-start+1));
  var done=0;
  s.beats=B.map(function(t,i){
    if(i<start || s.wi==='musashi' || s.wi==='mihawk' || s.wi==='newton') return t;
    if(finish && B[last]>0) return ms(t/B[last]*duration);
    if(!groups[i] || single || buff) return ms(duration*(i+1)/B.length);
    done+=pieces[i];
    var f=done/count;
    return ms(wind+(duration-wind)*(kind==='a'?f*(1.7-.7*f):f));
  });
  var label=names[kind], hint=label+' '+count+(heal?'회':'타');
  if(buff) hint=label+' · '+duration+'초 뒤 나머지 강화';
  else if(single) hint=kind==='q'?'속공 한 방':ms(duration+(s.fall?s.fall.delay:0))+'초 모아 한 방';
  else if(channel) hint=label+' '+duration.toFixed(1)+'초 · '+count+(heal?'회 회복':'타')+' (이동 시 중단)';
  else if(kind==='f') hint+=' · 쓰러지면 다음 적';
  else if(kind==='d') hint+=' · 처음 맞은 적을 따라감';
  else if(kind==='m') hint+=' · 체력 35% 이하면 먼저 크게';
  else if(kind==='p') hint+=' · 이동 가능';
  else if(kind==='i') hint+=' · 처음에 절반 이상';
  var t=s.tempo={kind:kind,fireOnLanding:s.wi==='nol',name:label,count:count,pieces:pieces,channel:channel,heal:heal,buff:buff};
  if(buff) {
    t.early=s.eff.map(function(e){return opening(e)===(kind==='x');});
    if(!t.early.some(Boolean)||t.early.every(Boolean)) throw Error(s.name+' 강화 순서');
  }

  var desc=s.desc.split(' 약점:');
  if(!heal && count>total && total>1) {
    desc[0]=desc[0].replace(/(두|세|네|다섯|여섯) 번(?!째)/g,'$1 차례');
    if(s.wi==='luffy') desc[0]=desc[0].replace('다섯 차례 모두','다섯 묶음으로 총');
  }
  if(!heal && s.eff.some(function(e){return e.t==='wDmgN'||e.t==='wTop'||e.t==='wMore';})) {
    hint=hint.replace('모아 한 방','후 첫 타').replace('속공 한 방','속공').replace(/(\d+)타/,'본타 $1회');
  }
  if(s.wi==='junghyuk' && s.wa) desc[0]=desc[0].replace('세 차례 내리긋고','세 차례에 걸쳐 열두 번 긋고');
  if(s.wi==='ali' && s.wa) desc[0]=desc[0].replace('손바닥 둘과 큰 주먹','백 번의 손바닥과 주먹');
  if(s.wi==='lubu') hint='모아 치기';
  s.desc=hint+'. '+desc.join(' 약점:');
}
book.forEach(function(row){
  var r=row.split(' ');
  for(var i=0;i<r.length;i+=3) {
    compose(D.SKILLS[D.wiUlt(r[i],false)],r[i+1]);
    compose(D.SKILLS[D.wiUlt(r[i],true)],r[i+2]);
  }
});


D.ultPart=function(Q) {
  var t=Q.tempo,i=Q.bi,n=t.pieces[i],j=Q.sub||0,k=t.kind;
  if(n<2) return null;
  var begin=i?Q.at[i-1]:0,end=Q.at[i],f=(j+1)/n,lo=j/n,hi=f;
  if(t.buff || t.heal) f=j/(n-1);
  if(k==='p' && !i) f=t.fireOnLanding?j/(n-1):.04+.96*j/(n-1);
  if(k==='j') {lo=0;hi=1;}
  if(k==='d' && n>1) f=j===0?.1:.75+.25*j/(n-1);
  if(k==='a') f=f*(1.65-.65*f);
  if(k==='s' && n>2) f=(j+1+3*Math.floor(j/3))/(n+3*Math.floor((n-1)/3));
  if(k==='b' && t.pieces.length===1 && j<n-1) f*=.62;
  if(k==='t'||k==='u'||(k==='b' && t.pieces.length===1)) { lo*=lo; hi*=hi; }
  if(k==='d') { lo=j?.16+.84*(j-1)/(n-1):0; hi=.16+.84*j/(n-1); }
  if(k==='p'||k==='i') { lo=j?.5+lo*.5:0; hi=.5+hi*.5; }
  return {at:begin+(end-begin)*f,lo:lo,hi:hi,first:j===0,more:j+1<n};
};
D.ultEffects=function(s,t,part) {
  if(t.kind==='j') {
    if(part.first) return s.eff.filter(function(e){return e.t==='dmg';});
    return [Object.assign({},s.eff.find(function(e){return e.t==='wFlurry';}),{n:1})];
  }
  return s.eff.filter(function(e,idx){
    if(t.buff) return t.early[idx]===part.first;
    if(t.heal) return e.t==='heal' || part.first;
    return e.t==='dmg' || !part.more;
  });
};

D.tempoHeal=function(o,v,amt) {
  var part=o.part, lo=part.lo, hi=part.hi;
  if(o.triage) {
    if(o.pools[v.id]==null) o.pools[v.id]=v.hp<=v.mhp*.35;
    if(o.pools[v.id]) { lo=part.first?0:.7+lo*.3; hi=.7+hi*.3; }
  }
  return Math.round(amt*hi)-Math.round(amt*lo);
};

D.tempoNext=function(sim,q,s) {
  var best=null,near=Infinity;
  sim.foes(q.u).forEach(function(v){
    var r=D.fpDist(q.u,v), d=D.fpDist(q.tgt,v);
    if(v.side==='neutral'||r<s.rng[0]||r>(q.tempo.reach||s.rng[1])||d>=near) return;
    best=v; near=d;
  });
  return best;
};


D.tempoRound=function(pool,key,x) {
  if(!pool) return x;
  x+=(pool[key]||0);
  var value=Math.round(x); pool[key]=x-value; return value;
};
})(DS);





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = {}, G = {}, M = {}, T = {}, ALIAS = {}, errs = [];
var LIM = { dur: 0.35, d: 0.16, s: 1.5, n: 8, all: 90, busy: 45, few: 10 };      // 조각 하나의 길이 · 늦게 시작 · 크기 · 낱개 수 · 화면의 조각 수 · 이보다 많으면 덧조각을 뺀다 · 이보다 많으면 튀는 것의 수를 줄인다
var HF = DS.HITFX = { K: K, G: G, M: M, T: T, ALIAS: ALIAS, LIM: LIM, errs: errs, off: false, stat: { peak: 0, ms: 0, n: 0 } };
var PI = Math.PI, TAU = PI * 2, RAD = PI / 180, INK = '#1b1626', P2 = typeof Path2D !== 'undefined' ? Path2D : null;
function hs(i, s) { var x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); }
function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
function eo(f) { f = 1 - f; return 1 - f * f; }      // 빠르게 가다 멎는다
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function bad(who, why) { if (errs.length < 60) errs.push((who || '?') + ': ' + why); }
function shade(c, k) { var m = /^#([0-9a-f]{6})$/i.exec(c), n, f; if (!m) return c; n = parseInt(m[1], 16); f = function (v) { return Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); }; return '#' + ((1 << 24) + (f(n >> 16 & 255) << 16) + (f(n >> 8 & 255) << 8) + f(n & 255)).toString(16).slice(1); }
function pal(c) { if (!c) return null; if (typeof c === 'string') return [c, shade(c, -0.4), '#ffffff']; return [c[0], c[1] || shade(c[0], -0.4), c[2] || '#ffffff']; }



var N = 10, CO = new Float64Array(N + 1), SI = new Float64Array(N + 1), TH = new Float64Array(N + 1), INKA = 0.5;
(function () { for (var j = 0; j <= N; j++) TH[j] = Math.pow(Math.sin(PI * Math.pow(j / N, 1.5)), 0.75) || 0; })();
function band(g, r, w, k0, k1, e, col) {
  var j, q; g.beginPath(); q = r - TH[0] * w * k0 + e; g.moveTo(CO[0] * q, SI[0] * q);
  for (j = 1; j <= N; j++) { q = r - TH[j] * w * k0 + e * (j === N ? 0.5 : 1); g.lineTo(CO[j] * q, SI[j] * q); }
  for (j = N; j >= 0; j--) { q = r - TH[j] * w * k1 - e; g.lineTo(CO[j] * q, SI[j] * q); }
  g.closePath(); g.fillStyle = col; g.fill();
}
function cres(g, r, w, t, h, p, al) {
  if (Math.abs(h - t) < 0.06) return; var j, a;
  for (j = 0; j <= N; j++) { a = t + (h - t) * j / N; CO[j] = Math.cos(a); SI[j] = Math.sin(a); }
  al = al == null ? 1 : al;
  g.globalAlpha = al * INKA; band(g, r, w, 0, 1, 0.6, INK);
  g.globalAlpha = al; band(g, r, w, 0, 1, 0, p.c1); band(g, r, w, 0, 0.66, 0, p.c0); band(g, r, w, 0.04, 0.3, 0, p.c2);
  if (p.e) band(g, r + 0.9, w * 0.3, 0, 1, 0, p.e);
}

function blade(g, x0, x1, w, p, al) {
  var L = x1 - x0, m; if (Math.abs(L) < 0.8) return; m = x0 + L * 0.68; al = al == null ? 1 : al;
  function d(a, b, h, c) { g.beginPath(); g.moveTo(a, 0); g.lineTo(m, -h); g.lineTo(b, 0); g.lineTo(m, h); g.closePath(); g.fillStyle = c; g.fill(); }
  if (!p.few) { g.globalAlpha = al * INKA; d(x0 - 1, x1 + 1, w * 0.5 + 0.75, INK); }
  g.globalAlpha = al; if (p.e) d(x0, x1 + 0.6, w * 0.5 + 0.45, p.e); d(x0, x1, w * 0.5, p.c0); d(x0 + L * 0.3, x1, w * 0.2, p.c2);
}
function dot(g, x, y, r, c) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = c; g.fill(); }
function ell(g, x, y, rx, ry, lw, c) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.lineWidth = lw; g.strokeStyle = c; g.stroke(); }

function ink2(g, lw, c, al) { g.lineCap = g.lineJoin = 'round'; g.globalAlpha = al * INKA; g.lineWidth = lw + 1.3; g.strokeStyle = INK; g.stroke(); g.globalAlpha = al; g.lineWidth = lw; g.strokeStyle = c; g.stroke(); }

function pop(g, x, y, r, c, c2, n, rot) {
  n = n || 4; var i, a, q; g.beginPath();
  for (i = 0; i < n * 2; i++) { a = i * PI / n + (rot || 0); q = i % 2 ? r * 0.3 : r * (i % 4 ? 0.72 : 1); if (i) g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); else g.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  g.closePath(); g.fillStyle = c; g.fill(); if (r > 2) dot(g, x, y, r * 0.27, c2);
}

function trail(g, x, L, w, c, al) { if (L < 1) return; g.globalAlpha = al; g.beginPath(); g.moveTo(x - L, 0); g.lineTo(x, -w * 0.5); g.lineTo(x, w * 0.5); g.closePath(); g.fillStyle = c; g.fill(); }

var GL = {}, gln = 0;
function glow(g, x, y, r, c, al) {
  var cv = GL[c], q, m; if (!cv) { if (gln > 60) { GL = {}; gln = 0; } gln++; cv = GL[c] = document.createElement('canvas'); cv.width = cv.height = 96; q = cv.getContext('2d'); m = q.createRadialGradient(48, 48, 2, 48, 48, 47); m.addColorStop(0, c); m.addColorStop(0.35, c + '88'); m.addColorStop(1, c + '00'); q.fillStyle = m; q.fillRect(0, 0, 96, 96); }
  g.globalAlpha = al; g.drawImage(cv, x - r, y - r, r * 2, r * 2);
}



HF.glyph = function (name, L) {
  var out = { f: [], ink: null, src: L }, i, r; G[name] = out; if (!P2) return HF;
  out.ink = new P2();
  for (i = 0; i + 1 < L.length; i += 2) { r = String(L[i]).split(':'); var q = new P2(L[i + 1]); out.f.push([r[0], q, +r[1] || 0]); out.ink.addPath(q); }
  return HF;
};
function roleC(p, r) { return r === 'a' ? p.c0 : r === 'b' ? p.c1 : r === 'c' ? p.c2 : r === 'k' ? INK : r; }

var BK = {}, bkA = 0, FS = 5, SZ = [0.35, 0.5, 0.7, 1, 1.4];
function boxOf(q, p) {      // 그림이 실제로 차지하는 자리 (한 번만 잰다)
  var c = document.createElement('canvas'), g, d, x, y, a = 32, b = 32, m = 32, n = 32; c.width = c.height = 64; g = c.getContext('2d', { willReadFrequently: true }); g.translate(32, 32); g.scale(1.6, 1.6); vec(g, q, p); d = g.getImageData(0, 0, 64, 64).data;
  for (y = 0; y < 64; y++) for (x = 0; x < 64; x++) if (d[(y * 64 + x) * 4 + 3] > 8) { if (x < a) a = x; if (x > m) m = x; if (y < b) b = y; if (y > n) n = y; }
  return [(a - 33) / 1.6, (b - 33) / 1.6, (m - a + 3) / 1.6, (n - b + 3) / 1.6];
}
function vec(g, q, p) {
  var i, L; g.lineJoin = g.lineCap = 'round'; g.globalAlpha = 0.62; g.lineWidth = 1.5; g.strokeStyle = INK; g.stroke(q.ink); g.globalAlpha = 1; if (p.e) { g.lineWidth = 0.9; g.strokeStyle = p.e; g.stroke(q.ink); }
  for (i = 0; i < q.f.length; i++) { L = q.f[i]; if (L[2]) { g.lineWidth = L[2]; g.strokeStyle = roleC(p, L[0]); g.stroke(L[1]); } else { g.fillStyle = roleC(p, L[0]); g.fill(L[1]); } }
}
function gly(g, name, x, y, rot, s, p, al) {
  var q = G[name], i = 0, k, c, h, b, z; if (!q || !q.ink || s <= 0.05) return; b = q.box || (q.box = boxOf(q, p)); while (i < 4 && SZ[i] < s * 0.9) i++;
  k = name + i + p.c0 + p.c1 + p.c2 + (p.e || '') + FS; c = BK[k];
  if (!c) { z = SZ[i] * FS; if (bkA > 3e6) { BK = {}; bkA = 0; } c = BK[k] = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(b[2] * z)); c.height = Math.max(1, Math.ceil(b[3] * z)); bkA += c.width * c.height; h = c.getContext('2d'); h.scale(z, z); h.translate(-b[0], -b[1]); vec(h, q, p); HF.stat.bake = (HF.stat.bake || 0) + 1; }
  g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(s, s); g.globalAlpha = al == null ? 1 : al; g.imageSmoothingEnabled = s > 0.6; g.drawImage(c, b[0], b[1], b[2], b[3]); g.restore();
}
function circ(x, y, r) { return 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 0 ' + r * 2 + ' 0a' + r + ' ' + r + ' 0 1 0 ' + -r * 2 + ' 0Z'; }
function starP(n, R, r, rot) { var s = '', i, a, q; for (i = 0; i < n * 2; i++) { a = i * PI / n - PI / 2 + (rot || 0); q = i % 2 ? r : R; s += (i ? 'L' : 'M') + (Math.cos(a) * q).toFixed(2) + ' ' + (Math.sin(a) * q).toFixed(2); } return s + 'Z'; }
var GL0 = {

  fist: ['b', 'M-7.4-1.8L-3.6-2.4L-3.6 2.4L-7.4 1.9Z', 'a', 'M-4-1.6Q-3.8-3.6-1.4-3.7L1.6-3.9Q3.2-4 3.4-2.8Q4.8-2.5 4.6-1.2Q5.5-.4 4.7 .6Q5.1 1.9 3.9 2.4Q3.7 3.6 2 3.5L-2 3.3Q-4 3-4 1.4Z', 'b:0.6', 'M3.4-2.7L1-2.4M4.6-1L1.2-.8M4.6 .8L1.2 .8M-2.8-.6Q-.6-1.8 .6 .2Q.4 2-1.6 1.6'],
  foot: ['a', 'M-7-2.4L-1.6-3.2L-.6-.4L4-.6Q5.8 0 5.6 2.4L-2.6 2.6Q-4.4 1.6-7 1.4Z', 'b', 'M-2.8 2.2L5.6 2L5.4 3.6L-2.6 3.7Z'],
  palm: ['a', 'M-2.6 4.6L-3.2-.6L-3.6-3.4Q-2.6-4.6-1.8-3.2L-1.5-1.6L-1.5-5.4Q-.5-6.5.3-5.4L.4-1.8L1-5Q2.1-5.8 2.5-4.6L2-1.2L3.2-3Q4.3-3.3 4.3-2L2.9 1.6L1.9 4.6Z', 'b:0.6', 'M-1.6 1.2Q.4 2.4 2 .8'],
  paw: ['a', 'M-3.4 1.4Q-3-2 0-2Q3-2 3.4 1.4Q3 4 0 3.6Q-3 4-3.4 1.4Z' + circ(-3.4, -2.8, 1.3) + circ(-1.1, -4.4, 1.3) + circ(1.5, -4.3, 1.3) + circ(3.7, -2.6, 1.3), 'c', circ(0, 1.2, 1.6)],
  hand: ['a', 'M-7-1.6Q-3-2.4-1-1.8L2.8-4.6Q4.4-5 4-3.6L1.8-1.4L5.8-2.2Q7.2-1.8 6-.8L2.4 .1L6 1.2Q6.8 2.2 5.2 2.2L1.8 1.6L3.4 3.8Q3.2 5 2 4.2L-1 2.2Q-4 2.6-7 1.6Z'],
  eye: ['c', 'M-5.6 0Q0-5 5.6 0Q0 5-5.6 0Z', 'a', circ(0, 0, 2.3), 'b', circ(0, 0, 1)],
  fang: ['a', 'M-1.6-3.6L1.6-3.6Q1.4 1 0 4.4Q-1.4 1-1.6-3.6Z'],

  sword: ['b', 'M-9-.9L-4-.9L-4 .9L-9 .9Z', 'b', 'M-4.6-2.6L-3.2-2.6L-3.2 2.6L-4.6 2.6Z', 'a', 'M-3.4-1.4L5.4-1.2L8 0L5.4 1.2L-3.4 1.4Z', 'c:0.6', 'M-3 0L6 0'],
  katana: ['b', 'M-9.4-.7L-4-.8L-4 .8L-9.4 .9Z', 'a', 'M-4-1Q2-1.7 8-3.4Q6.4-.2-4 .9Z', 'c:0.5', 'M-3.4 .1Q3-.4 7-2.6'],
  bigsword: ['b', 'M-10-.9L-5-.9L-5 .9L-10 .9Z', 'a', 'M-5-3L6-3L9 .6L6.4 3L-5 3Z', 'c:0.7', 'M-4 2.1L6 2.1'],
  knife: ['b', 'M-5.4-1L-1-1L-1 1L-5.4 1Z', 'a', 'M-1-1.4L3.6-1.2Q5.8-.6 6.8 .9L-1 1.2Z', 'c:0.5', 'M-.4 .5L5 .4'],
  kunai: ['b:1', circ(-5.4, 0, 1.2), 'b', 'M-4.2-.6L-.8-.6L-.8 .6L-4.2 .6Z', 'a', 'M-.8 0L1.2-2L6.6 0L1.2 2Z', 'c:0.5', 'M.4 0L5.4 0'],
  spear: ['b', 'M-13-.7L2-.7L2 .7L-13 .7Z', 'a', 'M1.6-2.1L8 0L1.6 2.1L2.8 0Z'],
  halberd: ['b', 'M-12-.7L3-.7L3 .7L-12 .7Z', 'a', 'M2-1L8 0L2 1ZM-2.4 .6L2 .6Q3.4 3 2.4 6Q-2 6-3.6 3.4Z', 'c:0.6', 'M2 5.4Q-1.6 5.2-3 3.4'],
  trident: ['b', 'M-13-.6L1-.6L1 .6L-13 .6Z', 'a:1.2', 'M1 0L8 0M6-3.6Q0-3.4 .6 0Q0 3.4 6 3.6'],
  axe: ['b', 'M-11-.8L3-.8L3 .8L-11 .8Z', 'a', 'M-2.4 .4L2.6 .4Q5.4 3.6 4.6 6.6Q0 8-3.8 5.6Q-1.8 3-2.4 .4Z', 'c:0.7', 'M4.2 6Q0 7.2-3 5.2'],
  hammer: ['b', 'M-11-.8L0-.8L0 .8L-11 .8Z', 'a', 'M-1.6-4.6L4.4-4.6L4.4 4.6L-1.6 4.6Z', 'c', 'M-1.6-4.6L4.4-4.6L4.4-3.2L-1.6-3.2Z', 'b:0.7', 'M-1.6-2.6L4.4-2.6M-1.6 2.8L4.4 2.8'],
  club: ['a', 'M-10-.7Q-4-1 2-2.8Q7-3.4 7 0Q7 3.4 2 2.8Q-4 1-10 .7Z', 'b', circ(3, -1.1, 0.7) + circ(5, 0.7, 0.7) + circ(1.6, 1, 0.7)],
  mace: ['b', 'M-10-.7L0-.7L0 .7L-10 .7Z', 'a', circ(2.4, 0, 3) + 'M2.4-5L3.4-2.6L1.4-2.6ZM2.4 5L3.4 2.6L1.4 2.6ZM7.4 0L5 1L5-1Z', 'c', circ(1.6, -1, 0.9)],
  staff: ['a', 'M-13-.8L9-.8L9 .8L-13 .8Z', 'b', 'M6-1.2L9.4-1.2L9.4 1.2L6 1.2ZM-13-1.2L-10-1.2L-10 1.2L-13 1.2Z'],
  scythe: ['b', 'M-12-.6L3-.6L3 .6L-12 .6Z', 'a', 'M2-1Q6 1 5.4 8Q3.6 3.4-1 1.4Z', 'c:0.5', 'M4.8 6.6Q4.6 2.6 2-.2'],
  hook: ['a:1.4', 'M-5 0L-.4 0Q4.4 0 4.4-2.8Q4-5.4 1.4-4.6', 'c', 'M.2-5.2L2.8-5.6L2-3.4Z'],
  ball: ['a', circ(0, 0, 3.4) + starP(8, 5.6, 3), 'c', circ(-1, -1.2, 1)],
  wrench: ['a', 'M-9-1L2-1Q3-3.6 6-3.2L4.2-.9L4.2 .9L6 3.2Q3 3.6 2 1L-9 1Z'],
  broom: ['b', 'M-13-.6L-1-.6L-1 .6L-13 .6Z', 'a', 'M-1-1.4L6-3.8L6.6 3.8L-1 1.4Z', 'b:0.5', 'M1-1L6-2M1 0L6.4 0M1 1L6.4 2'],
  pan: ['b', 'M-9-.7L-2-.7L-2 .7L-9 .7Z', 'a', circ(2, 0, 4), 'b:0.7', circ(2, 0, 2.8)],
  umbrella: ['b:0.9', 'M-11 0L7 0', 'a', 'M7 0Q1-6-3-5.4Q-1.6-2.8-3 0Q-1.6 2.8-3 5.4Q1 6 7 0Z', 'c:0.5', 'M7 0L-3 0M6-.6Q1-3-2.4-3'],
  shield: ['a', 'M0-6.6A3.4 6.6 0 1 1-.01-6.6Z', 'b:0.9', 'M0-4.6A2.2 4.6 0 1 1-.01-4.6Z', 'c', 'M.4-1.7A1 1.7 0 1 1 .39-1.7Z'],
  saw: ['a', starP(12, 5.8, 4.4), 'b', circ(0, 0, 2.2), 'c', circ(0, 0, 0.9)],
  gear: ['a', starP(8, 5, 3.7, 0.2), 'b', circ(0, 0, 1.6)],

  shuri: ['a', starP(4, 5.8, 1.8), 'b', circ(0, 0, 1)],
  star: ['a', starP(5, 5.2, 2.2), 'c:0.5', 'M-1.6-.8L0-3.6L1.4-1'],
  disc: ['a', circ(0, 0, 5), 'b:1.2', circ(0, 0, 3.2), 'c', circ(0, 0, 1.3)],
  hoop: ['a:1.8', circ(0, 0, 4.4), 'c:0.6', circ(0, 0, 4.4)],
  card: ['a', 'M-2.6-3.8L2.6-3.8L2.6 3.8L-2.6 3.8Z', 'b', 'M0-2L1.5 0L0 2L-1.5 0Z'],
  page: ['a', 'M-3.4-4.2L3-4.5L3.5 4L-3 4.4Z', 'b:0.5', 'M-2-2.4L2-2.6M-1.9-.6L2.1-.8M-1.8 1.2L1.2 1'],
  charm: ['a', 'M-1.9-5L1.9-5L1.9 5L-1.9 5Z', 'b:0.7', 'M0-3.8L0-2.4M-1-1.8L1-1.2L-1 0L1 1L0 3.4'],
  book: ['b', 'M-5-3.6L5-3.6L5 4L-5 4Z', 'a', 'M-4.4-4L0-3L0 3.2L-4.4 2.6ZM4.4-4L0-3L0 3.2L4.4 2.6Z', 'b:0.4', 'M-3.4-2L-1-1.6M-3.4-.4L-1 0M3.4-2L1-1.6M3.4-.4L1 0'],
  coin: ['a', circ(0, 0, 3.6), 'b:0.7', circ(0, 0, 2.3), 'c:0.6', 'M-2.4-1.6Q-1.6-2.8-.4-3'],
  rock: ['a', 'M-4.4-1L-2-4.2L2.4-3.8L4.8-.4L3 3.6L-1.6 4.2L-4.6 2Z', 'b', 'M-4.6 2L-1 1L3 3.6L-1.6 4.2Z', 'c:0.6', 'M-3.4-1.2L-1.6-3.2L1-3'],
  bomb: ['a', circ(-0.4, 0.6, 4), 'b:0.8', 'M1.8-2.8Q3.4-5 5-4', 'c', starP(4, 1.8, 0.6).replace(/^M/, 'M') , 'c', circ(-2, -1, 0.9)],
  potion: ['a', 'M-1.2-1.6L1.2-1.6L3.4 2.4Q3 4.4 0 4.4Q-3 4.4-3.4 2.4Z', 'c', 'M-1.2-4L1.2-4L1.2-1.4L-1.2-1.4Z', 'b', 'M-1.6-4.8L1.6-4.8L1.6-3.8L-1.6-3.8Z'],
  bone: ['a', 'M-3.6-1Q-4.4-2.8-5.6-1.8Q-6.4-.8-5.2 0Q-6.4 .8-5.6 1.8Q-4.4 2.8-3.6 1L3.6 1Q4.4 2.8 5.6 1.8Q6.4 .8 5.2 0Q6.4-.8 5.6-1.8Q4.4-2.8 3.6-1Z'],
  skull: ['a', 'M-4-1Q-4-5 0-5Q4-5 4-1Q4 1.4 2.4 2L2.4 4.4L-2.4 4.4L-2.4 2Q-4 1.4-4-1Z', 'k', circ(-1.6, -0.8, 1.1) + circ(1.6, -0.8, 1.1)],
  tile: ['a', 'M-3-2.2L3-2.2L3 2.2L-3 2.2Z', 'b', 'M-3 2.2L3 2.2L3 3.4L-3 3.4Z'],
  cube: ['a', 'M0-4.4L4-2.2L0 0L-4-2.2Z', 'b', 'M-4-2.2L0 0L0 4.6L-4 2.4Z', 'c', 'M4-2.2L0 0L0 4.6L4 2.4Z'],
  carrot: ['a', 'M-3-1.8Q2-2 6.4 0Q2 2-3 1.8Z', '#6ab04a:0.9', 'M-3 0L-6-2M-3 0L-6.4 0M-3 0L-6 2'],
  candy: ['a', circ(0, 0, 2.8), 'b', 'M-2.6 0L-5.4-2.2L-5.4 2.2ZM2.6 0L5.4-2.2L5.4 2.2Z', 'c:0.7', 'M-1.6-1.4Q0-.2 1.4 1.6'],
  rocket: ['a', 'M-3.6-1.7L3-1.7L6 0L3 1.7L-3.6 1.7Z', 'b', 'M-3.6-1.7L-5.6-3.2L-2-1.7ZM-3.6 1.7L-5.6 3.2L-2 1.7Z', 'c', circ(1.6, 0, 0.8)],

  flame: ['a', 'M0 5Q-4.6 4-3.8 0Q-3.4-1.6-1.6-2.6Q-1.6-5 .6-7Q.6-4.4 2.4-2.6Q4.8 0 3.8 2.6Q3 5 0 5Z', 'c', 'M0 4Q-2 3.4-1.7 1.2Q-1-.2 .2-1.8Q1.8 .6 1.8 2Q1.6 3.8 0 4Z'],
  shard: ['a', 'M-4.6 0L-1.4-1.9L6-.2L-1.2 1.9Z', 'c', 'M-3 0L-1-1L4.6-.2Z'],
  snow: ['c:0.9', 'M0-4.6L0 4.6M-4-2.3L4 2.3M-4 2.3L4-2.3', 'a:0.7', 'M-1.4-4L0-2.6L1.4-4M-1.4 4L0 2.6L1.4 4M-4-.4L-2.4-1.4M4 .4L2.4 1.4'],
  drop: ['a', 'M0-4.6Q3.4 0 3 1.6Q2.4 4 0 4Q-2.4 4-3 1.6Q-3.4 0 0-4.6Z', 'c', circ(-1, 1.2, 0.8)],
  petal: ['a', 'M-3.6 0Q-1-3.2 3-2.2L2.4-.2L3.6 1.2Q0 3.2-3.6 0Z', 'b:0.4', 'M-2.6 0L1.4-.4'],
  leaf: ['a', 'M-4.6 0Q-1-3.6 4.6 0Q-1 3.6-4.6 0Z', 'b:0.6', 'M-5.6 0L3 0'],
  feather: ['a', 'M-5 .6Q-2-3 5.4-1.6Q3 2.4-3 1.8Z', 'b:0.6', 'M-6.4 1.4L4.4-1.2', 'c:0.5', 'M-2-.8L0-1.8'],
  bat: ['a', 'M0 1.6Q-1.4-.6-2.8 .8Q-4-.8-6.6 .2Q-4.8-3.4-1.4-1.6L-1-3L0-2L1-3L1.4-1.6Q4.8-3.4 6.6 .2Q4-.8 2.8 .8Q1.4-.6 0 1.6Z', 'c', circ(-0.6, -1.1, 0.35) + circ(0.6, -1.1, 0.35)],
  bird: ['a', 'M-5.4-3Q-1.6-2.6 0 0Q1.6-2.6 5.4-3Q3 1.2 .6 2L0 3.4L-.6 2Q-3 1.2-5.4-3Z'],
  bug: ['a', 'M-2.6 0Q-2-2 .6-1.8Q3.2-1.4 3.2 0Q3.2 1.4 .6 1.8Q-2 2-2.6 0Z', 'c', 'M-.4-1.4Q-4-5-4.6-2.4Q-3.6-.8-.4-1.4ZM1-1.4Q2-5.4 3.8-4Q4-2 1-1.4Z'],
  butterfly: ['a', 'M0-.6Q-3.6-5.4-5.4-3Q-5.6 0-1 .6Q-4 1.4-3 3.6Q-1 4.4 0 1.4Q1 4.4 3 3.6Q4 1.4 1 .6Q5.6 0 5.4-3Q3.6-5.4 0-.6Z', 'k:0.8', 'M0-1.6L0 2.4', 'c', circ(-3.2, -2.2, 0.8) + circ(3.2, -2.2, 0.8)],
  fish: ['a', 'M-2.4 0Q1-3.6 5.4 0Q1 3.6-2.4 0L-5.6-2.4L-5.6 2.4Z', 'k', circ(3.2, -0.5, 0.5), 'c:0.5', 'M-.6 1.2Q1.4 2 3 1'],
  heart: ['a', 'M0 4.4Q-5.6 .6-4.4-2.6Q-2.4-5 0-2Q2.4-5 4.4-2.6Q5.6 .6 0 4.4Z', 'c', circ(-2.2, -1.8, 0.8)],
  moon: ['a', 'M1.6-5.4A5.4 5.4 0 1 0 1.6 5.4A4.4 4.4 0 0 1 1.6-5.4Z'],
  note: ['a', circ(-1.6, 3, 1.9) + 'M-.6 3L-.6-5L3.6-3.4L3.6-.8L.7-2L.7 3Z'],
  bubble: ['c:0.8', circ(0, 0, 3.2), 'a:0.8', 'M-1.8-1Q-1.2-2.2 0-2.2'],
  cloud: ['a', 'M-5 2.4Q-6.4-.4-3.6-1Q-3-4 .2-3.2Q3-4.4 4 -1.2Q6.6-.6 5.2 2.4Z'],
  thorn: ['a', 'M-2.4 3.4Q-1-.6 .4-7Q1.6-.6 2.6 3.4Z', 'c', 'M.4-5.4Q.2-.6 0 3.2L-1.4 3.2Q-.4-.6 .4-5.4Z'],
  flash: ['a', 'M1.6-6.4L-3 .8L-.4 .8L-1.8 6.4L3.2-1.2L.6-1.2Z'],
  bell: ['a', 'M-4 2.6Q-2.6 1-2.6-1.4Q-2.4-4.6 0-4.6Q2.4-4.6 2.6-1.4Q2.6 1 4 2.6Z', 'b', circ(0, 3.6, 1.1), 'c:0.6', 'M-1.4-1Q-1.3-3 0-3.4'],
  web: ['a:0.6', 'M-7 0L7 0M-3.6-6L3.6 6M-3.6 6L3.6-6M-4.6 0L-2.4-4L2.4-4L4.6 0L2.4 4L-2.4 4ZM-2.3 0L-1.2-2L1.2-2L2.3 0L1.2 2L-1.2 2Z']
};
Object.keys(GL0).forEach(function (k) { HF.glyph(k, GL0[k]); });




HF.kind = function (name, d) { d.o = d.o || {}; d.fr = d.fr || 'dir'; d.at = d.fly ? 'u' : d.at || 't'; d.dur = d.dur || 0.2; d.hit = d.hit == null ? (d.fly ? 0.95 : 0.3) : d.hit; d.L = d.L == null ? 1 : d.L; K[name] = d; return HF; };
HF.alias = function (name, of, o, why) { ALIAS[name] = [of, o || {}, why || '']; return HF; };
var kd = HF.kind, al = HF.alias;
function sweep(f) { var h = eo(Math.min(1, f * 2.3)), t = f > 0.34 ? (f - 0.34) / 0.66 : 0; return [t * t * (3 - 2 * t), h]; }
kd('slash', { dur: 0.19, o: { r: 10, w: 3.6, arc: 150, a: 0 }, why: '초승달 베기', draw: function (g, p, f, o) {
  var q = sweep(f), A = o.arc * RAD, h; g.translate(-o.r * 0.55, 0); g.rotate(o.a * RAD);
  if (o.glow) glow(g, o.r * 0.7, 0, o.r, p.c0, 0.4 * (1 - f)); cres(g, o.r, o.w * (1 - q[0] * 0.35), -A / 2 + A * q[0], h = -A / 2 + A * q[1], p);
  if (o.g && f < 0.6) gly(g, o.g, Math.cos(h) * (o.r - 3), Math.sin(h) * (o.r - 3), h, 0.75 * o.gs || 0.75, p, 1); } });
kd('cut', { dur: 0.17, hit: 0.25, o: { len: 26, w: 2.6, a: -38 }, why: '곧게 한 줄 긋기', draw: function (g, p, f, o) {
  var q = sweep(f); g.rotate(o.a * RAD); if (o.glow) glow(g, 0, 0, o.len * 0.42, p.c0, 0.42 * (1 - f)); blade(g, -o.len / 2 + o.len * q[0], -o.len / 2 + o.len * q[1], o.w, p); } });
kd('cross', { dur: 0.24, hit: 0.25, o: { len: 24, w: 2.4, a: 40 }, why: '엇갈려 두 번 긋기', draw: function (g, p, f, o) {
  for (var i = 0; i < 2; i++) { var q = f * 1.5 - i * 0.42; if (q <= 0 || q >= 1) continue; q = sweep(q); g.save(); g.rotate((i ? -o.a : o.a) * RAD); blade(g, -o.len / 2 + o.len * q[0], -o.len / 2 + o.len * q[1], o.w, p); g.restore(); } } });
kd('stab', { dur: 0.17, hit: 0.3, o: { len: 20, w: 3, a: 0 }, why: '곧은 찌르기 (먼 칸도 닿는다)', draw: function (g, p, f, o) {
  var L = Math.max(o.len, p.L + 1), h = eo(Math.min(1, f * 3)), t = f > 0.35 ? (f - 0.35) / 0.65 : 0; g.rotate(o.a * RAD);
  blade(g, -L + 5 + L * t * 0.95, -L + 5 + L * h, o.w * (1 - t * 0.5), p); if (o.g && f < 0.55) gly(g, o.g, -4 + 5 * h, 0, 0, o.gs || 0.8, p, 1);
  if (f > 0.22) { var q = (f - 0.22) / 0.78; g.globalAlpha = 1 - q; g.beginPath(); g.moveTo(1 - q * 2, -2 - q * 5); g.lineTo(5 + q * 2, 0); g.lineTo(1 - q * 2, 2 + q * 5); g.lineWidth = 1; g.strokeStyle = p.c2; g.stroke(); } } });
kd('flurry', { dur: 0.3, hit: 0.18, o: { n: 4, len: 17, w: 2.2, gap: 3.4 }, why: '잇달아 찌르기', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * (1 + (o.n - 1) * 0.42) - i * 0.42, y = (i % 2 ? 1 : -1) * (Math.floor((i + 1) / 2)) * o.gap, L; if (q <= 0 || q >= 1) continue; L = Math.max(o.len, p.L); g.save(); g.translate(0, y); g.rotate(-y * 0.03); blade(g, -L + 5 + L * (q > 0.4 ? (q - 0.4) / 0.6 : 0), -L + 6 + L * eo(Math.min(1, q * 2.6)), o.w, p); g.restore(); } } });
kd('fist', { dur: 0.18, hit: 0.35, o: { g: 'fist', gs: 0.85, rch: 11 }, why: '주먹 하나 (g 로 다른 것도)', draw: function (g, p, f, o) {
  var q = eo(Math.min(1, f / 0.42)), b = f > 0.5 ? (f - 0.5) / 0.5 : 0, x = -o.rch * (1 - q) - b * 4, i;
  for (i = -1; i < 2; i++) { g.save(); g.translate(0, i * 2.8); trail(g, x - 4, (9 - Math.abs(i) * 3) * (1 - b), 1.7, i ? p.c1 : p.c0, 0.8 * (1 - b)); g.restore(); }
  if (f > 0.3 && f < 0.85) { g.globalAlpha = 1; pop(g, x + 5, 0, 3 + (f - 0.3) * 13, p.c2, p.c0, 4, 0.4); } gly(g, o.g, x, 0, 0, o.gs * (0.85 + 0.25 * q), p, 1 - b * b); } });
kd('rush', { dur: 0.32, hit: 0.15, o: { n: 5, g: 'fist', gs: 0.62, sp: 6 }, why: '연타 (주먹 · 발 · 무엇이든)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * (1 + (o.n - 1) * 0.3) - i * 0.3, y, x; if (q <= 0 || q >= 1) continue; y = (hs(i, p.sd) - 0.5) * 2 * o.sp; if (i % 2 === (y > 0 ? 1 : 0)) y = -y; x = -11 + 12 * eo(Math.min(1, q * 2)); g.save(); g.translate(0, y); trail(g, x - 3, 8 * (1 - q), 2.4, p.c1, 0.75); if (q > 0.4) { g.globalAlpha = 1; pop(g, x + 4, 0, 2 + q * 3, p.c2, p.c0, 4, i); } gly(g, o.g, x, 0, y * -0.04, o.gs, p, q > 0.6 ? (1 - q) / 0.4 : 1); g.restore(); } } });
kd('palm', { dur: 0.22, hit: 0.35, o: { g: 'palm', gs: 1, n: 3, r: 9 }, why: '손바닥과 밀려가는 기운', draw: function (g, p, f, o) {
  var q = eo(Math.min(1, f / 0.4)), i, u, r; for (i = 0; i < o.n; i++) { u = (f - 0.2 - i * 0.13) / 0.55; if (u <= 0 || u >= 1) continue; r = 3 + o.r * u; g.beginPath(); g.ellipse(-2 + u * 7, 0, r * 0.42, r, 0, -PI * 0.42, PI * 0.42); ink2(g, 1.8 * (1 - u) + 0.4, i % 2 ? p.c2 : p.c0, 1 - u * 0.6); }
  gly(g, o.g, -9 + 8 * q, 0, 0, o.gs * (0.7 + 0.3 * q), p, f > 0.55 ? (1 - f) / 0.45 : 1); } });
kd('claw', { dur: 0.2, hit: 0.25, o: { n: 3, r: 15, w: 2.4, gap: 4, a: -20 }, why: '할퀴기 (줄 셋)', draw: function (g, p, f, o) {
  var i, q; g.rotate(o.a * RAD); for (i = 0; i < o.n; i++) { q = cl(f * 1.25 - i * 0.07, 0, 1); if (q <= 0 || q >= 1) continue; q = sweep(q); g.save(); g.translate(-o.r + 1 + (i - (o.n - 1) / 2) * o.gap, (i - (o.n - 1) / 2) * 1.2); cres(g, o.r, o.w, -0.62 + 1.24 * q[0], -0.62 + 1.24 * q[1], p); g.restore(); } } });
kd('swing', { dur: 0.22, hit: 0.32, o: { g: 'club', gs: 1, r: 11, w: 4, arc: 165, a: 0 }, why: '무엇이든 크게 휘두르기 (g)', draw: function (g, p, f, o) {
  var q = sweep(f), A = o.arc * RAD, h = -A / 2 + A * q[1]; g.translate(-o.r * 0.7, 0); g.rotate(o.a * RAD);
  cres(g, o.r + 2, o.w * (1 - q[0] * 0.4), -A / 2 + A * q[0], h - 0.1, p, 0.85); gly(g, o.g, Math.cos(h) * (o.r - 2), Math.sin(h) * (o.r - 2), h, o.gs, p, f > 0.45 ? cl((0.78 - f) / 0.33, 0, 1) : 1); } });
kd('smash', { fr: 'up', dur: 0.25, hit: 0.36, o: { g: 'hammer', gs: 1, h: 13 }, why: '위에서 내려찍기 (g)', draw: function (g, p, f, o) {
  var q = Math.min(1, f / 0.38), e = q * q, x = -9 + 8 * e, y = -o.h + (o.h + 1) * e, r = -1.9 + 2.3 * e, u;
  if (q > 0.25 && f < 0.7) { g.save(); g.translate(-9, 2); cres(g, o.h + 1, 4 * (1 - f), -1.7 + (f > 0.4 ? (f - 0.4) * 3 : 0), -1.75 + 1.7 * e, p, 0.8); g.restore(); }
  if (f > 0.36) { u = (f - 0.36) / 0.64; g.beginPath(); g.ellipse(1, 7, 3 + 9 * eo(u), 1.2 + 3 * eo(u), 0, 0, TAU); ink2(g, 1.6 * (1 - u) + 0.3, p.c0, 1 - u); }
  gly(g, o.g, x, y, r, o.gs, p, f > 0.7 ? (1 - f) / 0.3 : 1); } });
kd('rise', { fr: 'up', dur: 0.2, hit: 0.35, o: { r: 11, w: 4 }, why: '아래에서 올려베기', draw: function (g, p, f, o) {
  var q = sweep(f), h = 1.5 - 2.7 * q[1]; g.translate(-o.r * 0.5, 0); if (o.glow) glow(g, o.r * 0.6, 0, o.r, p.c0, 0.4 * (1 - f)); g.scale(1, -1); cres(g, o.r, o.w * (1 - q[0] * 0.4), -1.5 + 2.7 * q[0], -h, p); if (o.g && f < 0.65) gly(g, o.g, Math.cos(-h) * o.r, Math.sin(-h) * o.r, -h + 1.2, o.gs || 0.9, p, 1); } });
kd('whip', { dur: 0.25, hit: 0.42, o: { amp: 8, w: 1.7, g: '' }, why: '채찍 (g: 끝에 다는 것)', draw: function (g, p, f, o) {
  var q = f < 0.42 ? eo(f / 0.42) : 1 - Math.pow((f - 0.42) / 0.58, 1.6), L = (p.L + 1) * q, A = o.amp * (f < 0.42 ? 1 - f / 0.42 : (f - 0.42) * 1.2), x0 = -p.L + 3; if (L < 3) return;
  g.beginPath(); g.moveTo(x0, 1); g.bezierCurveTo(x0 + L * 0.35, -A * 1.6, x0 + L * 0.65, A * 1.7, x0 + L - 3, 0); ink2(g, o.w, p.c0, 1); g.lineWidth = o.w * 0.35; g.strokeStyle = p.c2; g.stroke();
  if (o.g) gly(g, o.g, x0 + L - 1, 0, 0, o.gs || 0.8, p, 1); if (f > 0.34 && f < 0.72) { g.globalAlpha = 1; pop(g, 1, 0, 2.5 + (f - 0.34) * 14, p.c2, p.c0, 4, 0.5); } } });
kd('chain', { dur: 0.28, hit: 0.4, o: { g: 'ball', gs: 0.9, w: 1.5 }, why: '사슬 끝에 단 것 (g)', draw: function (g, p, f, o) {
  var q = f < 0.4 ? eo(f / 0.4) : 1 - Math.pow((f - 0.4) / 0.6, 1.5), L = (p.L - 3) * q, x0 = -p.L + 3, y = Math.sin(f * 14) * (1 - q) * 6;
  g.beginPath(); g.moveTo(x0, 0); g.quadraticCurveTo(x0 + L / 2, y, x0 + L, 0); g.globalAlpha = 1; g.lineCap = 'butt'; g.lineWidth = o.w + 1.6; g.strokeStyle = INK; g.stroke(); g.lineWidth = o.w + 0.5; g.strokeStyle = p.c1; g.stroke(); g.setLineDash([2.2, 1.5]); g.strokeStyle = p.c0; g.stroke(); g.setLineDash([]);
  gly(g, o.g, x0 + L, 0, f * (o.spin || 0), o.gs, p, 1); if (f > 0.34 && f < 0.7) { g.globalAlpha = 1; pop(g, x0 + L + 4, 0, 2 + (f - 0.34) * 14, p.c2, p.c0, 4, 0.5); } } });
kd('saw', { dur: 0.28, hit: 0.15, o: { g: 'saw', gs: 1.1, n: 6, spin: 30 }, why: '도는 톱과 튀는 불똥', draw: function (g, p, f, o) {
  var x = -6 + 6 * eo(Math.min(1, f * 2)), i, u, a; for (i = 0; i < o.n; i++) { u = (f * 2.2 + i / o.n) % 1; a = 2.2 + hs(i, p.sd) * 1.1; g.save(); g.translate(x + 2, 2); g.rotate(a); blade(g, 3 + u * 11, 6 + u * 13, 1.2 * (1 - u), p, 1 - u * 0.5); g.restore(); }
  gly(g, o.g, x, 0, p.t * o.spin, o.gs, p, f > 0.75 ? (1 - f) / 0.25 : 1); } });
kd('bash', { dur: 0.2, hit: 0.35, o: { g: 'shield', gs: 1.05, rch: 9 }, why: '방패 밀치기', draw: function (g, p, f, o) {
  var q = eo(Math.min(1, f / 0.4)), x = -o.rch * (1 - q) - 2, u = (f - 0.3) / 0.7; if (u > 0) { g.beginPath(); g.ellipse(x + 2 + u * 7, 0, 3 + u * 3, 6 + u * 7, 0, -1.2, 1.2); ink2(g, 2.4 * (1 - u) + 0.3, p.c2, 1 - u); }
  gly(g, o.g, x, 0, 0, o.gs, p, f > 0.65 ? (1 - f) / 0.35 : 1); } });
kd('bite', { fr: 'up', dur: 0.22, hit: 0.42, o: { r: 9, n: 4 }, why: '위아래 이빨로 물기', draw: function (g, p, f, o) {
  var q = f < 0.42 ? f / 0.42 : 1, op = (1 - q * q) * 9 + (f > 0.6 ? (f - 0.6) * 8 : 0), i, k, x, w = o.r * 2 / o.n, a = f > 0.7 ? (1 - f) / 0.3 : 1;
  for (k = -1; k < 2; k += 2) { g.beginPath(); g.moveTo(-o.r, k * (op + 3)); g.quadraticCurveTo(0, k * (op + 6.5), o.r, k * (op + 3)); for (i = o.n; i > 0; i--) { x = -o.r + i * w; g.lineTo(x, k * (op + 2.4 + (1 - Math.pow(x / o.r, 2)))); g.lineTo(x - w / 2, k * (op - 1.8)); } g.lineTo(-o.r, k * (op + 2.4)); g.closePath(); g.lineJoin = 'miter'; g.globalAlpha = a; g.lineWidth = 1.7; g.strokeStyle = p.c1; g.stroke(); g.fillStyle = p.c2; g.fill(); g.beginPath(); g.moveTo(-o.r, k * (op + 3)); g.quadraticCurveTo(0, k * (op + 6.5), o.r, k * (op + 3)); g.lineWidth = 1.7; g.strokeStyle = p.c0; g.stroke(); } } });
kd('spin', { fr: 'up', at: 'u', dur: 0.26, hit: 0.3, o: { r: 15, w: 4, n: 2 }, why: '제자리에서 한 바퀴 돌며 베기', draw: function (g, p, f, o) {
  var i, h = f * 7.4, L = 2.1 * Math.sin(Math.min(1, f * 1.15) * PI); g.translate(0, 3); g.scale(1, 0.62); for (i = 0; i < o.n; i++) cres(g, o.r, o.w, h + i * TAU / o.n - L, h + i * TAU / o.n, p, f > 0.75 ? (1 - f) / 0.25 : 1); } });
kd('dash', { dur: 0.2, hit: 0.25, o: { n: 3, gap: 4, over: 12, w: 2.4 }, why: '꿰뚫고 지나가는 줄기 (빠른 이)', draw: function (g, p, f, o) {
  var i, y, L = p.L + o.over, q; for (i = 0; i < o.n; i++) { q = cl(f * 1.2 - (i ? 0.1 : 0), 0, 1); if (q <= 0 || q >= 1) continue; y = i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) * o.gap : 0; g.save(); g.translate(-p.L + 4, y); blade(g, L * (q > 0.3 ? (q - 0.3) / 0.7 : 0), L * eo(Math.min(1, q * 2.4)) - (i ? 5 : 0), i ? o.w * 0.5 : o.w, p); g.restore(); } } });
kd('grip', { fr: 'up', dur: 0.28, hit: 0.5, o: { r: 9, n: 3 }, why: '보이지 않는 힘으로 조이기', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * 1.5 - i * 0.18, 0, 1), r; if (q <= 0 || q >= 1) continue; r = 2.5 + o.r * (1 - q * q); g.beginPath(); g.ellipse(0, 1, r, r * 0.72, i * 0.5 - 0.4, q * 2 + i * 2.1, q * 2 + i * 2.1 + 3.4); g.lineCap = 'round'; g.globalAlpha = 0.45 + q * 0.55; g.lineWidth = 1.7; g.strokeStyle = i % 2 ? p.c2 : i ? p.c1 : p.c0; g.stroke(); } glow(g, 0, 0, 9, p.c0, 0.5 * Math.sin(f * PI)); } });
kd('blast', { fr: 'up', dur: 0.26, hit: 0.1, o: { r: 11, n: 7 }, why: '그 자리에서 터지기', draw: function (g, p, f, o) {
  var r = o.r * eo(Math.min(1, f * 1.3)), i, a, q = 1 - f * f; g.globalAlpha = 0.8 * q; g.beginPath(); for (i = 0; i < o.n; i++) { a = i / o.n * TAU + p.sd; g.moveTo(Math.cos(a) * r * 0.75 + 4.6 * (1 - f * 0.7), Math.sin(a) * r * 0.62); g.arc(Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.62, 4.6 * (1 - f * 0.7), 0, TAU); } g.fillStyle = p.c1; g.fill(); g.globalAlpha = q * INKA; pop(g, 0, 0, r + 1.6, INK, INK, 6, p.sd); g.globalAlpha = q; pop(g, 0, 0, r, p.c0, p.c2, 6, p.sd); if (f < 0.45) pop(g, 0, 0, r * 0.62, p.c2, p.c2, 5, p.sd + 1); } });
kd('pillar', { fr: 'up', dur: 0.26, hit: 0.25, o: { h: 26, w: 7 }, why: '빛 · 물 · 불 기둥', draw: function (g, p, f, o) {
  var h = o.h * eo(Math.min(1, f * 2.6)), w = o.w * (1 - f * f) * 0.5, b = 8, i, k; for (i = 0; i < 3; i++) { k = [1, 0.66, 0.3][i]; g.globalAlpha = [0.55, 0.85, 1][i] * (1 - f * 0.5); g.beginPath(); g.moveTo(-w * k, b); g.quadraticCurveTo(-w * k * 1.2, b - h * 0.6, 0, b - h * (i ? 0.95 : 1)); g.quadraticCurveTo(w * k * 1.2, b - h * 0.6, w * k, b); g.closePath(); g.fillStyle = [p.c1, p.c0, p.c2][i]; g.fill(); }
  g.globalAlpha = 1 - f; ell(g, 0, b, 3 + o.w * f, 1.2 + 2.4 * f, 1.2, p.c0); } });
kd('spike', { fr: 'up', dur: 0.28, hit: 0.3, o: { n: 3, g: 'thorn', gs: 1.05, gap: 5 }, why: '땅에서 솟는 가시 (g)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * 1.25 - i * 0.09, 0, 1), k = q < 0.35 ? eo(q / 0.35) : 1, a = q > 0.7 ? (1 - q) / 0.3 : 1, x = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * o.gap; if (q <= 0) continue; g.save(); g.translate(x, 8); g.rotate(x * 0.045); g.scale(1, k); gly(g, o.g, 0, -3.4, 0, o.gs * (i ? 0.8 : 1), p, a); g.restore(); } } });
kd('bind', { fr: 'up', dur: 0.3, hit: 0.35, o: { n: 3, r: 7.5, w: 1.2 }, why: '줄이 몸을 감아 조이기', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * 1.4 - i * 0.12, 0, 1), r; if (q <= 0 || q >= 1) continue; r = o.r * (1.6 - 0.7 * eo(Math.min(1, q * 1.8))); g.beginPath(); g.ellipse(0, -3 + i * 4, r, r * 0.34, (i - 1) * 0.16, -1 + q * 3, -1 + q * 3 + 5); ink2(g, o.w, i % 2 ? p.c2 : p.c0, q > 0.7 ? (1 - q) / 0.3 : 1); } } });
kd('glitch', { dur: 0.2, hit: 0.25, o: { n: 5, len: 22, a: -30 }, why: '끊긴 듯 어긋난 조각 베기', draw: function (g, p, f, o) {
  var i, st = Math.floor(f * 5), h; g.rotate(o.a * RAD); for (i = 0; i < o.n; i++) { h = hs(i, p.sd + st); if (h < f * 0.55) continue; g.globalAlpha = INKA; g.fillStyle = INK; var x = -o.len / 2 + o.len * i / o.n, y = (hs(i + 9, p.sd + st) - 0.5) * 6, w = o.len / o.n + 1; g.fillRect(x - 0.5, y - 1.7, w + 1, 3.4); g.globalAlpha = 1; g.fillStyle = i % 3 ? p.c0 : p.c2; g.fillRect(x, y - 1.1, w, 2.2); g.fillStyle = p.c1; g.fillRect(x + 1.2, y + 1.6, w * 0.6, 0.8); } } });

kd('arrow', { fly: 1, dur: 0.11, o: { len: 10, n: 1, gap: 4, w: 2.4, g: '', wood: '#a8754a' }, why: '화살', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.16) - i * 0.16, 0, 1), x = 5 + (p.L - 5) * q, y = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * o.gap * (1 - q * 0.6), L = o.len; if (q <= 0 || (q >= 1 && o.n > 1)) continue; g.save(); g.translate(0, y);
    trail(g, x - 2, Math.min(x - 4, 17), o.w, p.c0, 0.6); g.globalAlpha = 1; g.beginPath(); g.moveTo(x - L, 0); g.lineTo(x, 0); ink2(g, 0.9, o.wood, 1); if (o.g) gly(g, o.g, x, 0, 0, o.gs || 0.8, p, 1); else { g.beginPath(); g.moveTo(x + 3, 0); g.lineTo(x - 1.6, -1.8); g.lineTo(x - 0.4, 0); g.lineTo(x - 1.6, 1.8); g.closePath(); ink2(g, 0.4, p.c1, 1); g.fillStyle = p.c2; g.fill(); }
    if (p.e) dot(g, x, 0, 1.6, p.e); g.beginPath(); g.moveTo(x - L, 0); g.lineTo(x - L - 2.4, -1.9); g.lineTo(x - L + 1.6, -1.1); g.lineTo(x - L + 2.4, 0); g.lineTo(x - L + 1.6, 1.1); g.lineTo(x - L - 2.4, 1.9); g.closePath(); g.fillStyle = p.c0; g.fill(); g.restore(); } } });
kd('bullet', { fly: 1, dur: 0.13, hit: 0.5, o: { n: 1, w: 1.5, len: 13, gap: 1.6, muz: 5.5 }, why: '총알과 총구의 불', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * (1 + (o.n - 1) * 0.5) - i * 0.5, x, y; if (q <= 0 || q >= 1) continue; y = (i ? (i % 2 ? 1 : -1) : 0) * o.gap; g.save(); g.translate(0, y); if (q < 0.55) { g.globalAlpha = 1; g.save(); g.translate(8, 0); g.scale(1.3, 0.8); pop(g, 1, 0, o.muz * (1 - q), p.c0, p.c2, 5, i); g.restore(); } x = 9 + (p.L - 7) * Math.min(1, q * 2); if (q < 0.6) blade(g, Math.max(8, x - o.len), x, o.w, p); g.restore(); } } });
kd('throw', { fly: 1, dur: 0.12, o: { g: 'rock', gs: 0.9, h: 0, spin: 0, tr: 12, w: 3, n: 1, gap: 4 }, why: '무엇이든 던지기 (g · h 포물선 · spin 돌기)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.18) - i * 0.18, 0, 1), x = 5 + (p.L - 5) * q, y = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * o.gap * (1 - q * 0.5) - Math.sin(q * PI) * o.h * p.uy; if (q <= 0 || (q >= 1 && o.n > 1)) continue; g.save(); g.translate(0, y); if (o.h) g.rotate(-Math.cos(q * PI) * o.h * 0.03 * p.uy); trail(g, x, Math.min(x - 4, o.tr), o.w, p.c0, 0.5); g.restore(); gly(g, o.g, x, y, o.spin * f + (o.rot || 0) * RAD, o.gs, p, 1); } } });
kd('disc', { fly: 1, dur: 0.3, hit: 0.42, o: { g: 'disc', gs: 0.9, h: 6, spin: 22 }, why: '갔다가 돌아오는 원반 (g)', draw: function (g, p, f, o) {
  var q = f < 0.42 ? f / 0.42 : 1 - (f - 0.42) / 0.58, b = f < 0.42 ? -1 : 1, i, L = Math.max(p.L, 24); for (i = 2; i >= 0; i--) { var u = cl(f - i * 0.05, 0, 1), v = u < 0.42 ? u / 0.42 : 1 - (u - 0.42) / 0.58, x = 5 + (L - 5) * v, y = b * Math.sin(v * PI) * o.h; if (i) { g.globalAlpha = 0.4 / i; dot(g, x, y, 3 * o.gs, p.c0); } else gly(g, o.g, x, y, f * o.spin, o.gs, p, 1); } } });
kd('beam', { fly: 1, dur: 0.2, hit: 0.3, o: { w: 4, n: 1, gap: 2.6, y: 0 }, why: '곧은 빛줄기 (n:2 면 두 눈에서)', draw: function (g, p, f, o) {
  var x1 = 6 + (p.L - 5) * eo(Math.min(1, f * 3.4)), w = o.w * (f < 0.3 ? 1 : 1 - (f - 0.3) / 0.7), i, k, y; if (w <= 0.1) return; for (k = 0; k < o.n; k++) { y = o.n > 1 ? (k - (o.n - 1) / 2) * o.gap : 0; for (i = 0; i < 3; i++) { g.globalAlpha = [0.5, 0.95, 1][i]; g.beginPath(); g.moveTo(6, y * 0.6); g.lineTo(x1, y); g.lineCap = 'round'; g.lineWidth = w * [1.5, 1, 0.42][i]; g.strokeStyle = [p.c1, p.c0, p.c2][i]; g.stroke(); } } glow(g, 6, 0, o.w * 1.5, p.c0, 0.6 * (1 - f)); if (x1 > p.L - 2) { g.globalAlpha = 1; pop(g, p.L, 0, 3 + w * 1.3, p.c2, p.c0, 5, f * 4); } } });
kd('orb', { fly: 1, dur: 0.14, o: { r: 3.2, h: 0, n: 1, gap: 5, tr: 15 }, why: '마법알 (빛 꼬리)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.2) - i * 0.2, 0, 1), x = 5 + (p.L - 5) * q, y = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * Math.sin(q * PI) * o.gap - Math.sin(q * PI) * o.h * p.uy; if (q <= 0 || (q >= 1 && o.n > 1)) continue; g.save(); g.translate(0, y); trail(g, x, Math.min(x - 3, o.tr), o.r * 1.9, p.c1, 0.55); trail(g, x, Math.min(x - 3, o.tr * 0.6), o.r * 1.1, p.c0, 0.8); glow(g, x, 0, o.r * 2.3, p.c0, 0.55); g.globalAlpha = 1; dot(g, x, 0, o.r, p.c1); dot(g, x, 0, o.r * 0.8, p.c0); dot(g, x + o.r * 0.15, -o.r * 0.15, o.r * 0.42, p.c2); if (p.e) ell(g, x, 0, o.r, o.r, 0.7, p.e); g.restore(); } } });
kd('fire', { fly: 1, dur: 0.14, o: { gs: 0.85, tr: 14 }, why: '불덩이', draw: function (g, p, f, o) {
  var x = 5 + (p.L - 5) * f, i; glow(g, x, 0, 9 * o.gs, p.c0, 0.6); for (i = 3; i > 0; i--) { g.globalAlpha = 0.75 - i * 0.18; dot(g, x - i * 3.4, Math.sin(p.t * 50 + i * 2) * 1.5, (3.6 - i * 0.7) * o.gs, i > 1 ? p.c1 : p.c0); } gly(g, 'flame', x, 0, PI / 2 + Math.sin(p.t * 60) * 0.12, o.gs, p, 1); } });
kd('zap', { fly: 1, dur: 0.18, hit: 0.2, o: { w: 2.2, jit: 4.5, n: 1 }, why: '번개 줄기', draw: function (g, p, f, o) {
  var k, i, m = Math.max(4, Math.round(p.L / 7)), jt = o.jit * Math.min(1, p.L / 28), st = p.calm ? 0 : Math.floor(f * 3), y; for (k = 0; k < o.n; k++) { g.beginPath(); g.moveTo(5, 0); for (i = 1; i < m; i++) { y = (i % 2 ? 1 : -1) * jt * (0.35 + hs(i + k * 7, p.sd + st) * 0.8); g.lineTo(5 + (p.L - 5) * i / m, y + (k ? (k % 2 ? 3 : -3) : 0)); } g.lineTo(p.L, 0); g.lineJoin = 'miter'; g.globalAlpha = (1 - f * f) * 0.9; g.lineWidth = o.w * (k ? 0.6 : 1) + 1; g.strokeStyle = p.c1; g.stroke(); g.lineWidth = o.w * (k ? 0.6 : 1); g.strokeStyle = p.c0; g.stroke(); g.lineWidth = o.w * 0.36; g.strokeStyle = p.c2; g.stroke(); } g.globalAlpha = 1 - f; pop(g, p.L, 0, 5, p.c2, p.c0, 5, p.sd + st); } });
kd('water', { fly: 1, dur: 0.22, hit: 0.4, o: { w: 4.6, amp: 2.4 }, why: '물줄기', draw: function (g, p, f, o) {
  var h = eo(Math.min(1, f * 2.4)), t = f > 0.42 ? (f - 0.42) / 0.58 : 0, i, k, x, y, n = 9, a = 5 + (p.L - 5) * t, b = 5 + (p.L - 4) * h, w; if (b - a < 1) return;
  for (k = 0; k < 3; k++) { g.beginPath(); for (i = 0; i <= n; i++) { x = a + (b - a) * i / n; w = o.w * 0.5 * [1.25, 0.9, 0.3][k] * Math.sin(PI * (0.12 + 0.8 * i / n)); y = Math.sin(x * 0.42 - p.t * 40) * o.amp * (1 - t); if (i) g.lineTo(x, y - w); else g.moveTo(x, y - w); } for (i = n; i >= 0; i--) { x = a + (b - a) * i / n; w = o.w * 0.5 * [1.25, 0.9, 0.3][k] * Math.sin(PI * (0.12 + 0.8 * i / n)); g.lineTo(x, Math.sin(x * 0.42 - p.t * 40) * o.amp * (1 - t) + w); } g.closePath(); g.globalAlpha = k ? 1 : 0.85; g.fillStyle = [p.c1, p.c0, p.c2][k]; g.fill(); } } });
kd('gust', { fly: 1, dur: 0.15, o: { r: 8, w: 3.2, n: 1 }, why: '날아가는 바람 칼날', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.25) - i * 0.25, 0, 1); if (q <= 0 || (q >= 1 && o.n > 1)) continue; g.save(); g.translate(5 + (p.L - 5) * q - o.r * 0.8, 0); cres(g, o.r * (0.6 + 0.4 * q), o.w, -1.1, 1.1, p, 0.95); g.restore(); } } });
kd('pulse', { fly: 1, dur: 0.24, hit: 0.5, o: { n: 3, r: 7, w: 1.6 }, why: '퍼져 가는 소리 · 기운의 고리', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * 1.5 - i * 0.2, r; if (q <= 0 || q >= 1) continue; r = 2 + o.r * q; g.beginPath(); g.ellipse(5 + (p.L - 4) * eo(q), 0, r * 0.5, r, 0, -1.25, 1.25); ink2(g, o.w * (1.2 - q), i % 2 ? p.c2 : p.c0, 1 - q * q); } } });
kd('thread', { fly: 1, dur: 0.24, hit: 0.3, o: { n: 5, fan: 13, w: 0.7 }, why: '여러 가닥의 실', draw: function (g, p, f, o) {
  var h = eo(Math.min(1, f * 3)), i, y, a = f > 0.55 ? (1 - f) / 0.45 : 1; for (i = 0; i < o.n; i++) { y = (o.n > 1 ? i / (o.n - 1) - 0.5 : 0) * o.fan; g.beginPath(); g.moveTo(5, 0); g.quadraticCurveTo(5 + p.L * 0.5 * h, y * 1.3 * (1 - f), 5 + p.L * h, y * h); ink2(g, o.w, i % 2 ? p.c2 : p.c0, a); if (f > 0.25 && f < 0.75) { var u = cl((f - 0.25) * 2.2 - i * 0.07, 0, 1); dot(g, 5 + p.L * h * u, y * u, 0.9, p.c2); } } } });
kd('web', { fly: 1, dur: 0.26, hit: 0.34, o: { gs: 1, w: 1 }, why: '거미줄 (날아가 펼쳐진다)', draw: function (g, p, f, o) {
  var h = Math.min(1, f / 0.34), x = 6 + (p.L - 6) * h, a = f > 0.6 ? (1 - f) / 0.4 : 1; g.beginPath(); g.moveTo(5, 0); g.quadraticCurveTo(5 + (x - 5) * 0.5, 2.6 * Math.sin(f * 20), x, 0); ink2(g, o.w, p.c0, a * (f > 0.5 ? 0.6 : 1)); gly(g, 'web', x, 0, 0.3, o.gs * (0.3 + 0.75 * eo(cl((f - 0.24) / 0.3, 0, 1))), p, a); } });
kd('swarm', { fly: 1, dur: 0.24, hit: 0.62, o: { g: 'bat', n: 5, gs: 0.5, amp: 6 }, why: '작은 것들의 떼 (g)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * 1.5 - i * 0.5 / o.n, 0, 1), x, y; if (q <= 0 || q >= 1) continue; x = 4 + (p.L - 2) * q; y = Math.sin(q * 5 + i * 2.4) * o.amp * Math.sin(q * PI) + (hs(i, p.sd) - 0.5) * 5; gly(g, o.g, x, y, Math.sin(p.t * 40 + i) * 0.25, o.gs * (0.8 + 0.4 * hs(i + 4, p.sd)), p, q > 0.85 ? (1 - q) / 0.15 : 1); } } });
kd('drop', { fr: 'up', dur: 0.22, hit: 0.5, o: { g: 'rock', gs: 1.1, h: 30, n: 1, gap: 7, lean: 6, spin: 0, rot: 90, tr: 1 }, why: '하늘에서 떨어지기 (g)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.16) - i * 0.16, 0, 1), e = Math.min(1, q / 0.5), x = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * o.gap, u; e = e * e; if (q <= 0 || q >= 1) continue; u = q > 0.5 ? (q - 0.5) / 0.5 : 0; g.save(); g.translate(x - o.lean * (1 - e), 3 - o.h * (1 - e)); if (!u && o.tr) { g.save(); g.rotate(Math.atan2(o.h, o.lean)); trail(g, 0, 12, 4 * o.gs, p.c0, 0.55); g.restore(); } gly(g, o.g, 0, 0, o.rot * RAD + o.spin * f, o.gs, p, 1 - u); g.restore(); } } });
kd('wave', { fly: 1, dur: 0.26, hit: 0.6, o: { g: 'thorn', gs: 0.85, n: 5 }, why: '땅을 타고 솟아 가는 줄 (g)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * 1.7 - i * 0.7 / o.n, k, x = 7 + (p.L - 7) * (i + 1) / o.n; if (q <= 0 || q >= 1) continue; k = q < 0.3 ? eo(q / 0.3) : 1; g.save(); g.translate(x, 0); g.scale(1, p.up * p.flip); g.rotate(-p.a); g.translate(0, 6); g.scale(1, k); gly(g, o.g, 0, -3, (hs(i, p.sd) - 0.5) * 0.5, o.gs * (0.6 + 0.45 * (i + 1) / o.n), p, q > 0.6 ? (1 - q) / 0.4 : 1); g.restore(); } } });

al('wide', 'slash', { r: 13, w: 4.8, arc: 190, dur: 0.22 }, '넓은 베기'); al('nick', 'slash', { r: 7.5, w: 2.4, arc: 120, dur: 0.15 }, '좁고 빠른 베기'); al('axe', 'swing', { g: 'axe' }, '도끼'); al('scythe', 'swing', { g: 'scythe', arc: 190 }, '낫');
al('kick', 'swing', { g: 'foot', gs: 0.8, r: 9, w: 3.4, arc: 140, dur: 0.19 }, '돌려차기'); al('stomp', 'smash', { g: 'foot', h: 15 }, '밟기'); al('jab', 'fist', { gs: 0.8, dur: 0.14 }, '짧은 주먹'); al('front', 'fist', { g: 'foot' }, '앞차기');
al('shuriken', 'throw', { g: 'shuri', spin: 16, gs: 0.8 }, '수리검'); al('knife', 'throw', { g: 'knife', gs: 0.95 }, '던진 칼'); al('card', 'throw', { g: 'card', spin: 9, w: 2 }, '카드'); al('note', 'throw', { g: 'note', h: 5, tr: 0, dur: 0.16 }, '음표'); al('page', 'throw', { g: 'page', spin: 5, h: 3, tr: 8 }, '책장'); al('charm', 'throw', { g: 'charm', rot: 90, w: 2.6 }, '부적');
al('ice', 'throw', { g: 'shard', gs: 0.95, w: 2.6 }, '얼음 조각'); al('hand', 'throw', { g: 'hand', gs: 1, w: 7, tr: 24, dur: 0.16 }, '그림자 손'); al('bomb', 'throw', { g: 'bomb', h: 9, spin: 5, dur: 0.16, tr: 0 }, '폭탄 던지기'); al('spear', 'throw', { g: 'spear', gs: 0.8, tr: 18 }, '던진 창'); al('coin', 'throw', { g: 'coin', gs: 0.7, spin: 20 }, '동전'); al('eyebeam', 'beam', { n: 2, w: 1.8, gap: 3 }, '두 눈의 빛');



HF.mark = function (name, d) { d.dur = d.dur || 0.3; d.n = d.n || 5; d.s = d.s || 0.5; M[name] = d; return HF; };
var mk = HF.mark;
mk('spark', { n: 5, dur: 0.2, why: '불똥', fn: function (g, p, f, o) { var i, a, u; for (i = 0; i < o.n; i++) { a = p.la + (i / (o.n - 1 || 1) - 0.5) * 2.7 + (hs(i, p.sd) - 0.5) * 0.4; u = 4 + eo(f) * (6 + hs(i + 3, p.sd) * 9) * o.sp; g.save(); g.rotate(a); blade(g, u, u + (3 + hs(i + 6, p.sd) * 6) * (1 - f * 0.8), 1.35 * (1 - f * 0.5), p); g.restore(); } } });
mk('pow', { n: 5, dur: 0.18, why: '크게 튀는 별', fn: function (g, p, f, o) { g.globalAlpha = INKA * (1 - f); pop(g, 0, 0, (5 + 7 * eo(f)) * o.sp + 1.4, INK, INK, o.n, p.sd); g.globalAlpha = 1 - f * f; pop(g, 0, 0, (5 + 7 * eo(f)) * o.sp, p.c0, p.c2, o.n, p.sd); } });
mk('ring', { n: 1, dur: 0.22, why: '퍼지는 고리', fn: function (g, p, f, o) { for (var i = 0; i < o.n; i++) { var u = cl(f * (1 + i * 0.3) - i * 0.25, 0, 1); if (u <= 0 || u >= 1) continue; g.beginPath(); g.arc(0, 0, (3 + 9 * eo(u)) * o.sp, 0, TAU); ink2(g, 1.8 * (1 - u) + 0.3, i % 2 ? p.c2 : p.c0, 1 - u); } } });
mk('slit', { n: 1, dur: 0.24, why: '베인 자리의 가는 빛', fn: function (g, p, f, o) { g.rotate(p.la - 0.7); blade(g, -9 * o.sp * (1 - f * 0.3), 9 * o.sp * (1 - f * 0.3), 1.8 * (1 - f), p); } });
mk('smoke', { n: 5, dur: 0.33, why: '연기', fn: function (g, p, f, o) { var i, a; g.globalAlpha = 0.62 * (1 - f); g.beginPath(); for (i = 0; i < o.n; i++) { a = hs(i, p.sd) * TAU; var r = (2 + 3 * eo(f)) * (0.7 + hs(i + 5, p.sd) * 0.6) * o.sp, x = Math.cos(a) * 7 * eo(f) * o.sp, y = Math.sin(a) * 4 * eo(f) - f * 5; g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); } g.fillStyle = p.c0; g.fill(); } });
mk('ink', { n: 6, dur: 0.32, why: '먹물 자국', fn: function (g, p, f, o) { var i, a, u; g.globalAlpha = f > 0.6 ? (1 - f) / 0.4 : 0.95; g.beginPath(); for (i = 0; i < o.n; i++) { a = p.la + (hs(i, p.sd) - 0.5) * 3.4; u = (i ? 3 + hs(i + 2, p.sd) * 9 : 0) * eo(Math.min(1, f * 2.2)) * o.sp; var r = (i ? 0.9 + hs(i + 7, p.sd) * 1.3 : 2.8 * eo(Math.min(1, f * 3))) * (1 - f * 0.55) * o.sp; g.moveTo(Math.cos(a) * u + r, Math.sin(a) * u); g.arc(Math.cos(a) * u, Math.sin(a) * u + f * 2, r, 0, TAU); } g.fillStyle = p.c1; g.fill(); } });
mk('crack', { n: 5, dur: 0.35, L: 0, why: '금 가는 땅', fn: function (g, p, f, o) { var i, k, a, r, h = eo(Math.min(1, f * 3)); g.translate(0, 8); g.scale(1, 0.55); g.beginPath(); for (i = 0; i < o.n; i++) { a = (i + hs(i, p.sd) * 0.6) / o.n * TAU; g.moveTo(Math.cos(a) * 2, Math.sin(a) * 2); for (k = 1; k < 4; k++) { r = k * (3 + hs(i + k, p.sd) * 1.8) * h * o.sp; g.lineTo(Math.cos(a + (k % 2 ? 0.28 : -0.22)) * r, Math.sin(a + (k % 2 ? 0.28 : -0.22)) * r); } } g.lineCap = g.lineJoin = 'round'; g.globalAlpha = f > 0.6 ? (1 - f) / 0.4 : 1; g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.8; g.strokeStyle = p.c0; g.stroke(); } });
[['drop', 'drop', 'burst', 6, 0.42, 26, '물방울', ['#6fb8ff', '#2a6ac0', '#eafaff']], ['frost', 'shard', 'burst', 5, 0.55, 4, '얼음 조각', ['#a8e4ff', '#4a98d8', '#ffffff']], ['snow', 'snow', 'fall', 4, 0.5, 0, '눈송이', ['#d8f4ff', '#8ac8f0', '#ffffff']],
  ['petal', 'petal', 'fall', 5, 0.62, 0, '꽃잎', ['#ffb3cf', '#d8628f', '#fff0f6']], ['leaf', 'leaf', 'fall', 5, 0.55, 0, '나뭇잎', ['#8ccf5a', '#3f7a34', '#e8ffc0']], ['feather', 'feather', 'fall', 4, 0.62, 0, '깃털'], ['star', 'star', 'ring', 5, 0.4, 0, '별'], ['shard', 'shard', 'burst', 6, 0.5, 12, '빛 조각'],
  ['chip', 'rock', 'burst', 5, 0.3, 34, '돌 부스러기', ['#b8a68c', '#6a5a4a', '#e8dcc4']], ['flame', 'flame', 'rise', 4, 0.5, 0, '불꽃', ['#ff8a2a', '#c8321e', '#ffe27a']], ['ember', 'drop', 'rise', 5, 0.26, 0, '불티', ['#ffb03a', '#d8481e', '#fff0a0']], ['bubble', 'bubble', 'rise', 5, 0.5, 0, '거품', ['#9fdcff', '#4a9ad0', '#ffffff']],
  ['note', 'note', 'rise', 3, 0.55, 0, '음표'], ['heart', 'heart', 'rise', 3, 0.5, 0, '하트', ['#ff7aa0', '#c8325a', '#ffe0ea']], ['coin', 'coin', 'burst', 5, 0.42, 40, '동전', ['#ffd24a', '#b8801e', '#fff6c0']], ['page', 'page', 'fall', 4, 0.45, 0, '흩어지는 책장'], ['card', 'card', 'burst', 4, 0.5, 14, '흩어지는 카드'],
  ['bat', 'bat', 'rise', 4, 0.5, 0, '박쥐'], ['butterfly', 'butterfly', 'rise', 3, 0.5, 0, '나비'], ['flash', 'flash', 'ring', 4, 0.42, 0, '작은 번개', ['#ffe76a', '#e09a1e', '#ffffff']], ['gear', 'gear', 'burst', 4, 0.42, 34, '톱니', ['#d8a45a', '#7a5030', '#fff0c8']], ['skull', 'skull', 'rise', 2, 0.5, 0, '해골'], ['cube', 'cube', 'burst', 5, 0.42, 24, '네모 조각'], ['bone', 'bone', 'burst', 4, 0.42, 30, '뼈 조각', ['#f0e8d4', '#a89a80', '#ffffff']]
].forEach(function (q) { mk(q[0], { g: q[1], m: q[2], n: q[3], s: q[4], gr: q[5], why: q[6], c: q[7] || null, dur: q[2] === 'burst' || q[2] === 'ring' ? 0.27 : 0.34 }); });
function markDraw(g, p, f, o) {
  var d = p.K, i, a, u, x, y, r, k = f < 0.18 ? f / 0.18 : f > 0.6 ? (1 - f) / 0.4 : 1, s, h;
  if (d.fn) { d.fn(g, p, f, o); return; }
  for (i = 0; i < o.n; i++) { h = hs(i, p.sd); r = 0; s = o.gs * (0.75 + hs(i + 11, p.sd) * 0.5);
    if (d.m === 'burst') { a = p.la + (i / (o.n - 1 || 1) - 0.5) * 2.8 + (h - 0.5) * 0.5; u = (2 + eo(Math.min(1, f * 1.25)) * (7 + hs(i + 3, p.sd) * 7)) * o.sp; x = Math.cos(a) * u; y = Math.sin(a) * u + (d.gr || 0) * f * f * 0.5 - (d.gr ? 5 * f : 0); r = d.gr > 20 ? h * 6 + f * 7 : a; if (d.g === 'drop') r = a + PI / 2 + f; }
    else if (d.m === 'fall') { x = (h - 0.5) * 20 * o.sp + Math.sin(f * 5 + i * 2) * 2.4; y = -9 + hs(i + 3, p.sd) * 7 + f * 13; r = Math.sin(f * 6 + i) * 1.1 + i; }
    else if (d.m === 'rise') { x = (i / (o.n - 1 || 1) - 0.5) * 15 * o.sp + Math.sin(f * 6 + i * 2.1) * 1.8; y = 5 - (h * 4) - eo(f) * (9 + hs(i + 3, p.sd) * 5); r = Math.sin(f * 5 + i) * 0.3; }
    else if (d.m === 'ring') { a = i / o.n * TAU + p.sd; u = (3 + 9 * eo(f)) * o.sp; x = Math.cos(a) * u; y = Math.sin(a) * u * 0.8; r = f * 3 + i; }
    else { x = 0; y = 0; r = o.rot || 0; s *= 0.6 + 0.5 * eo(f); }
    gly(g, o.g || d.g, x, y, r, s * k, p, 1);
  }
}



function isP(x) { return typeof x === 'string' || (Array.isArray(x) && typeof x[0] === 'string' && (x.length === 1 || (x.length === 2 && x[1] && typeof x[1] === 'object' && !Array.isArray(x[1])))); }
function listP(x) { return x == null || x === '' ? [] : isP(x) ? [x] : Array.isArray(x) ? x : []; }
function piece(x, who, P0, S0, mark) {
  var n = typeof x === 'string' ? x : x[0], o = (typeof x === 'string' ? null : x[1]) || {}, q = {}, k, b, d, few = null, al0 = !mark && own(ALIAS, n) ? ALIAS[n] : null, src = mark ? M : K;
  if (al0) { for (k in al0[1]) q[k] = al0[1][k]; n = al0[0]; }
  if (!own(src, n)) { if (!mark && own(M, n)) return piece(x, who, P0, S0, true); bad(who, '모르는 ' + (mark ? '맞는 자리' : '도구') + ' ' + n); return null; }
  d = src[n]; for (k in o) q[k] = o[k]; b = {}; for (k in d.o) b[k] = d.o[k]; for (k in q) b[k] = q[k];
  if (mark) { b.n = b.n == null ? d.n : b.n; b.sp = b.sp == null ? 1 : b.sp; b.gs = b.gs == null ? d.s : b.gs; }
  if (b.g && !own(G, b.g)) { bad(who, '모르는 그림 ' + b.g); b.g = ''; }
  if (b.n > LIM.n) { bad(who, n + ' n ' + b.n + ' > ' + LIM.n); b.n = LIM.n; }
  var dur = +b.dur || d.dur, dl = +b.d || 0, s = (+b.s || 1) * S0;
  if (dur > LIM.dur + 1e-6 || dl > LIM.d + 1e-6 || s > LIM.s + 1e-6) bad(who, n + ' 너무 길거나 크다 (dur ' + dur + ' d ' + dl + ' s ' + s.toFixed(2) + ')');
  if (mark && b.n > 3) { few = {}; for (k in b) few[k] = b[k]; few.n = Math.ceil(b.n * 0.45); }      // 붐빌 때의 수
  return { K: d, k: n, o: b, few: few, mark: !!mark, dur: cl(dur, 0.06, LIM.dur), d: cl(dl, 0, LIM.d), s: cl(s, 0.4, LIM.s), c: pal(o.c || q.c) || (mark && d.c) || P0, x: +b.x || 0, y: +b.y || 0, flip: b.flip ? -1 : 1 };
}
function build(D, aw, who) {
  var A = aw && D.aw ? D.aw : {}, P0 = pal(A.c || D.c) || ['#fff0a0', '#d89a3a', '#ffffff'], S0 = +(A.s || D.s) || 1, H = A.hits || D.hits, out = { steps: [], crit: null }, i;
  function steps(st) {
    var o = st && !Array.isArray(st) && typeof st === 'object' ? st : { fx: st }, P = pal(o.c) || P0, S = { p: [], body: o.body || A.body || D.body || '', snd: o.snd || A.snd || D.snd || '', strike: o.strike || A.strike || D.strike || '', at: 0.05, fly: false }, L = listP(o.fx).concat(listP(A.add)), m = o.hit != null ? o.hit : A.hit != null ? A.hit : D.hit != null ? D.hit : 'spark', r, j;
    for (j = 0; j < L.length; j++) { r = piece(L[j], who, P, S0); if (r) S.p.push(r); }
    if (S.p.length) { r = S.p[0]; S.at = r.d + (r.mark ? 0.02 : r.dur * r.K.hit); S.fly = !!r.K.fly; S.body = S.body || (S.fly ? 'back' : 'lean'); }
    S.body = S.body || 'lean'; L = listP(m); for (j = 0; j < L.length; j++) { r = piece(L[j], who, P, S0, true); if (r) S.p.push(r); }
    if (BODY.indexOf(S.body) < 0) { bad(who, '모르는 몸짓 ' + S.body); S.body = 'lean'; }
    return S;
  }
  if (!Array.isArray(H) || !H.length) { bad(who, 'hits 가 없다'); H = ['slash']; }
  for (i = 0; i < H.length && i < 5; i++) out.steps.push(steps(H[i]));
  out.crit = listP(A.crit || D.crit || [['ring', { sp: 1.2 }], ['spark', { n: 7, sp: 1.3 }]]).map(function (x) { return piece(x, who, P0, S0, own(M, typeof x === 'string' ? x : x[0])); }).filter(Boolean);
  return out;
}
var BODY = ['lean', 'dash', 'hop', 'back', 'still', 'float', 'spin', 'low', 'pull', 'rapid'], built = {}, basics = {};
HF.BODY = BODY;
HF.set = function (id, d) { if (own(T, id)) bad(id, '표가 두 번 있다'); T[id] = d; delete built[id]; delete built[id + '!']; return HF; };
function table(id, aw) { var k = id + (aw ? '!' : ''); return built[k] || (built[k] = build(T[id], aw, id)); }
HF.check = function () { errs.length = 0; Object.keys(T).forEach(function (id) { if (DS.WI && !own(DS.WI, id)) bad(id, '위인 표에 없는 id'); build(T[id], false, id); if (T[id].aw) build(T[id], true, id + ' 각성'); }); Object.keys(BAS).forEach(function (k) { build(BAS[k], false, k); }); return errs.slice(); };

HF.twins = function (cls) { var q = {}; (DS.WI_LIST || []).forEach(function (w) { if ((cls && w.cls !== cls) || !own(T, w.id)) return; var k = table(w.id, false).steps.map(function (s) { return s.p[0] ? s.p[0].k + (s.p[0].o.g || '') : ''; }).join(' '); (q[k] || (q[k] = [])).push(w.id); }); return Object.keys(q).filter(function (k) { return q[k].length > 1; }).map(function (k) { return q[k].join(' = ') + ' (' + k + ')'; }); };
HF.missing = function (cls) { return (DS.WI_LIST || []).filter(function (w) { return (!cls || w.cls === cls) && !own(T, w.id); }).map(function (w) { return w.id; }); };


var CLS = {
  inf: { c: ['#dce8ff', '#5b8fd6', '#ffffff'], hit: 'spark', end: [['bash', { c: ['#7ba6e6', '#33538f', '#ffffff'] }], ['nick', { a: -20 }]] },
  cav: { c: ['#ffd76a', '#b8742a', '#fffbe0'], hit: ['spark', ['smoke', { c: '#cbb58c', n: 4 }]], end: [['dash', { over: 14 }]], body: 'dash' },
  fly: { c: ['#bff0ff', '#4a94d0', '#ffffff'], hit: [['feather', { c: ['#ffffff', '#9fc8e8', '#ffffff'] }]], end: [['rise', { r: 13 }]], body: 'hop' },
  mar: { c: ['#7fd4ff', '#2468b0', '#f2fdff'], hit: 'drop', end: [['wide', {}], ['water', { w: 3 }]] },
  pike: { c: ['#d8f0c8', '#4f8a5a', '#ffffff'], hit: 'spark', end: [['flurry', { n: 3 }]] },
  arc: { c: ['#ffe08a', '#a8742a', '#ffffff'], hit: [['spark', { n: 4 }]], end: [['arrow', { n: 3 }]] },
  cle: { c: ['#ffb45a', '#c4541e', '#fff6d0'], hit: 'pow', end: [['kick', {}]] },
  mon: { c: ['#fff0a8', '#d8a03a', '#ffffff'], hit: [['star', { n: 4 }]], end: [['pillar', { h: 22 }]] },
  mag: { c: ['#b894ff', '#5a3ab8', '#ffffff'], hit: 'shard', end: [['zap', { c: ['#ffe76a', '#c88a1e', '#ffffff'] }]] },
  sha: { c: ['#a86ae0', '#3a1f5c', '#f0dcff'], hit: 'ink', end: [['hand', {}]] }
};
var NEAR = {
  'sword.A': [['slash', { a: -14 }], ['slash', { flip: 1, a: -14 }]], 'sword.B': [['stab', { w: 2.2 }], ['cut', { a: -52 }]], 'lance.A': [['stab', {}], ['slash', { r: 12, w: 2.8, arc: 120 }]], 'lance.B': [['swing', { g: 'halberd', gs: 0.85 }], ['stab', { g: 'halberd', gs: 0.7 }]],
  'bow.A': [['arrow', {}], ['arrow', {}]], 'bow.B': [['arrow', { len: 6, w: 1.6 }], ['arrow', { len: 6, w: 1.6 }]], 'wand.A': [['swing', { g: 'mace', gs: 0.85 }], ['smash', { g: 'mace', gs: 0.9 }]], 'wand.B': [['swing', { g: 'mace', gs: 0.7, r: 9 }], ['orb', { r: 2.6 }]],
  'staff.A': [['swing', { g: 'staff', gs: 0.75 }], ['smash', { g: 'staff', gs: 0.75 }]], 'staff.B': [['swing', { g: 'staff', gs: 0.75 }], ['palm', { n: 2 }]], 'fist.A': [['fist', {}], ['fist', { flip: 1, y: -3 }]], 'fist.B': [['palm', {}], ['nick', { flip: 1 }]]
};
var FAR = { 'sword.A': [['knife', {}], ['gust', {}]], 'sword.B': [['knife', { n: 2 }], ['knife', {}]], 'lance.A': [['spear', {}], ['spear', {}]], 'lance.B': [['spear', {}], ['axe', {}]], 'bow.A': [['arrow', {}], ['arrow', {}]], 'bow.B': [['arrow', { len: 6, w: 1.6 }], ['arrow', { len: 6, w: 1.6, n: 2 }]],
  'wand.A': [['orb', { r: 2.8 }], ['orb', { r: 2.8 }]], 'wand.B': [['orb', { r: 2.6, h: 4 }], ['orb', { r: 2.6, h: -4 }]], 'staff.A': [['orb', {}], ['fire', { c: ['#ff9a3c', '#c8321e', '#fff0a0'] }]], 'staff.B': [['orb', { h: 5 }], ['ice', { c: ['#a8e4ff', '#4a98d8', '#ffffff'], n: 2 }]], 'fist.A': [['pulse', {}], ['orb', {}]], 'fist.B': [['pulse', {}], ['gust', {}]] };
var DEFW = { inf: 'sword.A', cav: 'lance.A', fly: 'lance.A', mar: 'lance.A', pike: 'lance.A', arc: 'bow.A', cle: 'fist.A', mon: 'wand.A', mag: 'staff.A', sha: 'staff.A' };
function clsOf(c) { var C = DS.CLASSES && DS.CLASSES[c]; if (CLS[c]) return c; c = C && (C.rise || C.up || C.base) || ({ bm: 'cav', tm: 'arc', mm: 'mag' })[c] || (C && C.kind === 'mage' ? 'mag' : C && C.kind === 'arc' ? 'arc' : 'inf'); return CLS[c] ? c : 'inf'; }
function basicCls(cls, w, kind) {
  cls = clsOf(cls); w = NEAR[w] ? w : DEFW[cls]; var key = 'c:' + cls + ':' + w + ':' + kind, C = CLS[cls], far = kind === 'arrow' || kind === 'bolt', b, end;
  if (basics[key]) return basics[key]; b = (far ? FAR : NEAR)[w];
  if (cls === 'sha' && w.slice(0, 5) === 'staff') b = [['orb', { r: 2.8 }], ['swarm', { g: 'bat', n: 4 }]];
  end = far && !/^(arc|mag|sha)$/.test(cls) ? [b[0], ['orb', { r: 2.4 }]] : cls === 'arc' && w.slice(0, 3) !== 'bow' ? [[b[0][0], { n: 3 }]] : cls === 'fly' && w.slice(0, 3) === 'bow' ? [['arrow', { n: 2 }]] : C.end;
  return (basics[key] = build({ c: C.c, hit: C.hit, body: far ? '' : C.body, hits: [b[0], b[1], { fx: end, hit: C.hit }] }, false, key));
}

var BAS = {
  m_griffin: { c: ['#ffe9b0', '#a8743a', '#ffffff'], hits: ['claw', ['claw', { flip: 1 }], ['bite', { r: 6, n: 2 }]], hit: [['feather', { c: ['#f4e4c0', '#a87a44', '#fff'] }]], body: 'hop' }, m_merman: { c: CLS.mar.c, hits: [['stab', { g: 'trident', gs: 0.7 }], ['swing', { g: 'trident', gs: 0.75 }]], hit: 'drop' },
  m_sister: { c: CLS.mon.c, hits: [['swing', { g: 'mace', gs: 0.7 }], ['orb', { r: 2.4 }]], hit: [['star', { n: 4 }]] }, m_templar: { c: ['#f6f2dc', '#c8963a', '#ffffff'], hits: [['slash', { glow: 1 }], ['bash', {}], ['smash', { g: 'mace' }]], hit: 'spark' },
  m_spirit: { c: ['#b8b0a0', '#5e564c', '#f0ead8'], hits: [['fist', { gs: 1.2 }], ['smash', { g: 'rock', gs: 1.2 }]], hit: ['chip', 'crack'] }, m_skeleton: { c: ['#f0e8d4', '#8a7e68', '#ffffff'], hits: [['swing', { g: 'bone', gs: 0.9 }], ['nick', { flip: 1 }]], hit: [['bone', { n: 3 }]] },
  m2_ogre: { c: ['#c8925a', '#6a4228', '#ffe6b0'], s: 1.2, hits: [['swing', { g: 'club' }], ['smash', { g: 'club' }]], hit: ['pow', 'crack'] }, m2_wyvern: { c: ['#9ad87a', '#3a7a4a', '#f4ffd0'], s: 1.2, hits: ['claw', 'bite', ['fire', { c: ['#ff9a3c', '#c8321e', '#fff0a0'] }]], hit: 'shard' },
  m2_ballista: { c: ['#ffdc8a', '#8a5a2a', '#ffffff'], hits: [['arrow', { len: 15, w: 4, s: 1.2 }]], hit: ['pow', 'chip'] }, m2_abbess: { c: CLS.mon.c, s: 1.1, hits: [['orb', { h: 6 }], ['pillar', {}]], hit: 'star' },

  'dusk:melee': { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['nick', ['nick', { flip: 1 }], ['slash', { a: -30 }]], hit: 'ink' }, 'dusk:thrust': { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['stab', ['stab', { a: 8 }], ['slash', { r: 11 }]], hit: 'ink' }, 'dusk:arrow': { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['arrow', { wood: '#3a2f58' }]], hit: [['ink', { n: 4 }]] }, 'dusk:bolt': { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['orb', ['hand', { gs: 0.8 }]], hit: 'ink' },

  'star:melee': { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: [['nick', {}], ['cut', { a: 40 }], ['swing', { g: 'star', gs: 0.9 }]], hit: 'star' }, 'star:thrust': { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: ['stab', ['stab', { g: 'star', gs: 0.7 }]], hit: 'star' }, 'star:arrow': { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: [['throw', { g: 'star', spin: 9, gs: 0.8 }]], hit: 'star' }, 'star:bolt': { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: [['throw', { g: 'star', spin: 9, gs: 0.8, h: 5 }], ['drop', { g: 'star', gs: 0.9 }]], hit: 'star' },

  'echo:melee': { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: ['glitch', ['glitch', { a: 34 }]], hit: [['cube', { n: 4, gs: 0.3 }]] }, 'echo:thrust': { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: [['glitch', { a: 0, len: 26, n: 6 }]], hit: [['cube', { n: 4, gs: 0.3 }]] }, 'echo:arrow': { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: [['arrow', { wood: '#7ab8c0' }]], hit: [['cube', { n: 4, gs: 0.3 }]] }, 'echo:bolt': { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: ['pulse', ['throw', { g: 'cube', gs: 0.7, spin: 4 }]], hit: [['cube', { n: 4, gs: 0.3 }]] },

  'gear:melee': { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: [['swing', { g: 'wrench', gs: 0.9 }], ['fist', { g: 'gear', gs: 1 }], ['saw', { n: 5 }]], hit: [['spark', { n: 5 }], ['smoke', { c: '#d8d8dc', n: 4 }]] }, 'gear:thrust': { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: ['stab', 'saw'], hit: ['spark', 'gear'] }, 'gear:arrow': { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: ['bullet'], hit: 'gear' }, 'gear:bolt': { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: [['throw', { g: 'gear', spin: 14 }]], hit: 'spark' },

  'dough:melee': { c: ['#fbe6bc', '#c08a4a', '#ffffff'], hits: [['fist', { g: 'cloud', gs: 0.9 }], ['smash', { g: 'club', gs: 0.95 }]], hit: [['smoke', { c: '#fff4dc', n: 6 }]] }, 'dough:thrust': { c: ['#fbe6bc', '#c08a4a', '#ffffff'], hits: [['stab', { w: 4 }]], hit: [['smoke', { c: '#fff4dc', n: 6 }]] }, 'dough:arrow': { c: ['#d8b078', '#7a5230', '#fff0d0'], hits: [['throw', { g: 'rock', h: 9, spin: 7, dur: 0.15 }]], hit: [['smoke', { c: '#fff4dc', n: 5 }], 'chip'] }, 'dough:bolt': { c: ['#ffb84a', '#b85a1e', '#fff6c0'], hits: [['orb', { h: 6 }], 'fire'], hit: 'ember' },

  'knight:melee': { c: ['#eef4ff', '#8096c0', '#ffffff'], hits: ['slash', ['slash', { flip: 1 }], ['smash', { g: 'sword' }]], hit: 'spark' }, 'knight:thrust': { c: ['#eef4ff', '#8096c0', '#ffffff'], hits: ['stab', ['dash', { n: 1 }]], hit: 'spark' }, 'knight:arrow': { c: ['#eef4ff', '#8096c0', '#ffffff'], hits: [['arrow', { len: 7 }]], hit: [['spark', { n: 4 }]] }, 'knight:bolt': { c: ['#eef4ff', '#8096c0', '#ffffff'], hits: ['orb'], hit: 'shard' },

  'stone:melee': { c: ['#c4b298', '#6a5a48', '#f4e8d0'], hits: [['fist', { gs: 0.95 }], ['smash', { g: 'rock', gs: 1.05 }]], hit: ['chip', 'crack'] }, 'stone:thrust': { c: ['#d09a6a', '#7a4a30', '#ffe6c8'], hits: ['stab', ['swing', { g: 'spear', gs: 0.8 }]], hit: 'chip' }, 'stone:arrow': { c: ['#c4b298', '#6a5a48', '#f4e8d0'], hits: [['throw', { g: 'rock', h: 8, spin: 8 }]], hit: 'chip' }, 'stone:bolt': { c: ['#c4b298', '#6a5a48', '#f4e8d0'], hits: [['wave', {}]], hit: 'chip' },

  'wet:melee': { c: ['#7ad0e8', '#1f6a90', '#eafcff'], hits: ['wide', ['whip', { w: 3, amp: 10 }]], hit: 'drop' }, 'wet:bolt': { c: ['#7ad0e8', '#1f6a90', '#eafcff'], hits: ['water', 'orb'], hit: 'drop' },
  'ice:melee': { c: ['#b8ecff', '#4a90c8', '#ffffff'], hits: ['claw', ['spike', { g: 'thorn' }]], hit: 'frost' }, 'ice:bolt': { c: ['#b8ecff', '#4a90c8', '#ffffff'], hits: ['ice'], hit: 'frost' }, 'fire:melee': { c: ['#ff9a3c', '#b8281e', '#fff0a0'], hits: ['claw', ['wide', { glow: 1 }]], hit: 'flame' }, 'fire:bolt': { c: ['#ff9a3c', '#b8281e', '#fff0a0'], hits: ['fire'], hit: 'flame' },

  wolf: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['bite', 'claw'], hit: 'ink', body: 'hop' }, hellhound: { c: ['#c86aa0', '#3a1c38', '#ffd08a'], hits: ['bite', 'claw'], hit: ['ink', 'ember'], body: 'hop' }, imp: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['swarm', { g: 'bat', n: 4 }]], hit: 'ink' }, leech: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['bite', { r: 6, n: 3 }]], hit: 'ink' },
  slime: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['fist', { g: 'drop', gs: 0.9 }]], hit: 'ink', body: 'hop' }, bigSlime: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], s: 1.2, hits: [['smash', { g: 'drop', gs: 1.2 }]], hit: 'ink', body: 'hop' }, shade: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['dash', { n: 1 }], 'cross'], hit: 'ink', body: 'dash' }, spireEye: { c: ['#a892ff', '#2c2348', '#ffe08a'], hits: [['beam', { w: 2.4 }]], hit: 'ink' }, gobShaman: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['pulse'], hit: 'ink' },
  orc: { c: ['#f0d890', '#8a6a34', '#fffbe0'], hits: [['swing', { g: 'club' }], ['smash', { g: 'club' }]], hit: ['spark', ['leaf', { n: 3, c: ['#e8cc70', '#a0803a', '#fff'] }]] }, scorpion: { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: ['claw', ['whip', { g: 'thorn', gs: 0.7 }]], hit: 'gear' }, iceGolem: { c: ['#dff4ff', '#5a8ab0', '#ffffff'], hits: [['swing', { g: 'pan', gs: 1.05 }]], hit: 'snow' }, iceThorn: { c: ['#b8ecff', '#4a90c8', '#ffffff'], hits: ['spike'], hit: 'frost' }, toad: { c: ['#e89a7a', '#8a3a3a', '#ffe0c8'], hits: [['whip', { w: 2.8, amp: 4 }]], hit: 'gear' }, crab: { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: [['bite', { r: 7, n: 2 }]], hit: 'gear' }, salamander: { c: ['#ff9a3c', '#4a3a3a', '#fff0a0'], hits: ['claw', 'fire'], hit: 'ember' }, magma: { c: ['#ff9a3c', '#b8281e', '#fff0a0'], hits: ['fist', ['smash', { g: 'rock' }]], hit: 'ember' }, boar: { c: ['#d8d8dc', '#6e5a50', '#ffffff'], hits: ['dash'], hit: [['smoke', { n: 6 }]], body: 'dash' }, stormcaller: { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: ['zap'], hit: 'flash' }, gust: { c: ['#dff6ee', '#7ab0b8', '#ffffff'], hits: ['gust'], hit: 'star' }, spring: { c: ['#8fe0ff', '#4a6ad0', '#ffffff'], hits: ['water'], hit: ['drop', 'star'] }, harpy: { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: ['claw', ['cut', { a: 35 }]], hit: 'star', body: 'hop' }, banshee: { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: ['pulse', ['note', { h: 4 }]], hit: [['cube', { n: 4, gs: 0.3 }]] }, mimic: { c: ['#f0c888', '#8a5228', '#ffffff'], hits: ['bite'], hit: [['smoke', { c: '#fff4dc', n: 6 }]] }, goldSlime: { c: ['#ffe48a', '#c08a2a', '#ffffff'], hits: [['fist', { g: 'star' }]], hit: 'coin', body: 'hop' }, darkPriest: { c: ['#ffc83a', '#a8641a', '#fff6c0'], hits: [['throw', { g: 'drop', rot: 90, h: 6 }]], hit: ['ember', ['ink', { c: ['#ffc83a', '#c8821e', '#fff'], n: 4 }]] },
  duskking: { c: ['#6a5890', '#120c20', '#e8dcff'], s: 1.1, hits: [['wide', {}], ['wide', { flip: 1 }], ['smash', { g: 'bigsword', gs: 1.1 }]], hit: [['ink', { n: 8, sp: 1.3 }], 'crack'] }, herald: { c: ['#a08ad8', '#2a1c46', '#ffffff'], s: 1.05, hits: ['slash', ['slash', { flip: 1 }], 'cross'], hit: ['ink', 'spark'] },
  shewolf: { c: ['#6f8fe0', '#1c2448', '#f0f4ff'], hits: ['bite', 'claw'], hit: 'ink', body: 'hop' }, fb_dawn: { c: ['#8f6ad0', '#2a1838', '#fff0d0'], hits: ['bite', 'claw'], hit: 'ink', body: 'hop' }, heron: { c: ['#ffffff', '#8ab0c8', '#ffffff'], hits: [['gust', {}], 'wide'], hit: 'feather' }, tormak: { c: ['#f0dcb0', '#9a5a2a', '#ffffff'], hits: [['dash', { n: 2 }], ['rise', { r: 13 }]], hit: ['pow', ['smoke', { c: '#d8a870' }]], body: 'dash' }, pippin: { c: ['#ffe08a', '#4a5a8a', '#ffffff'], hits: [['throw', { g: 'feather', gs: 0.9 }], ['swarm', { g: 'bird', n: 4 }]], hit: 'coin' },
  twinsnake: { c: ['#7ad0e8', '#7a4a30', '#ffffff'], hits: ['bite', ['bite', { x: 2, y: -3 }], 'water'], hit: 'drop' }, volko: { c: ['#d8a45a', '#2f4a78', '#fff0c8'], hits: [['chain', { g: 'hook' }], ['swing', { g: 'wrench' }]], hit: ['drop', 'spark'] }, basil: { c: ['#e8b45a', '#2f6a4a', '#fff4d0'], hits: ['bite', 'dash'], hit: [['smoke', { n: 5, c: '#d8d8dc' }], 'gear'] }, shara: { c: ['#ff8a5a', '#8a1f28', '#ffe08a'], hits: ['claw', ['whip', { g: 'thorn', w: 2.6 }]], hit: 'gear' }, belmar: { c: ['#9ff0ee', '#3a5a6a', '#ffffff'], hits: ['pulse', ['throw', { g: 'gear', spin: 12 }]], hit: [['cube', { n: 4, gs: 0.3 }]] },
  gatekeeper: { c: ['#7ac8e8', '#b84a28', '#ffffff'], hits: [['swing', { g: 'club' }], ['smash', { g: 'club' }]], hit: ['pow', ['cube', { n: 4, gs: 0.3 }]] }, ilva: { c: ['#ffffff', '#8aa0d8', '#ffe48a'], hits: [['throw', { g: 'feather', n: 3 }], ['gust', { n: 2 }]], hit: ['feather', ['star', { n: 3 }]] }, kardan: { c: ['#ff9a3c', '#5a3a30', '#fff0a0'], hits: [['swing', { g: 'hammer' }], ['smash', { g: 'hammer' }]], hit: ['ember', 'spark'] }, swarm: { c: ['#d8485a', '#2a2430', '#dff4ff'], hits: [['swarm', { g: 'bug', n: 6 }], 'bite'], hit: [['ink', { n: 4 }]] }, roen: { c: ['#ffd84a', '#b8801e', '#ffffff'], hits: [['swing', { g: 'leaf', gs: 1.4 }], ['gust', {}]], hit: [['leaf', { c: ['#ffd84a', '#b8801e', '#fff6c0'] }]] },
  morga: { c: ['#9ad86a', '#6a4a2a', '#f4ffd0'], hits: [['swing', { g: 'staff', gs: 0.8 }], ['spike', { n: 3 }]], hit: 'leaf' }, bonewyrm: { c: ['#f0e8d4', '#7a8a90', '#ffffff'], hits: ['bite', ['throw', { g: 'bone', spin: 14 }]], hit: 'bone' }, apostle: { c: ['#ffb84a', '#b85a1e', '#fff6c0'], hits: ['fire', ['smash', { g: 'club', gs: 0.95 }]], hit: 'ember' }, glacia: { c: ['#b8ecff', '#2f6ab8', '#ffffff'], hits: ['claw', 'bite', ['ice', { n: 3 }]], hit: 'frost' }, ignar: { c: ['#ff9a3c', '#b8281e', '#fff0a0'], hits: ['claw', 'bite', 'fire'], hit: 'flame' }, chime: { c: ['#d8c8a0', '#4a6a80', '#ffffff'], hits: ['pulse', ['pulse', { n: 4, r: 9 }]], hit: 'ring' }, sluice: { c: ['#7ab8e8', '#2f4a88', '#ffffff'], hits: [['swing', { g: 'wrench' }], 'water'], hit: 'drop' },
  fb_windy: { c: ['#e0a860', '#8a3a28', '#fff0c8'], hits: [['dash', { n: 3 }], ['rise', { r: 13 }]], hit: [['smoke', { n: 6, c: '#e8e8ec' }]], body: 'dash' }, fb_coast: { c: ['#7ad0c8', '#1f5a58', '#eafcff'], hits: ['dash', 'water'], hit: ['drop', 'gear'] }, fb_isle: { c: ['#ffe08a', '#4a7a4a', '#ffffff'], hits: [['beam', { w: 3.4 }], ['smash', { g: 'rock' }]], hit: 'chip' }, fb_desert: { c: ['#d8d8dc', '#8a2f28', '#ffffff'], hits: ['saw', ['stab', { w: 5 }]], hit: ['spark', 'chip'] }, fb_spire: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['bite', 'dash'], hit: 'ink' }, fb_ash: { c: ['#e88a3a', '#2a262c', '#ffe0a0'], hits: ['fist', ['smash', { g: 'rock' }]], hit: ['ember', 'chip'] }, fb_mire: { c: ['#5a6ad0', '#1c1838', '#ffffff'], hits: ['bite', 'wide'], hit: 'ink' }, fb_end: { c: ['#e87a3a', '#3a3438', '#ffe08a'], hits: ['claw', 'fire'], hit: [['feather', { c: ['#5a5458', '#2a2428', '#ffb060'] }], 'ember'] }, fb_beyond: { c: ['#ffffff', '#4a9ab8', '#ffffff'], hits: ['claw', ['fist', { g: 'cloud', gs: 1.1 }]], hit: 'snow' }, fb_starfall: { c: ['#ffe48a', '#4a3a98', '#ffffff'], hits: ['bite', ['drop', { g: 'star' }]], hit: 'star' },
  pitWorm: { c: ['#e0a090', '#7a4a40', '#ffffff'], hits: ['bite', ['whip', { w: 4, amp: 5 }]], hit: 'chip' }, warden: { c: ['#c4b298', '#5a6a48', '#f4e8d0'], hits: [['bite', { r: 8 }], ['smash', { g: 'rock' }]], hit: ['chip', 'crack'] }, sandworm: { c: ['#d8a45a', '#5a4a40', '#fff0c8'], hits: ['bite', 'dash'], hit: [['smoke', { n: 5, c: '#d8d8dc' }]] },
  dawn: { c: ['#ffe9a8', '#e8a83a', '#ffffff'], hits: [['orb', {}], ['orb', { h: 5 }], ['beam', {}]], hit: ['star'] }, kim: { c: ['#ffe48a', '#b8742a', '#ffffff'], hits: [['slash', { glow: 1 }], ['slash', { flip: 1 }], ['wide', { glow: 1 }]], hit: 'spark' }
};
HF.BAS = BAS;
var MERC = { m_sword: 'inf', m_lancer: 'cav', m_pike: 'pike', m_archer: 'arc' }, GRP = {};
(function () {
  var q = { dusk: 'slime goblin gobArcher wolf darkMage imp demon gargoyle bigSlime gobShaman shade hellhound gobRider leech spireEye nameless fb_dawn shewolf fb_spire pc_gobK pc_gobL pc_duskK pc_duskL pc_bloodK pc_bloodL fb_end fb_beyond', star: 'harpy stormcaller frostWisp gust spring goldSlime orbel nuri fb_starfall pc_gemK pc_gemL king ilva', echo: 'skeleton skelArcher ghost mummy skelGuard banshee boneCaller sandMage mistFake pc_tombK pc_tombL belmar gatekeeper bonewyrm',
    gear: 'scorpion iceGolem sandworm toad boar crab iceThorn ashGiant salamander basil sluice fb_windy fb_coast fb_desert fb_ash volko chime shara kardan', dough: 'darkPriest boomer cultist rockOrc magma emberSeer mimic grok apostle', knight: 'darkKnight soldier archer pirate orc hagen tormak roen', stone: 'golem lizard warden tombbeast bargan keeper pitGolem pitWorm pitTitan fb_stone fb_isle pc_sandK pippin', wet: 'mire fb_mire pc_wetK pc_wetL twinsnake pc_rotK swarm pc_rotL morga heron', ice: 'glacia pc_iceK pc_iceL', fire: 'ignar pc_lavaK pc_lavaL' };
  Object.keys(q).forEach(function (g) { q[g].split(' ').forEach(function (t) { GRP[t] = g; }); });
})();
function bas(k) { return own(BAS, k) ? basics[k] || (basics[k] = build(BAS[k], false, k)) : null; }

HF.who = function (u) {
  var o, S; if (!u) return null; if (u.wiShow && DS.WI && own(DS.WI, u.wiShow)) return [u.wiShow, !!u.wiShowA];
  if ((u.side === 'ally' || u.arSide) && (u.ch != null || u.mid != null || u.bear) && DS.unitDress) { try { o = DS.unitDress(u); } catch (x) { o = null; } if (o && o.wi) return [o.wi, !!o.wa]; }
  S = u.ult && DS.SKILLS && DS.SKILLS[u.ult]; return S && S.wi && DS.WI && own(DS.WI, S.wi) ? [S.wi, !!S.wa] : null;
};
function gearOf(u) { var id = u.gearW, S = DS.G && DS.G.save, c, g; if (id === undefined && u.ch != null && S && S.chars && (c = S.chars[u.ch])) id = c.w; try { g = id && DS.gear ? DS.gear(id) : null; } catch (x) { g = null; } return g ? g.cat + '.' + g.line : ''; }
HF.of = function (u) {
  var w = HF.who(u), t = u.type, k = u.atkKind || 'melee', g, r; if (k === 'slash') k = 'melee';
  if (w && own(T, w[0])) return table(w[0], w[1]);
  if (u.pro === 'kim' || t === 'king0') return bas('kim'); if (u.fin === 'dawn') return bas('dawn');
  if (w) return basicCls(DS.WI[w[0]].cls, gearOf(u), k);
  if (MERC[t] && !u.cls) return basicCls(MERC[t], '', k); if ((r = bas(t))) return r;
  if (u.cls) return basicCls(u.cls, gearOf(u), k);
  g = GRP[t] || (DS.BOSSES && DS.BOSSES[t] && GRP[DS.BOSSES[t].like]) || (/undead/.test((u.tags || []).join()) ? 'echo' : 'dusk'); if (u.dtype === 'magic' && k === 'melee' && bas(g + ':bolt') && u.rng && u.rng[1] > 1) k = 'bolt';
  return bas(g + ':' + k) || bas(g + ':melee') || bas('dusk:melee');
};


var S = HF.set;
S('musashi', { c: ['#e6edff', '#4f64a8', '#ffffff'], snd: 'blade', hit: 'slit', hits: [['slash', { a: -22, w: 3 }], ['slash', { a: -22, w: 3, flip: 1 }], [['cross', { len: 28 }], ['ring', { d: 0.06 }]]], body: 'low',
  aw: { c: ['#fff4cc', '#b8862e', '#ffffff'], add: [['cut', { a: 0, len: 32, w: 1.6, d: 0.06 }]] }, crit: [['cross', { a: 65, len: 30 }], 'spark'] });      // 두 칼을 번갈아, 막타는 두 칼을 엇갈려. 각성: 가로로 한 줄이 더 남는다
S('stibu', { c: ['#e05a5a', '#2f5fb8', '#ffffff'], hit: 'spark', hits: [['bash', { g: 'disc', gs: 1 }], ['fist', { c: ['#c8402f', '#6e2a24', '#fff'] }], ['disc', { gs: 1 }]], snd: 'coin', crit: [['ring', { n: 2, sp: 1.3 }], 'pow'], aw: { s: 1.15 } });      // 둥근 방패로 밀고, 막타는 던졌다가 되받는다
S('zenitsu', { c: ['#ffe14a', '#e0861e', '#ffffff'], snd: 'zap', body: 'dash', hit: [['flash', { n: 3 }]], hits: [['dash', { n: 1 }], ['cut', { a: -10, len: 32 }], [['dash', { n: 3 }], ['zap', { d: 0.04, jit: 6 }]]], aw: { c: ['#ffe98a', '#d8481e', '#ffffff'], add: [['zap', { n: 2, d: 0.03 }]] }, crit: ['ring', ['flash', { n: 6 }]] });      // 눈 깜짝할 사이에 지나간 줄 하나
S('toni', { c: ['#a8ecff', '#2f86d8', '#ffffff'], snd: 'laser', body: 'float', hit: 'spark', hits: [['beam', { w: 3 }], ['fist', { c: ['#d8402f', '#c8962e', '#fff'] }], [['beam', { w: 5.5 }], ['ring', { d: 0.07 }]]], aw: { c: ['#fff0b0', '#e08a2e', '#ffffff'], add: [['bullet', { n: 2, d: 0.05, gap: 5 }]] }, crit: [['blast', { r: 9 }]] });      // 손바닥의 빛, 쇠주먹, 센 빛
S('jinbe', { c: ['#7fc4ff', '#1f5aa8', '#f0fbff'], snd: 'water', hit: 'drop', hits: [['fist', { c: ['#6f9fe0', '#2f3f78', '#fff'] }], ['palm', { c: ['#6f9fe0', '#cfeaff', '#fff'] }], [['fist', { c: ['#6f9fe0', '#2f3f78', '#fff'] }], ['water', { w: 5, d: 0.07 }]]], strike: 'Fist', aw: { add: [['ring', { n: 2, c: ['#bfe8ff', '#1f5aa8', '#fff'] }]] }, crit: [['pillar', { h: 24, w: 9 }], ['drop', { n: 8, sp: 1.3 }]] });      // 물을 때리는 주먹: 주먹이 멎은 뒤에 물이 간다
S('guanyu', { c: ['#a4f0b4', '#1f7f56', '#f6ffe8'], snd: 'heavy', body: 'pull', hit: [['leaf', { n: 3, c: ['#a4f0b4', '#1f7f56', '#fff'] }], 'spark'], hits: [['swing', { g: 'halberd', c: ['#cfe8dc', '#2f7f5a', '#fff'] }], ['rise', { r: 13, w: 4.6 }], [['wide', { r: 14 }], ['crack', {}]]], aw: { c: ['#c8ffb0', '#0f8f5e', '#ffffff'], s: 1.12 }, crit: [['smash', { g: 'halberd', gs: 1.1 }]] });      // 무거운 언월도: 크게 돌리고, 올려 치고, 넓게 벤다
S('riza', { c: ['#ffe8a0', '#e08a3a', '#ffffff'], snd: 'gun', body: 'back', hit: [['spark', { n: 4 }]], hits: ['bullet', 'bullet', ['bullet', { n: 2, dur: 0.18 }]], aw: { add: [['ring', { n: 2, sp: 0.8, c: ['#8ab0f0', '#2f4a86', '#fff'] }]] }, crit: [['ring', { sp: 0.9, n: 2 }], ['pow', { sp: 0.8 }]] });      // 소총: 짧은 불꽃과 곧은 줄
S('luffy', { c: ['#f6bd92', '#c8402f', '#ffffff'], snd: 'rubber', strike: 'Fist', body: 'rapid', hit: 'pow', hits: [['whip', { g: 'fist', gs: 0.85, w: 3, amp: 3 }], ['whip', { g: 'fist', gs: 0.85, w: 3, amp: -4, y: -2 }], ['rush', { n: 6 }]], aw: { c: ['#ffffff', '#c87ad8', '#fff0b0'], s: 1.12, add: [['smoke', { c: '#ffffff', n: 5 }]] }, crit: [['fist', { gs: 1.4 }], 'ring'] });      // 늘어나는 팔 끝의 주먹
S('pito', { c: ['#f4f8ff', '#8fa4d0', '#ffffff'], snd: 'whip', strike: 'Fist', body: 'hop', hit: [['spark', { n: 4 }]], hits: ['web', ['kick', { c: ['#d8302f', '#2f4aa0', '#fff'] }], [['thread', { n: 3, fan: 9 }], ['fist', { c: ['#d8302f', '#2f4aa0', '#fff'], d: 0.05 }]]], aw: { add: [['web', { gs: 1.25, d: 0.04 }]] }, crit: [['bind', { w: 0.8 }], 'pow'] });      // 거미줄을 쏘고, 매달려 차고, 당겨서 친다
S('dokja', { c: ['#fbf3dc', '#54548a', '#ffffff'], snd: 'paper', body: 'lean', hit: [['page', { n: 3 }]], hits: [['swing', { g: 'book', gs: 0.8, r: 9 }], ['page', { n: 3 }], [['cut', { a: -30, len: 28, c: ['#dfe6ff', '#54548a', '#fff'] }], ['page', { d: 0.04, n: 2 }]]], aw: { c: ['#fff0b8', '#7a5ad8', '#ffffff'], add: [['star', { n: 4 }]] }, crit: [['cross', { len: 28, c: ['#dfe6ff', '#54548a', '#fff'] }], ['page', { n: 6 }]] });      // 읽던 책과 날리는 책장
S('elssa', { c: ['#bdeeff', '#4a94dc', '#ffffff'], snd: 'ice', body: 'float', hit: [['frost', { n: 4 }], ['snow', { n: 3 }]], hits: [['ice', {}], ['ice', { n: 3 }], [['wave', { g: 'thorn', n: 5 }], ['snow', { n: 5, d: 0.1 }]]], aw: { c: ['#e4faff', '#7a8cf0', '#ffffff'], add: [['spike', { n: 3, d: 0.08 }]] }, crit: [['spike', { n: 5, gs: 1.1 }], ['frost', { n: 7, sp: 1.3 }]] });      // 얼음 조각, 막타는 땅에서 얼음이 솟아 간다
S('doflamingo', { c: ['#ffd6e8', '#d0468c', '#ffffff'], snd: 'whip', body: 'still', hit: ['slit', ['feather', { n: 2, c: ['#ff9ac8', '#c83a80', '#fff'] }]], hits: [['thread', { n: 5 }], ['cut', { a: 55, len: 28, w: 1.4 }], [['bind', { n: 4, w: 0.9 }], ['thread', { n: 3, fan: 16 }]]], aw: { c: ['#ffffff', '#ff5aa0', '#ffe0ee'], add: [['cut', { a: -50, len: 30, w: 1.2, d: 0.06 }]] }, crit: [['cross', { w: 1.5, len: 30 }], 'ring'] });      // 손끝의 실: 당기고, 베고, 묶는다


HF.pose = function (l, out) {
  var t = l.t, b = l.body, q, x = 0, y = 0, pk = 0.32;
  function hump(p) { var k = t < p ? t / p : (1 - t) / (1 - p); return k * k * (3 - 2 * k); }
  switch (b) {
    case 'dash': x = 9 * hump(0.26); break; case 'hop': x = 5 * hump(0.45); y = -20 * t * (1 - t) * (t < 0.5 ? 1.15 : 0.7); break; case 'back': x = -2 * hump(0.2); break;
    case 'still': break; case 'float': x = 0.8 * hump(0.4); y = -3 * hump(0.4); break; case 'spin': x = 3 * hump(0.4) + Math.cos(t * TAU) * 1.4 - 1.4 * (1 - t); y = Math.sin(t * TAU) * 1.6; break;
    case 'low': x = 6 * hump(0.3); y = 1.4 * hump(0.3); break; case 'pull': x = t < 0.22 ? -2.4 * Math.sin(t / 0.22 * PI * 0.5) : -2.4 + 8.4 * hump(0.45); if (t > 0.6) x *= (1 - t) / 0.4; break;
    case 'rapid': q = Math.sin(t * PI); x = 3.5 * q + Math.sin(t * 25) * 1.3 * q; break; default: x = 4 * hump(pk);
  }
  if (l.heavy) x *= 1.18; x -= 4 * Math.sin(t * PI); out.ox = x * l.dx; out.oy = x * l.dy + y; return out;
};


HF.SND = {};
if (DS.Audio && DS.Audio.def) (function () {

  function d(n, lv, why, fn) { HF.SND[n] = why; DS.Audio.def('hf_' + n, function (tone, noise, a, now) {
    if (!a || !a.live || !DS.battleVoice) return fn(tone, noise);

    fn(function (f0, f1, dur, type, vol, when) { DS.battleVoice(tone(f0, f1, dur, type, vol, when), now + (when || 0) + dur + 0.03); },
      function (dur, vol, freq, q, when, type) { DS.battleVoice(noise(dur, vol, freq, q, when, type), now + (when || 0) + dur + 0.03); });
  }, lv); }
  d('gun', 1.43, '총', function (t, n) { n(0.05, 0.24, 1700, 0.5); n(0.12, 0.12, 420, 0.6, 0.01, 'lowpass'); t(210, 60, 0.07, 'square', 0.06); });
  d('laser', 1.73, '광선총 · 빛줄기', function (t) { t(1700, 420, 0.13, 'sawtooth', 0.04); t(880, 260, 0.13, 'sine', 0.05); });
  d('blade', 3.2, '맑은 칼', function (t, n) { n(0.07, 0.12, 4600, 1.6); t(2100, 1700, 0.13, 'triangle', 0.028, 0.02); });
  d('heavy', 1.18, '무거운 날 · 망치', function (t, n) { n(0.14, 0.2, 300, 0.7, 0.02, 'lowpass'); t(130, 52, 0.17, 'triangle', 0.1, 0.02); });
  d('rubber', 1.97, '고무 · 튕김', function (t) { t(160, 520, 0.08, 'triangle', 0.07); t(520, 190, 0.09, 'sine', 0.06, 0.08); });
  d('whip', 2.88, '채찍', function (t, n) { n(0.08, 0.06, 2400, 0.8); n(0.03, 0.24, 5200, 0.7, 0.08); });
  d('chain', 4.94, '사슬', function (t, n) { [0, 0.035, 0.07].forEach(function (x, i) { n(0.025, 0.12, 3800 + i * 500, 2, x); t(1500 - i * 160, 1400 - i * 160, 0.04, 'square', 0.014, x); }); });
  d('saw', 2.14, '톱', function (t, n) { t(150, 230, 0.2, 'sawtooth', 0.045); n(0.18, 0.08, 3200, 1.2); });
  d('fire', 3.21, '불', function (t, n) { n(0.2, 0.14, 700, 0.5, 0, 'lowpass'); n(0.08, 0.07, 2200, 0.8); });
  d('ice', 3.32, '얼음', function (t, n) { n(0.05, 0.1, 5600, 2); t(1980, 1480, 0.09, 'triangle', 0.035); t(2640, 2200, 0.07, 'sine', 0.02, 0.04); });
  d('zap', 2.33, '번개', function (t, n) { n(0.06, 0.18, 3000, 0.6); t(1500, 260, 0.08, 'sawtooth', 0.04); });
  d('water', 2.23, '물', function (t, n) { n(0.16, 0.12, 1300, 1.1); t(360, 720, 0.09, 'sine', 0.045, 0.03); });
  d('wind', 3.32, '바람', function (t, n) { n(0.16, 0.12, 1900, 1.2); n(0.1, 0.05, 3600, 1.4, 0.05); });
  d('dark', 2.46, '어둠', function (t, n) { t(190, 95, 0.2, 'sawtooth', 0.045); n(0.16, 0.06, 500, 0.6, 0, 'lowpass'); });
  d('holy', 1.65, '맑은 종 · 빛', function (t) { t(1046, 1046, 0.18, 'sine', 0.045); t(1568, 1568, 0.16, 'sine', 0.03, 0.03); });
  d('note', 2.11, '악기', function (t) { t(659, 659, 0.14, 'triangle', 0.055); t(988, 988, 0.12, 'triangle', 0.04, 0.05); });
  d('paper', 4.47, '종이 · 카드', function (t, n) { n(0.05, 0.13, 3600, 1.4); n(0.04, 0.08, 5200, 1.2, 0.04); });
  d('coin', 3.99, '동전 · 작은 쇠', function (t) { t(1976, 1976, 0.05, 'square', 0.025); t(2637, 2637, 0.1, 'triangle', 0.035, 0.04); });
  d('mind', 0.85, '보이지 않는 힘', function (t) { t(300, 620, 0.18, 'sine', 0.06); t(306, 636, 0.18, 'sine', 0.05); });
  d('boom', 1.09, '작은 폭발', function (t, n) { n(0.18, 0.22, 380, 0.5, 0.04, 'lowpass'); t(150, 48, 0.15, 'square', 0.06, 0.04); });
  d('roar', 2.02, '짐승', function (t, n) { t(150, 92, 0.16, 'sawtooth', 0.06); n(0.12, 0.08, 620, 0.7); });
  d('wood', 2, '나무 · 봉', function (t, n) { t(420, 250, 0.06, 'triangle', 0.09); n(0.04, 0.1, 1100, 1.2); });
  d('pop', 2.1, '통 · 가벼운 것', function (t) { t(480, 980, 0.06, 'sine', 0.07); });
})();


if (typeof document === 'undefined' || !DS.View) return;
var V = DS.View.prototype, seed = 0;
function pace(v) { return 1 + ((v.spdV || 1) - 1) * 0.35; }      // 배속에서는 조금만 빨라진다 (두 배로 줄이면 눈에 남지 않는다)
function on() { return !HF.off && DS.ART === 'new' && !!P2; }      // 옛 픽셀 그림 설정은 예전 평타 그대로
function push(view, r, A, d0, few) {
  var L = view.hfx, p = view.hfFree.pop() || {}, a = A.a, o = few && r.few || r.o, k = r.K, dir = !r.mark && k.fr === 'dir';
  p.K = k; p.k = r.k; p.o = o; p.mark = r.mark; p.few = !!few; p.t = -(r.d + d0); p.dur = r.dur; p.s = Math.min(LIM.s, r.s * A.big); p.c0 = r.c[0]; p.c1 = r.c[1]; p.c2 = r.c[2]; p.e = A.e; p.a = a; p.L = A.L; p.la = A.la; p.calm = view.calmN;
  p.fly = !!k.fly; p.dir = dir; p.up = A.sx < 0 ? -1 : 1; p.flip = r.flip; p.uy = 1; p.x = p.fly || k.at === 'u' ? A.x0 : A.x1; p.y = p.fly || k.at === 'u' ? A.y0 : A.y1; p.dx = r.x; p.dy = r.y; p.A = A; p.v = p.fly ? 0.94 : 1; p.sd = (seed = (seed + 1) % 97) + 0.5; p.lay = r.mark ? (k.L == null ? 1 : k.L) : k.L;
  L.push(p); if (L.length > HF.stat.peak) HF.stat.peak = L.length;
}

V.hfAtk = function (e, v, u, ec, ux, uy) {
  if (!on()) return false; if (!this.hfx) { this.hfx = []; this.hfFree = []; }
  var t = this.time, D, S, A, i, r, n = 0, L = this.hfx, m = this.strikeMix, me = e.id === this.sel, lite = this.lite, busy = L.length > LIM.busy && !me, crowd = L.length > LIM.few && !me, nm = 0, x0, y0, x1, y1, dx, dy;
  if (!v.hfD || t - v.hfT > 1) { v.hfD = HF.of(u); v.hfT = t; } D = v.hfD; if (!D) return false;
  v.hfN = v.hfL && t - v.hfL < 3 ? (v.hfN + 1) % D.steps.length : 0; v.hfL = t; S = D.steps[v.hfN];
  x0 = ux * 16 + 8; y0 = uy * 16 + 6; x1 = e.tx * 16 + 8; y1 = e.ty * 16 + 6; dx = x1 - x0; dy = y1 - y0; if (!dx && !dy) dx = u.face < 0 ? -16 : 16;
  A = { x0: x0, y0: y0, x1: x1, y1: y1, a: Math.atan2(dy, dx), L: Math.max(8, Math.sqrt(dx * dx + dy * dy)), sx: dx || (u.face < 0 ? -1 : 1), la: Math.atan2(dy, Math.abs(dx)), e: u.enh > 0 && ec !== '#ffffff' ? ec : null, big: u.big ? 1.2 : 1, id: e.id, tid: e.tid, t: t, at: S.at, D: D };
  if (L.length < LIM.all) for (i = 0; i < S.p.length; i++) { r = S.p[i];
    if (n && (busy || (lite && (r.mark ? r.k === 'crack' : n > 1)) || (crowd && r.mark && nm))) continue;
    push(this, r, A, r.mark ? S.at : 0, r.mark && crowd); n++; if (r.mark) nm++; }
  this.hfA = A; v.lunge.body = S.body;
  if (S.fly) this.projs.push({ x0: x0, y0: y0, x1: x1, y1: y1, t: 0, dur: Math.max(0.05, S.at) * (this.spdV || 1) / pace(this), hf: 1 });      // 보이지 않는 짐: impact.js 의 방패가 닿는 때를 읽는다
  if (m) { m.hf = S.snd ? 'hf_' + S.snd : null; if (S.strike) m.kind = S.strike; } else this.sfx(S.snd && HF.SND[S.snd] ? 'hf_' + S.snd : e.kind === 'arrow' ? 'arrow' : e.kind === 'bolt' ? 'magic' : e.kind === 'thrust' ? 'slash' : 'punch');
  return true;
};

V.hfHit = function (e, v) {
  var A = this.hfA, L = this.hfx, i, C; if (!A || A.tid !== e.id || (e.by && A.id !== e.by) || A.t !== this.time) return;
  v.cutAt = this.time; if (!e.crit || A.crit) return; A.crit = true;
  for (i = 0; i < L.length; i++) if (L[i].A === A) L[i].s *= 1.2;
  if (this.lite || (L.length > LIM.busy / 2 && e.by !== this.sel)) return; C = A.D.crit; for (i = 0; i < C.length; i++) push(this, C[i], A, A.at);
};
V.hfMiss = function (e) { var A = this.hfA, L = this.hfx, i; if (!A || A.tid !== e.id || A.t !== this.time) return; for (i = L.length - 1; i >= 0; i--) if (L[i].A === A && L[i].mark) { this.hfFree.push(L[i]); L.splice(i, 1); } };
V.hfDraw = function (g, dt, lay) {
  var L = this.hfx, i, n = 0, p, f, s, L0; if (!L || !L.length) return; dt *= pace(this); if (lay) FS = cl(Math.round(g.getTransform().a), 2, 10);
  g.save();
  for (i = 0; i < L.length; i++) { p = L[i];
    if (dt) { p.t += dt; if (p.t >= p.dur) { p.A = null; if (this.hfFree.length < 90) this.hfFree.push(p); continue; } L[n++] = p; }
    if (p.t < 0 || p.lay !== lay) continue; f = p.t / p.dur; s = p.s; g.save(); g.translate(p.x, p.y);
    if (p.dir) { g.rotate(p.a); g.scale(s, s * p.up * p.flip); p.uy = Math.abs(Math.cos(p.a)) * p.flip; } else g.scale(p.up * s, s);
    g.translate(p.dx, p.dy); L0 = p.L; p.L = L0 / s;      // 크기를 바꿔도 거리는 그대로
    try { if (p.mark) markDraw(g, p, f, p.o); else p.K.draw(g, p, f, p.o); } catch (x) { HF.lastErr = p.k + ': ' + x; HF.nerr = (HF.nerr || 0) + 1; if (DS.loopErr) DS.loopErr(x, 'hitfx:' + p.k); p.t = p.dur; }
    p.L = L0; g.restore();
  }
  if (dt) L.length = n; g.restore(); g.globalAlpha = 1;
};
})();




(function () { 'use strict'; var X = DS.HITFX; if (!X || !X.set) return; var S = X.set;

X.glyph('inf_flag', ['b:1.4', 'M-12 0L5 0', 'a', 'M5-6L-2-5L0-2.4L-2 .2L5 .2Z']);


S('kimyusin', { c: ['#f0d070', '#a8303a', '#fff8e0'], snd: 'blade', body: 'dash', hit: 'spark',
  hits: [['cut', { a: -30, len: 24 }], ['nick', { a: 22 }], [['dash', { n: 2, over: 10 }], ['pow', { d: 0.05 }]]],
  aw: { c: ['#ffe8a0', '#c8402a', '#ffffff'], add: [['ring', { d: 0.06 }]] }, crit: [['dash', { n: 3, over: 14 }], 'spark'] });      // 말 탄 듯 곧게 베고 달려 꿰뚫는다 (필살기의 돌진을 막타에 줄여서)
S('jeanne', { c: ['#fff2c0', '#4a78c8', '#ffffff'], snd: 'holy', hit: 'shard',
  hits: [['swing', { g: 'inf_flag', gs: 1, arc: 140 }], ['stab', { len: 18, w: 2.6 }], [['swing', { g: 'inf_flag', gs: 1.15, arc: 200, a: 20 }], ['star', { n: 4, d: 0.05 }]]],
  aw: { c: ['#fff8d8', '#d8a83a', '#ffffff'] }, crit: [['ring', { n: 2 }], ['shard', { n: 6 }]] });      // 깃발을 휘두르고 칼로 찌른다. 막타는 깃발을 크게 한 바퀴
S('gyebaek', { c: ['#f0b8a8', '#7a1e1e', '#ffffff'], snd: 'heavy', body: 'pull', hit: 'slit',
  hits: [['wide', { a: -10, w: 4 }], ['wide', { a: -10, w: 4, flip: 1 }], [['spin', { r: 12, w: 3.6 }], ['chip', { d: 0.05 }]]],
  aw: { c: ['#ffd0c0', '#a8201e', '#ffffff'], add: [['nick', { a: 60, d: 0.07 }]] }, crit: [['spin', { r: 12, n: 1, w: 4 }], ['crack', {}]] });      // 물러설 곳 없는 넓은 베기, 막타는 둘레를 한 바퀴
S('liubei', { c: ['#d8ff9a', '#2a6a2a', '#fffbe0'], snd: 'blade', hit: [['leaf', { n: 2 }]],
  hits: [['cut', { a: -30, len: 22, w: 2.8 }], ['nick', { a: 30, flip: 1, w: 3.2 }], [['cross', { len: 24, w: 2.8 }], ['leaf', { n: 4, d: 0.05 }]]],
  aw: { c: ['#e8ffc8', '#c8a040', '#ffffff'] }, crit: [['cross', { len: 26, a: 60 }], ['leaf', { n: 6, sp: 1.3 }]] });      // 쌍고검을 가볍게 번갈아, 막타는 엇갈려. 짚신 장수의 풀잎
S('caesar', { c: ['#ffcf70', '#a8202a', '#ffffff'], snd: 'heavy', body: 'dash', hit: 'spark',
  hits: [['stab', { len: 16, g: 'sword' }], ['bash', { g: 'shield', gs: 0.9 }], [['dash', { n: 1, over: 16, w: 3 }], ['coin', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff0a0', '#c8302a', '#ffffff'], add: [['pow', { d: 0.06 }]] }, crit: [['dash', { n: 2, over: 18 }], ['coin', { n: 5 }]] });      // 짧은 칼로 찌르고 방패로 밀친다. 막타는 앞으로 내달린다
S('cheokjungyeong', { c: ['#d8dce8', '#3a3a48', '#ffffff'], snd: 'heavy', body: 'dash', hit: 'chip',
  hits: [['nick', { a: -40, w: 3 }], ['dash', { n: 1, over: 10, w: 3 }], [['spin', { r: 12, n: 1, w: 3 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#f0f4ff', '#5a5a74', '#ffd070'] }, crit: [['spin', { r: 12, n: 2 }], ['chip', { n: 6, sp: 1.3 }]] });      // 혼자 뛰어들어 짧게 끊고, 막타는 둘레를 모두 벤다
S('arthur', { c: ['#fff0a0', '#c8962e', '#ffffff'], snd: 'holy', hit: 'shard',
  hits: [['slash', { a: -25, glow: 1 }], ['cut', { a: 0, len: 28, glow: 1 }], [['rise', { r: 13, w: 4 }], ['pillar', { h: 20, w: 5, d: 0.06 }]]],
  aw: { c: ['#fffad8', '#e0b040', '#ffffff'], add: [['star', { n: 3, d: 0.05 }]] }, crit: [['pillar', { h: 26, w: 6 }], ['shard', { n: 6 }]] });      // 빛나는 성검: 두 번 긋고 막타에 작은 빛기둥


S('tanjiro', { c: ['#8fd8ff', '#2a6ab8', '#ffffff'], snd: 'water', hit: 'drop',
  hits: [['slash', { a: -20, r: 11 }], ['rise', { r: 11 }], [['wide', { r: 12 }], ['water', { w: 4, d: 0.04 }]]],
  aw: { c: ['#ffb060', '#c8401e', '#fff4c0'], hit: 'flame', snd: 'fire' }, crit: [['wide', { r: 14, a: 10 }], ['drop', { n: 6 }]] });      // 물결 같은 베기. 각성하면 불의 춤으로 바뀐다
S('jonsnow', { c: ['#d8f0ff', '#3a5a80', '#ffffff'], snd: 'ice', hit: 'snow',
  hits: [['cut', { a: -45, len: 26, w: 3 }], ['cut', { a: 45, len: 26, w: 3, flip: 1 }], [['wide', { r: 13, w: 4 }], ['frost', { n: 4, d: 0.05 }]]],
  aw: { c: ['#eef8ff', '#5a7aa8', '#ffffff'], add: [['snow', { n: 3, d: 0.06 }]] }, crit: [['wide', { r: 14, w: 5 }], ['frost', { n: 6 }]] });      // 두 손으로 쥔 긴 칼을 비스듬히 두 번, 막타는 눈보라 섞어 넓게
S('gandal', { c: ['#e0e8f0', '#4a5a4a', '#ffffff'], snd: 'blade', hit: 'spark',
  hits: [['cut', { a: -25, len: 24 }], ['rise', { r: 12 }], [['wide', { r: 13 }], ['ring', { d: 0.05 }]]],
  aw: { c: ['#f0f8ff', '#3a6a5a', '#ffffff'], add: [['shard', { n: 3, d: 0.06 }]] }, crit: [['wide', { r: 14, a: -20 }], ['ring', { n: 2 }]] });      // 떠돌이 순찰자의 단정한 칼
S('brienne', { c: ['#c8d8f0', '#3a4a66', '#ffffff'], snd: 'heavy', hit: 'spark',
  hits: [['stab', { len: 20, w: 3.2 }], ['wide', { r: 12, w: 3.6 }], [['bash', { g: 'shield', gs: 1.1 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#e8f0ff', '#c8303a', '#ffffff'], add: [['nick', { a: -50, d: 0.07 }]] }, crit: [['bash', { g: 'shield', gs: 1.2, rch: 8 }], ['crack', {}]] });      // 긴 칼로 찌르고 휘두르고, 막타는 방패를 박는다
S('luke', { c: ['#7aff8a', '#1a6a2a', '#e8ffe8'], snd: 'laser', hit: 'slit',
  hits: [['slash', { a: -25, glow: 1, w: 3 }], ['slash', { a: -25, glow: 1, w: 3, flip: 1 }], [['cut', { a: 0, len: 30, glow: 1, w: 3 }], ['shard', { n: 3, d: 0.05 }]]],
  aw: { c: ['#c8fff0', '#2a8a6a', '#ffffff'], add: [['pulse', { n: 2, r: 7, d: 0.05 }]] }, crit: [['cut', { a: -60, len: 30, glow: 1 }], ['slit', {}]] });      // 초록 빛 칼을 오가며 긋고, 막타는 곧게. 각성하면 포스의 고리
S('boromir', { c: ['#e8cca0', '#7a2a2a', '#ffffff'], snd: 'heavy', hit: 'spark',
  hits: [['cut', { a: -20, w: 3.4, len: 22 }], ['bash', { g: 'shield', gs: 1 }], [['wide', { r: 13, w: 4 }], ['pulse', { n: 2, r: 8, d: 0.05 }]]],
  aw: { c: ['#fff0d0', '#a8302a', '#ffffff'] }, crit: [['wide', { r: 14, a: 15 }], ['pulse', { n: 3, r: 9 }]] });      // 칼과 둥근 방패, 막타에 뿔나팔의 울림
S('gamora', { c: ['#7ad88a', '#1a4a2a', '#f4f8ff'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['dash', { n: 1, over: 8, w: 2 }], ['cross', { len: 22 }], [['cut', { a: -60, len: 30, w: 2 }], ['slit', { d: 0.05 }]]],
  aw: { c: ['#a8f0b4', '#c83a6a', '#ffffff'] }, crit: [['cross', { len: 28, a: 50 }], ['slit', {}]] });      // 그림자처럼 미끄러져 들어가 접는 칼을 엇갈린다
S('puss', { c: ['#ffe08a', '#a85a1a', '#ffffff'], snd: 'blade', body: 'hop', hit: 'star',
  hits: [['stab', { len: 16, w: 2 }], ['flurry', { n: 3, len: 14 }], [['stab', { len: 22, w: 2.2 }], ['feather', { n: 3, d: 0.05, c: ['#f0ece0', '#a89a80', '#ffffff'] }]]],
  aw: { c: ['#fff4c0', '#c8302a', '#ffffff'] }, crit: [['flurry', { n: 5, len: 16 }], ['star', { n: 5 }]] });      // 가는 칼로 톡톡 찌르고, 막타는 깃털을 날리며 길게


S('soro', { c: ['#b8f0c0', '#2f7f56', '#ffffff'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['slash', { a: -20 }], ['slash', { a: -20, flip: 1 }], [['claw', { n: 3, r: 12, a: 0 }], ['cut', { a: 0, d: 0.06 }]]],
  aw: { c: ['#e0c8ff', '#4a2a78', '#ffffff'], add: [['cut', { a: 25, len: 30, d: 0.05 }]] }, crit: [['claw', { n: 3, a: 10, r: 13 }], 'slit'] });      // 세 칼: 막타에 줄이 셋
S('bucky', { c: ['#d8dce8', '#3a3a48', '#ffffff'], strike: 'Fist', hit: 'pow',
  hits: [['jab', {}], ['fist', { g: 'fist', gs: 1 }], [['fist', { gs: 1.2, rch: 6 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#f0f4ff', '#5a6a8a', '#ffffff'], add: [['spark', { n: 4, d: 0.05 }]] }, crit: [['fist', { gs: 1.2, rch: 8 }], ['pow', {}]] });      // 쇠팔: 짧게 끊어 치고 막타는 땅이 갈라지게
S('redg', { c: ['#e0443c', '#5a1c1c', '#fff0e8'], strike: 'Fist', snd: 'heavy', body: 'dash', hit: 'pow',
  hits: [['front', {}], ['jab', { gs: 1 }], [['stomp', {}], ['crack', { d: 0.05 }]]],
  aw: { c: ['#ff6a5a', '#7a2a1e', '#ffffff'] }, crit: [['stomp', { s: 1.1 }], ['chip', { n: 6 }]] });      // 배로 밀고 들어가는 사람: 앞차기, 짧은 주먹, 쿵 밟기
S('wolvie', { c: ['#e8eef8', '#c89a1e', '#ffffff'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['claw', { n: 3, a: -20 }], ['claw', { n: 3, a: 20, flip: 1 }], [['cross', { len: 24, w: 3 }], ['claw', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#e0b020', '#fff8c0'] }, crit: [['claw', { n: 3, r: 13, a: 0 }], ['slit', {}]] });      // 세 갈래 발톱을 번갈아, 막타는 엇갈려 긋는다
S('mihawk', { c: ['#8a8a9a', '#101018', '#9af0c0'], snd: 'heavy', body: 'still', hit: 'slit',
  hits: [['wide', { r: 13, w: 3 }], ['cut', { a: 0, len: 30, w: 2 }], [['wide', { r: 14, w: 5, a: 0 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#6a6a7a', '#16161e', '#c0ffd8'] }, crit: [['cut', { a: -90, len: 32, w: 3 }], ['crack', {}]] });      // 검은 큰 칼 하나. 움직이지 않고 한 줄이면 된다 (치명타는 수직으로)
S('trunks', { c: ['#d8c8ff', '#6a4ab8', '#ffffff'], snd: 'blade', hit: 'spark',
  hits: [['slash', { a: -30 }], ['flurry', { n: 4, len: 16 }], [['cross', { len: 26 }], ['blast', { r: 10, d: 0.06 }]]],
  aw: { c: ['#fff0a0', '#d8a020', '#ffffff'] }, crit: [['cross', { len: 28, a: 30 }], ['blast', { r: 12 }]] });      // 잘게 썰고 나서 꼭 한 방 쏜다
S('himmel', { c: ['#bfe0ff', '#3a6ab8', '#ffffff'], snd: 'blade', hit: [['petal', { n: 3, c: ['#d8e8ff', '#7a9ad8', '#ffffff'] }]],
  hits: [['slash', { a: -15, r: 11 }], ['stab', { len: 18, w: 2.6 }], [['wide', { r: 13 }], ['petal', { n: 5, d: 0.05, c: ['#d8e8ff', '#7a9ad8', '#ffffff'] }]]],
  aw: { c: ['#e8f4ff', '#5a8ae0', '#ffffff'] }, crit: [['wide', { r: 14, a: -10 }], ['petal', { n: 7, sp: 1.3 }]] });      // 용사의 검과 꽃잎 (꽃밭을 좋아한 사람)
S('ichigo', { c: ['#f4f0e8', '#22222c', '#7ad8ff'], snd: 'heavy', hit: 'slit',
  hits: [['swing', { g: 'bigsword', gs: 1 }], ['gust', { r: 8 }], [['slash', { r: 14, w: 5, glow: 1 }], ['gust', { r: 10, d: 0.05 }]]],
  aw: { c: ['#3a3a48', '#101018', '#ff5a5a'] }, crit: [['gust', { r: 12, n: 2 }], ['slit', {}]] });      // 제 키만 한 칼을 휘두르고 초승달 칼바람을 띄운다. 각성은 검은 달
S('giyu', { c: ['#9ad0ff', '#2a4a8a', '#ffffff'], snd: 'water', body: 'still', hit: 'drop',
  hits: [['cut', { a: -10, len: 28, w: 2 }], ['slash', { a: 10, r: 12, w: 2.4 }], [['wide', { r: 13, w: 2 }], ['ring', { n: 2, d: 0.05 }]]],
  aw: { c: ['#c8e8ff', '#8a2a3a', '#ffffff'] }, crit: [['wide', { r: 14, w: 2.4, a: 0 }], ['ring', { n: 3 }]] });      // 잔잔한 물: 얇고 고요한 줄, 막타는 물 위의 고리
S('rengoku', { c: ['#ffd04a', '#d8401e', '#fff6d0'], snd: 'fire', hit: 'flame',
  hits: [['slash', { a: -30, w: 4 }], ['rise', { r: 12, w: 4 }], [['spin', { r: 12, w: 4 }], ['ember', { n: 6, d: 0.05 }]]],
  aw: { c: ['#ffe88a', '#e0601e', '#ffffff'] }, crit: [['spin', { r: 12, n: 1, w: 5 }], ['flame', { n: 6 }]] });      // 불길을 두른 굵은 칼, 막타는 불이 한 바퀴
S('junghyuk', { c: ['#f7c75b', '#16161e', '#fff1b6'], snd: 'blade', body: 'dash', hit: 'shard',
  hits: [['cut', { a: -60, len: 30, w: 2.4 }], ['dash', { n: 1, over: 12 }], [['cross', { len: 28, w: 3 }], ['shard', { n: 4, d: 0.05 }]]],
  aw: { c: ['#fff0b0', '#2a2a36', '#ffffff'] }, crit: [['cross', { len: 30, a: 70 }], ['shard', { n: 6 }]] });      // 수없이 되풀이한 한 칼: 비스듬히 긋고 꿰뚫고 엇갈린다
S('igris', { c: ['#e0443c', '#5a1c1c', '#ffd0c8'], snd: 'heavy', hit: 'slit',
  hits: [['smash', { g: 'bigsword', gs: 0.9 }], ['wide', { r: 12, w: 3.6 }], [['smash', { g: 'bigsword', gs: 1, h: 15 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#b08aff', '#3a2a5a', '#ffffff'] }, crit: [['smash', { g: 'bigsword', gs: 1.05, h: 16 }], ['crack', {}]] });      // 붉은 기사의 큰 칼을 내리찍는다. 각성하면 그림자 빛
S('hooni', { c: ['#fff8ea', '#3f6fd0', '#ffffff'], strike: 'Fist', body: 'hop', hit: 'pow',
  hits: [['kick', {}], ['jab', {}], [['fist', { gs: 1.2, c: ['#6a9aff', '#27447a', '#ffffff'] }], ['pow', { d: 0.05 }]]],
  aw: { c: ['#ffffff', '#e0443c', '#ffffff'] }, crit: [['fist', { gs: 1.2, rch: 8, c: ['#6a9aff', '#27447a', '#ffffff'] }], ['ring', {}]] });      // 태권도 발차기와 주먹, 막타는 쇠 사람의 파란 주먹
S('batman', { c: ['#9a9aaa', '#16161e', '#f7c75b'], strike: 'Fist', body: 'low', hit: 'smoke',
  hits: [['throw', { g: 'bat', gs: 0.9, h: 4, spin: 1 }], ['fist', {}], [['kick', {}], ['smoke', { n: 4, d: 0.05 }]]],
  aw: { c: ['#7a7a8a', '#0e0e14', '#ffe07a'] }, crit: [['kick', { s: 1.1 }], ['smoke', { n: 6 }]] });      // 박쥐 꼴 표창을 던지고 다가가 치고, 연기 속에서 돌려찬다
S('wonder', { c: ['#f7c75b', '#c8302a', '#ffffff'], snd: 'whip', hit: 'shard',
  hits: [['whip', { amp: 6 }], ['cut', { a: -30, len: 24 }], [['bind', { n: 3 }], ['shard', { n: 4, d: 0.05 }]]],
  aw: { c: ['#fff0a0', '#2f5fb8', '#ffffff'] }, crit: [['bind', { n: 3, r: 11 }], ['ring', { n: 2 }]] });      // 빛나는 올가미를 휘두르고 칼로 벤다. 막타는 올가미로 감는다
S('gimli', { c: ['#d8dce8', '#8a4a2a', '#ffffff'], snd: 'heavy', hit: 'chip',
  hits: [['axe', { a: -20 }], ['stomp', {}], [['smash', { g: 'axe', gs: 1.1 }], ['chip', { n: 5, d: 0.05 }]]],
  aw: { c: ['#f0f4ff', '#c8642a', '#ffffff'] }, crit: [['smash', { g: 'axe', gs: 1.2, h: 16 }], ['crack', {}]] });      // 도끼를 휘두르고 짧은 다리로 쿵, 막타는 도끼를 내리찍는다
S('seongdol', { c: ['#d8c8a0', '#6a5a3a', '#fff8e0'], snd: 'heavy', hit: 'chip',
  hits: [['stomp', {}], ['bash', { g: 'shield', gs: 1 }], [['smash', { g: 'rock', gs: 1.1 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#f0e0b8', '#8a6a3a', '#ffffff'] }, crit: [['smash', { g: 'rock', gs: 1.2, h: 16 }], ['chip', { n: 6 }]] });      // 돌문 같은 사람: 밟고 밀치고, 막타에 바위를 내린다


S('shanks', { c: ['#ff6a6a', '#5a1018', '#ffffff'], snd: 'blade', hit: 'spark',
  hits: [['nick', { a: -20 }], ['wide', { r: 12 }], [['wide', { r: 14, w: 4 }], ['ring', { n: 2, d: 0.05, c: ['#e0303a', '#1c1c24', '#ffffff'] }]]],
  aw: { c: ['#ff8a8a', '#1c1c24', '#ffffff'], add: [['pulse', { n: 2, r: 8, d: 0.05 }]] }, crit: [['ring', { n: 3, sp: 1.4 }], ['flash', { n: 3 }]] });      // 한 팔의 휜 칼, 막타에 패기의 고리
S('sasuke', { c: ['#7ac8ff', '#1a3a8a', '#ffffff'], snd: 'zap', hit: 'flash',
  hits: [['zap', { jit: 4, w: 2 }], ['cut', { a: -30, len: 24 }], [['stab', { len: 18, c: ['#a8e0ff', '#1a3a8a', '#ffffff'] }], ['flash', { n: 4, d: 0.05 }]]],
  aw: { c: ['#d0b0ff', '#5a3a8a', '#ffffff'] }, crit: [['zap', { n: 2, jit: 6 }], ['ring', {}]] });      // 손의 번개, 칼, 번개 실은 찌르기
S('yoriichi', { c: ['#ff7a4a', '#7a1010', '#fff0b0'], snd: 'fire', hit: 'ember',
  hits: [['wide', { r: 12, arc: 200 }], ['cut', { a: 0, len: 26, glow: 1 }], [['spin', { r: 11, n: 2, w: 2.6 }], ['ember', { n: 5, d: 0.05 }]]],
  aw: { c: ['#ffb070', '#a8201a', '#ffffff'], add: [['star', { n: 3, d: 0.06, c: ['#fff0b0', '#ff8a2a', '#ffffff'] }]] }, crit: [['ring', { n: 3, sp: 1.2, c: ['#fff0b0', '#ff7a2a', '#ffffff'] }], ['star', { n: 5, c: ['#fff0b0', '#ff7a2a', '#ffffff'] }]] });      // 해가 그리는 둥근 칼길, 막타는 해의 고리
S('yuta', { c: ['#ece8f0', '#3a2a5a', '#b8a0ff'], snd: 'dark', hit: 'smoke',
  hits: [['cut', { a: -35, len: 24 }], ['hand', { gs: 1 }], [['grip', { r: 10 }], ['smoke', { n: 4, d: 0.05, c: '#d8d4dc' }]]],
  aw: { c: ['#ffffff', '#5a3a8a', '#9aa0ff'] }, crit: [['grip', { r: 12, n: 3 }], ['ring', { n: 2 }]] });      // 칼 한 번, 등 뒤의 하얀 손이 한 번, 막타는 그 손이 움켜쥔다
S('chahaein', { c: ['#ffd8f0', '#b84a7a', '#ffffff'], snd: 'blade', body: 'spin', hit: [['petal', { n: 2, c: ['#ffc0dc', '#c85a8a', '#ffffff'] }]],
  hits: [['nick', { a: -15 }], ['spin', { r: 11, n: 1 }], [['flurry', { n: 4, len: 18 }], ['petal', { n: 5, d: 0.05, c: ['#ffc0dc', '#c85a8a', '#ffffff'] }]]],
  aw: { c: ['#fff0f8', '#d8608a', '#ffffff'] }, crit: [['flurry', { n: 5, len: 20 }], ['petal', { n: 7, c: ['#ffc0dc', '#c85a8a', '#ffffff'] }]] });      // 검무: 돌며 베고, 막타는 꽃잎 속 찌르기
})();




(function () {
'use strict';
var HF = DS.HITFX; if (!HF || !HF.set) return;
var S = HF.set;

HF.glyph('cav_arakh', ['b:1.2', 'M-11 0L-4 0', 'a', 'M-4-.8Q2-1.6 4.6-5.6Q6.6-1 3.6 2.6Q.6 1.4-4 .8Z', 'c:0.5', 'M-2.6-.2Q2-1 4.2-4.4']);
HF.glyph('cav_shoe', ['a', 'M-6-1.6Q-6-3.4-3.6-3.4L1-3.4Q2.6-1.4 5.4-1Q6.6 0 5.8 2L-5.4 2Q-6.4 1-6-1.6Z', 'c:0.6', 'M-5 1.2L5.2 1.2']);


S('gwanggaeto', { c: ['#ffd86a', '#a8582a', '#fffbe8'], snd: 'heavy', body: 'lean', hit: [['chip', { n: 3 }]],
  hits: [['wide', { r: 12, w: 4, a: -15 }], ['stab', { g: 'spear', len: 22 }], [['stomp', {}], ['crack', { d: 0.05 }]]],
  aw: { c: ['#fff0a0', '#c8402f', '#ffffff'], add: [['ring', { n: 2, d: 0.05 }]] }, crit: [['ring', { n: 2, sp: 1.3 }], ['chip', { n: 6 }]] });      // 넓게 쓸고, 찌르고, 말발굽으로 땅을 넓힌다
S('napoleon', { c: ['#ffcf7a', '#2f4a8a', '#ffffff'], snd: 'gun', body: 'back', hit: 'smoke',
  hits: [['bullet', { w: 2.4, muz: 7.5, len: 15 }], ['cut', { a: -24, len: 22, c: ['#e8ecf4', '#2f4a8a', '#fff'] }], [['bomb', { h: 10 }], ['blast', { r: 9, d: 0.12 }]]],
  aw: { c: ['#ffe8a0', '#1f2f6a', '#ffffff'], add: [['smoke', { n: 3, d: 0.06 }]] }, crit: [['blast', { r: 12 }], ['smoke', { n: 5 }]] });      // 총, 군도, 막타는 작은 포탄
S('alexander', { c: ['#f2e2a8', '#8a2a2a', '#ffffff'], snd: 'blade', body: 'dash', hit: 'slit',
  hits: [['stab', { g: 'spear', len: 24, w: 3.4 }], ['rise', { r: 11 }], [['stab', { g: 'spear', len: 28, w: 3.6 }], ['slit', { d: 0.05 }]]],
  aw: { c: ['#fff2b8', '#a8202a', '#ffffff'], add: [['cut', { a: -45, len: 24, d: 0.06 }]] }, crit: [['cut', { a: -45, len: 30, w: 3.4 }], 'crack'] });      // 창끝으로 파고들고, 치명타는 매듭을 베는 한 줄
S('gwakjaeu', { c: ['#ff6a5a', '#8a1c1c', '#fff0e8'], snd: 'blade', body: 'low', hit: [['slit', {}], ['smoke', { n: 2, c: ['#ff9a8a', '#a8302a', '#fff'] }]],
  hits: [['slash', { a: -10, r: 10 }], ['nick', { a: 30, flip: 1 }], [['spin', { r: 13, n: 2 }], ['smoke', { n: 3, c: ['#ff9a8a', '#a8302a', '#fff'], d: 0.06 }]]],
  aw: { c: ['#ff8a6a', '#6a0c14', '#ffffff'], add: [['nick', { a: -40, d: 0.07 }]] }, crit: [['cross', { len: 26 }], 'ring'] });      // 붉은 옷자락이 돌면서 벤다
S('lubu', { c: ['#ff7a3a', '#7a1414', '#ffe8c0'], snd: 'heavy', body: 'pull', hit: [['spark', { n: 4 }]],
  hits: [['axe', { g: 'halberd', r: 13 }], ['stab', { g: 'halberd', len: 24 }], [['wide', { r: 14, w: 4.4 }], ['crack', { d: 0.04 }]]],
  aw: { c: ['#ffa04a', '#5a0a0a', '#ffffff'], s: 1.1 }, crit: [['smash', { g: 'halberd', gs: 1.15 }], 'ring'] });      // 방천화극: 휘두르고, 찌르고, 가장 넓게
S('gangkamchan', { c: ['#8fd8ff', '#1f5a9a', '#ffffff'], snd: 'water', hit: 'drop',
  hits: [['cut', { a: -30, len: 24, c: ['#e0f0ff', '#1f5a9a', '#fff'] }], ['water', { w: 4 }], [['wave', { g: 'drop', n: 5 }], ['drop', { n: 5, d: 0.08 }]]],
  aw: { add: [['ring', { n: 2, c: ['#bfe8ff', '#1f5a9a', '#fff'] }]] }, crit: [['pillar', { h: 24, w: 8 }], ['drop', { n: 8, sp: 1.3 }]] });      // 칼 한 줄, 물길, 막타는 땅을 타고 쓸려 가는 물
S('ondal', { c: ['#d8c08a', '#5a4a2a', '#fffbe8'], snd: 'wood', hit: [['chip', { n: 3 }]],
  hits: [['swing', { g: 'club', r: 11 }], ['stab', { g: 'spear', len: 20, c: ['#e8dcc0', '#5a4a2a', '#fff'] }], [['smash', { g: 'club' }], ['chip', { n: 4, d: 0.05 }]]],
  aw: { c: ['#ffe0a0', '#6a3a1a', '#ffffff'], add: [['star', { n: 2, d: 0.06 }]] }, crit: [['smash', { g: 'rock', gs: 1.1 }], ['chip', { n: 6 }]] });      // 산에서 쓰던 몽둥이로 서툴지만 세게
S('mulan', { c: ['#ff9a5a', '#3a5aa8', '#ffffff'], snd: 'blade', hit: [['snow', { n: 3 }]],
  hits: [['nick', { a: -15, c: ['#e8ecf4', '#3a5aa8', '#fff'] }], ['arrow', { c: ['#ffb05a', '#c84a1a', '#fff'] }], [['cut', { a: 20, len: 26 }], ['snow', { n: 5, d: 0.08 }]]],
  aw: { c: ['#ffc07a', '#2a3a8a', '#ffffff'], add: [['snow', { n: 3, d: 0.05 }]] }, crit: [['drop', { g: 'snow', n: 4, gs: 1 }], ['snow', { n: 7, sp: 1.3 }]] });      // 칼, 불화살, 막타에 눈이 흩날린다
S('dalma', { c: ['#d8e8ff', '#3a5aa8', '#ffffff'], snd: 'wind', hit: [['shard', { n: 3 }]],
  hits: [['slash', { a: -30, r: 11, g: 'moon' }], ['stab', { g: 'spear', len: 22, c: ['#e8f0ff', '#3a5aa8', '#fff'] }], [['rise', { r: 12 }], ['star', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff6c8', '#4a5ac8', '#ffffff'], add: [['star', { n: 2, d: 0.06 }]] }, crit: [['wide', { r: 14, g: 'moon' }], ['shard', { n: 6 }]] });      // 반달 꼴 베기, 달빛 창


S('hannibal', { c: ['#bfe6ff', '#3a5ab8', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'dash', hit: [['flash', { n: 2 }]],
  hits: [['claw', { n: 3, a: 15 }], ['zap', { n: 1, jit: 4 }], [['dash', { n: 2 }], ['claw', { n: 3, a: -15, flip: 1, d: 0.05 }]]],
  aw: { c: ['#e0f4ff', '#6a8af0', '#ffffff'], add: [['zap', { n: 1, d: 0.04 }]] }, crit: [['zap', { n: 3, jit: 6 }], ['flash', { n: 5 }]] });      // 손톱처럼 세운 손과 파란 번개
S('donquixote', { c: ['#ffe86a', '#4a3a1a', '#ffffff'], snd: 'heavy', body: 'lean', hit: 'slit',
  hits: [['wide', { r: 13, w: 4.6, a: 10 }], ['smash', { g: 'bigsword' }], [['slash', { r: 14, w: 5, a: -25 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#fff4a0', '#2a1a0a', '#ffffff'], s: 1.12 }, crit: [['wide', { r: 14, w: 5.4 }], ['ring', { n: 2 }]] });      // 이 빠진 칼로 그냥 벤다. 노란 기운
S('taku', { c: ['#f4f4ee', '#2a2a34', '#7ad0ff'], snd: 'wind', body: 'dash', hit: [['smoke', { n: 3, c: ['#e8e8e0', '#8a8a94', '#fff'] }]],
  hits: [['dash', { n: 2, w: 2 }], ['gust', { r: 8 }], [['dash', { n: 3, over: 8 }], ['drop', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ffffff', '#16161e', '#9ae0ff'], add: [['smoke', { n: 2, d: 0.05 }]] }, crit: [['gust', { r: 11, n: 2 }], ['smoke', { n: 5 }]] });      // 흰 그림자처럼 미끄러져 지나간다. 컵의 물 한 방울
S('skat', { c: ['#ff5a4a', '#2a2a34', '#d8f0ff'], snd: 'pop', strike: 'Fist', hit: 'pow',
  hits: [['swarm', { g: 'bug', n: 5, gs: 0.7 }], ['fist', { gs: 0.6 }], [['fist', { gs: 1.2 }], ['pow', { d: 0.04 }]]],
  aw: { c: ['#ff7a5a', '#1a1a24', '#ffffff'], add: [['swarm', { g: 'bug', n: 3, gs: 0.6, d: 0.05 }]] }, crit: [['stomp', { s: 1.15 }], ['pow', { n: 5 }]] });      // 개미 떼, 작은 주먹, 갑자기 커진 주먹
S('jjangi', { c: ['#ffd84a', '#d8342c', '#ffffff'], snd: 'pop', strike: 'Fist', body: 'hop', hit: [['star', { n: 2 }]],
  hits: [['jab', { gs: 0.7 }], ['kick', { r: 9 }], [['beam', { w: 3, c: ['#ffe86a', '#d8342c', '#fff'] }], ['star', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ffe86a', '#2a3aa8', '#ffffff'], add: [['star', { n: 2, d: 0.05 }]] }, crit: [['beam', { w: 4.6 }], ['star', { n: 5 }]] });      // 작은 주먹, 엉덩이 치기, 액션 가면 빔
S('cassie', { c: ['#c8a0ff', '#5a2a8a', '#ffffff'], snd: 'pop', strike: 'Fist', hit: 'pow',
  hits: [['fist', { gs: 0.7, c: ['#d8b8ff', '#5a2a8a', '#fff'] }], ['kick', { r: 10 }], [['stomp', { s: 1.1 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#e0c8ff', '#7a2aa8', '#ffffff'], s: 1.12 }, crit: [['stomp', { s: 1.2 }], ['pow', { n: 5 }]] });      // 작게 치다가 막타에 커져서 밟는다
S('dpool', { c: ['#ff4a4a', '#2a1a1a', '#ffffff'], snd: 'blade', hit: 'slit',
  hits: [['cross', { len: 22, w: 2.2 }], ['bullet', { n: 2, gap: 4 }], [['slash', { a: -30, r: 12 }], ['pow', { d: 0.06 }]]],
  aw: { c: ['#ff6a5a', '#1a0a0a', '#ffffff'], add: [['heart', { n: 2, d: 0.07 }]] }, crit: [['cross', { len: 30, w: 3 }], ['pow', { n: 4 }]] });      // 두 칼, 권총 둘, 넓게 한 번
S('walker', { c: ['#e0e4f0', '#2a2a3a', '#a8b0c4'], snd: 'coin', strike: 'Fist', hit: 'spark',
  hits: [['bash', { g: 'shield', gs: 1 }], ['fist', { c: ['#c8ccd8', '#2a2a3a', '#fff'] }], [['bash', { g: 'shield', gs: 1.15, rch: 8 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#f0f2fa', '#1a1a2a', '#c8ccd8'], add: [['spark', { n: 3, d: 0.05 }]] }, crit: [['smash', { g: 'shield', gs: 1.1 }], 'ring'] });      // 모서리 있는 방패로 민다
S('minato', { c: ['#ffe86a', '#2f4fa8', '#ffffff'], snd: 'wind', hit: [['flash', { n: 2 }]],
  hits: [['throw', { g: 'kunai', spin: 0 }], ['nick', { a: 10 }], [['dash', { n: 2 }], ['flash', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff4a0', '#c8322c', '#ffffff'], add: [['throw', { g: 'kunai', spin: 0, d: 0.04 }]] }, crit: [['dash', { n: 3, over: 10 }], ['flash', { n: 5 }]] });      // 표식 단 칼을 던지고 그 자리로 번쩍
S('maitogai', { c: ['#4aa85a', '#1f4a2a', '#ffb070'], snd: 'wind', strike: 'Fist', body: 'hop', hit: 'pow',
  hits: [['front', { g: 'foot' }], ['kick', { r: 11 }], [['front', { g: 'foot', gs: 1.15 }], ['ring', { d: 0.05 }]]],
  aw: { c: ['#ff7a5a', '#a8201a', '#ffe0c0'], add: [['flame', { n: 2, d: 0.05 }]] }, crit: [['kick', { r: 14, w: 4.6 }], ['pow', { n: 5 }]] });      // 날아 차기, 돌려차기. 각성은 붉은 김
S('buggy', { c: ['#ff5a5a', '#3f8fd8', '#ffffff'], snd: 'pop', hit: 'smoke',
  hits: [['knife', { n: 3, gap: 3 }], ['hand', {}], [['bomb', { h: 10 }], ['blast', { r: 10, d: 0.1 }]]],
  aw: { c: ['#ff7a7a', '#1f5ab8', '#ffffff'], add: [['knife', { n: 1, d: 0.06 }]] }, crit: [['blast', { r: 12 }], ['smoke', { n: 5 }]] });      // 칼 셋, 떨어져 날아가는 손, 막타는 버기 폭탄
S('yoruichi', { c: ['#d8b0ff', '#5a3a8a', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'dash', hit: [['flash', { n: 2, c: ['#e8d0ff', '#5a3a8a', '#fff'] }]],
  hits: [['kick', { r: 10 }], ['dash', { n: 2, c: ['#c8a0ff', '#3a2a6a', '#fff'] }], [['palm', { n: 2 }], ['zap', { n: 2, d: 0.04 }]]],
  aw: { c: ['#f0dcff', '#e8862a', '#ffffff'], add: [['zap', { n: 1, d: 0.03 }]] }, crit: [['palm', { n: 3, r: 12 }], ['flash', { n: 5 }]] });      // 발차기와 순보, 막타는 번개 두른 손바닥
S('denji', { c: ['#ff8a3a', '#5a2a1a', '#ffffff'], snd: 'saw', hit: [['spark', { n: 5 }]],
  hits: [['saw', { gs: 0.9 }], ['cut', { a: -40, len: 24 }], [['saw', { gs: 1.15 }], ['spark', { n: 5, d: 0.04 }]]],
  aw: { c: ['#ffa05a', '#3a0a0a', '#ffffff'], s: 1.1 }, crit: [['saw', { gs: 1.2, n: 2 }], ['spark', { n: 8, sp: 1.3 }]] });      // 머리와 팔의 전기톱
S('hani', { c: ['#ff5a5a', '#2a2a3a', '#ffffff'], snd: 'wind', strike: 'Fist', body: 'dash', hit: 'pow',
  hits: [['dash', { n: 2, c: ['#ff7a6a', '#8a1c1c', '#fff'] }], ['kick', { r: 10 }], [['stomp', {}], ['pow', { d: 0.04 }]]],
  aw: { c: ['#ff7a5a', '#1a1a2a', '#ffffff'], add: [['smoke', { n: 2, d: 0.05 }]] }, crit: [['stomp', { s: 1.15 }], ['pow', { n: 5 }]] });      // 달려 들어 차고, 마지막 바퀴처럼 구른다
S('rak', { c: ['#6ad86a', '#1f5a2a', '#ffffff'], snd: 'roar', hit: [['chip', { n: 3 }]],
  hits: [['bite', { r: 9, n: 5 }], ['stab', { g: 'spear', len: 22, c: ['#d8e8c8', '#1f5a2a', '#fff'] }], [['flurry', { n: 4 }], ['chip', { n: 4, d: 0.05 }]]],
  aw: { c: ['#8af08a', '#0f3a1a', '#ffffff'], s: 1.1 }, crit: [['bite', { r: 12, n: 6 }], ['chip', { n: 6 }]] });      // 악어 이빨, 창, 마구 찌르기
S('kiyoung', { c: ['#5a5a6a', '#16161e', '#ffe46a'], snd: 'pop', strike: 'Fist', hit: 'pow',
  hits: [['throw', { g: 'cav_shoe', spin: 1, h: 6 }], ['jab', { gs: 0.7, c: ['#f2d6b0', '#8a6a4a', '#fff'] }], [['kick', { r: 10 }], ['pow', { d: 0.05 }]]],
  aw: { c: ['#6a6a7a', '#101018', '#fff07a'], add: [['star', { n: 2, d: 0.06 }]] }, crit: [['throw', { g: 'cav_shoe', gs: 1.2, spin: 2 }], ['pow', { n: 5 }]] });      // 고무신 한 짝이 날아간다
S('flash', { c: ['#ffe45c', '#c8322c', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'rapid', hit: [['flash', { n: 3 }]],
  hits: [['rush', { n: 6, gs: 0.7 }], ['zap', { jit: 5, c: ['#fff6a0', '#c8322c', '#fff'] }], [['dash', { n: 3, c: ['#ff6a4a', '#8a1414', '#fff'] }], ['flash', { n: 4, d: 0.04 }]]],
  aw: { c: ['#fff6a0', '#a81414', '#ffffff'], add: [['zap', { n: 1, d: 0.03 }]] }, crit: [['rush', { n: 8, gs: 0.9 }], ['flash', { n: 6 }]] });      // 보이지 않는 주먹 연타와 붉은 번개
S('woody', { c: ['#f2c84a', '#7a4a2c', '#ffffff'], snd: 'whip', hit: [['star', { n: 2 }]],
  hits: [['whip', { g: 'hoop', amp: 6, w: 1.6 }], ['bind', { n: 2, w: 1 }], [['fist', { gs: 0.8, c: ['#f2d6b0', '#7a4a2c', '#fff'] }], ['star', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffe07a', '#5a2a14', '#ffffff'], add: [['star', { n: 2, d: 0.05 }]] }, crit: [['bind', { n: 3 }], ['star', { n: 5 }]] });      // 올가미를 던져 감고 주먹
S('donkey', { c: ['#c8c8d0', '#5a5a68', '#ffffff'], snd: 'roar', strike: 'Fist', hit: [['note', { n: 2 }]],
  hits: [['kick', { r: 10, g: 'foot' }], ['bite', { r: 8, n: 4 }], [['stomp', {}], ['note', { n: 3, d: 0.05 }]]],
  aw: { c: ['#e0e0e8', '#3a3a48', '#fff6c0'], add: [['note', { n: 2, d: 0.06 }]] }, crit: [['kick', { r: 13, g: 'foot' }], ['pow', { n: 4 }]] });      // 뒷발로 차고, 물고, 떠든다


S('eomer', { c: ['#c8f0a0', '#3f6a3a', '#ffffff'], snd: 'heavy', body: 'lean', hit: [['spark', { n: 3 }]],
  hits: [['stab', { g: 'halberd', len: 24, c: ['#e8f0d8', '#3f6a3a', '#fff'] }], ['wide', { r: 12, a: -10 }], [['stab', { g: 'halberd', len: 28 }], ['pulse', { n: 2, d: 0.06 }]]],
  aw: { c: ['#e0ffc0', '#2a5a2a', '#fffbe0'], add: [['pulse', { n: 1, d: 0.05 }]] }, crit: [['pulse', { n: 3, r: 10 }], ['ring', { n: 2 }]] });      // 긴 창, 넓게 한 번, 막타에 뿔피리 소리
S('drogo', { c: ['#e8ecf4', '#6a4a30', '#f2cc5c'], snd: 'blade', body: 'pull', hit: 'slit',
  hits: [['swing', { g: 'cav_arakh', r: 11 }], ['rise', { r: 12, w: 3.6 }], [['swing', { g: 'cav_arakh', r: 13, a: 20 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#ffffff', '#a8302c', '#f2cc5c'], add: [['spark', { n: 3, c: ['#f2cc5c', '#8a6a1a', '#fff8d8'], d: 0.06 }]] }, crit: [['rise', { r: 14, w: 4.6 }], 'crack'] });      // 초승달 칼을 아래에서 위로. 각성은 방울 소리
S('valkyrie', { c: ['#e8f0ff', '#5a6a9a', '#ffffff'], snd: 'blade', hit: [['feather', { n: 2 }]],
  hits: [['cut', { a: -50, len: 28, w: 3 }], ['slash', { a: 10, r: 11 }], [['cut', { a: -80, len: 30, w: 3.6 }], ['feather', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffffff', '#4a8ad8', '#e0f2ff'], add: [['feather', { n: 2, d: 0.05 }]] }, crit: [['cross', { len: 28, w: 3 }], ['feather', { n: 6 }]] });      // 긴 칼, 막타는 하늘에서 내리꽂고 흰 깃털
S('mumen', { c: ['#f4f0e8', '#3a4a44', '#e8862a'], snd: 'coin', strike: 'Fist', hit: 'pow',
  hits: [['jab', { gs: 0.8 }], ['jab', { gs: 0.8, y: -3, c: ['#e8862a', '#5a2a0a', '#fff'] }], [['disc', { g: 'hoop', gs: 1.1 }], ['pow', { d: 0.06 }]]],
  aw: { c: ['#ffffff', '#26302c', '#ff9a3a'], add: [['star', { n: 1, d: 0.06 }]] }, crit: [['disc', { g: 'hoop', gs: 1.2 }], ['pow', { n: 4 }]] });      // 힘없는 주먹 둘, 막타는 자전거 바퀴
S('iida', { c: ['#e8ecf0', '#3f6fd0', '#7ac8f8'], snd: 'wind', strike: 'Fist', body: 'dash', hit: [['flame', { n: 2, c: ['#9ad8ff', '#3f6fd0', '#fff'] }]],
  hits: [['front', { g: 'foot', c: ['#e8ecf0', '#3f6fd0', '#fff'] }], ['cut', { a: 0, len: 30, w: 2 }], [['dash', { n: 2, over: 10, c: ['#7ac8f8', '#1f4aa8', '#fff'] }], ['flame', { n: 3, c: ['#9ad8ff', '#3f6fd0', '#fff'], d: 0.05 }]]],
  aw: { c: ['#ffffff', '#1f4aa8', '#bfe8ff'], add: [['flame', { n: 2, c: ['#bfe8ff', '#3f6fd0', '#fff'], d: 0.04 }]] }, crit: [['front', { g: 'foot', gs: 1.15 }], ['ring', { n: 2 }]] });      // 엔진 발차기, 자로 그은 한 줄, 파란 불꽃
S('quicksilver', { c: ['#d8dce4', '#5a6a8a', '#bfe4ff'], snd: 'wind', strike: 'Fist', body: 'rapid', hit: [['star', { n: 2, c: ['#e8f0ff', '#5a6a8a', '#fff'] }]],
  hits: [['jab', { gs: 0.7 }], ['rush', { n: 7, sp: 1.4, gs: 0.6 }], [['dash', { n: 3, c: ['#e8ecf4', '#5a6a8a', '#fff'] }], ['bubble', { n: 3, d: 0.06 }]]],
  aw: { c: ['#f0f4fa', '#3a4a6a', '#d8f0ff'], add: [['note', { n: 1, d: 0.06 }]] }, crit: [['rush', { n: 8, sp: 1.6, gs: 0.7 }], ['star', { n: 5 }]] });      // 은빛 주먹이 한꺼번에. 각성은 음표 하나
S('dash', { c: ['#ff5a4a', '#8a1c1c', '#ffe46a'], snd: 'wind', strike: 'Fist', body: 'rapid', hit: 'pow',
  hits: [['rush', { n: 6, gs: 0.6, sp: 0.8 }], ['front', { g: 'foot', c: ['#3a3a48', '#16161e', '#fff'] }], [['dash', { n: 2, c: ['#ff7a5a', '#8a1c1c', '#fff'] }], ['drop', { n: 4, d: 0.05 }]]],
  aw: { c: ['#ff7a5a', '#5a0a0a', '#fff07a'], add: [['drop', { n: 2, d: 0.04 }]] }, crit: [['rush', { n: 8, gs: 0.7 }], ['pow', { n: 5 }]] });      // 작은 주먹 연타, 앞차기, 물을 튀기며 지나간다
S('jessie', { c: ['#c8322c', '#5a0a14', '#f2c84a'], snd: 'note', hit: [['note', { n: 2 }]],
  hits: [['pulse', { n: 3, r: 6 }], ['kick', { r: 10, c: ['#f4f0e8', '#7a4a2c', '#fff'] }], [['whip', { g: 'hoop', amp: -6 }], ['note', { n: 3, d: 0.05 }]]],
  aw: { c: ['#e8423a', '#3a0a10', '#ffe07a'], add: [['star', { n: 1, d: 0.05 }]] }, crit: [['pulse', { n: 3, r: 10 }], ['note', { n: 6 }]] });      // 요들 소리 고리, 박차기, 막타는 올가미
S('grievous', { c: ['#7ac8f8', '#3a3a48', '#e8f8ff'], snd: 'laser', hit: 'slit',
  hits: [['cross', { len: 24, w: 2.4, c: ['#7ae08a', '#2a4a3a', '#efffef'] }], ['spin', { r: 12, n: 2 }], [['spin', { r: 13, n: 4 }], ['cross', { len: 26, a: 60, d: 0.05 }]]],
  aw: { c: ['#9ad8ff', '#2a2a38', '#ffffff'], add: [['nick', { a: 40, d: 0.06, c: ['#7ae08a', '#2a4a3a', '#fff'] }]] }, crit: [['spin', { r: 12, n: 4, w: 2.8 }], ['slit', { n: 3 }]] });      // 초록과 파란 광선검, 네 팔이 돈다
S('kakashi', { c: ['#cfeaff', '#2a3448', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'dash', hit: [['flash', { n: 2 }]],
  hits: [['stab', { g: 'flash', len: 18, w: 3 }], ['throw', { g: 'kunai', spin: 0, c: ['#b8bcc4', '#2a3448', '#fff'] }], [['dash', { n: 1, c: ['#cfeaff', '#2a3448', '#fff'] }], ['bite', { r: 8, n: 4, c: ['#c8a070', '#6a4e34', '#fff'], d: 0.05 }]]],
  aw: { c: ['#e0d0ff', '#4a2a8a', '#ffffff'], add: [['zap', { n: 1, d: 0.04, c: ['#c8a8ff', '#4a2a8a', '#fff'] }]] }, crit: [['stab', { g: 'flash', len: 24, w: 4 }], ['flash', { n: 6 }]] });      // 번개 손 찌르기, 쿠나이, 막타는 닌자견이 문다
})();




(function () { 'use strict'; var H = DS.HITFX; if (!H || !H.set) return; var S = H.set;

S('davinci', { c: ['#e8c890', '#7a5230', '#fff6dc'], snd: 'pop', body: 'float', hit: 'smoke',
  hits: [['bomb', { gs: 0.8 }], ['throw', { g: 'gear', spin: 1, gs: 0.8 }], [['drop', { g: 'bomb', h: 22, gs: 0.9 }], ['blast', { r: 8, d: 0.08 }]]],
  aw: { c: ['#ffe0a0', '#8a4a20', '#ffffff'], add: [['ember', { n: 3 }]] }, crit: [['blast', { r: 10 }], 'chip'] });      // 날틀에서 떨어뜨리는 작은 폭탄, 톱니
S('icarus', { c: ['#ffb060', '#c84a1a', '#fff0c8'], snd: 'boom', body: 'dash', strike: 'Fist', hit: 'ember',
  hits: [['blast', { r: 7 }], ['palm', { g: 'palm', n: 2 }], [['blast', { r: 9 }], ['blast', { r: 6, x: 6, d: 0.06 }]]],
  aw: { c: ['#ffd080', '#e0401a', '#ffffff'], add: [['smoke', { n: 3 }]] }, crit: [['blast', { r: 12 }], 'pow'] });      // 손바닥 폭발, 터지고 또 터지기
S('honggildong', { c: ['#c8d8f8', '#2a3a6a', '#ffffff'], snd: 'blade', body: 'dash', hit: 'slit',
  hits: [['nick', { a: -30 }], ['cut', { a: 30 }], [['dash', { n: 2 }], ['slit', { n: 2 }]]],
  aw: { c: ['#e8e0ff', '#4a2a7a', '#ffffff'], add: [['leaf', { n: 3 }]] }, crit: [['cross', { len: 22 }]] });      // 번쩍 베고 사라지는 의적
S('daenerys', { c: ['#ff8a4a', '#a81c1c', '#fff0b0'], snd: 'fire', body: 'float', hit: 'ember',
  hits: [['fire', { gs: 0.9 }], ['fire', { gs: 0.8, y: -3 }], [['fire', { gs: 1.1 }], ['flame', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffc060', '#c8201c', '#ffffff'], s: 1.08 }, crit: [['pillar', { h: 22, w: 7, c: ['#ff8a4a', '#a81c1c', '#fff0b0'] }]] });      // 용의 불덩이
S('peterpan', { c: ['#9ae07a', '#2f6a2a', '#ffffff'], snd: 'blade', body: 'hop', hit: 'star',
  hits: [['nick', { a: -35, r: 9 }], ['stab', { len: 14, g: 'knife' }], [['stab', { len: 16, g: 'knife' }], ['star', { n: 4, d: 0.05 }]]],
  aw: { c: ['#c8ff9a', '#2f7a3a', '#fff6c0'], add: [['star', { n: 2, c: ['#fff6a0', '#d8a83a', '#ffffff'] }]] }, crit: [['spin', { r: 12, n: 2 }]] });      // 작은 칼과 요정 가루
S('thor', { c: ['#bfe4ff', '#3a5a9a', '#ffffff'], snd: 'zap', body: 'pull', hit: 'flash',
  hits: [['throw', { g: 'hammer', spin: 1, gs: 0.9 }], ['zap', { jit: 4 }], [['smash', { g: 'hammer' }], ['flash', { n: 3, d: 0.06 }]]],
  aw: { c: ['#e8f4ff', '#4a6ad8', '#fff6a0'], add: [['zap', { w: 1, d: 0.05 }]] }, crit: [['smash', { g: 'hammer', gs: 1.15 }], 'crack'] });      // 던지고 돌아오는 망치, 번개
S('jeongpyeonggu', { c: ['#d8b878', '#6a4a2a', '#fff2d0'], snd: 'wood', body: 'float', hit: 'chip',
  hits: [['drop', { g: 'rock', gs: 0.8, h: 22 }], ['throw', { g: 'rock', gs: 0.75, spin: 1 }], [['drop', { g: 'rock', n: 2, gap: 6, gs: 0.85, c: ['#d8b878', '#6a4a2a', '#fff2d0'] }], ['chip', { n: 4 }]]],
  aw: { c: ['#f0d090', '#7a5226', '#ffffff'], add: [['smoke', { n: 2 }]] }, crit: [['drop', { g: 'rock', gs: 1.1, h: 28, c: ['#d8b878', '#6a4a2a', '#fff2d0'] }], 'crack'] });      // 비거에서 떨어뜨리는 돌
S('seonnyeo', { c: ['#ffc8e0', '#a8507a', '#ffffff'], snd: 'wind', body: 'float', hit: 'petal',
  hits: [['gust', { r: 7 }], ['wide', { r: 11, w: 2.4, a: 20 }], [['gust', { n: 2 }], ['petal', { n: 5 }]]],
  aw: { c: ['#fff0f8', '#c86a9a', '#ffffff'], add: [['feather', { n: 2 }]] }, crit: [['pulse', { n: 2, r: 8 }]] });      // 날개옷 소매의 바람
S('aladdin', { c: ['#ffd870', '#6a3aa8', '#fff8d0'], snd: 'blade', body: 'dash', hit: 'coin',
  hits: [['slash', { a: -30, r: 10, glow: 1 }], ['orb', { r: 3, c: ['#8fd0ff', '#2f5fb8', '#ffffff'] }], [['spin', { r: 12 }], ['smoke', { n: 3, c: '#c8a8f0' }]]],
  aw: { c: ['#fff0a0', '#8a4ad8', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['orb', { r: 4, c: ['#8fd0ff', '#2f5fb8', '#ffffff'] }], 'ring'] });      // 굽은 칼과 지니의 빛
S('earhart', { c: ['#ff5a4a', '#8a1c1c', '#ffe0d0'], snd: 'wind', body: 'back', hit: 'feather',
  hits: [['throw', { g: 'feather', n: 2, gap: 4, gs: 0.85 }], ['nick', { a: 25 }], [['throw', { g: 'feather', n: 3, gap: 4 }], ['feather', { n: 4 }]]],
  aw: { c: ['#ff8a6a', '#a81c1c', '#ffffff'], add: [['gust', { r: 6, d: 0.05 }]] }, crit: [['dash', { n: 3 }]] });      // 붉은 깃털을 쏘고, 깃털 칼로 벤다
S('narae', { c: ['#ff9cc0', '#6a2a5a', '#fff2f8'], snd: 'dark', body: 'dash', hit: 'feather',
  hits: [['dash', { n: 2, w: 2 }], ['throw', { g: 'feather', gs: 0.8, c: ['#5a2a5a', '#2a1230', '#ff9cc0'] }], [['claw', { n: 2 }], ['smoke', { n: 3, c: '#6a2a5a' }]]],
  aw: { c: ['#ffc8dc', '#8a3a7a', '#ffffff'], add: [['bat', { n: 2 }]] }, crit: [['cross', { len: 20 }]] });      // 그림자로 스쳐 가는 심부름꾼
S('ribawi', { c: ['#dfe6ee', '#3a5a48', '#ffffff'], snd: 'blade', body: 'spin', hit: 'slit',
  hits: [['spin', { r: 12, n: 2 }], ['nick', { a: 20, w: 2.8 }], [['cross', { len: 24 }], ['slit', { n: 2 }]]],
  aw: { c: ['#ffffff', '#2a4a38', '#d8ffe8'], add: [['cut', { a: -10, len: 20, d: 0.06 }]] }, crit: [['spin', { r: 14, n: 3 }]] });      // 줄을 감고 도는 회전 베기
S('sera', { c: ['#ffe070', '#d8342c', '#ffffff'], snd: 'holy', body: 'float', hit: 'heart',
  hits: [['disc', { g: 'hoop', gs: 0.85 }], ['orb', { r: 3, c: ['#ffb8d8', '#c84a8a', '#ffffff'] }], [['disc', { g: 'hoop', gs: 1 }], ['star', { n: 4 }]]],
  aw: { c: ['#fff4b0', '#3f6fd0', '#ffffff'], add: [['heart', { n: 2 }]] }, crit: [['pulse', { n: 3, r: 8, c: ['#ffe070', '#d8342c', '#ffffff'] }]] });      // 던졌다 돌아오는 머리띠
S('sam', { c: ['#f4f4f8', '#3a4a8a', '#ffffff'], snd: 'wind', body: 'dash', hit: 'feather',
  hits: [['bash', { g: 'shield', gs: 0.85 }], ['wide', { r: 12, w: 3, a: -15 }], [['disc', { g: 'shield', gs: 0.9 }], ['ring', { d: 0.07 }]]],
  aw: { c: ['#ffffff', '#c8322c', '#e8f0ff'], add: [['feather', { n: 2, c: ['#f4f4f8', '#3a4a8a', '#ffffff'] }]] }, crit: [['bash', { g: 'shield', gs: 1.1 }], 'pow'] });      // 방패 밀치기와 날개 끝
S('joaquin', { c: ['#a8e8a0', '#2f6a3a', '#ffffff'], snd: 'laser', body: 'back', hit: 'spark',
  hits: [['swarm', { g: 'bird', n: 3, gs: 0.7 }], ['bullet', { n: 2, gap: 4 }], [['swarm', { g: 'bird', n: 5, gs: 0.75 }], ['spark', { n: 5 }]]],
  aw: { c: ['#d0ffc8', '#c8322c', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['beam', { w: 3 }], 'ring'] });      // 작은 정찰기 떼
S('johnny', { c: ['#ffd04a', '#e0501a', '#fffbe0'], snd: 'fire', body: 'float', hit: 'flame',
  hits: [['beam', { w: 4 }], ['fire', { gs: 0.7 }], [['beam', { w: 5 }], ['ember', { n: 5 }]]],
  aw: { c: ['#fff0a0', '#ff6a1a', '#ffffff'], s: 1.1 }, crit: [['pillar', { h: 22, w: 7 }], 'ember'] });      // 손끝에서 뿜는 불줄기
S('vegeta', { c: ['#bfe0ff', '#2f4fa8', '#ffffff'], snd: 'zap', body: 'pull', strike: 'Fist', hit: 'spark',
  hits: [['orb', { r: 3.2 }], ['fist', { c: ['#f4f0e8', '#2f4fa8', '#ffffff'] }], [['beam', { w: 6 }], ['blast', { r: 8, d: 0.07 }]]],
  aw: { c: ['#fff0a0', '#d8a020', '#ffffff'], add: [['flash', { n: 2 }]] }, crit: [['blast', { r: 11 }]] });      // 기 알갱이, 주먹, 한 방 빛
S('frieza', { c: ['#e8a0ff', '#6a2a8a', '#ffffff'], snd: 'laser', body: 'still', hit: 'shard',
  hits: [['beam', { w: 1.6 }], ['whip', { w: 2.6, amp: 6, c: ['#f4f0e8', '#7a4fa8', '#ffffff'] }], [['beam', { w: 1.8, n: 2, gap: 3 }], ['blast', { r: 7, d: 0.08 }]]],
  aw: { c: ['#ffe070', '#a86a1a', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['orb', { r: 4 }], 'blast'] });      // 손가락 끝의 가는 빛, 꼬리 채찍
S('ochako', { c: ['#ffb8cc', '#a8506a', '#ffffff'], snd: 'pop', body: 'float', hit: 'chip',
  hits: [['palm', { g: 'palm', n: 1 }], ['throw', { g: 'rock', gs: 0.8, h: 6 }], [['drop', { g: 'rock', n: 3, gap: 5, gs: 0.75, c: ['#ffb8cc', '#a8506a', '#ffffff'] }], ['chip', { n: 4 }]]],
  aw: { c: ['#ffd8e4', '#c84a7a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['drop', { g: 'rock', gs: 1.1, c: ['#ffb8cc', '#a8506a', '#ffffff'] }], 'crack'] });      // 손끝으로 띄우고 떨어뜨리기
S('mikasa', { c: ['#e6ecf2', '#8a2a2a', '#ffffff'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['wide', { r: 12, w: 3, a: -10 }], ['rise', { r: 11 }], [['dash', { n: 2, w: 2.4 }], ['slit', { n: 2 }]]],
  aw: { c: ['#ffffff', '#c8322c', '#ffe8e8'], add: [['cut', { a: 15, len: 18, d: 0.06 }]] }, crit: [['cross', { len: 26 }]] });      // 낮게 파고드는 두 칼
S('hitsugaya', { c: ['#bff0ff', '#2f7ab0', '#ffffff'], snd: 'ice', body: 'float', hit: 'frost',
  hits: [['ice', { gs: 0.9 }], ['slash', { a: -20, r: 10, glow: 1 }], [['spike', { g: 'shard', n: 3, gs: 0.85 }], ['frost', { n: 4 }]]],
  aw: { c: ['#e8fbff', '#4a9ad8', '#ffffff'], add: [['snow', { n: 3 }]] }, crit: [['spike', { g: 'shard', n: 3, gs: 1.1 }]] });      // 얼음 조각과 칼끝의 서리
S('mustang', { c: ['#ffa040', '#a8301a', '#fff4c8'], snd: 'fire', body: 'still', hit: 'flame',
  hits: [['wave', { g: 'flame', n: 4, gs: 0.8 }], ['blast', { r: 7 }], [['wave', { g: 'flame', n: 6, gs: 0.85 }], ['ember', { n: 4 }]]],
  aw: { c: ['#ffd070', '#c8401a', '#ffffff'], add: [['spark', { n: 3 }]] }, crit: [['pillar', { h: 20, w: 6 }]] });      // 손가락을 튕기면 땅을 타고 번지는 불
S('pororo', { c: ['#8fc0ff', '#27447a', '#ffffff'], snd: 'pop', body: 'hop', hit: 'snow',
  hits: [['throw', { g: 'snow', gs: 0.8, h: 7 }], ['stomp', { }], [['drop', { g: 'snow', gs: 0.9, h: 20 }], ['snow', { n: 5 }]]],
  aw: { c: ['#c8e0ff', '#3f6fd0', '#fff6a0'], add: [['star', { n: 2 }]] }, crit: [['drop', { g: 'snow', gs: 1.15, h: 26 }], 'pow'] });      // 눈덩이와 서툰 착지
S('douner', { c: ['#ffe45c', '#a85a2c', '#ffffff'], snd: 'note', body: 'float', hit: 'note',
  hits: [['note', { gs: 0.85 }], ['pulse', { n: 2, r: 6 }], [['note', { n: 3, gap: 4 }], ['star', { n: 3 }]]],
  aw: { c: ['#fff6a0', '#c8322c', '#ffffff'], add: [['note', { n: 2 }]] }, crit: [['pulse', { n: 3, r: 9 }]] });      // 바이올린 음표
S('beru', { c: ['#8fc8ff', '#2a2a40', '#ffffff'], snd: 'roar', body: 'dash', hit: 'slit',
  hits: [['claw', { n: 3, r: 9 }], ['bite', { r: 8 }], [['pulse', { n: 3, r: 8 }], ['claw', { n: 3, d: 0.06 }]]],
  aw: { c: ['#b8ffb0', '#2a2a40', '#ffffff'], add: [['shard', { n: 3 }]] }, crit: [['claw', { n: 4, r: 11 }]] });      // 개미 임금의 손톱과 포효
S('superman', { c: ['#ff6a4a', '#2f4fa8', '#fff0e0'], snd: 'laser', body: 'float', strike: 'Fist', hit: 'ember',
  hits: [['eyebeam', { w: 3 }], ['fist', { c: ['#2f4fa8', '#c8322c', '#ffffff'] }], [['fist', { gs: 1.05, c: ['#2f4fa8', '#c8322c', '#ffffff'] }], ['eyebeam', { w: 2.4, d: 0.06 }]]],
  aw: { c: ['#ffd070', '#2f4fa8', '#ffffff'], add: [['gust', { r: 6 }]] }, crit: [['fist', { gs: 1.2, c: ['#2f4fa8', '#c8322c', '#ffffff'] }], 'ring'] });      // 두 눈의 붉은 빛
S('buzz', { c: ['#ff5a5a', '#7a4fa8', '#ffffff'], snd: 'laser', body: 'back', hit: 'spark',
  hits: [['beam', { w: 2.2 }], ['palm', { g: 'hand', n: 1, c: ['#f4f0e8', '#3f8a4a', '#ffffff'] }], [['beam', { w: 3, n: 2, gap: 3 }], ['spark', { n: 4 }]]],
  aw: { c: ['#ff9a9a', '#3f8a4a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['beam', { w: 4 }], 'ring'] });      // 손목의 빨간 광선
S('tinker', { c: ['#fff6a0', '#3f8a4a', '#ffffff'], snd: 'holy', body: 'float', hit: 'star',
  hits: [['swarm', { g: 'star', n: 4, gs: 0.55 }], ['orb', { r: 2.4 }], [['swarm', { g: 'star', n: 6, gs: 0.6 }], ['star', { n: 5 }]]],
  aw: { c: ['#ffffd8', '#7ac45a', '#ffffff'], add: [['butterfly', { n: 2 }]] }, crit: [['pulse', { n: 2, r: 8 }], 'star'] });      // 반짝이는 가루

S('carol', { c: ['#ffd84a', '#c8322c', '#fffbe0'], snd: 'laser', body: 'float', strike: 'Fist', hit: 'star',
  hits: [['fist', { c: ['#ffd84a', '#c8322c', '#ffffff'] }], ['beam', { w: 3.5, c: ['#ffe98a', '#d8a020', '#ffffff'] }], [['beam', { w: 5, c: ['#ffe98a', '#d8a020', '#ffffff'] }], ['star', { n: 4 }]]],
  aw: { c: ['#fff6c8', '#e0a020', '#ffffff'], add: [['shard', { n: 3 }]] }, crit: [['blast', { r: 10, c: ['#ffd84a', '#c8322c', '#ffffff'] }], 'star'] });      // 별빛 주먹, 주먹에서 나가는 빛
S('storm', { c: ['#e8f6ff', '#3a3a58', '#fff6a0'], snd: 'zap', body: 'float', hit: 'flash',
  hits: [['zap', { w: 1.6, jit: 5 }], ['gust', { r: 8, c: ['#bfe4ff', '#3a3a58', '#ffffff'] }], [['zap', { n: 2, w: 1.8 }], ['flash', { n: 3 }]]],
  aw: { c: ['#ffffff', '#2a2a48', '#bfe4ff'], add: [['drop', { n: 2 }]] }, crit: [['zap', { n: 3, w: 2.4 }], 'crack'] });      // 손끝의 번개와 바람
S('kara', { c: ['#8ab8ff', '#c8322c', '#ffffff'], snd: 'wind', body: 'dash', strike: 'Fist', hit: 'pow',
  hits: [['dash', { n: 1, w: 3 }], ['fist', { c: ['#2f6fe0', '#c8322c', '#ffffff'] }], [['fist', { gs: 1.05, c: ['#2f6fe0', '#c8322c', '#ffffff'] }], ['frost', { n: 3 }]]],
  aw: { c: ['#bfd8ff', '#c8322c', '#ffffff'], add: [['eyebeam', { w: 2, c: ['#ff6a4a', '#a81c1c', '#ffffff'] }]] }, crit: [['fist', { gs: 1.2, c: ['#2f6fe0', '#c8322c', '#ffffff'] }], 'crack'] });      // 곧장 날아든 주먹, 막타에 얼리는 입김
S('marco', { c: ['#4ad8ff', '#1f5aa8', '#f2e05a'], snd: 'fire', body: 'hop', hit: [['ember', { n: 3, c: ['#4ad8ff', '#1f5aa8', '#ffffff'] }]],
  hits: [['kick', { c: ['#8ae8ff', '#1f5aa8', '#ffffff'] }], ['fire', { gs: 0.75, c: ['#4ad8ff', '#1f5aa8', '#f2e05a'] }], [['kick', { r: 12 }], ['feather', { n: 3, c: ['#4ad8ff', '#1f5aa8', '#ffffff'] }]]],
  aw: { c: ['#8ae8ff', '#2f7ad8', '#f2e05a'], s: 1.08 }, crit: [['pulse', { n: 2, r: 9 }], 'feather'] });      // 푸른 불꽃 발차기
S('boba', { c: ['#ff9a3a', '#4a6b52', '#fff2c8'], snd: 'gun', body: 'back', hit: 'spark',
  hits: [['bullet', { n: 1, muz: 3 }], ['fire', { gs: 0.65 }], [['throw', { g: 'rocket', gs: 0.8, h: 4 }], ['blast', { r: 8, d: 0.08 }]]],
  aw: { c: ['#ffc87a', '#2a3a2e', '#ffffff'], add: [['smoke', { n: 2 }]] }, crit: [['throw', { g: 'rocket', gs: 1, h: 4 }], 'blast'] });      // 블래스터, 손목 불, 손목 로켓
S('tatsumaki', { c: ['#7af08a', '#1f6a3a', '#e8ffe8'], snd: 'mind', body: 'still', hit: 'chip',
  hits: [['grip', { r: 8 }], ['throw', { g: 'rock', gs: 0.7, spin: 1, h: 10 }], [['grip', { r: 11, n: 3 }], ['chip', { n: 5 }]]],
  aw: { c: ['#b8ffc8', '#2f8a48', '#ffffff'], add: [['ring', { n: 1, c: ['#7af08a', '#1f6a3a', '#ffffff'] }]] }, crit: [['spin', { r: 13, n: 3 }], 'chip'] });      // 손가락 하나로 조이고 비튼다
S('hange', { c: ['#e6ecf2', '#6a4a2c', '#ffffff'], snd: 'blade', body: 'dash', hit: [['slit', {}], ['page', { n: 1 }]],
  hits: [['cut', { a: -30, w: 2.4 }], ['whip', { w: 1.2, amp: 4, c: ['#c9d2e4', '#3a3a48', '#ffffff'] }], [['spear', { gs: 0.85, c: ['#c9d2e4', '#4a4a58', '#ffb45a'] }], ['blast', { r: 7, d: 0.1, c: ['#ffb45a', '#c8401a', '#ffffff'] }]]],
  aw: { c: ['#ffffff', '#3f6b42', '#e8ffe8'], add: [['smoke', { n: 2 }]] }, crit: [['spear', { gs: 1, c: ['#c9d2e4', '#4a4a58', '#ffb45a'] }], ['blast', { r: 10, c: ['#ffb45a', '#c8401a', '#ffffff'] }]] });      // 칼, 줄, 막타에 늦게 터지는 뇌창
S('kaitokid', { c: ['#ffffff', '#c8322c', '#3a6fd0'], snd: 'paper', body: 'float', hit: 'card',
  hits: [['card', { gs: 0.85 }], ['bullet', { n: 1, muz: 1.6, c: ['#ffffff', '#3a6fd0', '#ffffff'] }], [['card', { n: 3, gap: 4 }], ['smoke', { n: 3, c: '#e8e8e8' }]]],
  aw: { c: ['#fff6c8', '#c8322c', '#3a6fd0'], add: [['feather', { n: 2, c: ['#ffffff', '#c8c8c4', '#ffffff'] }]] }, crit: [['card', { n: 4, gap: 3 }], 'smoke'] });      // 카드 총과 연기
S('gohan', { c: ['#f2e05a', '#6a4a9a', '#ffffff'], snd: 'zap', body: 'lean', strike: 'Fist', hit: 'pow',
  hits: [['fist', { c: ['#f0c8a0', '#6a4a9a', '#ffffff'] }], ['kick', { c: ['#c8a8f0', '#4a2f6a', '#ffffff'] }], [['beam', { w: 6 }], ['ring', { d: 0.07 }]]],
  aw: { c: ['#e8f8ff', '#9fe8ff', '#ffffff'], add: [['flash', { n: 2 }]] }, crit: [['beam', { w: 7 }], 'blast'] });      // 도복의 주먹과 발, 막타에 노란 빛줄기
S('ulquiorra', { c: ['#4ad86a', '#0e2a16', '#d8ffe0'], snd: 'dark', body: 'still', hit: 'shard',
  hits: [['beam', { w: 2.6 }], ['jab', { c: ['#eef0ec', '#3a3a48', '#ffffff'] }], [['spear', { gs: 0.9 }], ['flash', { n: 3, d: 0.05 }]]],
  aw: { c: ['#9affb0', '#16161e', '#ffffff'], add: [['bat', { n: 2 }]] }, crit: [['beam', { w: 4.5 }], ['spear', { gs: 1 }]] });      // 손끝의 초록 빛, 막타에 번개 창
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.HITFX || !DS.HITFX.set) return;
var S = DS.HITFX.set, G = DS.HITFX.glyph;

G('mar_oar', ['b', 'M-13-.6L1-.6L1 .6L-13 .6Z', 'a', 'M1-1.2L7-2.6Q8.6 0 7 2.6L1 1.2Z', 'c:0.5', 'M2 0L7 0']);
G('mar_jitte', ['b', 'M-12-.8L-6-.8L-6 .8L-12 .8Z', 'a', 'M-6-1L7-.8L7 .8L-6 1Z', 'a:1', 'M-3 0L-3-4L1-4']);
G('mar_spat', ['b', 'M-12-.6L-1-.6L-1 .6L-12 .6Z', 'a', 'M-1-3L6-3.4L6 3.4L-1 3Z', 'b:0.6', 'M1-1.6L5-1.6M1 0L5 0M1 1.6L5 1.6']);
G('mar_same', ['b', 'M-12-1L-5-1L-5 1L-12 1Z', 'c:0.6', 'M-11-1L-10 1M-9-1L-8 1M-7-1L-6 1', 'a', 'M-5-3L5-3.6Q9 0 5 3.6L-5 3Z', 'b:0.5', 'M-3-3L-2-1.6M0-3.2L1-1.8M3-3.4L4-2M-3 3L-2 1.6M0 3.2L1 1.8M3 3.4L4 2']);
G('mar_harp', ['b:0.8', 'M-13 0L3 0', 'a', 'M3-2.6L8 0L3 2.6Z', 'a:0.8', 'M3-2.6L1-4M3 2.6L1 4']);
var W = '#ffffff';



S('yisunsin', { c: ['#cfe0ff', '#1c3566', W], snd: 'heavy', body: 'lean', hit: 'drop', hits: [['cut', { a: -42, len: 26, w: 2.8 }], ['bullet', { muz: 4.5, len: 12 }], [['wide', { r: 13, a: -15 }], ['bubble', { n: 5 }]]],
  aw: { c: ['#e4eeff', '#2f4a9a', '#ffe9a0'], add: [['ring', { n: 2, c: ['#ffe9a0', '#c8962e', W] }]] }, crit: [['bomb', { h: 8 }], ['blast', { r: 9 }]] });      // 판옥선의 포

S('jangbogo', { c: ['#ffd77a', '#7a4a1c', W], snd: 'coin', hit: [['coin', { n: 3 }]], hits: [['nick', { a: -28, r: 9 }], ['coin', { n: 2 }], [['slash', { a: 10, r: 12 }], ['coin', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffe8a0', '#9a5a1c', W], add: [['ring', { n: 1 }]] }, crit: [['spin', { r: 13 }], ['coin', { n: 5 }]] });

S('wanggeon', { c: ['#e8c45a', '#2f5a3a', W], snd: 'blade', body: 'dash', hit: 'spark', hits: [['rise', { r: 11, w: 3.6 }], ['stab', { len: 22 }], [['dash', { n: 2 }], ['water', { w: 4, d: 0.05 }]]],
  aw: { c: ['#ffe080', '#1f6a4a', W], add: [['ring', { n: 2 }]] }, crit: [['wide', { r: 14 }], ['bubble', { n: 5 }]] });

S('anyongbok', { c: ['#7ac4f0', '#1c3a66', W], snd: 'wood', strike: 'Fist', hit: 'drop', hits: [['swing', { g: 'mar_oar', gs: 1 }], ['water', { w: 4 }], [['smash', { g: 'mar_oar', gs: 1.05 }], ['bubble', { n: 4 }]]],
  aw: { c: ['#a8e0ff', '#1c4a8a', W], add: [['water', { w: 3, d: 0.05 }]] }, crit: [['pillar', { h: 22, w: 7 }], ['bubble', { n: 6 }]] });

S('blackbeard', { c: ['#6a6a78', '#16161e', '#ffb04a'], snd: 'gun', hit: [['smoke', { n: 3 }]], hits: [['slash', { a: -30, w: 4.4, r: 11 }], ['bullet', { muz: 4 }], [['bullet', { n: 2, gap: 4 }], ['smoke', { n: 4 }]]],
  aw: { c: ['#7a6a7a', '#16161e', '#ff6a2a'], add: [['ember', { n: 3 }]] }, crit: [['cross', { len: 26, w: 3 }], ['blast', { r: 9 }]] });

S('haesol', { c: ['#ff7a6a', '#8a1c2a', W], snd: 'water', body: 'lean', hit: 'drop', hits: [['slash', { a: 30, r: 10, w: 3, flip: 1 }], ['water', { w: 3.6, amp: 3 }], [['cross', { len: 24 }], ['bubble', { n: 5, d: 0.05 }]]],
  aw: { c: ['#ffa08a', '#a81c2a', '#fff0d8'], add: [['bubble', { n: 3 }]] }, crit: [['wave', { g: 'drop', n: 5, c: ['#8ad8ff', '#1c4a8a', W] }], ['bubble', { n: 6 }]] });



S('nelson', { c: ['#c8a8ff', '#4a2a78', W], snd: 'heavy', body: 'still', hit: 'chip', hits: [['nick', { a: -8, r: 9, w: 2.4 }], ['cut', { a: 82, len: 26, w: 2.2 }], [['drop', { g: 'rock', gs: 0.9, n: 2, gap: 6 }], ['crack', {}]]],
  aw: { c: ['#dcc4ff', '#5a2a9a', W], add: [['ring', { n: 2, c: ['#b08aff', '#3a1c6a', W] }]] }, crit: [['drop', { g: 'rock', gs: 1.1, n: 3 }], ['crack', {}]] });

S('zhenghe', { c: ['#ffb45a', '#c8601e', W], snd: 'zap', body: 'back', hit: [['flash', { n: 2 }]], hits: [['swing', { g: 'staff', gs: 0.9, r: 10 }], ['orb', { r: 3, h: 4, c: ['#bfe8ff', '#3a7ab8', W] }], [['zap', { jit: 5 }], ['flash', { n: 3 }]]],
  aw: { c: ['#ffc87a', '#d8601e', '#fff8d0'], add: [['zap', { n: 1, d: 0.04 }]] }, crit: [['zap', { n: 3 }], ['ring', {}]] });

S('hook', { c: ['#f0f0f4', '#5a5a68', W], snd: 'wind', hit: [['smoke', { n: 3 }]], hits: [['whip', { amp: 7, w: 3.4 }], ['swing', { g: 'mar_jitte', gs: 1 }], [['bind', { n: 3, w: 1.2 }], ['smash', { g: 'mar_jitte', gs: 1, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#3a3a48', '#d8d8e0'], add: [['smoke', { n: 4 }]] }, crit: [['grip', { r: 10 }], ['smoke', { n: 6 }]] });

S('sindbad', { c: ['#c8f0ff', '#3a7ab8', W], snd: 'ice', hit: 'frost', hits: [['fist', { c: ['#c8f0ff', '#3a7ab8', W] }], ['ice', { n: 2 }], [['spike', { n: 3, g: 'shard' }], ['frost', { n: 4 }]]],
  aw: { c: ['#e8faff', '#2f5aa8', W], add: [['snow', { n: 3 }]] }, crit: [['spike', { n: 5, g: 'shard', gs: 1.1 }], ['snow', { n: 6 }]] });

S('popeye', { c: ['#7ad8ff', '#2f5fb8', W], snd: 'boom', strike: 'Fist', hit: 'pow', hits: [['fist', { gs: 1.05, rch: 4 }], ['jab', { c: ['#c9d2e4', '#4a5468', W] }], [['fist', { gs: 1.1 }], ['beam', { w: 4, d: 0.06 }]]],
  aw: { c: ['#a8e8ff', '#1f4aa8', '#fff0a0'], add: [['spark', { n: 3 }]] }, crit: [['beam', { w: 6 }], ['blast', { r: 9 }]] });

S('nupi', { c: ['#f4e4c8', '#2f4aa0', W], snd: 'boom', strike: 'Fist', hit: 'pow', hits: [['jab', { gs: 0.95 }], ['throw', { g: 'ball', gs: 0.9, h: 7, c: ['#5a5a66', '#22222c', W] }], [['fist', { gs: 1.2 }], ['crack', {}]]],
  aw: { c: ['#fff0d8', '#1f3a90', W], add: [['ring', { n: 1 }]] }, crit: [['fist', { gs: 1.2 }], ['pow', { n: 6 }]] });

S('akainu', { c: ['#ff6a2a', '#8a1c1a', '#ffe08a'], snd: 'fire', strike: 'Fist', hit: [['ember', { n: 4 }]], hits: [['fist', { c: ['#ff6a2a', '#5a1a1a', '#ffe08a'], gs: 1 }], ['fire', { gs: 0.9 }], [['palm', { n: 2, r: 9 }], ['flame', { n: 4 }]]],
  aw: { c: ['#ff8a3a', '#6a0f0f', '#fff0a0'], add: [['flame', { n: 2 }]] }, crit: [['pillar', { h: 22, w: 7, c: ['#ff8a3a', '#8a1c1a', '#ffe08a'] }], ['ember', { n: 6 }]] });

S('koby', { c: ['#ffb0c8', '#2f4aa0', W], body: 'dash', strike: 'Fist', hit: 'pow', hits: [['flurry', { n: 3, len: 14, w: 2 }], ['kick', { r: 10 }], [['dash', { n: 2, w: 2 }], ['fist', { d: 0.05 }]]],
  aw: { c: ['#ffd0e0', '#1f3a90', W], add: [['pulse', { n: 1 }]] }, crit: [['fist', { gs: 1.15 }], ['ring', { n: 2 }]] });



S('hunk', { c: ['#7ac45a', '#2f6a2a', W], snd: 'roar', strike: 'Fist', body: 'hop', hit: 'chip', hits: [['smash', { g: 'fist', gs: 1.1, h: 12 }], ['fist', { c: ['#7ac45a', '#2f6a2a', W] }], [['stomp', { r: 12 }], ['crack', {}]]],
  aw: { c: ['#9ad86a', '#1f5a1f', W], add: [['chip', { n: 3 }]] }, crit: [['smash', { g: 'fist', gs: 1.2, h: 14 }], ['crack', {}]] });

S('ppopa', { c: ['#ffe45c', '#a8801c', W], snd: 'pop', body: 'hop', hit: [['bubble', { n: 3 }]], hits: [['swing', { g: 'mar_spat', gs: 0.95, r: 10 }], ['orb', { r: 3.2, c: ['#d8f4ff', '#5aa8d8', W] }], [['smash', { g: 'mar_spat', gs: 1 }], ['bubble', { n: 5 }]]],
  aw: { c: ['#fff07a', '#c8901c', W], add: [['bubble', { n: 2 }]] }, crit: [['blast', { r: 8, c: ['#d8f4ff', '#5aa8d8', W] }], ['bubble', { n: 7 }]] });

S('namor', { c: ['#3ad0b8', '#16405a', W], snd: 'water', body: 'float', hit: 'drop', hits: [['stab', { g: 'spear', len: 22, w: 2.6 }], ['flurry', { n: 3, len: 18 }], [['dash', { n: 2 }], ['water', { w: 4.4, d: 0.05 }]]],
  aw: { c: ['#6ae8d0', '#0f4a6a', W], add: [['bubble', { n: 3 }]] }, crit: [['flurry', { n: 5, len: 20 }], ['bubble', { n: 6 }]] });

S('namora', { c: ['#7ae0e8', '#1a6a7a', W], snd: 'water', body: 'back', hit: [['bubble', { n: 3 }], ['bubble', { n: 2 }]], hits: [['water', { w: 4.6, amp: 5 }], ['nick', { a: 20, r: 9 }], [['throw', { g: 'drop', gs: 1, h: 8 }], ['pillar', { h: 18, w: 6, d: 0.06 }]]],
  aw: { c: ['#a8f0f4', '#0f5a6a', W], add: [['bubble', { n: 2 }]] }, crit: [['throw', { g: 'drop', gs: 1.2, h: 11 }], ['bubble', { n: 6 }]] });

S('thing', { c: ['#e8862a', '#7a3a1a', '#ffe0a0'], snd: 'heavy', strike: 'Fist', hit: [['chip', { n: 4 }]], hits: [['jab', { c: ['#e8862a', '#7a3a1a', '#ffe0a0'], gs: 1 }], ['fist', { c: ['#e8862a', '#7a3a1a', '#ffe0a0'], gs: 1.1 }], [['bash', { g: 'fist', gs: 1.1 }], ['chip', { n: 5 }]]],
  aw: { c: ['#ff9a3a', '#6a2a0f', '#fff0c0'], add: [['crack', {}]] }, crit: [['fist', { gs: 1.2 }], ['crack', {}]] });

S('alphonse', { c: ['#c9d2e4', '#4a5468', W], snd: 'heavy', strike: 'Fist', hit: 'spark', hits: [['bash', { g: 'fist', gs: 0.95, rch: 3 }], ['spike', { n: 2, g: 'thorn', c: ['#b8a888', '#5a4a3a', W] }], [['fist', { gs: 1.1 }], ['spike', { n: 3, g: 'thorn', c: ['#b8a888', '#5a4a3a', W], d: 0.05 }]]],
  aw: { c: ['#e0e6f4', '#3a4458', '#ffd0a0'], add: [['flash', { n: 2, c: ['#9ad8ff', '#2f6ab8', W] }]] }, crit: [['spike', { n: 5, g: 'thorn', gs: 1.1 }], ['chip', { n: 5 }]] });

S('todo', { c: ['#a88ae8', '#2a1c4a', W], snd: 'pop', strike: 'Fist', hit: 'pow', hits: [['pulse', { n: 2, r: 6 }], ['fist', { c: ['#e8b890', '#4a3a6a', W] }], [['fist', { gs: 1.1, c: ['#22222c', '#a82a3a', '#ff6a6a'] }], ['flash', { n: 3, c: ['#22222c', '#d8343c', W] }]]],
  aw: { c: ['#c0a8ff', '#1a0f3a', W], add: [['pulse', { n: 1, d: 0.04 }]] }, crit: [['blast', { r: 9, c: ['#22222c', '#d8343c', W] }], ['flash', { n: 5, c: ['#22222c', '#d8343c', W] }]] });

S('panda', { c: ['#f4f0e8', '#22222c', W], snd: 'roar', strike: 'Fist', body: 'hop', hit: 'pow', hits: [['palm', { g: 'paw', n: 1 }], ['fist', { g: 'paw', gs: 0.9, c: ['#22222c', '#5a5a66', W] }], [['rush', { g: 'paw', n: 4, gs: 0.8 }], ['pow', { n: 3 }]]],
  aw: { c: ['#ffffff', '#16161e', '#ffe0a0'], add: [['ring', { n: 1 }]] }, crit: [['smash', { g: 'paw', gs: 1.15 }], ['crack', {}]] });

S('gildong', { c: ['#d8b070', '#7a4a2c', W], snd: 'wood', strike: 'Fist', hit: [['smoke', { n: 3, c: ['#d8c8a8', '#8a7a5a', W] }]], hits: [['swing', { g: 'broom', gs: 1, a: -10 }], ['swing', { g: 'broom', gs: 1, a: 20, flip: 1 }], [['smash', { g: 'broom', gs: 1.05 }], ['smoke', { n: 4, c: ['#d8c8a8', '#8a7a5a', W] }]]],
  aw: { c: ['#ffe08a', '#8a5a2c', W], add: [['pulse', { n: 1, c: ['#ffe08a', '#8a5a2c', W] }]] }, crit: [['spin', { r: 13 }], ['smoke', { n: 6 }]] });

S('crong', { c: ['#a8f07a', '#1f5a2a', '#f2e08a'], snd: 'pop', body: 'hop', hit: 'star', hits: [['kick', { r: 9, c: ['#a8f07a', '#1f5a2a', '#f2e08a'] }], ['throw', { g: 'rock', gs: 0.7, h: 6 }], [['stomp', { r: 10 }], ['star', { n: 3 }]]],
  aw: { c: ['#b0f07a', '#2f6a2a', '#fff0a0'], add: [['star', { n: 2 }]] }, crit: [['throw', { g: 'rock', gs: 1, h: 10 }], ['chip', { n: 5 }]] });

S('dooly', { c: ['#8fdcff', '#2f6fa8', '#ffe45c'], snd: 'pop', body: 'hop', hit: [['star', { n: 2, c: ['#ffe45c', '#c8901c', W] }], 'drop'], hits: [['throw', { g: 'star', gs: 0.8, h: 5, c: ['#ffe45c', '#c8901c', W] }], ['water', { w: 3.6, amp: 4 }], [['orb', { r: 3.4, n: 2, gap: 4 }], ['frost', { n: 3 }]]],
  aw: { c: ['#c0ecff', '#1f5a98', '#fff07a'], add: [['star', { n: 2 }]] }, crit: [['drop', { g: 'drop', n: 3, gs: 1 }], ['frost', { n: 5 }]] });

S('shrek', { c: ['#c8e05a', '#2a3a0a', W], snd: 'roar', strike: 'Fist', hit: [['leaf', { n: 3, c: ['#8aa83a', '#3a4a1a', W] }]], hits: [['palm', { n: 1, r: 9, c: ['#c8e05a', '#2a3a0a', '#fff8c0'] }], ['pulse', { n: 3, r: 7, c: ['#e8e8a0', '#4a5a1a', W] }], [['stomp', { r: 12 }], ['smoke', { n: 4, c: ['#8a7a4a', '#4a3a1a', W] }]]],
  aw: { c: ['#c0e06a', '#3a4a0f', W], add: [['leaf', { n: 2 }]] }, crit: [['smash', { g: 'fist', gs: 1.15 }], ['crack', {}]] });

S('incredible', { c: ['#e0443c', '#22222c', '#ffe45c'], snd: 'heavy', strike: 'Fist', body: 'pull', hit: 'pow', hits: [['fist', { gs: 1.05, c: ['#e0443c', '#22222c', '#ffe45c'] }], ['throw', { g: 'rock', gs: 1, h: 9 }], [['stomp', { r: 13 }], ['crack', {}]]],
  aw: { c: ['#ff6a4a', '#16161e', '#fff07a'], add: [['pow', { n: 2 }]] }, crit: [['smash', { g: 'fist', gs: 1.2 }], ['crack', {}]] });

S('chewie', { c: ['#ff7a5a', '#5a3a1c', '#fff0d8'], snd: 'laser', body: 'back', hit: 'spark', hits: [['bullet', { len: 16, w: 3.2, muz: 4, c: ['#ff4a2a', '#7a1a0a', '#fff0d8'] }], ['claw', { n: 2, c: ['#c88a4a', '#5a3a1c', W] }], [['bullet', { n: 2, gap: 5, len: 16, w: 3 }], ['blast', { r: 7 }]]],
  aw: { c: ['#ffa07a', '#6a3a1c', W], add: [['spark', { n: 3 }]] }, crit: [['beam', { w: 5 }], ['blast', { r: 9 }]] });



S('kizaru', { c: ['#fff6a0', '#a88a2c', W], snd: 'laser', body: 'dash', hit: [['star', { n: 3, c: ['#fff6a0', '#c8a82c', W] }]], hits: [['kick', { r: 10, c: ['#fff6a0', '#a88a2c', W] }], ['beam', { w: 2.6 }], [['orb', { n: 3, gap: 4, r: 2.6 }], ['star', { n: 4 }]]],
  aw: { c: ['#ffffff', '#c8a82c', '#fff6a0'], add: [['cut', { a: -40, len: 28, w: 2, d: 0.05 }]] }, crit: [['drop', { g: 'star', n: 3, gs: 0.9 }], ['star', { n: 6 }]] });

S('sengoku', { c: ['#f2c84a', '#8a6a1c', '#fffbe0'], snd: 'holy', strike: 'Fist', body: 'still', hit: 'ring', hits: [['palm', { n: 2, r: 9 }], ['jab', { c: ['#f2c84a', '#8a6a1c', W] }], [['palm', { n: 3, r: 12 }], ['ring', { n: 2 }]]],
  aw: { c: ['#ffe27a', '#a8801c', W], add: [['shard', { n: 3 }]] }, crit: [['pulse', { n: 3, r: 9 }], ['shard', { n: 6 }]] });

S('kisame', { c: ['#8aa0b8', '#1c3a5a', '#d8f6ff'], snd: 'heavy', body: 'pull', hit: 'drop', hits: [['swing', { g: 'mar_same', gs: 1.1, r: 11 }], ['smash', { g: 'mar_same', gs: 1.1 }], [['bite', { r: 9, n: 5, c: ['#5ab4e8', '#1c4a7a', W] }], ['water', { w: 4.4, d: 0.05 }]]],
  aw: { c: ['#a8c4e0', '#16304a', W], add: [['bubble', { n: 3 }]] }, crit: [['bite', { r: 11, n: 6, c: ['#5ab4e8', '#1c4a7a', W] }], ['bubble', { n: 6 }]] });

S('attuma', { c: ['#e8dcc0', '#1a3a4a', '#7ad8e8'], snd: 'heavy', body: 'lean', hit: [['bubble', { n: 2 }], 'chip'], hits: [['wide', { r: 12, w: 4, a: -20 }], ['axe', { r: 11, a: 30 }], [['wide', { r: 13, a: 15, flip: 1 }], ['water', { w: 4, d: 0.05 }]]],
  aw: { c: ['#f4ecd8', '#0f2a3a', '#a8f0ff'], add: [['bubble', { n: 2 }]] }, crit: [['wave', { g: 'drop', n: 5 }], ['bubble', { n: 6 }]] });

S('blackmanta', { c: ['#ff4a4a', '#22222c', '#ffd0c8'], snd: 'laser', body: 'back', hit: 'spark', hits: [['whip', { g: 'mar_harp', amp: 3, w: 1.4, c: ['#8a8a9a', '#22222c', W] }], ['eyebeam', { w: 2.6 }], [['whip', { g: 'mar_harp', amp: -3, w: 1.4, c: ['#8a8a9a', '#22222c', W] }], ['eyebeam', { w: 3.4, d: 0.05 }]]],
  aw: { c: ['#ff7a6a', '#16161e', W], add: [['ring', { n: 1 }]] }, crit: [['eyebeam', { w: 5 }], ['blast', { r: 8 }]] });

S('captainhook', { c: ['#d8404a', '#5a1a2a', '#e0c8ff'], snd: 'blade', hit: 'slit', hits: [['swing', { g: 'hook', gs: 1, r: 10, c: ['#c9d2e4', '#5a1a2a', W] }], ['bullet', { muz: 3.5, c: ['#e0c8ff', '#7a4aa8', W] }], [['claw', { n: 1, r: 11, w: 3 }], ['smoke', { n: 4, c: ['#c8a8ff', '#5a3a8a', W] }]]],
  aw: { c: ['#ff5a5a', '#4a0f1a', '#fff0a0'], add: [['spark', { n: 2 }]] }, crit: [['bomb', { h: 9 }], ['blast', { r: 9, c: ['#c8a8ff', '#5a3a8a', W] }]] });

S('tsuyu', { c: ['#ff8aa8', '#2a5a3a', W], snd: 'whip', body: 'hop', hit: 'drop', hits: [['whip', { amp: 5, w: 2.6 }], ['front', { c: ['#4a9a5a', '#2a5a3a', W] }], [['whip', { amp: -6, w: 3 }], ['bubble', { n: 4 }]]],
  aw: { c: ['#ffa8c0', '#1f4a2a', '#d8f6ff'], add: [['bubble', { n: 2 }]] }, crit: [['whip', { amp: 8, w: 3.4 }], ['leaf', { n: 4, c: ['#7ac45a', '#2a5a3a', W] }]] });

S('reiner', { c: ['#f2e8c8', '#8a6a4a', W], snd: 'heavy', strike: 'Fist', body: 'dash', hit: [['chip', { n: 3 }]], hits: [['bash', { g: 'shield', gs: 0.9, rch: 4, c: ['#e8dcc0', '#8a7a5a', W] }], ['fist', { c: ['#f2d6b0', '#8a6a4a', W] }], [['bash', { g: 'shield', gs: 1.1, c: ['#e8dcc0', '#8a7a5a', W] }], ['crack', {}]]],
  aw: { c: ['#ffffff', '#6a5a3a', '#f2e8c8'], add: [['smoke', { n: 2, c: ['#f4f0e8', '#a89a7a', W] }]] }, crit: [['bash', { g: 'shield', gs: 1.2 }], ['crack', {}]] });

S('colossus', { c: ['#d8e0ec', '#5a6474', '#c8102e'], snd: 'coin', strike: 'Fist', hit: 'spark', hits: [['fist', { gs: 1.1, c: ['#d8e0ec', '#5a6474', W] }], ['smash', { g: 'fist', gs: 1, c: ['#d8e0ec', '#5a6474', W] }], [['throw', { g: 'ball', gs: 1, h: 10, c: ['#c8102e', '#f2c84a', W] }], ['pow', { n: 3 }]]],
  aw: { c: ['#f0f4fa', '#4a5464', '#c8102e'], add: [['shard', { n: 2 }]] }, crit: [['fist', { gs: 1.2 }], ['crack', {}]] });

S('hagrid', { c: ['#f08ab8', '#6a4a2c', '#ffe0f0'], snd: 'wood', strike: 'Fist', body: 'lean', hit: [['star', { n: 3, c: ['#ffb0d8', '#c8608a', W] }]], hits: [['swing', { g: 'umbrella', gs: 1.05, r: 11 }], ['orb', { r: 2.8, c: ['#ffb0d8', '#c8608a', W] }], [['smash', { g: 'umbrella', gs: 1.1 }], ['star', { n: 4 }]]],
  aw: { c: ['#ffa8d0', '#5a3a1c', W], add: [['coin', { n: 2 }]] }, crit: [['fist', { gs: 1.2, c: ['#e8b090', '#6a4a2c', W] }], ['coin', { n: 5 }]] });
})();




(function () { 'use strict'; var H = DS.HITFX; if (!H || !H.set) return; var S = H.set;
var GOLD = ['#ffe08a', '#a8742a', '#fffbe8'], POI = ['#9af07a', '#2f6a2a', '#eaffd8'], FIRE = ['#ffb048', '#b8402a', '#fff4c8'], ICE = ['#c8f0ff', '#2a5a8a', '#ffffff'];


S('zhaoyun', { c: ['#e4ecff', '#26407e', '#ffffff'], snd: 'blade', body: 'dash', hit: 'slit',
  hits: [['stab', { g: 'spear', len: 22, w: 3.4, glow: 1 }], ['stab', { a: -14, len: 20, w: 3.2, glow: 1 }], [['dash', { n: 3, over: 6 }], ['stab', { len: 26, w: 3.4, d: 0.05 }]]],
  aw: { c: ['#fff6d8', '#5a7ac8', '#ffffff'], add: [['ring', { n: 2, sp: 0.8 }]] }, crit: [['pow', { n: 4 }]] });

S('leonidas', { c: ['#e8c070', '#8a2a24', '#fff6d8'], snd: 'heavy', body: 'lean', hit: 'chip',
  hits: [['bash', { g: 'shield', gs: 0.85 }], ['stab', { g: 'spear', len: 18, a: 8 }], [['bash', { gs: 0.95, rch: 6 }], ['stab', { len: 22, d: 0.06 }]]],
  aw: { add: [['spark', { n: 3, c: ['#ffe0a0', '#a8202a', '#fff'] }]] }, crit: [['crack', { n: 4 }]] });

S('zhangfei', { c: ['#d0d0e0', '#2a2a36', '#ffffff'], snd: 'roar', body: 'pull', hit: 'crack',
  hits: [['whip', { g: 'spear', amp: 5, w: 2.4 }], ['pulse', { n: 2, r: 8 }], [['stab', { len: 24, w: 4 }], ['pulse', { n: 3, r: 9, d: 0.04 }]]],
  aw: { c: ['#f0e0c0', '#3a2a22', '#ffffff'], add: [['chip', { n: 3 }]] }, crit: [['pow', { n: 5 }]] });

S('xiangyu', { c: ['#ff8a6a', '#2a1a24', '#ffe0d0'], snd: 'heavy', body: 'low', hit: 'chip',
  hits: [['smash', { g: 'halberd', h: 12 }], ['wide', { r: 13, a: 10, w: 4.4 }], [['smash', { g: 'halberd', h: 14, gs: 1.1 }], ['crack', { n: 4 }]]],
  aw: { add: [['ember', { n: 3 }]] }, crit: [['crack', { n: 6 }]] });

S('achilles', { c: ['#ffe08a', '#a8282e', '#ffffff'], snd: 'blade', body: 'rapid', hit: 'spark',
  hits: [['flurry', { n: 3, len: 18 }], ['stab', { g: 'spear', a: -8, len: 20 }], [['flurry', { n: 5, len: 20 }], ['star', { n: 2 }]]],
  aw: { c: ['#fff0b0', '#c8282e', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['pow', { n: 4 }]] });

S('gwonyul', { c: ['#c8d0e8', '#2f4f8a', '#ffffff'], snd: 'wood', body: 'lean', hit: 'chip',
  hits: [['throw', { g: 'rock', gs: 0.9, h: 6 }], ['stab', { g: 'spear', len: 18, c: ['#dfe6f0', '#2f4f8a', '#fff'] }], [['drop', { g: 'rock', gs: 1, n: 2, gap: 6 }], ['chip', { n: 4 }]]],
  aw: { add: [['ring', { n: 2, c: ['#e0443c', '#7a1a1a', '#fff'] }]] }, crit: [['crack', { n: 4 }]] });


S('hector', { c: ['#f4f0e4', '#8a7a5a', '#ffffff'], snd: 'boom', body: 'pull', hit: 'crack',
  hits: [['axe', { g: 'halberd', r: 12 }], ['palm', { n: 2, r: 9 }], [['fist', { gs: 0.95, y: 3 }], ['crack', { n: 5 }], ['pulse', { n: 2, r: 10, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#b8a070', '#fff8e0'], add: [['shard', { n: 3 }]] }, crit: [['blast', { r: 11 }]] });

S('lancelot', { c: ['#a8b8e8', '#1a1d2e', '#ffffff'], snd: 'blade', body: 'dash', hit: 'slit',
  hits: [['nick', { a: -30, w: 3.4, glow: 1 }], ['stab', { g: 'spear', len: 24, w: 2.6 }], [['dash', { n: 2, over: 6 }], ['cut', { a: 20, len: 24 }]]],
  aw: { c: ['#e0e8ff', '#3a2a5a', '#ffffff'], add: [['smoke', { n: 2 }]] }, crit: [['slit', { n: 3 }]] });

S('spartacus', { c: ['#d8e8e0', '#3a6a4a', '#ffffff'], snd: 'blade', body: 'hop', hit: 'slit',
  hits: [['cross', { len: 22 }], ['slash', { a: 20, flip: 1 }], [['fist', { gs: 0.95, y: 3, c: ['#f0c8a0', '#8a5a3a', '#fff'] }], ['crack', { n: 4 }]]],
  aw: { add: [['ember', { n: 3, c: ['#ffd080', '#c84a2a', '#fff'] }]] }, crit: [['pow', { n: 4 }]] });

S('baram', { c: ['#c8f08a', '#315345', '#ffffff'], snd: 'wind', body: 'lean', hit: 'leaf',
  hits: [['gust', { r: 7 }], ['stab', { g: 'spear', len: 20, c: ['#e0f0d0', '#315345', '#fff'] }], [['cut', { a: 0, len: 28 }], ['leaf', { n: 5 }]]],
  aw: { c: ['#ffe890', '#3a6a3a', '#ffffff'], add: [['petal', { n: 2 }]] }, crit: [['leaf', { n: 6, sp: 1.2 }]] });

S('tanjiru', { c: ['#a8c8f0', '#3a4a6a', '#ffffff'], snd: 'roar', body: 'low', hit: 'slit',
  hits: [['claw', { n: 2, a: -20 }], ['cross', { len: 20, a: 30 }], [['dash', { n: 2, over: 8 }], ['claw', { n: 3, a: 10, d: 0.05 }]]],
  aw: { add: [['chip', { n: 3 }]] }, crit: [['pow', { n: 5 }]] });

S('rokki', { c: ['#9ae8a0', '#1f4a2a', '#f7c75b'], snd: 'mind', body: 'still', hit: 'shard',
  hits: [['knife', { n: 2, gap: 4 }], ['stab', { g: 'spear', len: 18, c: GOLD }], [['orb', { r: 3, n: 2 }], ['knife', { n: 2, d: 0.05 }]]],
  aw: { c: ['#c8ffb0', '#2a5a2a', '#ffe08a'], add: [['smoke', { n: 2 }]] }, crit: [['shard', { n: 5 }]] });

S('akua', { c: ['#ffb05a', '#2f7a5a', '#ffffff'], snd: 'water', body: 'lean', hit: 'drop',
  hits: [['stab', { g: 'trident', len: 22 }], ['water', { w: 4 }], [['stab', { g: 'trident', len: 26 }], ['bubble', { n: 4 }]]],
  aw: { c: ['#ffd070', '#2f8a6a', '#ffffff'], add: [['bubble', { n: 2 }]] }, crit: [['drop', { n: 6 }]] });

S('mbaku', { c: ['#d8b080', '#3a2d26', '#fff4e0'], snd: 'wood', body: 'pull', hit: 'chip',
  hits: [['swing', { g: 'staff', r: 10 }], ['smash', { g: 'staff', h: 12 }], [['stomp', {}], ['pulse', { n: 2, r: 8 }]]],
  aw: { add: [['snow', { n: 2 }]] }, crit: [['crack', { n: 4 }]] });

S('shuri', { c: ['#a8d8ff', '#3a2a5a', '#ffffff'], snd: 'laser', body: 'back', hit: 'flash',
  hits: [['beam', { w: 3 }], ['palm', { n: 2, r: 8 }], [['blast', { r: 8, y: 3 }], ['flash', { n: 3 }]]],
  aw: { c: ['#d0b8ff', '#22222c', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['ring', { n: 3 }]] });

S('gambit', { c: ['#ff8ad0', '#6a1a4a', '#ffffff'], snd: 'paper', body: 'back', hit: 'card',
  hits: [['card', { n: 2, gap: 4 }], ['swing', { g: 'staff', r: 10, c: ['#c8a070', '#4a2a1a', '#fff'] }], [['card', { n: 3 }], ['blast', { r: 7, y: 3, d: 0.06 }]]],
  aw: { add: [['ember', { n: 2, c: ['#ff8ad0', '#6a1a4a', '#fff'] }]] }, crit: [['blast', { r: 10 }]] });

S('kaido', { c: ['#c8a8ff', '#3a2a5a', '#ffe86a'], snd: 'heavy', body: 'pull', hit: 'flash',
  hits: [['swing', { g: 'club', r: 12 }], ['zap', { n: 2 }], [['smash', { g: 'club', h: 14, gs: 1.1 }], ['flash', { n: 3 }]]],
  aw: { c: ['#ffb048', '#5a2a3a', '#ffe86a'], add: [['flame', { n: 2 }]] }, crit: [['crack', { n: 5 }]] });

S('sabo', { c: FIRE, snd: 'fire', strike: 'Fist', body: 'lean', hit: 'ember',
  hits: [['claw', { n: 3, a: -10 }], ['fire', { gs: 1 }], [['fist', { gs: 1.1 }], ['flame', { n: 4 }]]],
  aw: { c: ['#ffd060', '#2f4fa8', '#fff8d8'], add: [['flame', { n: 2 }]] }, crit: [['blast', { r: 10 }]] });

S('stark', { c: ['#ff9a7a', '#5a1a1a', '#ffffff'], snd: 'heavy', body: 'low', hit: 'chip',
  hits: [['axe', { g: 'axe', r: 11 }], ['rise', { r: 11, w: 4 }], [['smash', { g: 'axe', h: 13 }], ['crack', { n: 4 }]]],
  aw: { c: ['#ffc070', '#7a2a1a', '#ffffff'], add: [['spark', { n: 3 }]] }, crit: [['pow', { n: 5 }]] });

S('byakuya', { c: ['#ffc8e0', '#22222c', '#ffffff'], snd: 'blade', body: 'still', hit: 'petal',
  hits: [['swarm', { g: 'petal', n: 5, gs: 0.8 }], ['cut', { a: -20, len: 24 }], [['swarm', { g: 'petal', n: 7, gs: 0.9 }], ['petal', { n: 5 }]]],
  aw: { add: [['slit', { n: 2 }]] }, crit: [['petal', { n: 8, sp: 1.2 }]] });

S('edward', { c: ['#ff8a6a', '#22222c', '#f7e08a'], snd: 'heavy', strike: 'Fist', body: 'lean', hit: 'chip',
  hits: [['jab', { c: ['#dfe6f0', '#5a6478', '#fff'] }], ['spike', { n: 2, g: 'thorn', c: ['#c8b8a0', '#5a4a3a', '#fff'] }], [['spike', { n: 4, g: 'thorn', c: ['#c8b8a0', '#5a4a3a', '#fff'] }], ['flash', { n: 3, c: ['#a8e0ff', '#2a5a8a', '#fff'] }]]],
  aw: { add: [['flash', { n: 2, c: ['#a8e0ff', '#2a5a8a', '#fff'] }]] }, crit: [['chip', { n: 6 }]] });

S('erwin', { c: ['#e8f0d0', '#4a6b52', '#ffffff'], snd: 'blade', body: 'dash', hit: ['slit', ['feather', { n: 2, c: ['#f4f0e8', '#4a6b52', '#fff'] }]],
  hits: [['slash', { a: -30 }], ['slash', { a: 30, flip: 1 }], [['dash', { n: 2, over: 6 }], ['cross', { len: 22, d: 0.05 }]]],
  aw: { c: ['#fff0c8', '#4a6b52', '#ffffff'], add: [['feather', { n: 2 }]] }, crit: [['slit', { n: 3 }]] });

S('jinwoo', { c: ['#b08aff', '#14141f', '#ffffff'], snd: 'dark', body: 'dash', hit: [['smoke', { n: 2, gs: 0.8 }]],
  hits: [['nick', { a: -40 }], ['knife', { n: 2, gap: 3, c: ['#d0b8ff', '#22183a', '#fff'] }], [['dash', { n: 3 }], ['cross', { len: 20, d: 0.05 }]]],
  aw: { c: ['#d0b8ff', '#22183a', '#ffffff'], add: [['smoke', { n: 3, c: ['#7a5ad8', '#14141f', '#fff'] }]] }, crit: [['shard', { n: 4 }]] });

S('bam', { c: ['#e8f0ff', '#2a2a3a', '#8ac8ff'], snd: 'mind', body: 'lean', hit: 'shard',
  hits: [['stab', { len: 24, w: 1.6, glow: 1 }], ['pulse', { n: 2, r: 7 }], [['beam', { w: 3 }], ['shard', { n: 3 }]]],
  aw: { c: ['#a8e0ff', '#1a1a2a', '#ffffff'], add: [['petal', { n: 2, c: ['#8ac8ff', '#2a4a8a', '#fff'] }]] }, crit: [['shard', { n: 4 }]] });

S('hyunsu', { c: ['#c8a8ff', '#22222c', '#ffffff'], snd: 'roar', body: 'lean', hit: 'slit',
  hits: [['claw', { n: 3, a: 20, r: 10 }], ['wide', { r: 12, a: -10 }], [['spin', { r: 13 }], ['feather', { n: 3, c: ['#3a3a48', '#14141f', '#c8a8ff'] }]]],
  aw: { add: [['smoke', { n: 2 }]] }, crit: [['slit', { n: 3 }]] });

S('robin', { c: ['#ffd84a', '#c8322c', '#ffffff'], snd: 'wood', body: 'hop', hit: 'pow',
  hits: [['stab', { g: 'staff', len: 20 }], ['kick', {}], [['swing', { g: 'staff', r: 11 }], ['pow', { n: 3 }]]],
  aw: { add: [['star', { n: 2 }]] }, crit: [['pow', { n: 5 }]] });

S('mando', { c: ['#dfe6f0', '#5a6478', '#ffffff'], snd: 'coin', body: 'lean', hit: 'spark',
  hits: [['swing', { g: 'spear', r: 11 }], ['bullet', { n: 1 }], [['smash', { g: 'spear', h: 12 }], ['spark', { n: 4 }]]],
  aw: { add: [['ring', { n: 2, c: ['#c8d0e0', '#5a6478', '#fff'] }]] }, crit: [['spark', { n: 6 }]] });

S('frodo', { c: ['#a8d8ff', '#3f6a3a', '#ffffff'], snd: 'blade', body: 'lean', hit: 'star',
  hits: [['nick', { a: -20, glow: 1 }], ['stab', { g: 'sword', len: 16 }], [['cut', { a: -40, glow: 1 }], ['star', { n: 2 }]]],
  aw: { c: ['#d8f0ff', '#3f6a3a', '#fff8c8'], add: [['ring', { n: 2, c: GOLD }]] }, crit: [['star', { n: 4 }]] });


S('okoye', { c: ['#ff8a6a', '#6e1a1e', '#f7e08a'], snd: 'blade', body: 'dash', hit: 'spark',
  hits: [['stab', { g: 'spear', len: 24, w: 2.8 }], ['rise', { r: 11 }], [['stab', { g: 'spear', len: 26 }], ['ring', { n: 2, c: GOLD }]]],
  aw: { add: [['shard', { n: 2, c: ['#b8a8ff', '#4a3a8a', '#fff'] }]] }, crit: [['spark', { n: 5, c: GOLD }]] });

S('oberyn', { c: ['#f0d060', '#7a4a1a', '#ffffff'], snd: 'blade', body: 'spin', hit: ['slit', ['bubble', { n: 2, c: POI }]],
  hits: [['spin', { r: 11, n: 2 }], ['stab', { g: 'spear', len: 22, c: POI }], [['flurry', { n: 3, c: POI }], ['bubble', { n: 3, c: POI }]]],
  aw: { add: [['bubble', { n: 2, c: POI }]] }, crit: [['bubble', { n: 5, c: POI }]] });

S('katakuri', { c: ['#f4f0e8', '#a8323a', '#ffffff'], snd: 'rubber', strike: 'Fist', body: 'still', hit: 'smoke',
  hits: [['fist', { gs: 1.1 }], ['stab', { g: 'trident', len: 22, c: ['#c8c8d8', '#3a3a48', '#fff'] }], [['drop', { g: 'fist', gs: 1, n: 2, gap: 6 }], ['smoke', { n: 3 }]]],
  aw: { add: [['ring', { n: 2, c: ['#ff5a5a', '#7a1a1a', '#fff'] }]] }, crit: [['smoke', { n: 5 }]] });

S('maul', { c: ['#ff5a4a', '#5a1010', '#ffe0d8'], snd: 'laser', body: 'spin', hit: 'slit',
  hits: [['spin', { r: 12, n: 2, w: 2.6 }], ['cut', { a: 30, glow: 1 }], [['cross', { len: 24, glow: 1 }], ['spin', { r: 14, d: 0.05 }]]],
  aw: { c: ['#ff7a6a', '#3a0808', '#ffffff'], add: [['ember', { n: 2 }]] }, crit: [['slit', { n: 4 }]] });

S('renji', { c: ['#e8e8f0', '#c8322c', '#ffffff'], snd: 'chain', body: 'pull', hit: 'slit',
  hits: [['whip', { g: 'sword', amp: 6, w: 2.2 }], ['cut', { a: -20, len: 24 }], [['chain', { g: 'skull', gs: 0.75, y: 3 }], ['bone', { n: 3 }]]],
  aw: { c: ['#f0e4c8', '#c8322c', '#ffffff'], add: [['bone', { n: 2 }]] }, crit: [['bone', { n: 5 }]] });

S('orm', { c: ['#8ae0f8', '#1e3a6a', '#ffffff'], snd: 'water', body: 'lean', hit: 'drop',
  hits: [['swing', { g: 'trident', r: 11 }], ['water', { w: 3.6, amp: 3 }], [['pillar', { h: 22, w: 6 }], ['bubble', { n: 3 }]]],
  aw: { c: ['#c8f0ff', '#2a4a8a', '#ffffff'], add: [['drop', { n: 2 }]] }, crit: [['drop', { n: 6 }]] });

S('endorsi', { c: ['#a8d8ff', '#4a3a8a', '#ffffff'], snd: 'wind', strike: 'Fist', body: 'dash', hit: 'star',
  hits: [['front', {}], ['kick', {}], [['dash', { n: 3, over: 6 }], ['star', { n: 3 }]]],
  aw: { c: ['#c8f0ff', '#7a5ab8', '#ffffff'], add: [['ring', { n: 2 }]] }, crit: [['star', { n: 5 }]] });

S('saturn', { c: ['#d8c8ff', '#3a1e5a', '#ffffff'], snd: 'mind', body: 'still', hit: 'shard',
  hits: [['scythe', { g: 'scythe', r: 11 }], ['pulse', { n: 2, r: 8 }], [['scythe', { g: 'scythe', r: 13, flip: 1 }], ['ring', { n: 2, sp: 0.8 }]]],
  aw: { c: ['#e8d8ff', '#4a2a7a', '#ffffff'], add: [['feather', { n: 2, c: ['#e8d8ff', '#6a4a9a', '#fff'] }]] }, crit: [['shard', { n: 4 }]] });

S('polnareff', { c: ['#e8ecf8', '#5a6078', '#c8b8f0'], snd: 'blade', body: 'rapid', hit: 'spark',
  hits: [['flurry', { n: 4, len: 20, w: 1.6 }], ['stab', { g: 'sword', len: 22, w: 1.6 }], [['rush', { g: 'sword', n: 5, gs: 0.8 }], ['star', { n: 3 }]]],
  aw: { add: [['shard', { n: 2 }]] }, crit: [['star', { n: 5 }]] });

S('nightking', { c: ICE, snd: 'ice', body: 'still', hit: 'frost',
  hits: [['stab', { g: 'spear', len: 22, c: ['#e0f8ff', '#3a5a7a', '#fff'] }], ['ice', {}], [['spike', { g: 'shard', n: 3 }], ['frost', { n: 4 }]]],
  aw: { c: ['#e0f8ff', '#1e2a40', '#5ac8ff'], add: [['snow', { n: 2 }]] }, crit: [['frost', { n: 6 }]] });
})();




(function () { 'use strict'; var S = DS.HITFX && DS.HITFX.set; if (!S) return;
var W = '#ffffff';


S('genghis', { c: ['#cfe0f0', '#3a5a8a', W], snd: 'wind', body: 'back', hit: [['feather', { n: 2 }]],
  hits: [['arrow', { n: 2, gap: 3 }], [['gust', { r: 6 }], ['arrow', { n: 2, gap: 3, d: 0.04, y: -3 }]], [['arrow', { n: 3, gap: 3 }], ['gust', { r: 7, d: 0.05 }]]],
  aw: { c: ['#a8d0ff', '#2a4a8a', W], add: [['gust', { r: 5, d: 0.04 }]] }, crit: [['ring', {}], ['feather', { n: 4 }]] });

S('robinhood', { c: ['#a8e080', '#2f6a2a', W], body: 'back', hit: [['leaf', { n: 2 }]],
  hits: [['arrow', { len: 12, wood: '#8a5a2a' }], [['arrow', { len: 12, wood: '#8a5a2a', g: 'leaf', gs: 0.6, y: -3 }], ['leaf', { n: 2, d: 0.05 }]], [['arrow', { len: 14, w: 2 }], ['arrow', { len: 8, d: 0.06, y: -5 }]]],
  aw: { c: ['#d8f0a0', '#3a7a2a', W], add: [['leaf', { n: 2, d: 0.05 }]] }, crit: [['coin', { n: 3 }]] });

S('jangyeongsil', { c: ['#ffb070', '#c84a2a', '#fff0d0'], snd: 'fire', body: 'back', hit: [['ember', { n: 3 }]],
  hits: [['throw', { g: 'rocket', gs: 0.7, h: 4, tr: 1 }], ['throw', { g: 'rocket', gs: 0.7, h: 8, n: 2, gap: 3, tr: 1 }], [['drop', { g: 'rocket', gs: 0.7, n: 3, gap: 5, h: 24 }], ['ember', { n: 4, d: 0.1 }]]],
  aw: { c: ['#ffd890', '#e06a2a', W], add: [['smoke', { d: 0.1 }]] }, crit: [['blast', { r: 9 }]] });

S('jumong', { c: ['#fff0c0', '#b8862a', W], body: 'back', hit: [['shard', { n: 2 }]],
  hits: [['arrow', { len: 16, w: 2 }], ['arrow', { len: 16, w: 2, y: -3 }], [['dash', { n: 1, over: 14, w: 2 }], ['arrow', { len: 20, d: 0.03 }]]],
  aw: { c: ['#ffe070', '#c08a1a', W], add: [['star', { n: 2 }]] }, crit: [['ring', {}], ['star', { n: 3 }]] });

S('choemuseon', { c: ['#ff9a4a', '#8a3a1a', '#ffe0a0'], snd: 'boom', body: 'back', hit: [['smoke', {}], ['ember', { n: 2 }]],
  hits: [['bomb', { h: 8 }], ['throw', { g: 'flame', gs: 0.8, h: 6 }], [['bomb', { h: 14, n: 2, gap: 4 }], ['blast', { r: 9, d: 0.12 }]]],
  aw: { c: ['#ffc060', '#a84a1a', W], add: [['ember', { n: 2, d: 0.08 }]] }, crit: [['crack', {}]] });

S('yangmanchun', { c: ['#ffc8a0', '#a8322c', W], body: 'still', hit: [['chip', { n: 3 }]],
  hits: [['arrow', { len: 11, w: 1.8, wood: '#5a3a2a' }], ['arrow', { len: 11, w: 1.8, wood: '#5a3a2a', flip: 1 }], [['drop', { g: 'rock', gs: 0.8, h: 24 }], ['chip', { n: 4, d: 0.08 }]]],
  aw: { c: ['#ffe0b0', '#c84a2a', W], add: [['chip', { n: 2, d: 0.06 }]] }, crit: [['ring', {}], ['pow', {}]] });


S('legolas', { c: ['#e0f4d8', '#4a7a5a', W], body: 'rapid', hit: [['leaf', { n: 2, c: ['#c8f0a0', '#4a7a3a', W] }]],
  hits: [['arrow', { n: 2, gap: 2, len: 9 }], ['arrow', { n: 3, gap: 2, len: 9 }], [['cross', { len: 16, w: 2, c: ['#e8f0f0', '#4a6a6a', W] }], ['arrow', { n: 3, gap: 2, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#6a9a7a', '#e8fff0'], add: [['shard', { n: 2 }]] }, crit: [['ring', {}], ['leaf', { n: 4 }]] });

S('link', { c: ['#9adcff', '#2a6a9a', W], body: 'back', hit: [['cube', { n: 3 }]],
  hits: [['arrow', { g: 'shard', gs: 0.6 }], ['arrow', { len: 12, y: -3 }], [['arrow', { len: 14 }], ['ring', { d: 0.06 }]]],
  aw: { c: ['#c8f4ff', '#3a8a6a', W], add: [['cube', { n: 2, d: 0.06 }]] }, crit: [['cube', { n: 5, sp: 1.2 }]] });

S('nol', { c: ['#ff8a5a', '#a83a2a', '#ffe0b0'], snd: 'fire', body: 'back', hit: [['flame', { n: 2 }]],
  hits: [['arrow', { g: 'flame', gs: 0.7 }], ['arrow', { g: 'flame', gs: 0.7, flip: 1, y: -2 }], [['fire', {}], ['ember', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffb070', '#c8402a', W], add: [['ember', { n: 2, d: 0.06 }]] }, crit: [['blast', { r: 8 }]] });

S('youngi', { c: ['#ffd8a8', '#e8862a', W], snd: 'mind', body: 'still', hit: [['flash', { n: 2 }]],
  hits: [['eyebeam', { w: 1.8 }], ['pulse', { n: 2, r: 6 }], [['eyebeam', { w: 3 }], ['ring', { d: 0.05 }]]],
  aw: { c: ['#ffe8c0', '#d8424a', W], add: [['petal', { n: 2 }]] }, crit: [['pulse', { n: 3, r: 9 }]] });

S('klintu', { c: ['#c8a8f0', '#4a2a78', W], body: 'back', hit: 'spark',
  hits: [['arrow', { len: 11 }], ['arrow', { n: 2, gap: 3 }], [['arrow', { len: 12, g: 'bomb', gs: 0.5 }], ['blast', { r: 7, d: 0.06 }]]],
  aw: { c: ['#ffb070', '#7a2a58', W], add: [['ember', { n: 2, d: 0.06 }]] }, crit: [['ring', {}], ['spark', { n: 6 }]] });

S('kate', { c: ['#e0b0ff', '#6a2a98', W], body: 'hop', hit: [['star', { n: 2 }]],
  hits: [['arrow', { len: 9, w: 1.4 }], ['arrow', { len: 9, w: 1.4, y: -4, g: 'star', gs: 0.6 }], [['arrow', { n: 3, gap: 3, len: 9 }], ['spark', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffd0f0', '#8a3aa8', W], add: [['star', { n: 2 }]] }, crit: [['heart', { n: 3 }]] });

S('cyclops', { c: ['#ff6a5a', '#8a1a2a', '#ffd0c0'], snd: 'laser', body: 'still', hit: 'pow',
  hits: [['beam', { w: 4 }], ['eyebeam', { w: 2 }], [['beam', { w: 6 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#ff9a6a', '#a8202a', W], add: [['pow', { d: 0.05 }]] }, crit: [['blast', { r: 8 }]] });

S('odysseus', { c: ['#a8f0a0', '#3a6a3a', W], body: 'back', hit: [['smoke', {}]],
  hits: [['orb', { r: 2.6, h: 10 }], ['cut', { a: -30, len: 18, c: ['#d8e0e8', '#5a6a7a', W] }], [['pillar', { h: 22, w: 5 }], ['smoke', { d: 0.06 }]]],
  aw: { c: ['#f0d080', '#8a6a2a', W], add: [['spark', { n: 2 }]] }, crit: [['ring', {}], ['smoke', { n: 3 }]] });

S('williamtell', { c: ['#e8f4ff', '#4a7ac8', W], snd: 'holy', body: 'still', hit: [['shard', { n: 3 }]],
  hits: [['beam', { w: 1.8 }], ['thread', { n: 3, fan: 6 }], [['beam', { w: 3, n: 3, gap: 3 }], ['shard', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#6a90e0', '#dfefff'], add: [['star', { n: 2 }]] }, crit: [['ring', {}], ['star', { n: 4 }]] });


S('gonan', { c: ['#c8d8ff', '#2a3a8a', W], snd: 'pop', body: 'back', hit: [['star', { n: 2 }]],
  hits: [['knife', { gs: 0.7, h: 2 }], ['knife', { gs: 0.7, h: 2, flip: 1 }], [['throw', { g: 'ball', gs: 0.9, h: 4, spin: 1 }], ['pow', { d: 0.1 }]]],
  aw: { c: ['#ffe080', '#2a3a8a', W], add: [['pow', { d: 0.08 }]] }, crit: [['ring', {}], ['star', { n: 4 }]] });

S('yelena', { c: ['#ffe070', '#3a3a48', W], snd: 'zap', body: 'back', hit: [['flash', { n: 2 }]],
  hits: [['zap', { w: 1.4, jit: 3 }], ['knife', { gs: 0.7 }], [['zap', { w: 2, n: 2 }], ['flash', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff0a0', '#5a3a6a', W], add: [['spark', { n: 2 }]] }, crit: [['zap', { w: 2.4, n: 3 }]] });

S('usopp', { c: ['#c8f080', '#5a8a2a', W], snd: 'pop', body: 'back', hit: [['leaf', { n: 2, c: ['#a8e070', '#4a7a2a', W] }]],
  hits: [['throw', { g: 'star', gs: 0.6, h: 3 }], ['throw', { g: 'leaf', gs: 0.7, h: 5 }], [['throw', { g: 'bomb', gs: 0.7, h: 8 }], ['smoke', { d: 0.12 }]]],
  aw: { c: ['#ffb060', '#a8502a', W], add: [['ember', { n: 2, d: 0.08 }]] }, crit: [['blast', { r: 8 }]] });

S('krillin', { c: ['#ffe8a0', '#e8862a', W], snd: 'saw', body: 'back', hit: 'slit',
  hits: [['disc', { gs: 0.8, h: 4 }], ['orb', { r: 2.6 }], [['disc', { gs: 1, h: -6 }], ['slit', { d: 0.08 }]]],
  aw: { c: ['#fff4c0', '#f0a040', W], add: [['slit', { d: 0.06 }]] }, crit: [['saw', { gs: 0.8 }]] });

S('fern', { c: ['#d0b0ff', '#5a3a9a', W], snd: 'laser', body: 'rapid', hit: [['shard', { n: 2, c: ['#e8d8ff', '#5a3a9a', W] }]],
  hits: [['orb', { r: 2.2, n: 2, gap: 2 }], ['beam', { w: 1.6, n: 2, gap: 3 }], [['orb', { r: 2.6, n: 4, gap: 2 }], ['shard', { n: 3 }]]],
  aw: { c: ['#ffb0d0', '#8a3a7a', W], add: [['star', { n: 1 }]] }, crit: [['ring', {}], ['shard', { n: 5 }]] });

S('nobara', { c: ['#ffb07a', '#a84a2a', W], snd: 'coin', body: 'lean', hit: 'spark',
  hits: [['knife', { n: 3, gap: 3, gs: 0.45 }], ['smash', { g: 'hammer', gs: 0.8, h: 10 }], [['knife', { n: 2, gs: 0.5 }], ['blast', { r: 7, d: 0.08 }]]],
  aw: { c: ['#ff8a8a', '#5a1a3a', '#ffe0e0'], add: [['flash', { n: 2 }]] }, crit: [['crack', {}], ['blast', { r: 8 }]] });

S('aki', { c: ['#ffd090', '#c86a2a', W], snd: 'roar', body: 'lean', hit: 'slit',
  hits: [['bite', { r: 7, dur: 0.12 }], ['cut', { a: -30, len: 22, c: ['#dce4f0', '#3a3a4a', W] }], [['bite', { r: 8, n: 6, dur: 0.12 }], ['slit', { d: 0.05 }]]],
  aw: { c: ['#ffe8c0', '#3a3a5a', W], add: [['smoke', { d: 0.06 }]] }, crit: [['claw', { n: 3 }]] });

S('inumaki', { c: ['#e8ecff', '#5a5a98', W], snd: 'mind', body: 'still', hit: [['flash', { n: 2, c: ['#e8ecff', '#5a5a98', W] }]],
  hits: [['pulse', { n: 2, r: 6 }], ['pulse', { n: 3, r: 7 }], [['pulse', { n: 4, r: 8, w: 2 }], ['crack', { d: 0.06 }]]],
  aw: { c: ['#ffe0f0', '#8a4a8a', W], add: [['ring', { d: 0.05 }]] }, crit: [['grip', { r: 9 }]] });

S('khun', { c: ['#a8e8ff', '#2a5ab0', W], snd: 'zap', body: 'back', hit: [['flash', { n: 2 }]],
  hits: [['throw', { g: 'cube', gs: 0.7, h: 10 }], ['beam', { w: 2, c: ['#e0f8ff', '#2a5ab0', W] }], [['drop', { g: 'cube', gs: 0.8, h: 22 }], ['zap', { d: 0.08, w: 1.4 }]]],
  aw: { c: ['#d0f4ff', '#3a6ad0', W], add: [['cube', { n: 2 }]] }, crit: [['cube', { n: 4 }]] });

S('huidong', { c: ['#fff0a0', '#e8862a', W], snd: 'pop', body: 'hop', hit: [['star', { n: 2, c: ['#ffe060', '#e8862a', W] }]],
  hits: [['throw', { g: 'potion', gs: 0.7, h: 8 }], ['throw', { g: 'candy', gs: 0.7, h: 6 }], [['bite', { r: 6, dur: 0.12 }], ['pow', { d: 0.05 }]]],
  aw: { c: ['#ffd0e0', '#e8604a', W], add: [['drop', { n: 2 }]] }, crit: [['bite', { r: 7, n: 8, dur: 0.12 }]] });

S('goni', { c: ['#ff7a6a', '#22222c', W], snd: 'paper', body: 'back', hit: [['card', { n: 2 }]],
  hits: [['card', {}], ['card', { n: 2, gap: 3 }], [['card', { n: 3, gap: 3, spin: 1 }], ['slit', { d: 0.06 }]]],
  aw: { c: ['#ffe080', '#22222c', W], add: [['card', { n: 1 }]] }, crit: [['card', { n: 5, sp: 1.2 }]] });

S('judy', { c: ['#ffb060', '#2f4fa8', W], snd: 'pop', body: 'hop', hit: 'pow',
  hits: [['throw', { g: 'carrot', gs: 0.8, h: 4 }], ['front', { g: 'foot', gs: 0.8, c: ['#c8c8d0', '#5a5a68', W] }], [['throw', { g: 'carrot', gs: 0.9, h: 2 }], ['pulse', { n: 2, d: 0.06 }]]],
  aw: { c: ['#ffd090', '#3a6ad0', W], add: [['star', { n: 2 }]] }, crit: [['ring', {}], ['star', { n: 3 }]] });

S('catwoman', { c: ['#d8d0f0', '#2a2238', W], snd: 'whip', body: 'low', hit: 'slit',
  hits: [['whip', { amp: 6 }], ['claw', { n: 3 }], [['whip', { amp: -8 }], ['coin', { n: 2, d: 0.06 }]]],
  aw: { c: ['#b8f0ff', '#2a2238', W], add: [['shard', { n: 2 }]] }, crit: [['claw', { n: 4 }], ['coin', { n: 3 }]] });

S('nick', { c: ['#ffb0a0', '#3f8a4a', W], snd: 'ice', body: 'back', hit: [['frost', { n: 2 }]],
  hits: [['ice', { gs: 0.7 }], ['throw', { g: 'candy', gs: 0.7, h: 4, c: ['#ff6a5a', '#a8302a', W] }], [['ice', { n: 2 }], ['coin', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ffd0b0', '#2a5a3a', W], add: [['coin', { n: 1 }]] }, crit: [['frost', { n: 5 }]] });


S('hansolo', { c: ['#ff6a5a', '#a8202a', '#ffd0c8'], snd: 'laser', body: 'back', hit: 'spark',
  hits: [['bullet', { muz: 1.2 }], ['fist', { c: ['#eac6a4', '#6a4a30', W] }], [['bullet', { n: 3, dur: 0.2 }], ['smoke', { d: 0.08 }]]],
  aw: { c: ['#ff9a7a', '#7a1a2a', W], add: [['smoke', { d: 0.1 }]] }, crit: [['ring', {}], ['spark', { n: 6 }]] });

S('sasha', { c: ['#e0c080', '#3e6a3a', W], body: 'back', hit: [['feather', { n: 2, c: ['#e8e0cc', '#6a5a3a', W] }]],
  hits: [['arrow', { n: 2, gap: 3, wood: '#9a6a3a' }], ['knife', { gs: 0.6, h: 2, c: ['#d8dce4', '#4a5a6a', W] }], [['arrow', { n: 3, gap: 3, wood: '#9a6a3a' }], ['leaf', { n: 3, d: 0.06 }]]],
  aw: { c: ['#f0d090', '#2e5a2a', W], add: [['leaf', { n: 2 }]] }, crit: [['bite', { r: 6, dur: 0.1 }], ['leaf', { n: 3 }]] });

S('quill', { c: ['#7ad0ff', '#a8342a', W], snd: 'laser', body: 'float', hit: 'spark',
  hits: [['bullet', { n: 2, muz: 0.8 }], ['note', {}], [['bullet', { n: 4 }], ['note', { n: 2, d: 0.05 }]]],
  aw: { c: ['#a8e8ff', '#c84a3a', W], add: [['note', { n: 1, d: 0.05 }]] }, crit: [['star', { n: 4 }]] });

S('rocket', { c: ['#ffa040', '#3a3a48', '#fff0c0'], snd: 'boom', body: 'back', hit: [['smoke', {}]],
  hits: [['bullet', { w: 2.6, muz: 1.4 }], ['bomb', { h: 10 }], [['beam', { w: 5 }], ['blast', { r: 10, d: 0.06 }]]],
  aw: { c: ['#7ad0ff', '#3a3a48', W], add: [['spark', { n: 2 }]] }, crit: [['blast', { r: 11 }]] });

S('greenarrow', { c: ['#9aff7a', '#1e4a26', W], body: 'back', hit: 'spark',
  hits: [['arrow', { len: 11, wood: '#5a4028' }], ['arrow', { g: 'web', gs: 0.7 }], [['arrow', { g: 'fist', gs: 0.8 }], ['pow', { d: 0.06 }]]],
  aw: { c: ['#c8ffb0', '#1e4a26', W], add: [['leaf', { n: 2 }]] }, crit: [['web', { gs: 0.9 }]] });

S('akai', { c: ['#e0e8ff', '#4a5a7a', W], snd: 'gun', body: 'still', hit: [['shard', { n: 2, c: ['#e0e8ff', '#4a5a7a', W] }]],
  hits: [['bullet', { len: 16, w: 1.4, muz: 0.6 }], ['bullet', { len: 16, w: 1.4, muz: 0.6, y: -2 }], [['dash', { n: 1, over: 20, w: 1.6 }], ['ring', { d: 0.04 }]]],
  aw: { c: ['#ffffff', '#8a9ab8', '#dfe8ff'], add: [['star', { n: 1, d: 0.05 }]] }, crit: [['ring', {}], ['shard', { n: 4 }]] });

S('kamo', { c: ['#e83a3a', '#5a0a10', '#ffb0b0'], snd: 'water', body: 'still', hit: [['drop', { n: 3, c: ['#e83a3a', '#5a0a10', '#ffb0b0'] }]],
  hits: [['orb', { r: 2.2 }], ['arrow', { len: 12, wood: '#c8202a' }], [['beam', { w: 2.4 }], ['drop', { n: 3, d: 0.05, c: ['#e83a3a', '#5a0a10', '#ffb0b0'] }]]],
  aw: { c: ['#ff5a5a', '#5a0a10', W], add: [['spark', { n: 3, c: ['#ff5a5a', '#5a0a10', '#ffb0b0'] }]] }, crit: [['ring', {}], ['drop', { n: 5, c: ['#e83a3a', '#5a0a10', '#ffb0b0'] }]] });

S('haewonmaek', { c: ['#e84a4a', '#3a2a5a', '#ffd0d0'], snd: 'dark', body: 'lean', hit: [['page', { n: 2 }]],
  hits: [['whip', { amp: 5, w: 1.6 }], ['page', {}], [['bind', { n: 3 }], ['pulse', { d: 0.06, c: ['#b8a0ff', '#4a3a8a', W] }]]],
  aw: { c: ['#ff6a6a', '#5a3a9a', W], add: [['pulse', { n: 1, c: ['#b8a0ff', '#4a3a8a', W] }]] }, crit: [['grip', { r: 9, c: ['#b8a0ff', '#4a3a8a', W] }]] });

S('tenten', { c: ['#e8e8f0', '#b8607a', W], snd: 'blade', body: 'hop', hit: 'spark',
  hits: [['throw', { g: 'kunai', gs: 0.8 }], ['shuriken', { n: 2 }], [['drop', { g: 'sword', gs: 0.8, n: 3, gap: 5 }], ['spark', { n: 4, d: 0.1 }]]],
  aw: { c: ['#f0e4b0', '#c84a3a', W], add: [['ember', { n: 2, d: 0.1 }]] }, crit: [['drop', { g: 'kunai', gs: 0.7, n: 4, gap: 4 }]] });
})();




(function () { 'use strict'; var H = DS.HITFX; if (!H || !H.set) return; var S = H.set;

S('sunwukong', { c: ['#f7c75b', '#b8322c', '#fff6c8'], snd: 'wood', strike: 'Fist', body: 'spin', hit: 'pow', hits: [['swing', { g: 'staff', gs: 1, r: 11, a: -20 }], ['stab', { g: 'staff', len: 22 }], [['spin', { r: 13, w: 3 }], ['smoke', { n: 3, c: '#fff6e0' }]]], aw: { c: ['#ffe680', '#d83a2a', '#ffffff'], add: [['star', { n: 3 }]] }, crit: [['swing', { g: 'staff', gs: 1.15, r: 13, a: 30 }], 'ring'] });

S('seosan', { c: ['#d8b860', '#4a3a1a', '#fffbe8'], snd: 'holy', strike: 'Fist', body: 'still', hit: [['leaf', { n: 3 }]], hits: [['palm', { g: 'palm', n: 2, r: 8 }], ['gust', { r: 8, n: 2 }], [['pulse', { n: 3, r: 9 }], ['leaf', { n: 4, d: 0.05 }]]], aw: { c: ['#fff2c0', '#8a6a2a', '#ffffff'], add: [['pulse', { n: 1, r: 11, d: 0.06 }]] }, crit: [['pulse', { n: 4, r: 11 }], ['leaf', { n: 6, sp: 1.3 }]] });

S('wusong', { c: ['#9ae07a', '#2f6a2a', '#f4ffe8'], strike: 'Fist', body: 'low', hit: 'pow', hits: [['jab', { g: 'hand', gs: 0.8 }], ['palm', { g: 'palm', n: 1 }], [['fist', { g: 'fist', gs: 1.1 }], ['crack', {}]]], aw: { c: ['#ffe680', '#2f6a2a', '#ffffff'], add: [['pulse', { n: 1, r: 8, d: 0.04 }]] }, crit: [['fist', { gs: 1.2 }], ['blast', { r: 10 }]] });

S('samyeong', { c: ['#d8b06a', '#5a3a1e', '#fff4d8'], snd: 'heavy', strike: 'Fist', body: 'lean', hit: 'chip', hits: [['fist', { g: 'fist', gs: 0.9, rch: 8 }], ['front', { g: 'foot', gs: 0.85 }], [['stomp', { h: 12 }], ['chip', { n: 4 }]]], aw: { c: ['#f0c878', '#7a2a1e', '#ffffff'], add: [['ring', { d: 0.05 }]] }, crit: [['stomp', { h: 14 }], ['crack', {}]] });

S('naruto', { c: ['#ffa030', '#2a3a8a', '#ffffff'], snd: 'wind', strike: 'Fist', body: 'dash', hit: 'smoke', hits: [['jab', { g: 'fist', gs: 0.85 }], ['rush', { n: 4, gs: 0.8 }], [['orb', { r: 3.6, c: ['#9ad8ff', '#2a5ab8', '#ffffff'] }], ['blast', { r: 9, c: ['#9ad8ff', '#2a5ab8', '#ffffff'], d: 0.05 }]]], aw: { c: ['#ffd060', '#d84a1a', '#ffffff'], add: [['smoke', { n: 3, c: '#ffffff' }]] }, crit: [['orb', { r: 4.4, c: ['#b8e8ff', '#2a5ab8', '#ffffff'] }], ['blast', { r: 12, c: ['#b8e8ff', '#2a5ab8', '#ffffff'] }]] });

S('brucelee', { c: ['#f5cf3f', '#1e1e1e', '#fffbe0'], snd: 'wind', strike: 'Fist', body: 'rapid', hit: 'ring', hits: [['front', { g: 'foot', gs: 0.85, rch: 10 }], ['kick', { r: 10, a: -15 }], [['jab', { g: 'fist', gs: 1, rch: 3 }], ['pulse', { n: 2, r: 8, d: 0.04 }]]], aw: { c: ['#ffe24a', '#c8322c', '#ffffff'], add: [['nick', { r: 9, a: 40, d: 0.05 }]] }, crit: [['jab', { gs: 1.2, rch: 3 }], ['ring', { n: 2 }]] });

S('choibaedal', { c: ['#7ae86a', '#1e5a3a', '#e8fff0'], snd: 'zap', strike: 'Fist', body: 'dash', hit: 'flash', hits: [[['fist', { g: 'fist', gs: 0.9 }], ['zap', { n: 1, w: 1.2 }]], ['kick', { r: 11, a: 20 }], [['fist', { g: 'fist', gs: 1.15 }], ['zap', { n: 2, w: 1.4 }]]], aw: { c: ['#a8ff9a', '#c8322c', '#ffffff'], add: [['flash', { n: 3 }]] }, crit: [['fist', { gs: 1.2 }], ['blast', { r: 11 }]] });

S('ali', { c: ['#ffd86a', '#8a5a1a', '#fffbe0'], snd: 'holy', strike: 'Fist', body: 'still', hit: 'ring', hits: [['palm', { g: 'palm', n: 2, r: 9 }], ['palm', { g: 'palm', n: 1, r: 7, flip: 1, y: -3 }], [['smash', { g: 'palm', gs: 1.1, h: 13 }], ['ring', { d: 0.05 }]]], aw: { c: ['#fff0a0', '#b8862a', '#ffffff'], add: [['pulse', { n: 1, r: 12, d: 0.06 }]] }, crit: [['smash', { g: 'palm', gs: 1.2, h: 14 }], ['pulse', { n: 3, r: 11 }]] });

S('kenshiro', { c: ['#ff8a9a', '#1a0a14', '#ffe0e4'], snd: 'dark', strike: 'Fist', body: 'lean', hit: 'pow', hits: [['jab', { g: 'fist', gs: 0.8, rch: 6 }], ['rush', { n: 3, gs: 0.75, sp: 0.7 }], [['fist', { g: 'fist', gs: 1.05 }], ['zap', { n: 2, w: 1.6, d: 0.08, c: ['#ff3a4a', '#14060c', '#ffd0d0'] }]]], aw: { c: ['#ff5a6a', '#0a0408', '#ffffff'], add: [['flash', { n: 2, c: ['#ff3a4a', '#14060c', '#ffd0d0'] }]] }, crit: [['zap', { n: 3, w: 1.8, c: ['#ff3a4a', '#14060c', '#ffd0d0'] }], ['blast', { r: 10, c: ['#ff3a4a', '#14060c', '#ffd0d0'] }]] });

S('bitna', { c: ['#ffe08a', '#b8862a', '#ffffff'], snd: 'holy', strike: 'Fist', body: 'float', hit: [['note', { n: 2 }]], hits: [['pulse', { n: 2, r: 7 }], ['palm', { g: 'palm', n: 2, r: 7 }], [['throw', { g: 'bell', gs: 1, h: 6 }], ['pulse', { n: 3, r: 10, d: 0.05 }]]], aw: { c: ['#fff4b0', '#d8a83a', '#ffffff'], add: [['star', { n: 3 }]] }, crit: [['throw', { g: 'bell', gs: 1.2, h: 6 }], ['ring', { n: 2 }]] });

S('sanji', { c: ['#ffa040', '#22222c', '#ffe8b0'], snd: 'fire', strike: 'Fist', body: 'spin', hit: 'ember', hits: [['kick', { r: 11, a: -25 }], ['front', { g: 'foot', gs: 0.9, rch: 9 }], [['kick', { r: 12, w: 4, a: 15 }], ['flame', { n: 4 }]]], aw: { c: ['#ff6a2a', '#22222c', '#fff0b0'], add: [['ember', { n: 4 }]] }, crit: [['kick', { r: 13, w: 4.4 }], ['flame', { n: 6, sp: 1.2 }]] });

S('saita', { c: ['#ffe24a', '#c8322c', '#ffffff'], strike: 'Fist', body: 'still', hit: 'pow', hits: [['fist', { g: 'fist', gs: 0.8, rch: 4 }], ['fist', { g: 'fist', gs: 0.8, rch: 4, y: 3 }], [['fist', { g: 'fist', gs: 1.15, rch: 6 }], ['gust', { r: 9, n: 1, d: 0.04 }]]], aw: { c: ['#fff06a', '#d82a2a', '#ffffff'], add: [['gust', { r: 10, n: 2, d: 0.05 }]] }, crit: [['fist', { gs: 1.2, rch: 7 }], ['blast', { r: 13 }]] });

S('shangchi', { c: ['#7ad8ff', '#1e3a8a', '#f0fbff'], snd: 'coin', strike: 'Fist', body: 'spin', hit: 'ring', hits: [['throw', { g: 'hoop', gs: 0.9, n: 2, h: 4, spin: 1 }], ['swing', { g: 'hoop', gs: 0.9, r: 10, a: 20 }], [['spin', { r: 12, w: 2.6 }], ['ring', { n: 2, d: 0.05 }]]], aw: { c: ['#ffd86a', '#1e3a8a', '#ffffff'], add: [['throw', { g: 'hoop', gs: 0.8, d: 0.06 }]] }, crit: [['spin', { r: 14, w: 3 }], ['pulse', { n: 3, r: 10 }]] });

S('beast', { c: ['#6a8ae8', '#1e2a6a', '#e0e8ff'], snd: 'roar', strike: 'Fist', body: 'hop', hit: 'pow', hits: [['claw', { n: 2, r: 9, a: -20 }], ['kick', { r: 11, a: -60 }], [['smash', { g: 'paw', gs: 1.05, h: 12 }], ['page', { n: 2, d: 0.05 }]]], aw: { c: ['#8aa8ff', '#3a2a8a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['smash', { g: 'paw', gs: 1.2, h: 14 }], ['page', { n: 4 }]] });

S('kurt', { c: ['#9a6ad8', '#2a1a3a', '#efe0ff'], snd: 'dark', strike: 'Fist', body: 'dash', hit: [['smoke', { n: 3, c: '#c8b0e8' }]], hits: [['dash', { n: 1, w: 2.4 }], ['kick', { r: 10, a: 40 }], [['dash', { n: 3, gap: 0.04 }], ['smoke', { n: 5, c: '#c8b0e8' }]]], aw: { c: ['#c08aff', '#3a1a5a', '#ffffff'], add: [['smoke', { n: 2, c: '#e0d0ff' }]] }, crit: [['dash', { n: 3, w: 3 }], ['blast', { r: 9 }]] });

S('allmight', { c: ['#3a6ad8', '#c8322c', '#ffe066'], snd: 'wind', strike: 'Fist', body: 'pull', hit: 'pow', hits: [['gust', { r: 9, n: 1 }], ['fist', { g: 'fist', gs: 1, rch: 10 }], [['fist', { g: 'fist', gs: 1.15, rch: 10 }], ['blast', { r: 11, d: 0.04 }]]], aw: { c: ['#5a8aff', '#d82a2a', '#ffffff'], add: [['gust', { r: 11, n: 2, d: 0.05 }]] }, crit: [['fist', { gs: 1.2, rch: 12 }], ['blast', { r: 13 }]] });

S('jotaro', { c: ['#a88ae8', '#2a2a5a', '#ffffff'], strike: 'Fist', body: 'still', hit: 'pow', hits: [['rush', { n: 5, gs: 0.85, sp: 1 }], ['rush', { n: 4, gs: 0.85, sp: 1.2, y: -3 }], [['fist', { g: 'fist', gs: 1.15, rch: 9 }], ['ring', { d: 0.04 }]]], aw: { c: ['#c8a8ff', '#2a2a5a', '#ffe680'], add: [['flash', { n: 2 }]] }, crit: [['fist', { gs: 1.2, rch: 10 }], ['pulse', { n: 2, r: 10 }]] });

S('rocklee', { c: ['#3fbf4a', '#e8862a', '#f0fff0'], snd: 'wind', strike: 'Fist', body: 'hop', hit: [['leaf', { n: 3 }]], hits: [['front', { g: 'foot', gs: 0.9, rch: 10, y: 3 }], ['kick', { r: 10, a: 30, flip: 1 }], [['rise', { r: 12, w: 4 }], ['leaf', { n: 4, d: 0.04 }]]], aw: { c: ['#7aff7a', '#d83a2a', '#ffffff'], add: [['flame', { n: 3 }]] }, crit: [['rise', { r: 13, w: 4.4 }], ['pow', { n: 5 }]] });

S('akaza', { c: ['#ff7ac8', '#2a3aa8', '#e8f8ff'], snd: 'ice', strike: 'Fist', body: 'low', hit: [['snow', { n: 3 }]], hits: [['rush', { n: 3, gs: 0.8, sp: 0.8 }], ['kick', { r: 11, a: -30 }], [['fist', { g: 'fist', gs: 1.05 }], ['snow', { n: 5, d: 0.04 }]]], aw: { c: ['#9ad8ff', '#2a3aa8', '#ffffff'], add: [['frost', { n: 3 }]] }, crit: [['fist', { gs: 1.2 }], ['snow', { n: 7, sp: 1.3 }]] });

S('nezuko', { c: ['#ff6aa0', '#6a1a3a', '#ffe0ec'], snd: 'fire', strike: 'Fist', body: 'hop', hit: [['petal', { n: 3, c: ['#ff9ac0', '#c83a70', '#fff'] }]], hits: [['front', { g: 'foot', gs: 0.8, rch: 8 }], ['kick', { r: 10, a: 50 }], [['kick', { r: 12, w: 4, a: -10 }], ['flame', { n: 4, c: ['#ff8ab8', '#c8306a', '#ffe0f0'] }]]], aw: { c: ['#ff8ab8', '#8a1a4a', '#ffffff'], add: [['ember', { n: 3, c: ['#ff8ab8', '#c8306a', '#ffe0f0'] }]] }, crit: [['kick', { r: 13, w: 4.4 }], ['flame', { n: 6, c: ['#ff8ab8', '#c8306a', '#ffe0f0'] }]] });

S('yor', { c: ['#d8303a', '#1e1e26', '#ffd8dc'], snd: 'blade', strike: 'Pike', body: 'dash', hit: 'slit', hits: [['stab', { g: 'kunai', len: 18, w: 1.6, a: -10 }], ['stab', { g: 'kunai', len: 18, w: 1.6, a: 15, y: -3 }], [['cross', { len: 22, w: 1.6 }], ['petal', { n: 4, c: ['#e8303a', '#8a1a24', '#fff'], d: 0.05 }]]], aw: { c: ['#ff4a5a', '#2a0a14', '#ffffff'], add: [['petal', { n: 2, c: ['#e8303a', '#8a1a24', '#fff'] }]] }, crit: [['cross', { len: 26, w: 2 }], ['petal', { n: 6, c: ['#e8303a', '#8a1a24', '#fff'] }]] });

S('mori', { c: ['#ff9a3a', '#5a3a26', '#fff2e0'], snd: 'wind', strike: 'Fist', body: 'spin', hit: 'pow', hits: [['spin', { r: 11, w: 2.4, n: 1 }], ['front', { g: 'foot', gs: 0.85, rch: 9 }], [['kick', { r: 12, w: 4, a: -45 }], ['gust', { r: 8, n: 1, d: 0.04 }]]], aw: { c: ['#ffd06a', '#c8322c', '#ffffff'], add: [['swing', { g: 'staff', gs: 0.9, r: 11, d: 0.05 }]] }, crit: [['kick', { r: 13, w: 4.4, a: -50 }], ['ring', { n: 2 }]] });

S('hyungseok', { c: ['#b8c4e0', '#1a1a2a', '#ffffff'], strike: 'Fist', body: 'lean', hit: [['shard', { n: 3 }]], hits: [['jab', { g: 'fist', gs: 0.85, rch: 7, y: -2 }], ['jab', { g: 'foot', gs: 0.85, rch: 7, y: 3 }], [['fist', { g: 'fist', gs: 1.05 }], ['shard', { n: 5, d: 0.04 }]]], aw: { c: ['#ffffff', '#3a3a5a', '#c8e0ff'], add: [['shard', { n: 2 }]] }, crit: [['fist', { gs: 1.2 }], ['shard', { n: 7, sp: 1.3 }]] });

S('ttochi', { c: ['#ff9db8', '#8a5a3a', '#fff0f4'], snd: 'pop', strike: 'Fist', body: 'hop', hit: [['feather', { n: 3, c: ['#ffc0d0', '#c86a8a', '#fff'] }]], hits: [['front', { g: 'foot', gs: 1, rch: 12 }], ['stab', { len: 14, w: 2.4, c: ['#f2c84a', '#8a6a1a', '#fff'] }], [['kick', { r: 12, a: 20 }], ['feather', { n: 5, c: ['#ffc0d0', '#c86a8a', '#fff'] }]]], aw: { c: ['#ffc0d8', '#c8322c', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['kick', { r: 13, w: 4.4 }], ['feather', { n: 7, c: ['#ffc0d0', '#c86a8a', '#fff'] }]] });

S('po', { c: ['#f4f4ee', '#22222c', '#ffe680'], snd: 'rubber', strike: 'Fist', body: 'pull', hit: 'pow', hits: [['bash', { g: 'palm', gs: 1, rch: 6 }], ['palm', { g: 'palm', n: 2, r: 8 }], [['jab', { g: 'hand', gs: 1, rch: 3 }], ['pulse', { n: 3, r: 10, c: ['#ffe680', '#b8862a', '#fff'], d: 0.06 }]]], aw: { c: ['#ffffff', '#22222c', '#ffd040'], add: [['ring', { c: ['#ffe680', '#b8862a', '#fff'] }]] }, crit: [['jab', { g: 'hand', gs: 1.2, rch: 3 }], ['blast', { r: 12, c: ['#ffe680', '#b8862a', '#fff'] }]] });

S('tailung', { c: ['#b8c4e8', '#4a2a8a', '#ffffff'], snd: 'roar', strike: 'Fist', body: 'rapid', hit: [['flash', { n: 2 }]], hits: [['claw', { n: 3, r: 8, a: 30 }], ['stab', { g: 'hand', len: 14, w: 2 }], [['flurry', { n: 3, len: 14 }], ['flash', { n: 3, d: 0.05 }]]], aw: { c: ['#e8eeff', '#8a5ad8', '#ffffff'], add: [['flash', { n: 2, c: ['#8fd0ff', '#2a5ab8', '#fff'] }]] }, crit: [['flurry', { n: 4, len: 16 }], ['zap', { n: 2 }]] });

S('elasti', { c: ['#e8383a', '#22222c', '#ffe0e0'], snd: 'rubber', strike: 'Fist', body: 'pull', hit: 'pow', hits: [['whip', { g: 'hand', gs: 0.9, w: 2.6, amp: 6 }], ['whip', { g: 'foot', gs: 0.9, w: 2.6, amp: -6, y: 3 }], [['swing', { g: 'fist', gs: 1, r: 13, w: 3 }], ['ring', { d: 0.04 }]]], aw: { c: ['#ff5a5a', '#22222c', '#ffffff'], add: [['whip', { g: 'hand', gs: 0.8, amp: 9, d: 0.05 }]] }, crit: [['swing', { g: 'fist', gs: 1.15, r: 14 }], ['pow', { n: 6 }]] });

S('sakura', { c: ['#f29bb8', '#2e2e38', '#7fe0a0'], snd: 'heavy', strike: 'Fist', body: 'hop', hit: 'chip', hits: [['jab', { g: 'fist', gs: 0.85, rch: 6, c: ['#f29bb8', '#2e2e38', '#fff'] }], ['fist', { g: 'fist', gs: 0.95, c: ['#7fe0a0', '#2e2e38', '#fff'] }], [['smash', { g: 'fist', gs: 1.1, h: 12 }], ['crack', { d: 0.04 }]]], aw: { c: ['#f29bb8', '#6a2a9a', '#c8a0ff'], add: [['shard', { n: 2, c: ['#c8a0ff', '#6a2a9a', '#fff'] }]] }, crit: [['smash', { g: 'fist', gs: 1.2, h: 14 }], ['crack', {}], ['chip', { n: 5 }]] });

S('neji', { c: ['#8acaff', '#1e3a7a', '#ffffff'], snd: 'wind', strike: 'Fist', body: 'still', hit: [['spark', { n: 3, c: ['#a8d8ff', '#3a3a46', '#fff'] }]], hits: [['stab', { g: 'palm', len: 14, w: 2 }], ['stab', { g: 'palm', len: 14, w: 2, flip: 1, y: 3 }], [['spin', { r: 12, w: 2.4, n: 2 }], ['pulse', { n: 2, r: 9, d: 0.05 }]]], aw: { c: ['#d0ecff', '#2a4a8a', '#ffffff'], add: [['spark', { n: 4 }]] }, crit: [['spin', { r: 14, w: 3, n: 2 }], ['pulse', { n: 4, r: 11 }]] });

S('tigress', { c: ['#ffa040', '#7a1a28', '#fff2d8'], snd: 'roar', strike: 'Fist', body: 'low', hit: 'pow', hits: [['fist', { g: 'paw', gs: 0.9, rch: 8 }], ['fist', { g: 'paw', gs: 0.9, rch: 8, flip: 1, y: 3 }], [['claw', { n: 3, r: 11, w: 2.6, a: 60 }], ['chip', { n: 4, d: 0.05 }]]], aw: { c: ['#ffc040', '#d8a020', '#ffffff'], add: [['claw', { n: 3, r: 8, a: 70, d: 0.05, c: ['#ffd070', '#b86a1a', '#fff'] }]] }, crit: [['claw', { n: 3, r: 13, w: 3, a: 60 }], ['crack', {}]] });

S('shifu', { c: ['#e8f0ff', '#5a2a1e', '#ffffff'], snd: 'wood', strike: 'Fist', body: 'hop', hit: [['ring', { n: 1 }]], s: 0.9, hits: [['front', { g: 'foot', gs: 0.7, rch: 7, y: -4 }], ['kick', { r: 9, a: -40, w: 2.6 }], [['stab', { g: 'staff', len: 16, w: 2 }], ['ring', { n: 2, d: 0.05 }]]], aw: { c: ['#ffffff', '#b8562a', '#e8f0ff'], add: [['pulse', { n: 1, r: 10, d: 0.06 }]] }, crit: [['stab', { g: 'staff', len: 20, w: 2.4 }], ['pulse', { n: 3, r: 10 }]] });

S('tien', { c: ['#ffe060', '#24603a', '#ffffff'], strike: 'Fist', body: 'lean', hit: 'pow', hits: [['jab', { g: 'fist', gs: 0.85, rch: 7, c: ['#f2d6b0', '#24603a', '#fff'] }], ['kick', { r: 10, a: 10, c: ['#3a8a4a', '#1a3a24', '#fff'] }], [['pillar', { h: 20, w: 6 }], ['crack', { d: 0.06 }]]], aw: { c: ['#fff090', '#24603a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['pillar', { h: 24, w: 7 }], ['crack', {}], ['chip', { n: 4 }]] });

S('widow', { c: ['#6ad0ff', '#1e1e26', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'low', hit: [['flash', { n: 2, c: ['#6ad0ff', '#1e3a6a', '#fff'] }]], hits: [['kick', { r: 10, a: 70, flip: 1, c: ['#c8402a', '#1e1e26', '#fff'] }], ['zap', { n: 1, w: 1.4 }], [['kick', { r: 12, w: 3.6, a: -20, c: ['#c8402a', '#1e1e26', '#fff'] }], ['zap', { n: 2, w: 1.6, d: 0.04 }]]], aw: { c: ['#9ae4ff', '#c8402a', '#ffffff'], add: [['flash', { n: 2 }]] }, crit: [['zap', { n: 3, w: 1.8 }], ['pow', { n: 5 }]] });

S('ran', { c: ['#ffffff', '#ff6a8a', '#ffe0e8'], strike: 'Fist', body: 'lean', hit: 'pow', hits: [['jab', { g: 'fist', gs: 0.9, rch: 9, c: ['#ffffff', '#2a2230', '#ffe0e8'] }], ['kick', { r: 11, a: -20 }], [['kick', { r: 12, w: 4, a: -70 }], ['star', { n: 3, c: ['#ff8aa0', '#c83a5a', '#fff'], d: 0.04 }]]], aw: { c: ['#ffd0dc', '#d83a6a', '#ffffff'], add: [['heart', { n: 2 }]] }, crit: [['fist', { gs: 1.2, rch: 10 }], ['blast', { r: 11 }]] });

S('garou', { c: ['#6ab8ff', '#24242c', '#ffffff'], snd: 'wind', strike: 'Fist', body: 'pull', hit: 'pow', hits: [['swing', { g: 'hand', gs: 0.85, r: 10, arc: 180, a: 30 }], ['jab', { g: 'fist', gs: 0.85, rch: 8 }], [['fist', { g: 'fist', gs: 1.05 }], ['chip', { n: 4, d: 0.05 }], ['crack', { d: 0.07 }]]], aw: { c: ['#8ad0ff', '#8a1a24', '#ffffff'], add: [['swing', { g: 'hand', gs: 0.8, r: 9, arc: 180, a: -30, flip: 1, d: 0.05 }]] }, crit: [['swing', { g: 'hand', gs: 1, r: 13, arc: 200 }], ['crack', {}]] });

S('daewi', { c: ['#5ac8e8', '#2a4a8a', '#ffffff'], snd: 'water', strike: 'Fist', body: 'lean', hit: [['drop', { n: 3 }]], hits: [['water', { w: 3.4, amp: 4 }], ['fist', { g: 'fist', gs: 0.95, rch: 8, c: ['#e8c4a0', '#2a4a8a', '#fff'] }], [['fist', { g: 'fist', gs: 1.1, rch: 8 }], ['drop', { n: 5, d: 0.04 }]]], aw: { c: ['#8ae4ff', '#1a5a8a', '#ffffff'], add: [['bubble', { n: 3 }]] }, crit: [['fist', { g: 'fist', gs: 1.2, rch: 8 }], ['drop', { n: 7, sp: 1.3 }]] });

S('gyomei', { c: ['#a8a8b0', '#3a3a30', '#ffffff'], snd: 'chain', strike: 'Fist', body: 'still', hit: 'chip', s: 1.08, hits: [['chain', { g: 'ball', gs: 1, w: 1.6 }], ['swing', { g: 'axe', gs: 0.95, r: 11, a: -20 }], [['smash', { g: 'ball', gs: 1.1, h: 13 }], ['chip', { n: 5, d: 0.05 }]]], aw: { c: ['#ff8a5a', '#5a2a1a', '#ffe0c0'], add: [['ember', { n: 3 }]] }, crit: [['smash', { g: 'ball', gs: 1.2, h: 14 }], ['crack', {}], ['chip', { n: 6 }]] });
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var HF = DS.HITFX; if (!HF || !HF.set) return;
var S = HF.set, G = HF.glyph;

G('mon_needle', ['b:0.8', 'M-7 0L-4 0', 'a', 'M-4-.7L6.4 0L-4 .7Z', 'c:0.4', 'M-3 0L4 0']);      // 침: 가늘고 긴 바늘과 손잡이
G('mon_lamp', ['b:1', 'M-9 0L-3 0', 'b', 'M-3-4.4L3-4.4L2.4-3.4L-2.4-3.4Z', 'a', 'M-2.6-3.4L2.6-3.4L3.2 2.6L-3.2 2.6Z', 'c', 'M-1-2L1-2L1.2 1.2L-1.2 1.2Z', 'b', 'M-3.6 2.6L3.6 2.6L3.6 3.8L-3.6 3.8Z']);      // 손등불: 자루 끝에 매단 유리 등
G('mon_cup', ['b', 'M-3.4-3L3.4-3L2.8 3.6L-2.8 3.6Z', 'a', 'M-3-3.6L3-3.6L3-2.4L-3-2.4Z', 'b:1', 'M3.2-1.6Q6-1.4 5.4 1Q5 2.6 3 2.2']);      // 나무 술잔: 둥근 손잡이
G('mon_syringe', ['b:1.2', 'M-10 0L-5 0', 'c', 'M-5-2.2L2-2.2L2 2.2L-5 2.2Z', 'a', 'M-4-1.4L1-1.4L1 1.4L-4 1.4Z', 'b', 'M2-1L4-1L4 1L2 1Z', 'b:0.6', 'M4 0L7 0']);      // 주사기 꼴 지팡이 끝
G('mon_peanut', ['a', 'M-4.6 0Q-4.6-2.6-2.4-2.6Q-.6-2.6 0-1.4Q.6-2.6 2.4-2.6Q4.6-2.6 4.6 0Q4.6 2.6 2.4 2.6Q.6 2.6 0 1.4Q-.6 2.6-2.4 2.6Q-4.6 2.6-4.6 0Z', 'b:0.4', 'M-3-1L-2 1M2-1L3 1']);      // 땅콩 꼬투리
G('mon_bag', ['b', 'M-1.6-5L1.6-5L1.6-3.6L-1.6-3.6Z', 'a', 'M-5-3.6L5-3.6L5 3.6L-5 3.6Z', 'c', 'M-.6-2.4L.6-2.4L.6 2.4L-.6 2.4ZM-2.4-.6L2.4-.6L2.4 .6L-2.4 .6Z']);      // 의사 가방: 손잡이와 십자 대신 흰 띠 둘


S('heojun', { c: ['#a6eab4', '#2f7a52', '#ffffff'], snd: 'wood', body: 'back', hit: [['leaf', { n: 3 }]],
  hits: [['throw', { g: 'leaf', gs: 0.9, spin: 8, h: 4 }], ['throw', { g: 'mon_needle', gs: 0.8, n: 2, gap: 4, h: 1 }], [['palm', { n: 2 }], ['leaf', { n: 5, d: 0.05 }]]],
  aw: { c: ['#fff0a8', '#2f7a52', '#ffffff'], add: [['page', { n: 2, d: 0.05 }]] }, crit: [['page', { n: 4 }], ['leaf', { n: 6, sp: 1.3 }]] });      // 약초 잎과 침, 막타는 손바닥으로 기운을 민다
S('nightingale', { c: ['#ffe39a', '#9a5a22', '#fffbe8'], snd: 'holy', body: 'lean', hit: 'ember',
  hits: [['swing', { g: 'mon_lamp', gs: 0.9, r: 9 }], ['orb', { r: 3 }], [['swing', { g: 'mon_lamp', gs: 1, r: 11, flip: 1 }], ['ember', { n: 5, d: 0.04 }]]],
  aw: { add: [['ring', { n: 1, c: ['#fff0b0', '#9a5a22', '#fff'] }]] }, crit: [['pillar', { h: 18, w: 5 }], 'ember'] });      // 손등불을 휘두르고 등불 빛을 던진다
S('huatuo', { c: ['#e8c8ff', '#7a4ab0', '#ffffff'], snd: 'blade', body: 'dash', hit: [['butterfly', { n: 2 }]],
  hits: [['stab', { len: 22, w: 1.6 }], ['stab', { len: 24, w: 1.4, a: -12 }], [['flurry', { n: 3, w: 1.3 }], ['butterfly', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffd0f0', '#7a4ab0', '#ffffff'], add: [['butterfly', { n: 2, d: 0.03 }]] }, crit: [['stab', { len: 26, w: 1.8 }], ['butterfly', { n: 5 }]] });      // 가는 칼로 찌르기만: 독을 넣는 칼
S('janggeum', { c: ['#ffcf8a', '#a8582a', '#fffbe8'], snd: 'coin', body: 'lean', hit: [['smoke', { n: 3, c: '#f4f0e8' }]],
  hits: [['swing', { g: 'pan', gs: 0.8, r: 9 }], ['throw', { g: 'carrot', gs: 0.8, spin: 10 }], [['smash', { g: 'pan', gs: 0.9, h: 10 }], ['smoke', { n: 4, c: '#f4f0e8', d: 0.05 }]]],
  aw: { add: [['star', { n: 2, d: 0.05 }]] }, crit: [['smash', { g: 'pan', gs: 1.1, h: 12 }], 'pow'] });      // 수라간의 솥뚜껑과 당근: 밥 냄새가 김으로 오른다
S('leejema', { c: ['#ffd86a', '#7a5a2a', '#ffffff'], snd: 'wood', body: 'back', hit: 'ring',
  hits: [['throw', { g: 'mon_needle', gs: 0.8, h: 2, rot: 0 }], ['orb', { r: 2.6, n: 2, gap: 5, c: ['#8ab8ff', '#2a4a8a', '#fff'] }], [['pulse', { n: 4, r: 6 }], ['ring', { d: 0.05 }]]],
  aw: { add: [['orb', { r: 2.2, d: 0.04, c: ['#ff9a8a', '#8a2a2a', '#fff'] }]] }, crit: [['pulse', { n: 4, r: 8, w: 2.4 }], ['star', { n: 4 }]] });      // 침 한 대, 네 체질의 빛알, 막타는 네 겹 고리
S('simcheong', { c: ['#ffc0d8', '#3f7ac8', '#ffffff'], snd: 'water', body: 'float', hit: [['drop', { n: 3 }]],
  hits: [['water', { w: 3.4 }], ['throw', { g: 'petal', gs: 0.9, spin: 6 }], [['pillar', { h: 18, w: 6, c: ['#9ad0ff', '#3f7ac8', '#fff'] }], ['petal', { n: 5, d: 0.05 }]]],
  aw: { add: [['petal', { n: 3, d: 0.05 }]] }, crit: [['pillar', { h: 22, w: 7, c: ['#9ad0ff', '#3f7ac8', '#fff'] }], ['petal', { n: 6 }]] });      // 인당수의 물과 연꽃잎
S('seondeok', { c: ['#ffe57a', '#9a6a2a', '#fffbe0'], snd: 'wind', body: 'still', hit: [['star', { n: 3 }]],
  hits: [['gust', { r: 7 }], ['throw', { g: 'star', gs: 0.8, spin: 6 }], [['drop', { g: 'star', gs: 0.8, n: 3, h: 24 }], ['star', { n: 4, d: 0.06 }]]],
  aw: { c: ['#fff4b0', '#6a4ab0', '#ffffff'], add: [['star', { n: 2, d: 0.04 }]] }, crit: [['drop', { g: 'star', gs: 1.1, n: 4, h: 26 }], 'ring'] });      // 부채 바람, 별 하나, 막타는 별이 내린다
S('onyu', { c: ['#c8a8ff', '#4a3a78', '#ffffff'], snd: 'wind', body: 'low', hit: [['petal', { n: 3, c: ['#d8b8ff', '#4a3a78', '#fff'] }]],
  hits: [['swarm', { g: 'petal', n: 4, gs: 0.7 }], ['whip', { g: 'leaf', amp: 6, w: 1.6, c: ['#7ac45a', '#2a5a2a', '#fff'] }], [['spike', { n: 3, g: 'thorn', gs: 0.8 }], ['petal', { n: 5, d: 0.06 }]]],
  aw: { add: [['swarm', { g: 'petal', n: 2, gs: 0.6, d: 0.05 }]] }, crit: [['spike', { n: 4, g: 'thorn', gs: 1 }], ['petal', { n: 6 }]] });      // 그늘에서 피는 꽃잎 떼와 넝쿨


S('hippocrates', { c: ['#ffb070', '#d0502a', '#ffffff'], snd: 'holy', body: 'still', hit: [['shard', { n: 3 }]],
  hits: [['throw', { g: 'shard', gs: 0.8, tr: 1, spin: 0 }], ['orb', { r: 2.8 }], [['dash', { n: 1, w: 2 }], ['shard', { n: 4, d: 0.04 }]]],
  aw: { c: ['#ffd8a0', '#d0502a', '#ffffff'], add: [['ring', { n: 1, d: 0.04 }]] }, crit: [['dash', { n: 2, w: 2.4 }], ['shard', { n: 6 }]] });      // 머리핀의 작은 요정이 빛 조각으로 날아간다
S('schweitzer', { c: ['#ffd86a', '#3f6fb0', '#ffffff'], snd: 'coin', body: 'lean', hit: [['gear', { n: 2 }]],
  hits: [['swing', { g: 'wrench', gs: 0.9, r: 10 }], ['throw', { g: 'wrench', gs: 0.8, spin: 14 }], [['smash', { g: 'wrench', gs: 1, h: 11 }], ['gear', { n: 3, d: 0.04 }]]],
  aw: { add: [['spark', { n: 3, d: 0.04 }]] }, crit: [['smash', { g: 'wrench', gs: 1.15, h: 13 }], ['gear', { n: 5 }]] });      // 스패너: 휘두르고, 던지고, 내려친다
S('chopper', { c: ['#ffa0c4', '#8a4a2a', '#ffffff'], snd: 'pop', body: 'hop', strike: 'Fist', hit: 'pow',
  hits: [['fist', { g: 'paw', gs: 0.9 }], ['jab', { g: 'paw', gs: 0.8 }], [['palm', { g: 'paw', n: 2 }], ['pow', { d: 0.04 }]]],
  aw: { s: 1.12, add: [['ring', { n: 1, d: 0.04 }]] }, crit: [['fist', { g: 'paw', gs: 1.2 }], 'ring'] });      // 작은 발굽 주먹, 막타는 발굽으로 꽃처럼 민다
S('dokkaebi', { c: ['#e6ecff', '#2a2a48', '#ffffff'], snd: 'ice', body: 'still', hit: [['snow', { n: 3 }]],
  hits: [['throw', { g: 'snow', gs: 0.9, spin: 6 }], ['slash', { a: -25, w: 2.6, r: 10 }], [['wide', { r: 13, w: 3 }], ['snow', { n: 6, d: 0.05 }]]],
  aw: { add: [['snow', { n: 3, d: 0.04 }]] }, crit: [['cross', { len: 26 }], ['snow', { n: 7, sp: 1.3 }]] });      // 첫눈 한 송이, 가슴의 칼을 뽑아 벤다
S('grut', { c: ['#a8d870', '#6a4a2c', '#f4ffe0'], snd: 'wood', body: 'pull', hit: [['leaf', { n: 3 }], ['chip', { n: 2 }]],
  hits: [['whip', { g: 'leaf', amp: 5, w: 2.6 }], ['swing', { g: 'club', gs: 0.9, c: ['#a8784a', '#5a3a1c', '#fff'] }], [['spike', { n: 3, g: 'thorn', gs: 0.9 }], ['leaf', { n: 4, d: 0.05 }]]],
  aw: { s: 1.1, add: [['leaf', { n: 2, d: 0.04 }]] }, crit: [['spike', { n: 5, g: 'thorn', gs: 1.1 }], ['chip', { n: 4 }]] });      // 늘어나는 가지 팔, 나무 몸통, 땅에서 솟는 뿌리
S('doraeng', { c: ['#7ac8ff', '#2a5fa8', '#ffffff'], snd: 'pop', body: 'hop', hit: 'pow',
  hits: [['throw', { g: 'bell', gs: 0.9, spin: 6 }], ['pulse', { n: 2, r: 6 }], [['throw', { g: 'rocket', gs: 0.9, rot: 0, h: 3 }], ['blast', { r: 6, d: 0.08 }]]],
  aw: { c: ['#a8e0ff', '#d8342c', '#ffffff'], add: [['star', { n: 2, d: 0.05 }]] }, crit: [['blast', { r: 8 }], ['star', { n: 4 }]] });      // 방울, 공기포, 주머니에서 나온 작은 로켓
S('sue', { c: ['#bfe0ff', '#3f6fd0', '#ffffff'], snd: 'mind', body: 'still', hit: 'ring',
  hits: [['bash', { g: 'shield', gs: 0.9 }], ['grip', { r: 8 }], [['blast', { r: 8 }], ['ring', { d: 0.05 }]]],
  aw: { add: [['ring', { n: 1, d: 0.03 }]] }, crit: [['grip', { r: 9, n: 2 }], ['ring', { n: 2 }]] });      // 보이지 않는 방패로 밀고, 조이고, 터뜨린다
S('profx', { c: ['#d8b8ff', '#5a3a9a', '#ffffff'], snd: 'mind', body: 'still', hit: [['star', { n: 3 }]],
  hits: [['pulse', { n: 3, r: 6 }], ['eyebeam', { w: 2 }], [['grip', { n: 3 }], ['star', { n: 3, d: 0.05 }]]],
  aw: { c: ['#f0e0ff', '#5a3a9a', '#ffffff'], add: [['pulse', { n: 1, r: 5, d: 0.04 }]] }, crit: [['pulse', { n: 3, r: 8, w: 2.2 }], ['star', { n: 5 }]] });      // 머리에서 퍼지는 고리, 눈빛, 조여 드는 생각
S('peggy', { c: ['#ffd0a0', '#8a2a2a', '#ffffff'], snd: 'gun', body: 'back', hit: [['spark', { n: 3 }]],
  hits: [['bullet', { n: 1 }], ['fist', { c: ['#e8c0a0', '#7a2a2a', '#fff'] }], [['bullet', { n: 2, dur: 0.18 }], ['smoke', { n: 3, c: '#d8d8dc', d: 0.05 }]]],
  aw: { add: [['spark', { n: 2, d: 0.04 }]] }, crit: [['bullet', { n: 3 }], 'pow'] });      // 권총 한 발, 주먹 한 번, 두 발
S('tsunade', { c: ['#9ee8a0', '#3f6a4a', '#ffffff'], snd: 'heavy', body: 'lean', strike: 'Fist', hit: 'pow',
  hits: [['fist', { gs: 1 }], ['palm', { n: 2 }], [['stomp', {}], ['crack', { d: 0.04 }]]],
  aw: { s: 1.12, add: [['chip', { n: 3, d: 0.04 }]] }, crit: [['fist', { gs: 1.2 }], ['crack', {}]] });      // 손가락 하나로 땅을 가르는 주먹
S('brook', { c: ['#eef0ff', '#22222c', '#ffffff'], snd: 'note', body: 'dash', hit: [['note', { n: 2 }]],
  hits: [['nick', { a: -15, w: 2 }], ['note', { n: 2 }], [['cut', { len: 30, w: 1.6, a: 0 }], ['frost', { n: 3, d: 0.06 }]]],
  aw: { c: ['#f0f4ff', '#3a6ad8', '#ffffff'], add: [['note', { n: 2, d: 0.04 }]] }, crit: [['cut', { len: 32, w: 2, a: 0 }], ['frost', { n: 5 }]] });      // 지팡이 칼로 스치고, 음표, 막타는 얼어붙는 칼
S('king', { c: ['#ffe08a', '#22222c', '#ffffff'], snd: 'boom', body: 'still', hit: [['heart', { n: 2 }]],
  hits: [['pulse', { n: 2, r: 6, w: 2.4 }], ['jab', { gs: 0.8 }], [['pulse', { n: 4, r: 8, w: 3 }], ['heart', { n: 2, d: 0.05 }]]],
  aw: { add: [['ring', { n: 1, d: 0.04 }]] }, crit: [['blast', { r: 9 }], ['heart', { n: 4 }]] });      // 쿵쿵 울리는 심장 소리만으로 적이 물러선다
S('unohana', { c: ['#e8eef8', '#2a2a3a', '#ffffff'], snd: 'blade', body: 'still', hit: 'slit',
  hits: [['slash', { a: -18, r: 11, w: 2.6 }], ['rise', { r: 11, w: 3 }], [['cross', { len: 26, w: 2 }], ['bubble', { n: 4, d: 0.05 }]]],
  aw: { c: ['#f4f6ff', '#8a1e2a', '#ffffff'], add: [['cut', { a: 20, len: 26, w: 1.4, d: 0.05 }]] }, crit: [['wide', { r: 14, w: 3.4 }], ['bubble', { n: 5 }]] });      // 웃으며 베는 칼, 막타에 가오리의 거품
S('anya', { c: ['#ffb8d0', '#a8682a', '#ffffff'], snd: 'pop', body: 'hop', hit: 'pow',
  hits: [['throw', { g: 'mon_peanut', gs: 0.8, spin: 10 }], ['jab', { gs: 0.7 }], [['throw', { g: 'mon_peanut', gs: 0.8, n: 3, gap: 4, spin: 10 }], ['heart', { n: 2, d: 0.06 }]]],
  aw: { add: [['heart', { n: 1, d: 0.04 }]] }, crit: [['throw', { g: 'mon_peanut', gs: 1.1, spin: 12 }], ['star', { n: 4 }]] });      // 땅콩 던지기, 작은 주먹, 땅콩 세 알
S('leorio', { c: ['#a8c0ff', '#1c3566', '#ffffff'], snd: 'heavy', body: 'pull', strike: 'Fist', hit: 'pow',
  hits: [['swing', { g: 'mon_bag', gs: 0.9, r: 10 }], ['fist', { gs: 0.9 }], [['palm', { n: 2, c: ['#c8d8ff', '#1c3566', '#fff'] }], ['fist', { gs: 1, d: 0.06 }]]],
  aw: { add: [['ring', { n: 1, d: 0.05 }]] }, crit: [['fist', { gs: 1.2 }], 'ring'] });      // 의사 가방으로 한 대, 주먹, 멀리서 오는 주먹
S('dukchun', { c: ['#ffd0a0', '#c8322c', '#ffffff'], snd: 'paper', body: 'float', hit: [['butterfly', { n: 2, c: ['#ff9db8', '#c8322c', '#fff'] }]],
  hits: [['charm', { gs: 0.9 }], ['throw', { g: 'butterfly', gs: 0.8, spin: 0 }], [['bind', { n: 3, w: 0.9 }], ['charm', { n: 2, d: 0.05 }]]],
  aw: { c: ['#ffe8c0', '#c8322c', '#ffffff'], add: [['butterfly', { n: 1, d: 0.04 }]] }, crit: [['charm', { n: 3, gs: 1 }], ['butterfly', { n: 4 }]] });      // 저승의 부적과 나비, 막타는 붉은 끈으로 묶는다
S('sinbi', { c: ['#ffe45c', '#8a5a2c', '#ffffff'], snd: 'coin', body: 'hop', hit: [['coin', { n: 3 }]],
  hits: [['swing', { g: 'club', gs: 1 }], ['coin', { n: 2 }], [['smash', { g: 'club', gs: 1, h: 11 }], ['coin', { n: 5, d: 0.04 }]]],
  aw: { c: ['#fff0a0', '#3f8a4a', '#ffffff'], add: [['star', { n: 2, d: 0.04 }]] }, crit: [['smash', { g: 'club', gs: 1.2, h: 13 }], ['coin', { n: 7 }]] });      // 도깨비 방망이: 뚝딱 하면 금이 튄다
S('genie', { c: ['#8fe0ff', '#2f6fa8', '#ffffff'], snd: 'mind', body: 'float', hit: [['star', { n: 3, c: ['#ffe45c', '#b8862a', '#fff'] }]],
  hits: [['orb', { r: 3, h: 6 }], ['hand', { gs: 1 }], [['blast', { r: 8 }], ['star', { n: 5, d: 0.05 }]]],
  aw: { c: ['#a8f0ff', '#d8a42a', '#ffffff'], add: [['smoke', { n: 3, c: '#8fe0ff', d: 0.04 }]] }, crit: [['blast', { r: 9 }], ['star', { n: 6 }]] });      // 손가락 튕기는 마법알, 커다란 손, 펑
S('olaf', { c: ['#f4f8ff', '#7a90c0', '#ffa040'], snd: 'ice', body: 'hop', hit: [['snow', { n: 3 }]],
  hits: [['swing', { g: 'carrot', gs: 0.9, r: 9, c: ['#ffa040', '#a8582a', '#fff'] }], ['throw', { g: 'snow', gs: 0.8, n: 2, gap: 4, spin: 6 }], [['drop', { g: 'snow', gs: 0.9, n: 3, h: 22 }], ['snow', { n: 6, d: 0.06 }]]],
  aw: { add: [['heart', { n: 1, d: 0.05 }]] }, crit: [['drop', { g: 'snow', gs: 1.1, n: 4, h: 24 }], 'snow'] });      // 당근 코로 콕, 눈뭉치, 머리 위의 눈구름
S('grogu', { c: ['#a8e08a', '#4a7a3a', '#ffffff'], snd: 'mind', body: 'float', hit: 'ring',
  hits: [['grip', { r: 7 }], ['throw', { g: 'ball', gs: 0.7, spin: 8 }], [['grip', { r: 8, n: 2 }], ['ring', { d: 0.06 }]]],
  aw: { add: [['star', { n: 1, d: 0.05 }]] }, crit: [['grip', { r: 9, n: 2 }], ['pow', {}]] });      // 작은 손을 들어 조이고, 훔친 쇠구슬을 던진다
S('heiter', { c: ['#fff2b0', '#2f4fa8', '#ffffff'], snd: 'holy', body: 'back', hit: [['feather', { n: 2 }]],
  hits: [['throw', { g: 'feather', gs: 0.9, h: 4, spin: 3 }], ['swing', { g: 'mon_cup', gs: 0.8, r: 9, c: ['#c8904a', '#6a3a1c', '#fff8d0'] }], [['pillar', { h: 18, w: 5 }], ['feather', { n: 4, d: 0.05 }]]],
  aw: { c: ['#fffbe0', '#6a7ac8', '#ffffff'], add: [['star', { n: 1, d: 0.05 }]] }, crit: [['pillar', { h: 22, w: 6 }], ['feather', { n: 6 }]] });      // 여신의 깃털, 술잔으로 꽁, 막타는 빛 기둥
S('recoverygirl', { c: ['#ffc0d8', '#d84a5a', '#ffffff'], snd: 'pop', body: 'lean', hit: [['heart', { n: 2 }]],
  hits: [['stab', { g: 'mon_syringe', len: 16, w: 1.6 }], ['throw', { g: 'candy', gs: 0.8, spin: 10 }], [['swing', { g: 'mon_syringe', gs: 1, r: 10 }], ['heart', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffd8e8', '#d84a5a', '#ffffff'], add: [['star', { n: 1, d: 0.04 }]] }, crit: [['swing', { g: 'mon_syringe', gs: 1.15, r: 12, flip: 1 }], ['heart', { n: 5 }]] });      // 주사기 지팡이로 콕, 사탕, 휘둘러 쪽
S('shoko', { c: ['#a0e8d8', '#2f6a7a', '#ffffff'], snd: 'blade', body: 'still', hit: 'slit',
  hits: [['nick', { a: -35, w: 1.6, r: 9 }], ['throw', { g: 'knife', gs: 0.7, spin: 0 }], [['cross', { len: 22, w: 1.4 }], ['ring', { d: 0.05 }]]],
  aw: { c: ['#c8fff0', '#2f6a7a', '#ffffff'], add: [['shard', { n: 2, d: 0.04 }]] }, crit: [['cross', { len: 26, w: 1.8 }], ['shard', { n: 4 }]] });      // 메스: 짧게 긋고, 던지고, 엇갈려 연다
S('mantis', { c: ['#e8f4a0', '#3f6a4a', '#ffffff'], snd: 'mind', body: 'lean', hit: [['star', { n: 2, c: ['#fff4b0', '#7a8a2a', '#fff'] }]],
  hits: [['palm', { g: 'palm', gs: 0.65, n: 2, r: 6 }], ['pulse', { n: 2, r: 5, w: 1.6 }], [['palm', { g: 'palm', gs: 0.75, n: 3, r: 8 }], ['star', { n: 3, d: 0.06 }]]],
  aw: { add: [['pulse', { n: 1, r: 4, d: 0.04 }]] }, crit: [['pulse', { n: 4, r: 10, w: 2 }], ['star', { n: 5 }]] });      // 손을 대어 재우기: 손바닥과 잠의 물결
S('tamayo', { c: ['#ffa0c0', '#6a2a5a', '#ffffff'], snd: 'wind', body: 'still', hit: [['petal', { n: 3, c: ['#ff9ab8', '#a82a4a', '#fff'] }]],
  hits: [['gust', { r: 7 }], ['throw', { g: 'potion', gs: 0.7, spin: 8, c: ['#e8d8f0', '#c8506a', '#fff'] }], [['swarm', { g: 'petal', n: 6, gs: 0.7 }], ['petal', { n: 4, d: 0.06 }]]],
  aw: { add: [['petal', { n: 2, d: 0.04 }]] }, crit: [['swarm', { g: 'petal', n: 8, gs: 0.8 }], 'smoke'] });      // 향이 바람으로 가고, 약병, 꽃잎 떼
S('seolhwa', { c: ['#8ad8a0', '#2f7a5a', '#ffffff'], snd: 'water', body: 'back', hit: [['bubble', { n: 3 }]],
  hits: [['throw', { g: 'potion', gs: 0.8, spin: 10, h: 8 }], ['orb', { r: 2.6, c: ['#c8a0ff', '#5a2a8a', '#fff'] }], [['blast', { r: 4.6 }], ['drop', { n: 5, c: '#8ad8a0', d: 0.04 }]]],
  aw: { add: [['bubble', { n: 2, d: 0.04, c: ['#c8a0ff', '#5a2a8a', '#fff'] }]] }, crit: [['bubble', { n: 5, gs: 0.8 }], ['drop', { n: 6, c: '#8ad8a0' }]] });      // 약병을 던져 깨뜨리고, 독 한 방울
S('byunggu', { c: ['#fffbe0', '#4a4e58', '#ffffff'], snd: 'holy', body: 'lean', hit: [['shard', { n: 3 }]],
  hits: [['beam', { w: 3 }], ['palm', { n: 2, c: ['#fffbe0', '#8a8a96', '#fff'] }], [['pillar', { h: 20, w: 6 }], ['shard', { n: 4, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#8a7a3a', '#fff8d0'], add: [['ring', { n: 1, d: 0.04 }]] }, crit: [['pillar', { h: 24, w: 7 }], ['shard', { n: 6 }]] });      // 손에 감긴 흰 빛: 곧게, 밀고, 기둥으로
S('galadriel', { c: ['#c8ecff', '#4a6aa8', '#ffffff'], snd: 'holy', body: 'float', hit: [['star', { n: 3, c: ['#ffffff', '#8ab0e0', '#fff'] }]],
  hits: [['throw', { g: 'star', gs: 0.8, tr: 1, spin: 4 }], ['water', { w: 3 }], [['pulse', { n: 3, r: 7 }], ['star', { n: 5, d: 0.05 }]]],
  aw: { c: ['#e0f8ff', '#4a6aa8', '#ffffff'], add: [['drop', { n: 2, d: 0.04 }]] }, crit: [['pulse', { n: 4, r: 10, w: 2.4 }], ['star', { n: 7 }]] });      // 별빛 하나, 물의 반지, 막타는 별빛이 번진다
S('dende', { c: ['#f8f0a0', '#3f8a3a', '#ffffff'], snd: 'holy', body: 'hop', hit: [['flash', { n: 2 }]],
  hits: [['orb', { r: 3.2 }], ['palm', { n: 2, c: ['#a8e08a', '#3f8a3a', '#fff'] }], [['blast', { r: 7 }], ['leaf', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff8c8', '#c8322c', '#ffffff'], add: [['star', { n: 1, d: 0.04 }]] }, crit: [['blast', { r: 8 }], ['flash', { n: 4 }]] });      // 두 손바닥의 노란 빛
S('josuke', { c: ['#ff9ad0', '#2a3a6a', '#ffffff'], snd: 'heavy', body: 'rapid', strike: 'Fist', hit: 'pow',
  hits: [['rush', { n: 5 }], ['fist', { gs: 1 }], [['rush', { n: 7 }], ['shard', { n: 4, c: ['#c8f0ff', '#4a6aa8', '#fff'], d: 0.04 }]]],
  aw: { add: [['shard', { n: 2, d: 0.03, c: ['#c8f0ff', '#4a6aa8', '#fff'] }]] }, crit: [['fist', { gs: 1.2 }], ['shard', { n: 6, c: ['#c8f0ff', '#4a6aa8', '#fff'] }]] });      // 등 뒤 분신의 주먹 연타, 막타에 조각이 튄다
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var HF = DS.HITFX; if (!HF || !HF.set) return;
var S = HF.set;

HF.glyph('mag_apple', ['a', 'M0-4C3-6 6-3 5 1C4 5 1 6 0 5C-1 6-4 5-5 1C-6-3-3-6 0-4Z', 'b:1.2', 'M0-4L1-7', '#5ac85a', 'M1-6C3-8 5-7 5-6C3-5 2-5 1-6Z']);
HF.glyph('mag_hat', ['a', 'M-6 3L6 3L6 4.6L-6 4.6Z', 'a', 'M-4 3L-4-5L4-5L4 3Z', 'b', 'M-4 1L4 1L4 2.4L-4 2.4Z']);
HF.glyph('mag_toad', ['a', 'M-6 2C-6-3-3-5 0-5C3-5 6-3 6 2C6 4 3 5 0 5C-3 5-6 4-6 2Z', '#ffe45c', 'M-5.6-4a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Z', '#ffe45c', 'M2.4-4a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Z', 'b:0.8', 'M-3 2L3 2']);


S('sejong', { c: ['#ffe08a', '#8a4a2a', '#ffffff'], snd: 'paper', body: 'still', hit: [['page', { n: 2 }], 'star'],
  hits: [['page', { n: 2 }], ['pulse', { n: 2, r: 9, w: 2.4 }], [['throw', { g: 'book', gs: 0.9, h: 8 }], ['page', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff0b0', '#c8322c', '#ffffff'], add: [['star', { n: 3 }]] }, crit: [['ring', { n: 2 }], ['star', { n: 5 }]] });      // 스물여덟 글자가 적힌 종이(글자는 그리지 않는다)와 책
S('zhugeliang', { c: ['#ffcf6a', '#c8402a', '#ffffff'], snd: 'wind', body: 'back', hit: ['feather', 'ember'],
  hits: [['gust', { r: 7 }], ['throw', { g: 'feather', gs: 1, h: 6 }], [['gust', { n: 2, r: 9 }], ['fire', { d: 0.05 }]]],
  aw: { c: ['#ffe08a', '#e8501a', '#ffffff'], add: [['ember', { n: 3 }]] }, crit: [['fire', { gs: 1.2 }], ['ember', { n: 6 }]] });      // 깃털 부채의 동남풍, 막타에 바람이 불을 싣는다
S('merlin', { c: ['#c88aff', '#4a2a98', '#ffffff'], snd: 'mind', body: 'still', hit: 'shard',
  hits: [['orb', { c: ['#7ab8ff', '#2a4ab8', '#ffffff'] }], ['orb', { c: ['#ff6a6a', '#a82a2a', '#ffffff'], h: -4 }], [['orb', { r: 4.6 }], ['blast', { r: 9, d: 0.06 }]]],
  aw: { c: ['#e0c0ff', '#2a2aa8', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['grip', { r: 10 }], 'ring'] });      // 푸른 구슬, 붉은 구슬, 둘을 합친 보랏빛
S('euljimundeok', { c: ['#8ad8ff', '#1f5a8a', '#ffffff'], snd: 'water', body: 'pull', hit: 'drop',
  hits: [['water', { w: 4 }], ['pulse', { n: 2, r: 7, c: ['#bfe8ff', '#1f5a8a', '#ffffff'] }], [['spike', { g: 'drop', n: 3 }], ['drop', { n: 6, d: 0.05 }]]],
  aw: { add: [['bubble', { n: 3 }]] }, crit: [['pillar', { h: 22, w: 8 }], ['bubble', { n: 5 }]] });      // 끌어들였다가 물을 터뜨린다
S('jeongyakyong', { c: ['#d8c09a', '#6a4a2a', '#ffffff'], snd: 'wood', body: 'lean', hit: 'chip',
  hits: [['throw', { g: 'rock', gs: 0.9, h: 8 }], ['chain', { g: 'ball', gs: 0.8 }], [['drop', { g: 'rock', gs: 1.1 }], ['crack', {}]]],
  aw: { c: ['#f0d8a8', '#4a3a2a', '#ffffff'], add: [['chip', { n: 3 }]] }, crit: [['drop', { g: 'rock', n: 2, gap: 6 }], 'chip'] });      // 도르래로 든 바위
S('newton', { c: ['#e84a3a', '#6a2a1a', '#ffffff'], snd: 'pop', body: 'still', hit: 'pow',
  hits: [['drop', { g: 'mag_apple', h: 22, gs: 0.9 }], ['throw', { g: 'mag_apple', gs: 0.9, h: 10 }], [['grip', { r: 10, c: ['#ffd27a', '#8a5a2a', '#ffffff'] }], ['drop', { g: 'mag_apple', gs: 1.1, d: 0.06 }]]],
  aw: { add: [['star', { n: 3 }]] }, crit: [['ring', { n: 3 }], ['star', { n: 4 }]] });      // 떨어지는 사과, 막타는 한가운데로 끌어당겼다가 큰 사과
S('yoda', { c: ['#b8f08a', '#3a7a2a', '#ffffff'], snd: 'mind', body: 'hop', hit: 'pow',
  hits: [['grip', { r: 8 }], ['palm', { n: 2 }], [['throw', { g: 'rock', gs: 0.9, h: 12 }], ['pulse', { n: 2, d: 0.05 }]]],
  aw: { add: [['cut', { a: -30, len: 22, w: 2, c: ['#8aff6a', '#2a8a2a', '#ffffff'], d: 0.04 }]] }, crit: [['palm', { n: 3, r: 10 }], 'ring'] });      // 포스로 잡고 밀고 던진다. 각성하면 풀빛 칼이 한 줄
S('jeonwoochi', { c: ['#fff2a0', '#c8322c', '#ffffff'], snd: 'paper', body: 'float', hit: 'smoke',
  hits: [['charm', {}], ['charm', { n: 3, gap: 5 }], [['blast', { r: 9 }], ['smoke', { n: 4 }]]],
  aw: { c: ['#ffffff', '#3a6ab8', '#fff2a0'], add: [['smoke', { n: 2 }]] }, crit: [['charm', { n: 4 }], ['smoke', { n: 6 }]] });      // 부적 비, 막타에 부적이 터진다
S('curie', { c: ['#a8ff8a', '#2a7a4a', '#ffffff'], snd: 'pop', body: 'back', hit: 'bubble',
  hits: [['throw', { g: 'potion', gs: 0.9, h: 10 }], ['orb', { r: 2.6, n: 2, gap: 4 }], [['blast', { r: 10 }], ['smoke', { c: '#a8ff8a', n: 4 }]]],
  aw: { c: ['#d0ffb0', '#1a6a5a', '#ffffff'], add: [['shard', { n: 3 }]] }, crit: [['pulse', { n: 3 }], ['shard', { n: 5 }]] });      // 빛나는 돌의 병과 푸른 빛
S('gandalf', { c: ['#e8e8f8', '#5a5a78', '#ffffff'], snd: 'holy', body: 'lean', hit: 'shard',
  hits: [['swing', { g: 'staff', gs: 1 }], ['beam', { w: 3 }], [['smash', { g: 'staff' }], ['ring', { n: 2, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#8a8ab8', '#fff8d0'], add: [['ring', { n: 1 }]] }, crit: [['pillar', { h: 24, w: 7 }], 'shard'] });      // 지팡이로 치고 흰빛을 쏘고 땅을 내리친다
S('byeol', { c: ['#9ae0ff', '#3e5ed4', '#ffffff'], snd: 'holy', body: 'float', hit: 'star',
  hits: [['throw', { g: 'star', gs: 0.9, h: 10 }], ['throw', { g: 'star', n: 2, gap: 5, h: 6 }], [['drop', { g: 'star', n: 2, gap: 7 }], ['star', { n: 5 }]]],
  aw: { c: ['#fff0a0', '#464de1', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['drop', { g: 'star', n: 3, gap: 5 }], 'ring'] });      // 별을 던지고, 막타에 별 둘이 떨어진다
S('youngu', { c: ['#8ac8ff', '#27447a', '#ffffff'], snd: 'water', body: 'still', hit: 'bubble',
  hits: [['throw', { g: 'fish', gs: 1, h: 12 }], ['wave', { g: 'drop', n: 4 }], [['pillar', { h: 20, w: 8 }], ['drop', { n: 6 }]]],
  aw: { add: [['bubble', { n: 3 }]] }, crit: [['swarm', { g: 'fish', n: 4 }], 'bubble'] });      // 좋은 생각이 나면 고래가 솟는다
S('toru', { c: ['#ffb03a', '#a8401a', '#ffffff'], snd: 'mind', body: 'still', hit: 'ember',
  hits: [['pulse', { n: 2, r: 7 }], ['beam', { w: 2.5 }], [['disc', { g: 'hoop', gs: 1 }], ['ember', { n: 5 }]]],
  aw: { c: ['#ffd27a', '#2f4fa8', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['spin', { r: 13 }], 'ember'] });      // 손가락으로 그린 불꽃 고리
S('reed', { c: ['#5a8ae8', '#1c3566', '#ffffff'], snd: 'rubber', strike: 'Fist', body: 'lean', hit: 'pow',
  hits: [['whip', { g: 'fist', gs: 0.8, amp: 4 }], ['whip', { g: 'palm', gs: 0.8, amp: -5 }], [['bind', { n: 3, w: 1.6 }], ['fist', { d: 0.05 }]]],
  aw: { c: ['#8ab0ff', '#1c3566', '#ffffff'], s: 1.1 }, crit: [['grip', { r: 10 }], 'pow'] });      // 늘어나는 팔: 주먹, 손바닥, 휘감기
S('magneto', { c: ['#c9d2e4', '#a8322c', '#ffffff'], snd: 'coin', body: 'float', hit: 'gear',
  hits: [['throw', { g: 'gear', gs: 0.9, spin: 1, h: 6 }], ['coin', { n: 3, gap: 4 }], [['grip', { r: 10, c: ['#e0b0ff', '#5a2a6a', '#ffffff'] }], ['spike', { g: 'shard', n: 3 }]]],
  aw: { c: ['#e8eef8', '#7a2a8a', '#ffffff'], add: [['gear', { n: 2 }]] }, crit: [['blast', { r: 10 }], 'gear'] });      // 쇠붙이를 띄워 던지고, 막타에 쇠 조각이 솟는다
S('sentry', { c: ['#ffe07a', '#c88a1a', '#ffffff'], snd: 'holy', strike: 'Fist', body: 'dash', hit: 'pow',
  hits: [['fist', { gs: 1 }], ['beam', { w: 3, c: ['#fff0b0', '#c88a1a', '#ffffff'] }], [['fist', { gs: 1.2, rch: 6 }], ['blast', { r: 10, d: 0.05 }]]],
  aw: { c: ['#fff6c0', '#e8a01a', '#ffffff'], add: [['shard', { n: 3 }]] }, crit: [['pillar', { h: 24 }], 'shard'] });      // 금빛 주먹
S('frieren', { c: ['#f4f8ff', '#6a7ab8', '#ffffff'], snd: 'laser', body: 'still', hit: ['shard', ['petal', { n: 2 }]],
  hits: [['beam', { w: 2.4 }], ['beam', { n: 2, gap: 5, w: 2 }], [['beam', { w: 5 }], ['ring', { d: 0.06 }]]],
  aw: { c: ['#ffffff', '#c8a03a', '#fff8d0'], add: [['petal', { n: 3 }]] }, crit: [['beam', { w: 6, n: 3, gap: 4 }], 'shard'] });      // 이제는 누구나 쓰는 졸트라크, 꽃밭의 꽃잎 하나
S('law', { c: ['#8ad8ff', '#2a5a9a', '#ffffff'], snd: 'blade', body: 'low', hit: 'cube',
  hits: [['cut', { a: -10, len: 28, w: 1.6 }], ['cross', { len: 22, w: 1.4 }], [['pulse', { n: 1, r: 12 }], ['cube', { n: 5 }]]],
  aw: { c: ['#bfe8ff', '#c8a01a', '#ffffff'], add: [['cube', { n: 2 }]] }, crit: [['spin', { r: 13, w: 1.6 }], ['cube', { n: 6 }]] });      // 푸른 막 안에서 썰고, 네모 조각으로 뒤섞는다
S('shoto', { c: ['#ff8a5a', '#2f4fa8', '#ffffff'], snd: 'fire', body: 'still', hit: ['frost', 'ember'],
  hits: [['fire', {}], ['ice', { c: ['#bdeeff', '#2f4fa8', '#ffffff'] }], [['spike', { g: 'shard', n: 3, c: ['#bdeeff', '#2f4fa8', '#ffffff'] }], ['fire', { d: 0.05 }]]],
  aw: { add: [['flame', { n: 2 }]] }, crit: [['wave', { g: 'shard', n: 5, c: ['#bdeeff', '#2f4fa8', '#ffffff'] }], 'flame'] });      // 왼손은 불, 오른손은 얼음, 막타는 얼음 위에 불
S('megumi', { c: ['#6a7aaa', '#14141f', '#c8d8ff'], snd: 'dark', body: 'low', hit: 'smoke',
  hits: [['bite', { r: 8 }], ['swarm', { g: 'bird', n: 3 }], [['bite', { r: 10 }], ['smoke', { n: 5 }]]],
  aw: { c: ['#8a9aca', '#0a0a14', '#ffffff'], add: [['smoke', { n: 2 }]] }, crit: [['grip', { r: 10 }], 'smoke'] });      // 그림자 개가 물고, 새가 쪼고, 다시 문다
S('jogo', { c: ['#ff7a2a', '#3a2a2a', '#ffd04a'], snd: 'boom', body: 'lean', hit: 'ember',
  hits: [['blast', { r: 8 }], ['fire', { gs: 1 }], [['spike', { g: 'flame', n: 3 }], ['ember', { n: 6 }]]],
  aw: { c: ['#ffa04a', '#2a1a1a', '#ffe07a'], add: [['crack', {}]] }, crit: [['pillar', { h: 24, w: 9 }], ['flame', { n: 5 }]] });      // 머리의 화산: 터지고, 던지고, 땅에서 불이 솟는다
S('rukia', { c: ['#e8f8ff', '#5a8ac8', '#ffffff'], snd: 'ice', body: 'low', hit: 'snow',
  hits: [['slash', { a: -20, w: 2 }], ['nick', { a: 20 }], [['pulse', { n: 1, r: 10 }], ['pillar', { h: 20, w: 7 }]]],
  aw: { c: ['#ffffff', '#7a9ae8', '#e8f8ff'], add: [['snow', { n: 3 }]] }, crit: [['spike', { g: 'shard', n: 4 }], 'snow'] });      // 흰 칼로 베고, 막타는 둥근 달을 그려 얼린다
S('jongin', { c: ['#ff8a3a', '#c8322c', '#ffffff'], snd: 'fire', body: 'back', hit: 'flame',
  hits: [['spear', {}], ['fire', { gs: 0.9 }], [['spear', { gs: 1.1 }], ['blast', { r: 9, d: 0.05 }]]],
  aw: { c: ['#ffb05a', '#a8221a', '#fff0b0'], add: [['ember', { n: 3 }]] }, crit: [['pillar', { h: 22 }], 'ember'] });      // 불로 빚은 창
S('rai', { c: ['#ff4a5a', '#5a0a1a', '#ffffff'], snd: 'dark', body: 'still', hit: 'slit',
  hits: [['whip', { amp: 6, w: 2 }], ['claw', { n: 3, w: 1.6 }], [['grip', { r: 10 }], ['spike', { g: 'thorn', n: 3 }]]],
  aw: { c: ['#ff6a7a', '#3a0010', '#ffe0e8'], add: [['slit', {}]] }, crit: [['pulse', { n: 3 }], 'slit'] });      // 붉은 기운의 채찍과 손톱, 막타는 땅에서 붉은 가시
S('gangrim', { c: ['#ff5a4a', '#22222c', '#ffffff'], snd: 'whip', body: 'lean', hit: 'slit',
  hits: [['bind', { n: 2, w: 1.4 }], ['cut', { a: -40, len: 26 }], [['bind', { n: 4, w: 1.2 }], ['cut', { a: 30, d: 0.05 }]]],
  aw: { add: [['ring', { n: 1, c: ['#ff8a7a', '#22222c', '#ffffff'] }]] }, crit: [['cross', {}], 'ring'] });      // 저승 차사의 붉은 밧줄과 칼
S('harry', { c: ['#ff6a5a', '#7a1c20', '#ffffff'], snd: 'zap', body: 'back', hit: 'spark',
  hits: [['zap', { w: 1.6 }], ['beam', { w: 2 }], [['zap', { n: 2 }], ['star', { n: 3 }]]],
  aw: { c: ['#d8f6ff', '#5a7ab8', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['beam', { w: 4, c: ['#d8f6ff', '#5a7ab8', '#ffffff'] }], 'ring'] });      // 지팡이 끝의 붉은 빛, 각성하면 은빛
S('hermione', { c: ['#c8a8ff', '#5a3a8a', '#ffffff'], snd: 'paper', body: 'back', hit: 'feather',
  hits: [['throw', { g: 'feather', gs: 0.9, h: 14 }], ['zap', { w: 1.2 }], [['drop', { g: 'rock', gs: 0.8, h: 22 }], ['chip', { n: 4 }]]],
  aw: { c: ['#e0c8ff', '#8a2a2a', '#ffffff'], add: [['page', { n: 2 }]] }, crit: [['bind', { n: 3 }], 'star'] });      // 깃털을 띄우고, 막타에 띄운 돌을 떨어뜨린다. 치명타는 몸을 굳히는 주문
S('dumbledore', { c: ['#ffb03a', '#c8322c', '#ffffff'], snd: 'fire', body: 'still', hit: 'ember',
  hits: [['throw', { g: 'bird', gs: 1, h: 10 }], ['fire', {}], [['swarm', { g: 'bird', n: 2 }], ['flame', { n: 4 }]]],
  aw: { c: ['#ffd06a', '#7a5ad8', '#ffffff'], add: [['feather', { n: 2 }]] }, crit: [['ring', { n: 2 }], ['feather', { n: 4 }]] });      // 불새와 불


S('wanda', { c: ['#ff4a6a', '#7a1a2a', '#ffffff'], snd: 'mind', body: 'float', hit: 'shard',
  hits: [['thread', { n: 3, fan: 12 }], ['grip', { r: 9 }], [['blast', { r: 10 }], ['chip', { n: 4 }]]],
  aw: { c: ['#ff2a4a', '#4a0a1a', '#ffd0d8'], add: [['chip', { n: 2 }]] }, crit: [['drop', { g: 'rock', n: 2, gap: 6 }], 'chip'] });      // 붉은 실, 조이기, 떠오른 돌이 터진다
S('jeangrey', { c: ['#ff8ad0', '#7a2a5a', '#ffffff'], snd: 'mind', body: 'float', hit: 'ring',
  hits: [['grip', { r: 8 }], ['throw', { g: 'rock', gs: 0.9, h: 14 }], [['fire', { c: ['#ff9a3a', '#c8401a', '#ffe45c'] }], ['feather', { n: 3, c: ['#ffb03a', '#c8401a', '#fff'] }]]],
  aw: { c: ['#ffb03a', '#c8401a', '#ffe45c'], add: [['feather', { n: 2, c: ['#ffb03a', '#c8401a', '#fff'] }]] }, crit: [['grip', { r: 11 }], ['flame', { n: 4 }]] });      // 마음의 힘으로 쥐고 던진다. 막타는 불새의 불
S('endeavor', { c: ['#ff6a1a', '#a8321a', '#ffd04a'], snd: 'fire', strike: 'Fist', body: 'dash', hit: 'flame',
  hits: [['fist', { gs: 1 }], ['fire', { gs: 1 }], [['dash', { n: 2, w: 3 }], ['flame', { n: 5 }]]],
  aw: { c: ['#fff0d0', '#c8501a', '#ffb03a'], add: [['ember', { n: 3 }]] }, crit: [['pillar', { h: 24, w: 9 }], 'ember'] });      // 불주먹, 불덩이, 막타는 몸째 불줄
S('zatanna', { c: ['#c8a0ff', '#4a2a7a', '#ffffff'], snd: 'paper', body: 'still', hit: 'card',
  hits: [['card', { n: 2, gap: 4 }], ['bind', { n: 2, w: 1.4, c: ['#c8a05a', '#5a3a1a', '#ffffff'] }], [['throw', { g: 'mag_hat', gs: 1, h: 10, c: ['#22222c', '#c8322c', '#ffffff'] }], ['feather', { n: 3, c: ['#ffffff', '#8a8aa0', '#ffffff'] }]]],
  aw: { c: ['#e0c8ff', '#9a5ae8', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['card', { n: 4, gap: 3 }], 'star'] });      // 카드, 밧줄, 막타는 모자에서 비둘기 깃털
S('saruman', { c: ['#b89aff', '#3a2a6a', '#ffffff'], snd: 'mind', body: 'still', hit: 'ring',
  hits: [['pulse', { n: 3, r: 7 }], ['zap', { w: 1.4 }], [['swing', { g: 'staff', gs: 1, c: ['#5a5a68', '#22222c', '#ffffff'] }], ['blast', { r: 9, d: 0.05, c: ['#ff7a3a', '#a8221a', '#ffe07a'] }]]],
  aw: { c: ['#e0d0ff', '#7a5ad8', '#ffffff'], add: [['flame', { n: 2 }]] }, crit: [['pulse', { n: 3, r: 10 }], ['flame', { n: 4 }]] });      // 목소리의 물결, 번개, 막타는 쇠 지팡이와 땅 밑의 불
S('mcgonagall', { c: ['#c8c8d4', '#3a3a48', '#ffffff'], snd: 'heavy', body: 'lean', hit: 'chip',
  hits: [['swing', { g: 'sword', gs: 0.9 }], ['bash', { g: 'shield', gs: 0.9 }], [['smash', { g: 'mace', gs: 1 }], ['chip', { n: 5 }]]],
  aw: { c: ['#e0e0e8', '#a8282c', '#ffffff'], add: [['chip', { n: 2 }]] }, crit: [['smash', { g: 'mace', gs: 1.2 }], 'crack'] });      // 돌 기사의 칼, 방패, 철퇴
S('denken', { c: ['#9ad0e8', '#2a5a6a', '#ffffff'], snd: 'wind', body: 'lean', hit: 'leaf',
  hits: [['gust', { n: 2, r: 7 }], ['fist', { gs: 0.9, c: ['#e4ccb4', '#8a6a4a', '#ffffff'] }], [['spin', { r: 12, w: 2 }], ['leaf', { n: 4 }]]],
  aw: { add: [['fist', { gs: 0.8, c: ['#e4ccb4', '#8a6a4a', '#ffffff'], d: 0.06 }]] }, crit: [['spin', { r: 14, n: 3 }], 'pow'] });      // 돌개바람, 마력이 없으면 주먹, 막타는 회오리
S('mera', { c: ['#4ac8e8', '#145a66', '#ffffff'], snd: 'water', body: 'float', hit: 'drop',
  hits: [['throw', { g: 'shard', gs: 1, h: 8 }], ['water', { w: 4 }], [['spike', { g: 'shard', n: 3 }], ['drop', { n: 6 }]]],
  aw: { c: ['#8ae0ff', '#0a4a5a', '#ffffff'], add: [['drop', { n: 3 }]] }, crit: [['pillar', { h: 22, w: 8 }], 'drop'] });      // 모서리 진 굳은 물
S('yamamoto', { c: ['#ff6a1a', '#3a1a1a', '#ffd04a'], snd: 'fire', body: 'still', hit: 'flame',
  hits: [['slash', { a: -30, w: 4 }], ['rise', { r: 12, w: 4 }], [['spin', { r: 12, w: 3 }], ['flame', { n: 6 }]]],
  aw: { c: ['#3a2a2a', '#ff6a1a', '#ffd04a'], add: [['crack', {}]] }, crit: [['pillar', { h: 24, w: 9 }], 'ember'] });      // 불붙은 칼, 막타는 둘레를 감는 불. 각성하면 칼이 검게 그을린다
S('jiraiya', { c: ['#c8702a', '#5a2a1a', '#ffffff'], snd: 'boom', body: 'lean', hit: 'smoke',
  hits: [['throw', { g: 'mag_toad', gs: 1, h: 14 }], ['spike', { g: 'thorn', n: 3, c: ['#f4f4f8', '#8a8aa0', '#ffffff'] }], [['orb', { r: 5, c: ['#7ac8ff', '#2a6ad8', '#ffffff'] }], ['blast', { r: 9, d: 0.05, c: ['#bfe8ff', '#2a6ad8', '#ffffff'] }]]],
  aw: { add: [['ring', { n: 1, c: ['#ffb03a', '#c8702a', '#ffffff'] }]] }, crit: [['drop', { g: 'mag_toad', gs: 1.2, h: 30 }], 'smoke'] });      // 두꺼비, 흰 머리카락 바늘, 막타는 푸른 소용돌이 공
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var HF = DS.HITFX; if (!HF || !HF.set) return;
var S = HF.set, G = HF.glyph;

G('sha_fan', ['a', 'M0 0L-5.4-4.6Q0-7.4 5.4-4.6Z', 'b:0.6', 'M0 0L-3-6M0 0L0-6.6M0 0L3-6', 'c', 'M-1 0L1 0L1 1.6L-1 1.6Z']);
G('sha_scale', ['b:1.1', 'M0 5L0-5M-5-3.4L5-3.4M-5-3.4L-6.4 0M-5-3.4L-3.6 0M5-3.4L3.6 0M5-3.4L6.4 0', 'a', 'M-6.6 0L-3.4 0Q-5 1.8-6.6 0ZM3.4 0L6.6 0Q5 1.8 3.4 0Z', 'c', 'M-1.2-6.4L1.2-6.4L1.2-4.8L-1.2-4.8Z']);
G('sha_apple', ['a', 'M0-2.4Q3.6-4 4-0.4Q4.2 3.4 0 4Q-4.2 3.4-4-0.4Q-3.6-4 0-2.4Z', 'b:0.8', 'M0-2.4L0.6-4.6', 'c', 'M1-4.4Q3-5.6 3.4-4Q2-3.4 1-4.4Z']);


S('dracula', { c: ['#ff5a6e', '#4a0f1c', '#ffe0e6'], snd: 'dark', body: 'float', hit: [['bat', { n: 3 }]],
  hits: [['swarm', { g: 'bat', n: 4 }], ['bite', { r: 6, n: 4 }], [['swarm', { g: 'bat', n: 6, amp: 10 }], ['bite', { r: 7, d: 0.08 }]]],
  aw: { c: ['#ff8a9a', '#2a0610', '#ffffff'], add: [['bat', { n: 2 }]] }, crit: [['bite', { r: 8.5, n: 6 }], ['bat', { n: 5 }]] });

S('faust', { c: ['#f2d25c', '#8a5a1a', '#fff6cc'], snd: 'chain', body: 'pull', hit: 'spark',
  hits: [['chain', { g: 'ball', gs: 0.7 }], ['bind', { n: 3, w: 1 }], [['chain', { g: 'hook', gs: 0.9 }], ['ring', { d: 0.06 }]]],
  aw: { c: ['#ff5a4a', '#8a1410', '#ffe0d0'], add: [['flash', { n: 2 }]] }, crit: [['bind', { n: 5, w: 1.2 }], 'pow'] });

S('nostradamus', { c: ['#b89af0', '#1e1430', '#efe6ff'], snd: 'blade', body: 'still', hit: [['shard', { n: 3 }]],
  hits: [['nick', { a: -14, w: 2.4 }], ['beam', { w: 2.4, c: ['#c8a8ff', '#3a1f6a', '#fff'] }], [['grip', { r: 10, n: 4, c: ['#3a3048', '#0e0a16', '#b89af0'] }], ['shard', { n: 4, d: 0.08 }]]],
  aw: { c: ['#d8c8ff', '#2a1a48', '#ffffff'], add: [['cube', { n: 3 }]] }, crit: [['grip', { r: 12, n: 6 }], ['cube', { n: 5 }]] });

S('darthvader', { c: ['#ff4040', '#4a0606', '#ffe8e8'], snd: 'mind', body: 'still', hit: 'slit',
  hits: [['grip', { r: 8, n: 3 }], ['slash', { a: -30, w: 2.6, glow: 1 }], [['slash', { a: 20, w: 3, glow: 1, flip: 1 }], ['grip', { r: 9, d: 0.06 }]]],
  aw: { c: ['#ff6a5a', '#2a0404', '#ffffff'], add: [['ring', { n: 2 }]] }, crit: [['cross', { glow: 1, len: 28 }], ['grip', { r: 11, n: 5 }]] });

S('frankenstein', { c: ['#9a8ab8', '#2a2038', '#e0d8f0'], snd: 'dark', body: 'back', hit: [['smoke', { n: 3 }]],
  hits: [['swarm', { g: 'eye', n: 3, gs: 0.9 }], ['throw', { g: 'eye', gs: 1, h: 6, spin: 0 }], [['whip', { g: 'fang', amp: 10, w: 3 }], ['smoke', { n: 4, d: 0.08 }]]],
  aw: { c: ['#b8a8e0', '#1a1428', '#ffffff'], add: [['skull', { n: 1 }]] }, crit: [['swarm', { g: 'bug', n: 6, gs: 1 }], ['skull', { n: 2 }]] });

S('wednesday', { c: ['#e8e8e4', '#22222c', '#ffffff'], snd: 'pop', body: 'still', hit: [['ink', { n: 3 }]],
  hits: [['hand', { gs: 0.9, spin: 0 }], ['knife', { c: ['#c9d2e4', '#3a3a48', '#fff'] }], [['bind', { n: 3, w: 1, c: ['#e8e8e4', '#22222c', '#fff'] }], ['bubble', { n: 3, c: ['#9a5ad8', '#3a1a5a', '#fff'] }]]],
  aw: { c: ['#ffffff', '#14141f', '#e8e8e4'], add: [['ink', { n: 2 }]] }, crit: [['hand', { gs: 1.2 }], ['bubble', { n: 5, c: ['#9a5ad8', '#3a1a5a', '#fff'] }]] });

S('gumiho', { c: ['#ffb0d8', '#a83a7a', '#fff4fa'], snd: 'fire', body: 'float', hit: [['ember', { n: 3, c: ['#ff9ad0', '#a83a7a', '#fff'] }]],
  hits: [['orb', { r: 3.4, h: 6 }], ['claw', { n: 3, a: -10 }], [['fire', { gs: 1, c: ['#a8e0ff', '#3a5ad8', '#fff'] }], ['ember', { n: 4, d: 0.08 }]]],
  aw: { c: ['#ffffff', '#c83a8a', '#ffe8f4'], add: [['orb', { r: 2.4, n: 2, d: 0.05 }]] }, crit: [['claw', { n: 5, r: 12 }], ['heart', { n: 2 }]] });

S('medusa', { c: ['#ff8ad0', '#c8306a', '#ffffff'], snd: 'holy', body: 'still', hit: [['heart', { n: 3 }]],
  hits: [['beam', { w: 3, c: ['#ff9ad8', '#c8306a', '#fff'] }], ['kick', { r: 11, c: ['#ffd0e8', '#a8204a', '#fff'] }], [['throw', { g: 'heart', gs: 1.1 }], ['chip', { n: 5, c: ['#b8b0a8', '#5a5048', '#fff'] }]]],
  aw: { c: ['#ffb0e0', '#e0207a', '#ffffff'], add: [['heart', { n: 2 }]] }, crit: [['throw', { g: 'heart', gs: 1.2 }], ['crack', {}]] });

S('jekyll', { c: ['#ff5a6a', '#3a0812', '#ffe4e8'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['claw', { n: 2, r: 11, w: 2.2, a: -20 }], ['cross', { len: 26, w: 2.2 }], [['wide', { r: 13, w: 3.6 }], ['flame', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ff8a8a', '#2a040a', '#ffffff'], add: [['cut', { a: 30, len: 28, w: 1.6, d: 0.05 }]] }, crit: [['claw', { n: 4, r: 13 }], ['fire', { gs: 1.1, d: 0.06 }]] });

S('phantom', { c: ['#e03a5a', '#2a0410', '#ffc8d4'], snd: 'whip', body: 'still', hit: [['spark', { n: 3 }]],
  hits: [['whip', { g: 'thorn', amp: 10, w: 2.2 }], ['whip', { g: 'thorn', amp: -10, w: 2.2, y: -2 }], [['spike', { n: 3, g: 'thorn' }], ['claw', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ff5a7a', '#14020a', '#ffffff'], add: [['whip', { g: 'thorn', amp: 6, w: 1.4, d: 0.05 }]] }, crit: [['spike', { n: 5, g: 'thorn', gs: 1.1 }], 'ring'] });

S('muyeong', { c: ['#c87af0', '#2a1640', '#ffe0f8'], snd: 'blade', body: 'dash', hit: [['smoke', { n: 2, c: ['#5a3a7a', '#221534', '#fff'] }]],
  hits: [['throw', { g: 'kunai', n: 2, gap: 4, h: 2 }], ['dash', { n: 1, w: 2 }], [['throw', { g: 'kunai', n: 3, gap: 4 }], ['smoke', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ee6aad', '#221534', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['dash', { n: 3 }], ['smoke', { n: 6 }]] });

S('narutto', { c: ['#7a7a8a', '#0e0e16', '#ff4a4a'], snd: 'wind', body: 'still', hit: [['feather', { n: 3, c: ['#3a3a48', '#0e0e16', '#fff'] }]],
  hits: [['swarm', { g: 'bird', n: 4, c: ['#7a7a8a', '#0e0e16', '#ff4a4a'] }], ['fire', { c: ['#3a2a3a', '#0e0a10', '#ff5a5a'] }], [['shuriken', { n: 2, gap: 4 }], ['feather', { n: 4, d: 0.06 }]]],
  aw: { c: ['#4a4a58', '#0e0e16', '#ffd0d0'], add: [['flame', { n: 2, c: ['#2a1a2a', '#0e0a10', '#ff5a5a'] }]] }, crit: [['fire', { gs: 1.2, c: ['#2a1a2a', '#0e0a10', '#ff5a5a'] }], ['feather', { n: 4, c: ['#3a3a48', '#0e0e16', '#fff'] }]] });

S('tanosu', { c: ['#f2c84a', '#5a3a8a', '#fff6cc'], snd: 'heavy', strike: 'Fist', body: 'lean', hit: 'pow',
  hits: [['fist', { gs: 1, c: ['#f2c84a', '#8a6a1a', '#fff'] }], ['palm', { n: 2, c: ['#b88af0', '#3a2a5a', '#fff'] }], [['smash', { g: 'fist', gs: 1.1, c: ['#f2c84a', '#8a6a1a', '#fff'] }], ['crack', { d: 0.06 }]]],
  aw: { c: ['#ffe08a', '#7a4fa8', '#ffffff'], add: [['star', { n: 3 }]] }, crit: [['smash', { g: 'fist', gs: 1.2 }], ['blast', { r: 10, d: 0.05 }]] });

S('beida', { c: ['#5ae07a', '#0e4a1e', '#e8ffe8'], snd: 'zap', body: 'still', hit: [['flash', { n: 2, c: ['#7af09a', '#0e4a1e', '#fff'] }]],
  hits: [['beam', { w: 2.2 }], ['orb', { r: 3, h: -8, c: ['#5ae07a', '#0e4a1e', '#fff'] }], [['beam', { w: 3.6, n: 2, gap: 4 }], ['skull', { n: 1, d: 0.06, c: ['#7af09a', '#0e4a1e', '#fff'] }]]],
  aw: { c: ['#8aff9a', '#0a3a14', '#ffffff'], add: [['smoke', { n: 2, c: ['#3f8a4a', '#0e2a14', '#fff'] }]] }, crit: [['zap', { w: 2.6, jit: 6, c: ['#7af09a', '#0e4a1e', '#fff'] }], ['skull', { n: 2 }]] });

S('doom', { c: ['#7af09a', '#1f4a2a', '#f0fff4'], snd: 'boom', body: 'still', hit: [['shard', { n: 3, c: ['#7af09a', '#1f4a2a', '#fff'] }]],
  hits: [['blast', { r: 8, n: 2 }], ['fist', { c: ['#c9d2e4', '#3a3a48', '#fff'] }], [['zap', { w: 2, jit: 4, n: 2 }], ['ring', { d: 0.06 }]]],
  aw: { c: ['#a8ffb8', '#0e2a14', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['pillar', { h: 24, w: 7 }], ['shard', { n: 5 }]] });

S('mystique', { c: ['#4a7ae8', '#14245a', '#f2c84a'], snd: 'wind', strike: 'Fist', body: 'hop', hit: 'pow',
  hits: [['kick', { r: 11 }], ['jab', {}], [['front', { gs: 1 }], ['cube', { n: 4, d: 0.05, c: ['#4a7ae8', '#14245a', '#fff'] }]]],
  aw: { c: ['#6a9aff', '#0e1a48', '#ffd84a'], add: [['cube', { n: 2 }]] }, crit: [['kick', { r: 13 }], ['ring', { n: 2 }]] });

S('ghost', { c: ['#d8e0f0', '#4a4a5a', '#ffffff'], snd: 'wind', body: 'dash', hit: [['smoke', { n: 3, c: ['#d8e0f0', '#4a4a5a', '#fff'] }]],
  hits: [['dash', { n: 2, w: 2.4 }], ['glitch', { n: 3, len: 18 }], [['dash', { n: 3, w: 3 }], ['jab', { d: 0.06, c: ['#5a5a66', '#22222c', '#fff'] }]]],
  aw: { c: ['#f4f8ff', '#3a3a48', '#c9d2e4'], add: [['shard', { n: 2 }]] }, crit: [['dash', { n: 4, over: 10 }], ['ring', {}]] });

S('light', { c: ['#3a3a48', '#14141f', '#f4f0e8'], snd: 'paper', body: 'still', hit: [['page', { n: 2, c: ['#f4f0e8', '#3a3a48', '#fff'] }]],
  hits: [['page', { n: 2, c: ['#e8e4dc', '#14141f', '#ff4a4a'] }], ['cut', { a: -6, len: 22, w: 1.2, c: ['#f4f0e8', '#3a3a48', '#fff'] }], [['page', { n: 4, c: ['#e8e4dc', '#14141f', '#ff4a4a'] }], ['cut', { a: 60, len: 20, w: 1.6, d: 0.08, c: ['#ff4a4a', '#6a0a0a', '#fff'] }]]],
  aw: { c: ['#4a4a58', '#0e0e16', '#ff6a6a'], add: [['page', { n: 1, d: 0.05 }]] }, crit: [['page', { n: 6 }], ['skull', { n: 1, c: ['#e8e4dc', '#3a3a48', '#fff'] }]] });

S('dio', { c: ['#f2d25c', '#3f8a4a', '#fffbe0'], snd: 'coin', strike: 'Fist', body: 'rapid', hit: [['star', { n: 2 }]],
  hits: [['knife', { n: 2, gap: 4, c: ['#f2e8b0', '#8a7a2a', '#fff'] }], ['rush', { n: 5, c: ['#f2d25c', '#8a6a1a', '#fff'] }], [['knife', { n: 4, gap: 3, c: ['#f2e8b0', '#8a7a2a', '#fff'] }], ['star', { n: 3, d: 0.06 }]]],
  aw: { c: ['#fff08a', '#2f7a3a', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['rush', { n: 7 }], ['pow', {}]] });

S('madara', { c: ['#ff8a3a', '#5a1c1c', '#ffe8c8'], snd: 'fire', body: 'lean', hit: [['ember', { n: 3 }]],
  hits: [['fire', { gs: 1 }], ['swing', { g: 'pan', gs: 0.9, c: ['#c84a3a', '#3a1a1a', '#fff'] }], [['smash', { g: 'rock', gs: 1, h: 14, c: ['#8a6a5a', '#3a2a24', '#ff8a3a'] }], ['chip', { n: 4, d: 0.08 }]]],
  aw: { c: ['#ffb05a', '#3a0e0e', '#ffffff'], add: [['flame', { n: 2 }]] }, crit: [['smash', { g: 'rock', gs: 1.2, h: 16, c: ['#8a6a5a', '#3a2a24', '#ff8a3a'] }], ['crack', {}]] });

S('makima', { c: ['#ff6a6a', '#5a1a1a', '#ffeedd'], snd: 'gun', body: 'still', hit: [['ring', { n: 1 }]],
  hits: [['bullet', { muz: 2, len: 8, w: 1.2 }], ['grip', { r: 7, n: 2, c: ['#e8d0c0', '#5a1a1a', '#fff'] }], [['bullet', { n: 2, muz: 3 }], ['pulse', { n: 2, r: 6, d: 0.06 }]]],
  aw: { c: ['#ff8a7a', '#3a0a0a', '#ffffff'], add: [['pulse', { n: 1, r: 5 }]] }, crit: [['bullet', { n: 3, muz: 3 }], ['ring', { n: 2 }]] });

S('mahito', { c: ['#8ab8c8', '#2a3a48', '#e8f4f8'], snd: 'mind', strike: 'Fist', body: 'low', hit: [['cube', { n: 3, c: ['#8ab8c8', '#2a3a48', '#fff'] }]],
  hits: [['palm', { n: 2, r: 8 }], ['whip', { g: 'hand', amp: 6, w: 2.6 }], [['spike', { n: 3, g: 'thorn', c: ['#a8c8d8', '#2a3a48', '#fff'] }], ['palm', { d: 0.05 }]]],
  aw: { c: ['#a8e0f0', '#1a2a38', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['palm', { n: 3, r: 11 }], ['bone', { n: 3 }]] });

S('hisoka', { c: ['#ff7aa8', '#8a2a5a', '#fff0f6'], snd: 'paper', body: 'float', hit: [['card', { n: 2 }]],
  hits: [['card', { spin: 1 }], ['whip', { g: 'heart', amp: -8, w: 1.6, c: ['#ff9ac8', '#c83a80', '#fff'] }], [['card', { n: 3, gap: 4 }], ['card', { n: 3, d: 0.06, c: ['#f4f0e8', '#c83a80', '#fff'] }]]],
  aw: { c: ['#ffa8c8', '#c84a9a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['card', { n: 4, gap: 3 }], ['heart', { n: 3 }]] });

S('sooyoung', { c: ['#4a4a5a', '#14141f', '#f4f0e8'], snd: 'fire', body: 'dash', hit: [['flame', { n: 3, c: ['#3a3a48', '#14141f', '#c9d2e4'] }]],
  hits: [['stab', { g: 'knife', len: 18, c: ['#c9d2e4', '#22222c', '#fff'] }], ['fire', { c: ['#2a2a34', '#0e0e16', '#c9d2e4'] }], [['flurry', { n: 3, len: 16, c: ['#c9d2e4', '#22222c', '#fff'] }], ['stab', { g: 'knife', d: 0.06, y: 4 }]]],
  aw: { c: ['#5a5a6a', '#0e0e16', '#ffffff'], add: [['ember', { n: 2, c: ['#3a3a48', '#0e0e16', '#fff'] }]] }, crit: [['flurry', { n: 5 }], ['flame', { n: 5, c: ['#3a3a48', '#14141f', '#c9d2e4'] }]] });

S('frank', { c: ['#a86ae8', '#2a1448', '#f2e4ff'], snd: 'dark', body: 'lean', hit: [['shard', { n: 3, c: ['#a86ae8', '#2a1448', '#fff'] }]],
  hits: [['spear', { gs: 1 }], ['rise', { r: 12, w: 3.6 }], [['spike', { n: 3, g: 'spear', gs: 0.9 }], ['shard', { n: 4, d: 0.06 }]]],
  aw: { c: ['#c88aff', '#1a0a30', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['spike', { n: 5, g: 'spear', gs: 1.1 }], ['ring', {}]] });

S('agwi', { c: ['#e8c64a', '#3a3a48', '#fff8e0'], snd: 'paper', body: 'still', hit: [['card', { n: 2, c: ['#d8342c', '#3a3a48', '#fff'] }]],
  hits: [['throw', { g: 'tile', gs: 0.9, h: 2, spin: 0 }], ['cut', { a: 70, len: 18, w: 3, c: ['#c9c2b4', '#3a3a48', '#fff'] }], [['throw', { g: 'tile', n: 3, gap: 4 }], ['card', { n: 3, d: 0.06, c: ['#d8342c', '#3a3a48', '#fff'] }]]],
  aw: { c: ['#ffe08a', '#22222c', '#ffffff'], add: [['coin', { n: 2 }]] }, crit: [['throw', { g: 'tile', gs: 1.2 }], ['card', { n: 5, c: ['#d8342c', '#3a3a48', '#fff'] }]] });

S('joker', { c: ['#9ad85a', '#5a2a8a', '#f8ffe8'], snd: 'pop', body: 'hop', hit: [['smoke', { n: 3, c: ['#9ad85a', '#3a5a1a', '#fff'] }]],
  hits: [['gust', { r: 8, n: 2, c: ['#9ad85a', '#3a5a1a', '#fff'] }], ['bomb', { gs: 0.9, c: ['#7a4fa8', '#3a2a5a', '#fff'] }], [['blast', { r: 10, c: ['#9ad85a', '#7a4fa8', '#fff'] }], ['star', { n: 3, d: 0.06 }]]],
  aw: { c: ['#c8ff7a', '#3a1a5a', '#ffffff'], add: [['pow', { n: 1 }]] }, crit: [['blast', { r: 12 }], ['petal', { n: 4, c: ['#ff9db8', '#7a4fa8', '#fff'] }]] });

S('snape', { c: ['#d8f0e0', '#16161e', '#ffffff'], snd: 'blade', body: 'still', hit: 'slit',
  hits: [['cut', { a: -40, len: 24, w: 1.6 }], ['cross', { len: 22, w: 1.4 }], [['throw', { g: 'potion', gs: 1, c: ['#7ac45a', '#2a4a1a', '#fff'] }], ['bubble', { n: 4, d: 0.06, c: ['#7ac45a', '#2a4a1a', '#fff'] }]]],
  aw: { c: ['#e8fff0', '#0e0e16', '#c9d2e4'], add: [['cut', { a: 35, len: 22, w: 1.2, d: 0.05 }]] }, crit: [['cross', { len: 28, w: 2 }], ['bubble', { n: 5, c: ['#7ac45a', '#2a4a1a', '#fff'] }]] });

S('sauron', { c: ['#ff9a3a', '#3a1a14', '#fff0c8'], snd: 'fire', body: 'lean', hit: [['ember', { n: 3 }]],
  hits: [['eyebeam', { w: 2.4 }], ['smash', { g: 'mace', gs: 1, c: ['#4a4a58', '#22222c', '#ff9a3a'] }], [['swing', { g: 'mace', gs: 1.05, c: ['#4a4a58', '#22222c', '#ff9a3a'] }], ['flame', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ffc85a', '#2a0e08', '#ffffff'], add: [['ember', { n: 2 }]] }, crit: [['pillar', { h: 26, w: 7, c: ['#ff9a3a', '#5a1a0a', '#fff'] }], ['ember', { n: 6 }]] });

S('orochimaru', { c: ['#d8c8ff', '#3a2052', '#f2d25c'], snd: 'whip', body: 'low', hit: [['spark', { n: 2 }]],
  hits: [['whip', { g: 'fang', amp: 7, w: 2.6 }], ['whip', { g: 'fang', amp: -9, w: 2, y: -2, c: ['#ece6e0', '#3a2052', '#f2d25c'] }], [['stab', { g: 'katana', len: 22, c: ['#c9d2e4', '#3a3a48', '#fff'] }], ['whip', { g: 'fang', amp: -7, w: 2, d: 0.06 }]]],
  aw: { c: ['#f0e8ff', '#2a1040', '#f2d25c'], add: [['whip', { g: 'fang', amp: 9, w: 1.6, d: 0.05 }]] }, crit: [['bite', { r: 8.5, n: 6, c: ['#ece6e0', '#3a2052', '#fff'] }], ['ring', {}]] });

S('chrollo', { c: ['#c8a0e8', '#22222c', '#f4ecd8'], snd: 'paper', body: 'lean', hit: [['page', { n: 2, c: ['#f4ecd8', '#8a5a3a', '#fff'] }]],
  hits: [['swing', { g: 'knife', gs: 0.9, r: 10 }], ['page', { n: 2, c: ['#f4ecd8', '#8a5a3a', '#fff'] }], [['orb', { n: 3, gap: 4, r: 2.6, c: ['#e0342c', '#4a8ae8', '#5ac85a'] }], ['page', { n: 2, d: 0.06, c: ['#f4ecd8', '#8a5a3a', '#fff'] }]]],
  aw: { c: ['#e8d8ff', '#14141f', '#f4ecd8'], add: [['page', { n: 1, d: 0.05 }]] }, crit: [['orb', { n: 4, r: 3 }], ['page', { n: 5, c: ['#f4ecd8', '#8a5a3a', '#fff'] }]] });

S('douma', { c: ['#e8c64a', '#3a5a7a', '#fff8e0'], snd: 'ice', body: 'spin', hit: [['frost', { n: 3, c: ['#a8e0f0', '#3a5a7a', '#fff'] }]],
  hits: [['swing', { g: 'sha_fan', gs: 1, r: 10, c: ['#e8c64a', '#8a6a1a', '#fff'] }], ['ice', { c: ['#a8e0f0', '#3a5a7a', '#fff'] }], [['gust', { r: 9, n: 2, c: ['#d8f4ff', '#3a5a7a', '#fff'] }], ['snow', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffe08a', '#2a4a6a', '#ffffff'], add: [['frost', { n: 2 }]] }, crit: [['swing', { g: 'sha_fan', gs: 1.2, r: 12 }], ['frost', { n: 6, sp: 1.3 }]] });

S('palpatine', { c: ['#a8c8ff', '#2a3a6a', '#ffffff'], snd: 'zap', body: 'still', hit: [['flash', { n: 2 }]],
  hits: [['zap', { w: 1.8, jit: 5 }], ['nick', { a: 25, w: 2.4, glow: 1, c: ['#ff4a4a', '#5a0606', '#fff'] }], [['zap', { w: 2.4, jit: 6, n: 3 }], ['flash', { n: 4, d: 0.05 }]]],
  aw: { c: ['#d8e8ff', '#1a2a5a', '#ffffff'], add: [['zap', { w: 1, jit: 4, d: 0.05 }]] }, crit: [['zap', { w: 3, jit: 7, n: 3 }], ['ring', { n: 2 }]] });

S('bellatrix', { c: ['#f080c0', '#5a2a4a', '#fff0f8'], snd: 'dark', body: 'spin', hit: [['star', { n: 2, c: ['#f080c0', '#5a2a4a', '#fff'] }]],
  hits: [['orb', { r: 2.8, h: 10 }], ['knife', { c: ['#c9d2e4', '#3a3a48', '#fff'] }], [['zap', { w: 2, jit: 8, c: ['#f080c0', '#5a2a4a', '#fff'] }], ['bubble', { n: 3, d: 0.06, c: ['#b86ae8', '#3a1a5a', '#fff'] }]]],
  aw: { c: ['#ffa8e0', '#3a1030', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['orb', { r: 3.6, n: 3, h: 12 }], ['skull', { n: 1, c: ['#f080c0', '#5a2a4a', '#fff'] }]] });

S('raven', { c: ['#7a5ad8', '#1a1030', '#e8e0ff'], snd: 'dark', body: 'float', hit: [['feather', { n: 3, c: ['#2a2a6a', '#0e0a20', '#fff'] }]],
  hits: [['throw', { g: 'bird', gs: 1, h: 4, c: ['#2a2a6a', '#0e0a20', '#9a7aff'] }], ['claw', { n: 3, r: 10, c: ['#7a5ad8', '#1a1030', '#fff'] }], [['blast', { r: 10, c: ['#4a2a8a', '#0e0a20', '#c8b0ff'] }], ['feather', { n: 4, d: 0.06 }]]],
  aw: { c: ['#9a7aff', '#0e0a20', '#ff4a4a'], add: [['star', { n: 2, c: ['#c8322c', '#2a0a0a', '#fff'] }]] }, crit: [['throw', { g: 'bird', gs: 1.2 }], ['blast', { r: 12 }]] });

S('aura', { c: ['#e8c64a', '#5a3a6a', '#fff8d8'], snd: 'holy', body: 'still', hit: [['ember', { n: 3, c: ['#a8e0c8', '#2a5a48', '#fff'] }]],
  hits: [['swing', { g: 'sha_scale', gs: 1, r: 10 }], ['stab', { g: 'sword', len: 18, c: ['#8a8a98', '#3a3a48', '#fff'] }], [['smash', { g: 'sha_scale', gs: 1, h: 14 }], ['ember', { n: 4, d: 0.08, c: ['#a8e0c8', '#2a5a48', '#fff'] }]]],
  aw: { c: ['#ffe08a', '#3a2448', '#ffffff'], add: [['ember', { n: 2, c: ['#a8e0c8', '#2a5a48', '#fff'] }]] }, crit: [['smash', { g: 'sha_scale', gs: 1.2, h: 16 }], ['ring', { c: ['#a8e0c8', '#2a5a48', '#fff'] }]] });

S('hela', { c: ['#7ac88a', '#16141c', '#e8fff0'], snd: 'heavy', body: 'lean', hit: [['shard', { n: 3, c: ['#3a3a48', '#16141c', '#7ac88a'] }]],
  hits: [['throw', { g: 'sword', gs: 1, h: 0, spin: 0, c: ['#3a3a48', '#16141c', '#7ac88a'] }], ['slash', { a: -26, w: 3, c: ['#3a3a48', '#16141c', '#a8f0b8'] }], [['spike', { n: 3, g: 'sword', gs: 0.9, c: ['#3a3a48', '#16141c', '#7ac88a'] }], ['crack', { d: 0.06 }]]],
  aw: { c: ['#a8f0b8', '#0e0e14', '#ffffff'], add: [['throw', { g: 'sword', gs: 0.8, d: 0.05, spin: 0 }]] }, crit: [['spike', { n: 5, g: 'sword', gs: 1.1 }], ['shard', { n: 5 }]] });

S('ryuk', { c: ['#e83a3a', '#22222c', '#f2d25c'], snd: 'pop', body: 'float', hit: [['feather', { n: 2, c: ['#22222c', '#0e0e16', '#fff'] }]],
  hits: [['throw', { g: 'sha_apple', gs: 1, h: 6, spin: 1 }], ['claw', { n: 3, r: 10, c: ['#5a5a6a', '#14141f', '#fff'] }], [['swarm', { g: 'feather', n: 5, c: ['#22222c', '#0e0e16', '#5a5a6a'] }], ['claw', { n: 2, d: 0.06, c: ['#5a5a6a', '#14141f', '#fff'] }]]],
  aw: { c: ['#ff5a5a', '#14141f', '#f2d25c'], add: [['feather', { n: 2, c: ['#22222c', '#0e0e16', '#fff'] }]] }, crit: [['throw', { g: 'sha_apple', gs: 1.2 }], ['feather', { n: 6, c: ['#22222c', '#0e0e16', '#fff'] }]] });
})();

;document.getElementById('firstLight').parts++;
