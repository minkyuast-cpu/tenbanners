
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
var M=D.ultMotion,P=M.pen,B=D.stellar.brush,sat=B.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var out=P.out,ramp=P.ramp,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var gold='#ffca59',ivory='#fff6cb',ink='#161933',sea='#57e7ec',coral='#fe6455';
function solo(id,delay,span,words,draw){
  M.solo[id]={delay:delay,span:span,draw:draw};
  var a=D.SKFX[D.wiUlt(id,true)];
  if(a&&a.own&&!a.motion)a.motion=words;
}

solo('seongdol',.02,.76,'방패 다섯이 모이면 다 함께 발을 구른다',function(g,p,t){
  D.gatewatch.flags(g,p,t);
});

solo('dalma',.65,1.03,'달려온 길을 거슬러 동료에게 돌아가는 달빛',function(g,p,t){
  var x=p.from[0]*16+8,y=p.from[1]*16+8,d=Math.hypot(p.tx-x,p.ty-y);
  place(g,x,y,Math.atan2(p.ty-y,p.tx-x),1);
  var f=ramp(t*1.28);
  for(var i=0;i<3;i++){
    var u=ramp((t-i*.092)*1.28),a=d*(1-u),b=-sin(u*pi)*(18-7*i),r=(17-3*i)*sin(pi*u);
    if(!r)continue;
    stroke(g,Math.min(d,a+43),b*.34,a,b,-12,4-i,'#4585ff',sea);
    place(g,a,b,-.4+u*.8,1);
    B.glow(g,0,0,r*1.65,'#678eff',.66);
    g.beginPath();g.arc(0,0,r,pi*.43,pi*1.57);g.quadraticCurveTo(-r*1.02,0,r*.22,r*.98);
    g.fillStyle=i?sea:ivory;g.fill();B.spark(g,0,-r,4,ivory,1);g.restore();
  }
  g.restore();
  if(f>.65) {
    var h=out((f-.65)/.35);
    B.glow(g,x,y-10,23*h,'#79baff',.85);oval(g,x,y-10,8*h,8*h,ivory);
    for(i=0;i<7;i++)B.spark(g,x+cos(i*2.7)*h*23,y-10+sin(i*2.7)*h*14,2,sea,h);
  }
});

solo('haesol',.03,.8,'거꾸로 도는 물살을 뛰어넘는 물고기 한 쌍',function(g,p,t){
  for(var j=0;j<2;j++){
    var f=sat((t-.13*j)*1.23),h=36-14*j;
    place(g,p.x,p.y+6,0,.78);if(j)g.scale(-1,1);
    var x=94*f-47,y=-4*f*(1-f)*h;
    stroke(g,-47+Math.max(0,f-.55)*94,6,x,y,-25,8,j?'#307eb1':'#21668e',sea);
    for(var i=0;i<12;i++){
      var u=(f-i*.024)*2;
      if(u>0&&u<1)oval(g,(f>.61?42:-42)+i*2*u,-(9+i%4*5)*sin(u*pi),1,2,i%2?sea:ivory);
    }
    place(g,x,y,Math.atan2(4*(2*f-1)*h,94),sat(sin(pi*f)*3));
    var c=j?'#f57742':'#246ab4',l=j?gold:sea,b=sin(t*23)*4;
    poly(g,c,[-6,0,-19,-7+b,-15,b,-19,7+b]);
    poly(g,l,[-7,0,-18,-6+b,-13,b]);
    poly(g,c,[6,0,-6,-11,-5,-3]);
    oval(g,0,0,12,6,c);stroke(g,-10,0,12,0,7,3,l,ivory);
    poly(g,l,[3,0,-6,0,-10,9]);oval(g,7,-1,1.7,1.7,ink);oval(g,7,-2,.65,.65,ivory);
    g.restore();g.restore();
  }
});

solo('baram',.24,1.05,'돛을 둘로 가른 창끝에서 풀려나는 붉은 천',function(g,p,t){
  place(g,p.tx,p.ty,p.a,1);
  for(var j=-1;j<=1;j+=2){
    var f=ramp(t*1.13),r=Math.max(44,Math.min(p.len,90)),s=ramp((t-.41)*1.7);
    var top=[],bot=[],edge=[];
    for(var i=0;i<=22;i++){
      var u=i/22,a=f*u+s*(1-u),x=8-a*r,y=j*(5+14*a+10*f+sin(10*a-t*11)*8),w=(1-a*.68)*(j>0?7:10);
      top.push(x,y-w);bot.unshift(x,y+w);edge.unshift(x,y-w+1.5);
    }
    poly(g,j===1?'#c33240':'#f14635',top.concat(bot));poly(g,gold,top.concat(edge));
    for(i=0;i<7;i++){
      var b=sat(t*1.45-i*.09);
      stroke(g,4-r*b,j*(9+i*4),-r*b-7,j*(11+i*4),j*6,1.6,ivory,gold);
    }
  }
  g.restore();
});

solo('nol',.72,1.37,'수평선의 불씨가 모여 날아오르는 불새',function(g,p,t){
  var f=ramp((t-.06)*2),rise=ramp((t-.41)*1.64),x=p.tx-13*rise,y=p.ty+5-18*f-34*rise;
  for(var i=-3;i<=3;i++){
    var u=ramp(t*3-Math.abs(i)*.12),a=p.tx+(1-u)*i*15,b=p.ty-4*u-10*sin(pi*u);
    if(u<1)B.spark(g,a,b,5,ivory,1-u);
  }
  if(!f)return;
  place(g,x,y,-.28*rise,f);
  B.glow(g,0,0,31,'#ff662a',.61);
  for(i=-2;i<=2;i++){
    stroke(g,0,0,i*7+sin(t*11+i)*7,45-6*Math.abs(i),cos(i*4+t*10)*13,6,i%2?'#eb3b29':'#ff8421',gold);
  }
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(j,1);g.rotate(-.88+1.1*sin((t-.35)*8));
    poly(g,'#b02c32',[0,0,16,-12,39,-11,19,9,3,8]);
    for(i=0;i<8;i++){
      var r=sin(8*t-.13*i);
      stroke(g,8,-3,50-i*4,-23+i*6+r*7,10,8,i%2?'#ff9522':'#ed4629',i%3?gold:ivory);
      stroke(g,1,1,31-i*2.5,-14+i*4,3,4,gold,ivory);
    }
    g.restore();
  }
  poly(g,'#f65028',[0,12,-7,-2,-3,-12,-6,-19,3,-15,9,-10,3,-9,6,-1]);
  poly(g,ivory,[0,8,-3,-1,0,-10,3,-1]);poly(g,gold,[1,-13,10,-10,1,-9]);
  oval(g,0,-13,1,1,ink);
  g.restore();
});

M.whaleStars=[-20,1,-10,-1,-3,-7,5,0,12,-8,17,-7];
M.whale=function(g,t){
  g.save();
  var a=sin(t*10),l='#a4f9ff',c='#27317e';
  B.glow(g,0,0,42,'#4141dc',.73);
  place(g,-19,1,.42*a,1);
  poly(g,c,[2,-6,-12,-1,-24,-11,-23,0,-18,4,-26,10,-17,10,-11,5,5,6]);
  stroke(g,2,-6,-24,-11,-11,3,'#767afa',l);stroke(g,2,5,-26,10,5,2,'#6979ff',l);g.restore();
  g.beginPath();g.moveTo(-28,0);g.bezierCurveTo(-8,-5,-2,-22,23,-12);
  g.bezierCurveTo(37,-7,33,11,17,13);g.quadraticCurveTo(-2,16,-28,4);g.closePath();
  g.fillStyle=c;g.fill();g.strokeStyle=l;g.lineWidth=1.1;g.stroke();
  stroke(g,-23,4,31,1,15,8,'#7ecdea',l);
  for(var i=0;i<4;i++)stroke(g,1+i*4,10,28+i,3,4,1,c,'#5490df');
  oval(g,21,-2,2,2,ink);oval(g,21,-2.5,1.25,1.25,ivory);
  stroke(g,8,5,-11,18+6*a,-6,7,'#383992',l);
  var stars=M.whaleStars;
  for(i=0;i<stars.length;i+=2){
    if(i)B.line(g,stars[i-2],stars[i-1],stars[i],stars[i+1],.75,sea,.8);
    B.spark(g,stars[i],stars[i+1],i===4?5:2.7,ivory,1);
  }
  for(i=-2;i<=2;i++){
    var z=sat((t-.34-.03*Math.abs(i))*2.7);
    if(z>0&&z<1) {
      var h=17*sin(z*pi),x=8+z*i*9;
      stroke(g,8,-14,x,-14-h,-i*3,1,sea,l);
      B.spark(g,x,-14-h,2.8,ivory,1);
    }
  }
  g.restore();
};

solo('byeol',.015,.72,'여섯 별이 고래가 되어 마지막 한 방에 뛰어든다',function(g,p,t){
  var f=out(t),h=sin(t*pi);
  for(var i=0;i<6;i++){
    var d=i%2?1:-1,j=i>>1,x=d*(16+12*j)*f,y=6*f-(32-10*j)*h;
    stroke(g,p.tx+x*.4,p.ty+3,p.tx+x,p.ty+y,-d*(9+4*j)*h,4*(1-t),'#5361d4',sea);
    B.spark(g,p.tx+x,p.ty+y,4*h,j===2?gold:ivory,1-t);
  }
});

solo('muyeong',.33,1.17,'손 안에 갇힌 해가 갈라져 흩어지는 검은 새 떼',function(g,p,t){
  var x=p.tx,y=p.ty-13,h=out(t*4),c='#b28aff',w=sat(1-t*1.75);
  if(w) {
    B.glow(g,x,y,31,'#b83cdc',.76);
    oval(g,x,y,21*h,22*w,ivory);oval(g,x,y,21*h,20*w,'#120e2a');
    stroke(g,x-29,y,x+29,y,0,3*h,c,ivory);
  }
  for(var i=0;i<12;i++){
    var u=sat((t-.19-.029*i)*1.73),s=i%2?1:-1;
    if(!u||u===1)continue;
    var a=s*63*u,b=(i%5-2)*14*u-14*sin(pi*u),d=sin(16*u+i);
    place(g,x+a,y+b,0,(.7+i%4*.17)*sat(u*6));g.scale(s,1);
    stroke(g,-21,0,6,0,-6*d,2.2,'#492c7e',c);
    poly(g,'#130e29',[9,0,3,-3,-10,-13*d,-5,-2,-13,4,-4,1,-7,10*d,3,2]);
    B.line(g,-10,-13*d,3,-3,1,c,.86);oval(g,4,-1,.85,.85,gold);g.restore();
  }
});
})(DS);


(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,B=D.stellar.brush,P=M.pen,pi=Math.PI,turn=pi*2;
var sin=Math.sin,cos=Math.cos,max=Math.max,min=Math.min,sat=B.sat,out=P.out,ease=P.ramp;
var cream='#fff9db',gold='#ffca54',rose='#fa6278',aqua='#80edff',navy='#121535';
var atlas='fx-palmwind';
function fade(f,a,b){return sat(f/a)*sat((1-f)/(1-b));}
function move(g,x,y,a){g.save();g.translate(x,y);if(a)g.rotate(a);}
function halo(g,x,y,r,c,a){
  if(a<=0||r<=0)return;
  var d=g.createRadialGradient(x,y,0,x,y,r);
  d.addColorStop(0,c);d.addColorStop(1,c+'00');
  g.save();g.globalAlpha*=a;g.fillStyle=d;g.fillRect(x-r,y-r,2*r,2*r);g.restore();
}
function star(g,x,y,r,c){
  if(r<.1)return;
  P.poly(g,c,[x-r*1.5,y,x-r*.16,y-r*.15,x,y-r,x+r*.16,y-r*.15,x+r*1.5,y,x+r*.16,y+r*.15,x,y+r,x-r*.16,y+r*.15]);
}
function arc(g,x,y,w,h,c,l,a,b){
  g.beginPath();g.ellipse(x,y,w,h,0,a==null?0:a,b==null?turn:b);
  g.strokeStyle=c;g.lineWidth=l;g.stroke();
}


var boxes=[[0,0,160,158],[186,0,93,159],[1,182,157,117],[161,182,157,117]];
function stamp(g,k,x,y,size,a,mirror){
  var im=D.blImg(atlas),b=boxes[k],z=size/max(b[2],b[3]);
  if(!im){star(g,x,y,size*.27,cream);return;}
  move(g,x,y,a);if(mirror)g.scale(-1,1);
  g.imageSmoothingEnabled=true;
  g.drawImage(im,b[0],b[1],b[2],b[3],-b[2]*z/2,-b[3]*z/2,b[2]*z,b[3]*z);
  g.restore();
}
function petal(g,x,y,a,s){
  move(g,x,y,a);g.scale(s,s);
  P.poly(g,'#d55359',[-3,0,-1,-2,1,-2,3,-1,3,1,1,2,-1,1]);
  P.poly(g,'#ffb499',[-3,0,0,-2,3,-1,1,1]);
  g.fillStyle=cream;g.fillRect(0,-1.8,1.6,.9);g.restore();
}

function shrine(g,p){
  var t=p.t,big=p.aw,h=p.h,open=out(t/.38),fall=ease(p.tail);
  var x=p.x-5*cos(p.a),y=p.y-9-10*open+5*fall,n=big?5:2,r=big?42:30;
  move(g,x,y);g.globalAlpha*=1-fall;
  halo(g,0,0,r*1.75,'#240d34',.97);
  halo(g,0,0,r*1.25,'#733348',.6);
  var j,a,z,u,v,d,side,phi;
  for(j=0;j<24;j++){
    a=j*turn/24+.26*t;d=r*(1.1+.16*(j%3))*open;
    move(g,0,0,a);g.globalAlpha*=.27;
    P.poly(g,gold,[0,-4,-1,0,0,-d,1,0]);g.restore();
  }
  for(side=-1;side<=1;side+=2)for(j=n-1;j>=0;j--){
    z=out((t-.045*j)/.26);if(!z)continue;
    phi=side*(big?.17+j*.398:.47+j*.86)*z;
    d=(r+1+sin(8*t+j)*1.4)*z*(1-.18*fall);
    move(g,0,4,phi);
    P.stroke(g,0,1,0,-d,side*3,4,'#b96029',gold);
    stamp(g,1,0,-d,big?18:15,0,side===-1);
    u=sat(1-Math.abs((h*1.3-j/n)-.16)*7);
    if(u){halo(g,0,-d,9,cream,u);star(g,0,-d,5*u,cream);}
    g.restore();
  }
  var s=(big?51:35)*open*(1+.05*p.pulse);
  halo(g,0,0,s*.78,'#ee9c37',.78);
  stamp(g,0,0,0,s,t*.3);
  arc(g,0,0,s*.51,s*.51,gold,.45);
  for(j=0;j<16;j++){
    a=j*turn/16-t*.8;u=cos(a)*s*.53;v=sin(a)*s*.53;
    star(g,u,v,1.3+.5*sin(j+7*t),cream);
  }

  if(big&&p.beat>=0&&!p.landed){
    for(j=0;j<4;j++){
      var phase=h*(1.55+h*2.4)+j/4,q=phase%1;
      side=j%2?1:-1;a=side*(.65+(j%3)*.52);
      var ax=sin(a)*r,ay=-cos(a)*r+4,bx=p.tx-x,by=p.ty-y-6;
      var bow=side*(j<2?31:19);
      u=ax+(bx-ax)*q;v=ay+(by-ay)*q+bow*sin(pi*q);
      g.save();g.globalAlpha*=fade(q,.17,.92);
      var bend=bow*q*q*(bx<ax?-1:1);
      P.stroke(g,ax,ay,u,v,bend,4,'#d05c25',cream);
      halo(g,u,v,11,'#ffc24e',.87);
      star(g,u,v,6,cream);
      stamp(g,1,u,v,18+4*q,Math.atan2(by-ay+bow*pi*cos(pi*q),bx-ax)+pi/2,side<0);g.restore();
    }
  }
  g.restore();
}

function vacuum(g,p){
  var h=p.h,t=p.t,k=ease((h-.57)/.43),j,angle,d,q,x,y;
  move(g,p.x,p.y-6,p.a);
  g.globalAlpha*=1-p.tail;
  halo(g,3,0,64+20*k,'#100e23',.33+.37*k);
  if(!p.landed)halo(g,8,0,16,'#fc351d',.83*k);
  for(j=0;j<16;j++){
    angle=j*2.4+t*.27;q=(h*1.7+j*.618)%1;d=(9+q*54)*(1-.62*k);
    x=d*cos(angle);y=d*sin(angle)*.72;
    g.save();g.globalAlpha*=sin(q*pi)*(.45+.5*k);
    P.stroke(g,x,y,x*.55,y*.55,2,1.5,j%3?'#c5e4fa':'#fa5b35',cream);
    if(j%3===0)P.poly(g,'#de804c',[x-1,y-1,x+1,y-2,x+2,y,x,y+1]);
    g.restore();
  }
  if(!p.landed){
    for(j=0;j<3;j++){
      q=(h*2+j/3)%1;d=(6+q*16)*(1-.84*k);
      g.save();g.globalAlpha*=sin(pi*q)*.86;
      arc(g,5-q*19,0,d*.46,d,j===1?'#ff7038':cream,.55+q*.8,1.4,4.8);
      g.restore();
    }
    star(g,7,0,2+7*k,'#fff4cd');
  }
  g.restore();
}

function orbit(g,p,f,x,y){
  var holy=p.id==='ali',u=f/p.hit,i,a,r;
  for(i=0;i<12;i++){
    a=i*2.4+.85*u;r=(holy?22:38)*(1-.69*min(1,u)+max(0,u-1)*3);
    star(g,x+cos(a)*r,y-5+sin(a)*r*.74,1.1+.6*sin(i+f*15),holy?gold:cream);
  }
}
D.direction.book.ali.draw=shrine;
D.direction.book.saita.draw=vacuum;
D.stellar.designs.w_ali_x.draw=D.stellar.designs.w_saita_x.draw=orbit;

function wave(g,x,r,col){
  if(r<=0)return;
  arc(g,x,0,r*.33,r,col,1.55,-1.42,1.48);
  arc(g,x,0,r*.33,r,col,.48,1.7,4.56);
  arc(g,x-1.5,0,r*.33,r*.85,col,.64,-.48,1.3);
}
function burst(g,n,r,q,c){
  for(var i=0;i<n;i++){
    var a=i*turn/n+.23*X.hs(i,13),d=r*(.48+.7*X.hs(i,17));
    move(g,0,0,a);
    P.poly(g,i%3||c===navy?c:cream,[q*d*.2,0,q*d*.35,-(1-q)*2,d*(.44+.56*q),0,q*d*.38,(1-q)*1.4]);
    g.restore();
  }
}

X.kind('pwReady',{L:0,draw:function(g,p,f,time,V,x,y){
  if(!V.lite&&!V.calmN)return;
  g.save();g.globalAlpha*=fade(f,.12,.85);
  if(p.holy)stamp(g,0,x,y-13,24,0);
  else {halo(g,x,y-6,16,'#ff7536',.7);star(g,x+5*cos(p.a),y-6,4,cream);}
  g.restore();
}});


function outline(g,p,t,x,y){
  if(t<=0||t>=1)return;
  var q=out(t*1.5);
  move(g,x,y-4,p.holy?0:p.angle);
  g.globalAlpha*=fade(t,.24,.63)*.85;
  if(p.holy){
    g.scale(1,.56);
    stamp(g,0,0,0,37*q,0);
  }else{
    var plane=clouds();
    for(var i=0;i<2;i++){
      g.scale(1,-1);
      g.drawImage(plane,-3,13*q,59,13);
      P.stroke(g,0,3,62,18*q,5,2,aqua,cream);
    }
  }
  g.restore();
}
X.kind('pwBlow',{L:1,draw:function(g,p,f,time,V,x,y){
  if(p.last&&p.big){
    if(V.lowFx&&V.fxK===1&&!V.calmN&&!(V.skillPreview&&V.scenes&&V.scenes.some(function(s){return s.qid===p.qid&&s.landed;}))){
      outline(g,p,(f*p.dur-.16)/.73,x,y);
    }
    f*=p.dur/.59;
    if(f>=1)return;
  }
  var full=!V.lite&&!V.calmN,k=p.holy?(p.last?3:1):2;
  var q=out(f/.58),a=p.angle,s=(p.last?(p.big?37:26):19)*(full?1:.64);
  move(g,x,y-5,a);
  g.globalAlpha*=sat((1-f)/.49);
  if(full){
    var upper=p.holy?gold:'#ff612b',d=p.last?53:26,j,u;
    halo(g,2,0,d,'#210f2b',.9);

    g.save();g.globalAlpha*=1-q*.89;
    burst(g,p.last?23:10,d*1.33,q,navy);burst(g,p.last?17:9,d,q,upper);g.restore();
    if(!p.holy){
      for(j=0;j<7;j++){
        u=(j%2?-1:1)*(3+X.hs(j,29)*12);
        P.stroke(g,2+q*9,u*.12,10+X.hs(j,3)*29+q*46,u*(1.1+q),-u*.62,(1-f)*(j%3?2:4),j%3?aqua:'#ffbd62',cream);
      }
      for(j=0;j<3;j++){
        u=sat(f*1.5-j*.15);g.save();g.globalAlpha*=1-u;
        wave(g,5+u*51,(p.big?37:24)*out(u*1.8),j%2?cream:aqua);g.restore();
      }
    }
    halo(g,3,0,d*.56,cream,.86*(1-f));

    g.save();g.globalAlpha*=sat((.67-f)/.48);
    g.scale(s/34,s/34);
    var shade=p.holy?'#be551c':'#bb132c',len=75-31*q;
    g.beginPath();g.moveTo(-14,-8);g.quadraticCurveTo(-43,-14,-len,5);
    g.quadraticCurveTo(-51,1,-23,10);g.lineTo(-14,7);g.fillStyle=shade;g.fill();
    P.stroke(g,-len,5,-15,-3,-12,8,upper,cream);
    P.stroke(g,-len+8,7,-17,6,-4,4,upper,cream);
    for(j=0;j<5;j++){
      u=(j%2?-1:1)*(8+X.hs(j,3)*5);
      P.stroke(g,-len+12-j*5,u+7+3*sin(j*4),-21,u*.62,-9+j,1.5,upper,cream);
    }
    g.restore();
  }

  g.save();g.globalAlpha*=V.calmN?.8:sat((.8-f)/.42);
  var dx=full?3*q:0;
  stamp(g,k,dx-s*(p.last?.45:.22),0,s,p.last?0:pi/2,p.last?false:p.left);
  star(g,dx+1,0,(p.last?9:5)*(1-f),cream);
  g.restore();g.restore();
}});
D.palmWind={
  open:function(c,holy){
    D.blImg(atlas);
    c.wind=c.fx('pwReady',{x:c.ux,y:c.uy,a:c.ang,holy:holy,dur:c.e.dur||.8});
  },
  cancel:function(c){if(c.wind)c.wind.t=c.wind.dur;},
  land:function(c,T,holy,big,last,i){
    if(last){
      this.cancel(c);
      var scene=(c.V.scenes||[]).find(function(p){return p.qid===c.qid&&p.sk===c.e.sk&&p.caster===c.e.id;});
      if(scene){scene.impact=[T.x*16+8,T.y*16+3];scene.axis=c.ang;}
    }
    var a=c.ang;
    if(holy)a=last?pi*.5:(i===1?.3:.7)*pi;
    c.fx('pwBlow',{x:T.x,y:T.y,angle:a,holy:holy,big:big,last:last,left:i===2,qid:c.qid,dur:last?(big?.89:.59):.32});
  }
};

function anchor(p){
  if(p.impact)return p.impact;
  var a=p.tiles&&p.tiles[0];
  return a?[a[0]*16+8,a[1]*16+5]:[p.tx,p.ty-3];
}
function bloom(g,p,t){
  var xy=anchor(p),q=out(t*1.53),j,a,r,u,x,y;
  move(g,xy[0],xy[1]+3);
  halo(g,0,0,46,'#f87c37',.45*(1-t));
  g.save();g.scale(1,.42);
  for(j=0;j<12;j++){
    a=j*turn/12+.2*t;r=q*(j%2?32:38);
    move(g,0,0,a);g.globalAlpha*=.95*sat((1-t)/.57);
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(r*.48,-13,r,0);
    g.quadraticCurveTo(r*.48,13,0,0);g.fillStyle=j%2?'#e82955':'#ff986d';g.fill();
    g.strokeStyle=cream;g.lineWidth=.8;g.stroke();
    P.poly(g,gold,[0,0,r*.42,-2,r*.9,0,r*.42,2]);g.restore();
  }
  g.restore();
  g.save();g.scale(1,.62);g.globalAlpha*=fade(t,.3,.72);
  stamp(g,0,0,0,47*q,-.25*t);g.restore();
  for(j=0;j<26;j++){
    u=sat((t-.15*X.hs(j,9))*1.19);
    a=turn*j/26;r=out(u)*(19+39*X.hs(j,7));
    x=cos(a+u*.65)*r+8*sin(6*u+a);
    y=sin(a+u*.65)*r*.38-4*u*(1-u)*(14+27*X.hs(j,8))+12*u*u;
    if(j%3)petal(g,x,y,a+u*6,(.38+.54*X.hs(j,1))*(1-u*.65));
    else star(g,x,y,2.4*(1-u),cream);
  }
  g.restore();
}

var bank;
function clouds(){
  if(bank)return bank;
  bank=document.createElement('canvas');bank.width=142;bank.height=54;
  var c=bank.getContext('2d');

  var z=new Float32Array(142*54),x,y,i,r,cx,cy,n,h,b;
  for(i=0;i<116;i++){
    cx=13+114*X.hs(i,2);r=(i<16?12:2)+X.hs(i,6)*(i<16?5:6);
    cy=25+sin(cx*.086)*7+X.hs(i,13)*8-4;
    for(y=max(0,Math.floor(cy-r));y<=min(53,cy+r);y++)for(x=max(0,Math.floor(cx-r));x<=min(141,cx+r);x++){
      h=r*r-(x-cx)*(x-cx)-(y-cy)*(y-cy);if(h<=0)continue;
      n=y*142+x;z[n]=max(z[n],Math.sqrt(h)+(i<16?0:7));
    }
  }
  var pal=['#586daf','#87a7d2','#b7d3ec','#daefff','#fff6d7','#ffffff'];
  for(y=1;y<53;y++)for(x=1;x<141;x++){
    n=y*142+x;if(!z[n])continue;
    b=(z[n]-z[n-142])*.6+(z[n]-z[n-1])*.8+(26-y)*.033;
    c.fillStyle=pal[b>1.4?5:b>.56?4:b>.08?3:b>-.5?2:b>-1?1:0];c.fillRect(x,y,1,1);
  }
  return bank;
}
function split(g,p,t){
  var xy=anchor(p),q=out(t*1.58),s,j,x,y,w,u,plane=clouds();

  move(g,xy[0],xy[1],p.axis==null?Math.atan2(xy[1]+3-p.from[1]*16-8,xy[0]-p.from[0]*16-8):p.axis);
  g.imageSmoothingEnabled=false;
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    g.save();g.globalAlpha*=.52*(1-t);
    P.poly(g,'#43abdb',[-11,0,20,8+q*11,113,12+q*42,113,0]);g.restore();

    for(j=0;j<6;j++){
      var near=j>=2,seed=j+7*s;
      x=near?(j-2)*21-8+q*(7+X.hs(seed,2)*15):j*53+5+q*5;
      y=(near?4:8)+(near?14:22)*q+x*.34*q+X.hs(seed,6)*5;
      w=near?8+X.hs(seed,4)*15:38+X.hs(seed,5)*13;
      g.save();g.globalAlpha*=(near?.86:.72)*sat((1-t)/.38);
      g.translate(x,y);g.rotate(.31+(near?.4:.1)*sin(seed*4));
      g.scale(j%2?-1:1,-1);
      g.drawImage(plane,-w,-w*.26,w*2,w*(near?.75:.57));g.restore();
    }
    for(j=0;j<6;j++){
      x=26+X.hs(j,3)*88;u=(t+j*.31)%1;y=(6+q*20)*(.2+X.hs(j,4));
      g.save();g.globalAlpha*=sin(pi*u);
      P.stroke(g,x*u,y*.75,x*u+19,y,-3,1.1,aqua,cream);g.restore();
    }
    P.stroke(g,-11,2,93,8+q*31,10,3*(1-t),aqua,cream);
    g.restore();
  }
  star(g,16+85*q,0,9*(1-t),cream);g.restore();
}
M.solo.ali={delay:0,span:1.23,draw:bloom,floor:0};
M.solo.saita={delay:.13,span:.96,draw:split,floor:0};
D.SKFX.w_ali_x.motion='금빛 손이 백 번 몰아치고 연꽃이 피어난다';
D.SKFX.w_saita_x.motion='한 방에 구름이 두 갈래로 갈라진다';
})(DS);



(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,S=D.solstice={},pi=Math.PI,sin=Math.sin,cos=Math.cos;
var poly=P.poly,oval=P.oval,stroke=P.stroke,place=P.place,out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat;
var ink='#13172c',cream='#fffce0',gold='#ffd266',fern='#105744',leaf='#82f3a2',ice='#68faff',plum='#5e2358',rose='#f04465';
function paint(k,L,draw){
  X.kind(k,{L:L,draw:function(g,p,f,time,V,x,y){
    if(p.a&&p.a.cancel)return;
    g.save();
    try{draw(g,p,f,V,x,y);}finally{g.restore();}
  }});
}
function simple(V){return V.lite||V.calmN||V.lowFx||V.fxK<1;}
function halo(g,x,y,r,c){
  var d=g.createRadialGradient(x,y,0,x,y,r);
  d.addColorStop(0,c);d.addColorStop(1,c.slice(0,7)+'00');
  g.fillStyle=d;g.fillRect(x-r,y-r,r*2,r*2);
}
function star(g,x,y,r,c){
  poly(g,c,[x-r,y,x-r*.19,y-r*.18,x,y-r*1.38,x+r*.16,y-r*.2,x+r,y,x+r*.17,y+r*.12,x,y+r*1.23,x-r*.15,y+r*.15]);
}
function start(c,big){
  var beats=c.S.beats;
  return c.story={big:big,beats:beats,end:beats[beats.length-1],n:0,at:c.V.gclk,x:c.cx,y:c.cy};
}
S.cancel=function(c){
  if(c.story)c.story.cancel=true;
  if(c.oakDim&&c.V.ultDim===c.oakDim)c.V.ultDim=null;
};
function scene(c){
  var a=c.V.scenes||[];
  for(var i=a.length-1;i>=0;i--)
    if(a[i].qid===c.qid&&a[i].caster===c.u.id&&a[i].sk===c.e.sk)return a[i];
}

function seal(c,x,y,angle){
  var p=scene(c),a=c.story;
  if(!a.big)return;
  if(p){p.landing=[x*16+8,y*16+6];p.axis=angle;p.chase=a.chase;}
  if(!c.calm&&!(c.V.fxK<1)){
    var m=M.solo[c.S.wi];
    c.fx('solEcho',{x:x,y:y,a:a,sid:c.S.wi,axis:angle,qid:c.qid,dur:m.span});
  }
}
paint('solEcho',1,function(g,p,f,V,x,y){
  if(!V.lowFx||V.fxK<1||V.calmN||(V.scenes||[]).some(function(s){return s.qid===p.qid&&s.landed;}))return;
  g.globalAlpha*=P.fade(f,.11,.65);
  M.solo[p.sid].draw(g,{landing:[x,y-2],axis:p.axis,chase:p.a.chase},f,V);
});

function oak(g,x,y,r,k){
  place(g,x,y,r,k);
  poly(g,fern,[0,0,-4,-4,0,-5,-1,-11,3,-9,5,-16,7,-9,10,-9,7,-4,10,-3]);
  poly(g,leaf,[0,0,-2,-3,2,-4,1,-9,3,-7,5,-13,5,-5]);g.restore();
}

var crown=[-32,-36,11,-24,-48,13,-10,-54,13,4,-58,14,20,-51,13,29,-42,12,37,-34,9,16,-36,12,-3,-42,13,-14,-34,10];

var tufts=[-10,-2,-7,-6,-6,-5,-4,-9,1,-9,3,-7,7,-8,7,-4,10,-2,8,2,9,5,5,6,3,9,-2,8,-4,6,-8,7,-8,4,-11,2];
var shades=['#122e29','#20543b','#51823c','#98b950'];
paint('oakTree',0,function(g,p,f,V,x,y){
  if(simple(V))return;
  var t=p.dur*f,q=out(t*8),h=Math.max(.67,Math.min(1,(y+6-V.cam.y)/74));
  g.globalAlpha*=sat(t*17)*sat((1-f)*p.dur*4);
  g.translate(x-24*p.side,y+6);g.scale(p.side*(.8+.2*q),q*h);
  oval(g,2,0,29,5,'#152725aa');
  poly(g,'#361d1b',[-22,1,-11,-6,-8,-24,-15,-31,-29,-34,-23,-39,-12,-36,-7,-32,-5,-48,6,-45,4,-30,14,-39,29,-38,14,-32,8,-23,11,-5,21,1,4,-1,-1,4,-5,-1]);
  poly(g,'#93502b',[-15,-2,-8,-8,-6,-25,-20,-35,-11,-32,-4,-25,-3,-41,2,-39,1,-27,19,-36,5,-24,8,-6,11,-2,4,-6,1,-13,-2,1,-5,-6]);
  poly(g,'#f0af50',[-12,-3,-7,-9,-5,-22,-4,-9,-7,-5,0,-13,1,-7,-1,-3,-4,-5]);
  g.translate(8+sin(t*8)*1.5,0);
  for(var j=0;j<4;j++){
    g.beginPath();
    for(var i=0;i<crown.length;i+=3){
      var u=crown[i]-j*.85,v=crown[i+1]-j*1.7,r=(crown[i+2]+2-j*j*.85)*.1;
      if(j===3){
        g.rect(u-4,v-1,r*8,2);g.rect(u-2,v-3,r*6,2);
        g.rect(u+4,v+2,2,2);continue;
      }
      for(var k=0;k<tufts.length;k+=2){
        var dx=u+tufts[k]*r,dy=v+tufts[k+1]*r;
        if(k)g.lineTo(dx,dy);else g.moveTo(dx,dy);
      }
      g.closePath();
    }
    g.fillStyle=shades[j];g.fill();
  }
});
function bow(g,pull,k,small){
  var tip=-6-6*pull,notch=-6-23*pull;
  g.save();g.scale(k,k);
  g.beginPath();g.moveTo(tip,-35);g.lineTo(notch,0);g.lineTo(tip,35);
  g.lineWidth=3;g.strokeStyle=ink;g.stroke();
  g.lineWidth=1.6;g.strokeStyle=cream;g.stroke();
  g.beginPath();g.moveTo(tip,-36);
  g.bezierCurveTo(tip+3,-25,8,-27,1,0);
  g.bezierCurveTo(8,27,tip+3,25,tip,36);
  g.lineWidth=7;g.strokeStyle=ink;g.stroke();
  g.lineWidth=4.6;g.strokeStyle=gold;g.stroke();
  g.lineWidth=1.9;g.strokeStyle='#97451c';g.stroke();
  if(!small)for(var j=-1;j<=1;j+=2){
    g.save();g.scale(1,j);
    poly(g,fern,[0,5,9,10,8,18,1,15]);oak(g,6,13,2.4,.7);
    star(g,tip,35,2.6,cream);g.restore();
  }
  star(g,1,0,4,gold);g.restore();
  return notch*k;
}
function arrow(g,x,y,r,k,second){
  place(g,x,y,r,k);
  poly(g,ink,[2,0,-11,-5,-9,-2,-25,-2,-30,-6,-38,-6,-35,0,-38,6,-30,6,-25,2,-9,2,-11,5]);
  poly(g,second?gold:'#baf044',[-24,0,-30,-4,-36,-4,-34,0,-36,4,-30,4]);
  poly(g,second?'#ff9a24':'#ae682c',[0,0,-10,4,-7,1.2,-34,1,-34,-1,-7,-1.2,-10,-4]);
  poly(g,cream,[0,0,-9,-3.5,-7,-1,-33,-1,-30,0,-9,0,-10,2]);g.restore();
}
paint('oakDraw',1,function(g,p,f,V,x,y){
  var a=p.a,i=a.n,small=simple(V),w=V.vu[a.id],done=i>=a.beats.length;
  var dx=(done?a.x:w?w.x:a.x)*16+8-x,dy=(done?a.y:w?w.y:a.y)*16+8-y;
  var r=Math.atan2(dy,dx),len=Math.sqrt(dx*dx+dy*dy),t=V.gclk-a.at;
  var q=done?1:sat(t/(a.beats[i]-(a.beats[i-1]||0))),pull=V.calmN?.8:out(q*2.6)*(1-ramp((q-.46)*5));
  var flight=V.calmN?0:ramp((q-.5)*2),k=(a.big?1:.86)*(small?.66:1),grip=15*k;
  g.translate(x,y-2);g.rotate(r);
  if(done){
    if(small)return;
    g.globalAlpha*=sat((1-f)*p.dur*5);
  }
  g.translate(grip,0);
  var notch=grip+bow(g,pull,k,small);
  if(done||i&&w&&w.u.dead)return;
  g.translate(-grip,0);

  var first=Math.min(1.08,len/58)*(small?.74:1),scale=i?first*1.11:first;
  if(i)arrow(g,len,0,0,first,false);
  var d=notch+scale*35;d+=(len-d)*flight;
  if(!small&&flight>0){
    stroke(g,0,0,d,0,0,10,fern,leaf);
    stroke(g,0,0,d,0,0,5,gold,cream);
    halo(g,d,0,14,'#fff6739e');
  }
  arrow(g,d,0,0,scale,!!i);
});
paint('oakHit',1,function(g,p,f,V,x,y){
  var q=V.calmN?.63:out(f*2),small=simple(V),flash=sat(1-f*2.2);
  g.globalAlpha*=sat((1-f)*3);
  g.translate(x,y-2);g.rotate(p.angle);
  if(!small&&flash){
    stroke(g,-p.len,0,12,0,0,13*flash,fern,leaf);
    stroke(g,-p.len,0,28*q,0,0,7*flash,gold,cream);
    halo(g,0,0,(p.big&&p.fin?42:27)*flash,'#fdff88f0');
  }
  if(p.fin)arrow(g,4*q,0,0,(small?.72:1)*(p.big?1.29:1.08),p.big);
  if(flash)star(g,0,0,(small?5:p.big&&p.fin?20:12)*flash,cream);
  if(!p.big&&!small)for(var i=0;i<6;i++)oak(g,q*(5+i*4),(i%2?1:-1)*q*(9+i*2),i+f*5,.62);
});
paint('oakTwig',1,function(g,p,f,V,x,y){
  var dx=p.x1*16+8-x,dy=p.y1*16+8-y,len=Math.sqrt(dx*dx+dy*dy);
  g.translate(x,y-2);g.rotate(Math.atan2(dy,dx));g.globalAlpha*=1-f*f;
  stroke(g,0,0,len,0,0,3,fern,leaf);arrow(g,len,0,0,Math.min(.53,len/37),false);
  star(g,len,0,4*(1-f),cream);
});
S.bow=function(c,big){
  var a=start(c,big);
  c.who(false,function(x,y,i,u){a.id=u.id;},1);
  c.sfx('guard').pose('back',a.beats[0]*.6,3);
  if(!simple(c.V)){
    if(c.mine&&c.on){c.dim(a.end+.52);c.oakDim=c.V.ultDim;}
    c.fx('oakTree',{x:c.ux,y:c.uy,side:c.s,a:a,dur:a.end+.47});
  }
  c.fx('oakDraw',{x:c.ux,y:c.uy,x1:c.cx,y1:c.cy,a:a,dur:a.end+.32});
};
S.branch=function(c,from,to){
  c.fx('oakTwig',{x:from[0],y:from[1],x1:to[0],y1:to[1],dur:.31});
};
S.bowBeat=function(c,i,last){
  var a=c.story,id=c.ids&&c.ids[0],w=c.pos(id)||[c.cx,c.cy],dx=w[0]-c.ux,dy=w[1]-c.uy;
  var angle=Math.atan2(dy,dx);
  if(i)a.chase=id!==a.id;
  a.at=c.V.gclk;a.id=id;a.x=w[0];a.y=w[1];a.n=i+1;
  c.lunge().sfx('arrow');
  c.fx('oakHit',{x:w[0],y:w[1],angle:angle,big:a.big,len:Math.sqrt(dx*dx+dy*dy)*16,fin:last,dur:last?(a.big?.66:.45):.17,a:a});
  if(!simple(c.V))c.shake(last?(a.big?.34:.19):.12).light(w[0],w[1],last?35:20,gold,.54,.21);
  if(last){
    seal(c,w[0],w[1],angle);
    c.stop(simple(c.V)?.04:a.big?.08:.05).sfx('coinTick');
    c.ring(c.ux,c.uy,a.big?48:32,leaf,{dur:.38,rise:4});
  }else c.pose('back',.1,2);
};


function split(g,p,t,V){
  var pos=p.landing||[p.tx,p.ty-2],q=out(t*1.45),short=simple(V);
  place(g,pos[0],pos[1],p.axis==null?p.a:p.axis,short?.65:1);
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(1,j);
    if(!p.chase){
      place(g,7*q,2+7*q,-.79*q,1.17);
      poly(g,ink,[2,0,-8,4,-11,2,-26,2,-31,7,-40,7,-37,-1,-18,-2,-11,-1,-10,-3]);
      poly(g,gold,[0,0,-9,3,-9,1,-32,1,-36,0,-23,-1,-17,0,-9,-1]);
      poly(g,'#baf044',[-27,1,-31,5.5,-38,5.5,-36,1]);g.restore();
      stroke(g,-6,0,-45*q,16*q,5,3*(1-t),gold,cream);
    }
    stroke(g,0,0,37*q,21*q,-10*q,5*(1-t),fern,gold);
    for(var i=0;i<(short?2:4);i++)oak(g,(17*i-19)*q,7+(i%3*9+5)*q+sin(t*5+i)*5,j*(i+5*t),.58+i*.045);
    g.restore();
  }
  g.restore();
}

function sight(g,p){
  var r=1+(.34*(1-ramp(p.h*2)))+.12*p.pulse;
  g.translate(p.landing?p.landing[0]:p.tx,p.landing?p.landing[1]:p.ty-2);
  g.scale(r,r);
  if(p.aw){

    g.globalAlpha*=.88;
    g.scale(.93,1);
    g.beginPath();g.arc(0,0,19,0,pi*2);
    g.lineWidth=15;g.strokeStyle='#482820';g.stroke();
    g.lineWidth=12;g.strokeStyle='#e1ae62';g.stroke();
    g.lineWidth=6.7;g.strokeStyle='#c94129';g.stroke();
    g.lineWidth=1;g.strokeStyle='#ffdf9f';
    g.beginPath();g.arc(0,0,23.7,-2.97,-.4);g.stroke();
    for(var j=0;j<12;j++){
      g.rotate(pi/6);
      g.fillStyle='#8f552c';g.fillRect(22,-.5,3.8,1.1);
      g.fillStyle='#ffe0a1';g.fillRect(13,-1.7,2,1.4);
    }
    return;
  }
  for(var i=0;i<4;i++){
    g.rotate(pi/2);var d=13;
    poly(g,ink,[d-4,0,d+5,-5,d+4,0,d+5,5]);
    poly(g,gold,[d-2,0,d+3,-3,d+3,3]);
  }
}
M.solo.robinhood={scene:sight,delay:0,span:.68,draw:split,floor:0};


function plume(g,angle,r,w,s,lit){
  place(g,0,0,angle,1);g.scale(r/36,w/6);
  g.beginPath();g.moveTo(0,0);
  g.bezierCurveTo(15,-14,21,6+s,36,-5+s);
  g.bezierCurveTo(27,15+s,13,-1,0,3);
  g.fillStyle=lit?cream:'#cec6fa';g.strokeStyle=plum;g.lineWidth=1.6;g.stroke();g.fill();
  g.beginPath();g.moveTo(23,.1+s*.73);
  g.quadraticCurveTo(29,.5+s,36,-5+s);
  g.quadraticCurveTo(31,5+s,21,5+s*.65);
  g.lineTo(26,2+s);g.fillStyle=lit?rose:'#aa2853';g.fill();
  stroke(g,0,1,24,s*.62,-4,1.7,'#8372cc',ice);
  g.restore();
}
function pearl(g,x,y,r,small){
  if(!small)halo(g,x,y,r*3,'#3aacffcc');
  oval(g,x,y,r+1,r+1,ink);oval(g,x,y,r,r,ice);
  oval(g,x,y,r*.79,r*.79,'#3d4dac');
  oval(g,x+.15*r,y+.26*r,r*.54,r*.5,'#32cfff');
  oval(g,x-r*.3,y-r*.32,r*.31,r*.27,cream);
}

function foxHeight(V){return V.k&&V.H?Math.max(.84,Math.min(1,V.H/V.k/122)):1;}


paint('foxFan',0,function(g,p,f,V,x,y){
  var a=p.a,small=simple(V),t=f*p.dur,k=(a.big?1:.83)*(small?.73:1);
  g.translate(x,y-7);g.scale(k,k*.79*foxHeight(V));g.globalAlpha*=sat(t*11);
  if(!small)halo(g,0,-8,96,'#21113def');
  g.lineJoin='round';g.lineWidth=2.8;g.strokeStyle=plum;
  for(var i=8;i>=0;i--){
    var j=Math.ceil(i/2),s=i%2?-1:1,q=V.calmN?1:out((t-j*.027)*5);
    if(!q)continue;
    var w=small?0:sin(t*6-j*.84+s*.5),tip=(j?20:9)+6*w;
    place(g,0,0,s*j*(.31+.195*q),q*(1-.025*j+.025*w));g.scale(s,1);
    g.beginPath();g.moveTo(0,0);
    g.bezierCurveTo(-6,-15,-16,-36,-13,-52);
    g.quadraticCurveTo(-10,-73,tip,-78);g.quadraticCurveTo(9,-64,10,-49);
    g.quadraticCurveTo(13,-29,0,0);
    g.stroke();g.fillStyle=j%2?'#e7deff':cream;g.fill();
    g.beginPath();g.moveTo(-13,-52);
    g.quadraticCurveTo(-10,-73,tip,-78);g.quadraticCurveTo(9,-64,10,-49);
    g.lineTo(4,-55);g.lineTo(0,-47);g.lineTo(-5,-58);g.lineTo(-10,-49);
    g.fillStyle=j%2?'#d8295b':rose;g.fill();
    if(!small){

      poly(g,'#8a549559',[0,0,-6,-19,-12,-37,-12,-50,-8,-43,-9,-49,-3,-34,-3,-41,2,-27]);
      poly(g,'#ff6369',[-8,-59,-3,-68,tip-5,-76,3,-67,-4,-62,-2,-66]);
    }
    g.restore();
  }
});

function foxMask(g,k,h){
  place(g,0,-20*h,0,k);g.scale(1,h);
  g.lineWidth=2.8;g.strokeStyle=plum;g.lineJoin='round';
  g.beginPath();g.moveTo(0,17);
  g.bezierCurveTo(-14,8,-29,6,-25,-26);g.lineTo(-10,-14);
  g.quadraticCurveTo(0,-17,10,-14);g.lineTo(25,-26);
  g.bezierCurveTo(29,6,14,8,0,17);g.stroke();g.fillStyle=cream;g.fill();
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,rose,[22,-20,21,-9,13,-13]);poly(g,rose,[22,1,10,6,18,5]);
    poly(g,ink,[3,0,9,-7,20,-8,14,-1,9,1]);oval(g,10,-3,2.7,2.9,ice);
    g.restore();
  }
  poly(g,rose,[0,-14,3,-8,0,-3,-3,-8]);poly(g,ink,[-3,9,3,9,0,12]);
  g.restore();
}
paint('foxGather',1,function(g,p,f,V,x,y){
  var a=p.a,small=simple(V),n=a.n,q=sat((V.gclk-a.at)/.19),r=5+n*1.12;
  g.translate(x,y-22);
  if(a.big&&(V.calmN||f*p.dur>.09))foxMask(g,(small?.76:1)*(V.calmN?1:out((f*p.dur-.09)*5)),foxHeight(V));
  pearl(g,0,0,r,small);
  for(var j=0;j<(small?2:5);j++){
    var t=j*pi*.4+(V.calmN?0:f*(a.big?9:5)),d=r+4+(V.calmN?0:3*(1-q));
    star(g,d*cos(t),d*.74*sin(t),2,j%2?ice:cream);
  }
});
paint('foxThread',1,function(g,p,f,V,x,y){
  var small=simple(V),q=V.calmN?.6:ramp(f);
  g.globalAlpha*=sat((1-f)*3);
  g.translate(x,y-1);
  var dx=(p.x1-p.x)*16,dy=(p.y1-p.y)*16-21;
  var len=Math.sqrt(dx*dx+dy*dy),bend=p.sign*(5+len*.29);
  g.rotate(Math.atan2(dy,dx));
  stroke(g,0,0,len,0,bend,small?1.5:3.3,'#6663de',ice);
  star(g,len*q,bend*2*q*(1-q),small?2:3.3,cream);
});

paint('foxWake',1,function(g,p,f,V,x,y){
  var q=V.calmN?.65:out(f*1.8),small=simple(V),n=small?4:9;
  g.translate(x,y-22+21*q);g.scale(1,foxHeight(V));g.globalAlpha*=sat((1-f)*2);
  var r=6+q*(p.big?62:50)*(small?.7:1);
  if(!small)halo(g,0,0,44*(1-f)+1,'#46ceffb0');
  for(var i=0;i<n;i++){
    var angle=(i+.5)*2*pi/n-pi*.5+(q-1)*.85;
    place(g,cos(angle)*r,sin(angle)*r*.61,small?0:.24*sin(i+f*9),(small?.55:1)*(1-.36*f));
    g.beginPath();g.moveTo(0,8);g.bezierCurveTo(-9,6,-10,-1,-5,-10);
    g.quadraticCurveTo(-4,-6,-2,-6);g.quadraticCurveTo(-4,-16,5,-21);
    g.bezierCurveTo(1,-9,19,2,0,8);
    g.strokeStyle='#6547c7';g.lineWidth=3;g.stroke();g.fillStyle='#4ad9ff';g.fill();
    g.beginPath();g.moveTo(0,6);g.quadraticCurveTo(-7,2,1,-9);g.quadraticCurveTo(8,3,0,6);
    g.fillStyle=cream;g.fill();g.restore();
  }
  if(!p.big)pearl(g,0,-4*q,10*(1-f),small);
});
S.fox=function(c,big){
  var a=start(c,big),dur=a.end+.1;
  c.foxFan=c.fx('foxFan',{x:c.ux,y:c.uy,dur:dur,a:a});
  c.foxPearl=c.fx('foxGather',{x:c.ux,y:c.uy,dur:dur,a:a});
  c.sfx('dark').castPose(ice).pose('rise',a.beats[0],3);
};
S.foxBeat=function(c,i,last){
  var a=c.story;a.at=c.V.gclk;a.n=i+1;
  if(last){
    if(c.foxFan)c.foxFan.t=c.foxFan.dur;
    if(c.foxPearl)c.foxPearl.t=c.foxPearl.dur;
    c.fx('foxWake',{x:c.ux,y:c.uy,big:a.big,dur:.48});
    seal(c,c.ux,c.uy,c.u.face<0?pi:0);
    c.boom('boom').stop(.04).sfx('heal');
  }else{
    c.sfx('heart');
    c.hits(function(x,y,j){
      c.fx('foxThread',{x:x,y:y,x1:c.ux,y1:c.uy,sign:(i+j)%2?1:-1,dur:a.big?.15:.24,a:a});
    },simple(c.V)?2:6);
  }
};
function run(g,p,t,V){
  var pos=p.landing||[p.x,p.y],flip=cos(p.axis||0)<0?-1:1,short=simple(V);
  place(g,pos[0],pos[1],0,short?.72:1);g.scale(flip,1);
  var k=sin(t*pi),bound=sin(2*pi*t),dx=-24+49*ramp(t*1.43),dy=-14-21*k;

  var tilt=-.28*cos(t*pi),scale=.91+.16*k;
  place(g,dx,dy,tilt,scale);
  if(!short)halo(g,0,0,31,'#6325bbaf');
  for(var j=0;j<9;j++){
    var a=(j-4)*.22;
    place(g,-10,1,pi,1);
    plume(g,a*(.6+.55*k)+.23,27+6*cos(a*2+t*7),3.2,4*sin(a*4+t*8),j%2===0);g.restore();
  }
  var front=7+8*bound,rear=-17-7*bound;
  stroke(g,6,2,10-front*.42,11,5,4,plum,'#c1b3f0');
  stroke(g,-7,0,-5,11,6,4,plum,'#c1b3f0');
  poly(g,plum,[-14,-3,-4,-5,5,-4,7,-15,13,-10,17,-14,17,-7,23,-3,17,1,12,1,9,6,front+5,7,front+2,9,7,9,2,4,-6,5,-9,8,rear,9,rear+2,6,-13,4]);
  poly(g,cream,[-13,-2,-6,-4,5,-3,8,-13,13,-8,16,-12,16,-6,22,-3,16,-1,11,0,8,5,front+4,7,7,8,2,3,-7,3,-10,7,rear+1,8,-12,4]);
  poly(g,rose,[9,-10,13,-6,10,-6]);poly(g,rose,[5,-3,9,1,10,0,9,5,4,1]);
  poly(g,ink,[12,-6,17,-4,14,-3]);poly(g,ink,[19,-4,23,-3,20,-2]);
  g.restore();
  var f=ramp((t-.58)/.39),bx=dx+22*scale*cos(tilt),by=dy+22*scale*sin(tilt);
  if(f>0)stroke(g,bx,by,0,-4,9,3*(1-f),plum,ice);
  pearl(g,bx*(1-f),by*(1-f)-4*f+8*sin(f*pi),4.7-2*f,short);
  g.restore();
}

function scent(g,p){
  g.translate(p.x,p.y+5);g.scale(1,.49);g.globalAlpha*=.78*(1-p.tail);
  for(var i=0;i<3;i++){
    g.rotate(pi*2/3);
    place(g,0,0,p.h*2.5,1);
    var d=32-16*p.h+14*p.tail;
    stroke(g,d,-10,4,d,23,3,plum,ice);g.restore();
  }
}
M.solo.gumiho={scene:scent,delay:0,span:.86,draw:run,floor:0};
})(DS);

;document.getElementById('firstLight').parts++;
