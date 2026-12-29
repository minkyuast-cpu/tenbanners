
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

function bless(V,p,e) {
  var w=V.vu[e.id], u=w&&w.u, b=u&&u.buffs&&u.buffs[e.s];
  if(!b || b.p<=0 || u.side!==p.side || u.dead) return;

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

      var prev=events[i-1];
      if(p && prev && prev.t==='wiMark' && prev.k==='gather' && prev.id===p.caster) {
        for(var b=i-2;b>=0 && events[b].t==='buff' && events[b].s==='def';b--){
          if(prev.ids.indexOf(events[b].id)>=0)bless(V,p,events[b]);
        }
      }
    } else if(e.t==='ultPulse') {

      p=locate(V,e);
      if(p) { p.t=Math.max(p.t,e.at); p.mark=p.t; }
    } else if(e.t==='beat') {
      p=locate(V,e);
      if(!p)continue;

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


A.finishPreview=function(V){return V.skillPreview&&V.lowFx&&V.fxK===1&&!V.calmN;};
A.tick=function(V,d) {
  if(!V.scenes)return;
  if(V.calmN||(V.lite&&!A.finishPreview(V))){V.scenes.length=V.blessings.length=0;return;}
  var i,p,m,v;
  for(i=V.scenes.length-1;i>=0;i--){
    p=V.scenes[i];

    if(!p.struck || !p.qid)p.t+=d;
    if(p.struck){p.mark=p.t;p.struck=false;}
    if(p.t>=p.dur){V.scenes.splice(i,1);continue;}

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

(function(A){
'use strict';

A.register('inf',{
  kimyusin:      ['bastion',2,'rush'],
  jeanne:        ['standard',0,'buff'],
  musashi:       ['draw',0,'counter'],
  gyebaek:       ['dance',0,'strike'],
  liubei:        ['standard',1,'buff'],
  caesar:        ['breach',0,'rush'],
  tanjiro:       ['current',2,'strike'],
  jonsnow:       ['bastion',1,'field'],
  arthur:        ['pinion',0,'strike'],
  cheokjungyeong:['breach',1,'rush'],
  seongdol:      ['bastion',0,'field'],
  soro:          ['dance',1,'rush'],
  stibu:         ['reel',0,'flight'],
  gandal:        ['effigy',2,'summon'],
  bucky:         ['breach',2,'strike'],
  redg:          ['breach',3,'rush'],
  wolvie:        ['effigy',3,'avatar'],
  mihawk:        ['draw',1,'rush'],
  trunks:        ['reel',3,'rush'],
  himmel:        ['dance',3,'field'],
  ichigo:        ['pinion',3,'flight'],
  giyu:          ['current',0,'channel'],
  rengoku:       ['current',1,'avatar'],
  junghyuk:      ['sky',0,'channel'],
  igris:         ['bastion',3,'strike'],
  hooni:         ['effigy',0,'avatar'],
  batman:        ['effigy',4,'avatar'],
  wonder:        ['reel',1,'channel'],
  gimli:         ['reel',2,'flight'],
  shanks:        ['pinion',2,'rush'],
  sasuke:        ['draw',3,'counter'],
  yoriichi:      ['current',3,'rush'],
  yuta:          ['effigy',1,'summon'],
  chahaein:      ['dance',2,'rush'],
  luke:          ['pinion',1,'strike'],
  boromir:       ['standard',2,'buff'],
  brienne:       ['standard',3,'counter'],
  gamora:        ['draw',2,'strike'],
  puss:          ['breach',4,'rush']
},function(g,p,D){
  var pi=Math.PI,tau=pi*2,C=Math.cos,S=Math.sin,sat=D.sat,abs=Math.abs;
  var v=p.v,H=p.hue,L=p.light,B='#191733',W='#fffef0',u=p.h,z=p.tail,t=p.t,m=p.aw;
  var pulse=p.pulse,beat=p.beat,reach=p.len,snap=sat((u-.72)/.28),slam=snap*snap,fade=1-z;
  var i,j,n,a,b,s,k,w,r,q,d,x,y,h,f;
  function at(x,y,a){
    g.save();g.translate(x,y);g.rotate(a);
  }
  function shape(c,o){
    var alpha=g.globalAlpha;
    g.globalAlpha*=sat(o);g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var i=4;i<arguments.length;i+=2)g.lineTo(arguments[i],arguments[i+1]);
    g.closePath();g.fillStyle=c;g.fill();g.globalAlpha=alpha;
  }
  function bow(c,o,x,y,b,d,i,j,dx,dy){
    var alpha=g.globalAlpha;
    g.globalAlpha*=sat(o);g.fillStyle=c;g.beginPath();g.moveTo(x,y);
    g.quadraticCurveTo(b,d,i,j);g.quadraticCurveTo(b+dx,d+dy,x,y);g.fill();g.globalAlpha=alpha;
  }
  function steel(x,y,a,r,w,o){
    at(x,y,a);g.globalAlpha*=sat(o);
    shape(B,1,-6,-1.5,0,-1.5,2,-w-1,r+1,0,3,w+1,0,1.5,-6,1.5);
    shape(H,1,0,0,3,-w,r,0,3,w);shape(L,1,0,0,3,-w,r,0,4,.5);
    shape(L,1,2,-w-3,1,-1,2,w+3,-1,w+1,-1,-w-1);g.restore();
  }
  function shield(x,y,r,o,heal){
    at(x,y,0);g.scale(r,r);g.globalAlpha*=sat(o);
    shape(L,1,-6,-4,0,-6,6,-4,5,2,0,7,-5,2);
    shape(H,1,-4.6,-3,0,-4.6,4.6,-3,3.7,1,0,5,-3.7,1);
    if(heal)shape(W,1,-1,-3,1,-3,1,-1,3,-1,3,1,1,1,1,3,-1,3,-1,1,-3,1,-3,-1,-1,-1);
    else shape(W,1,-3,.5,0,-3.5,3,.5,1,0,1,3,-1,3,-1,0);
    g.restore();
  }
  function fist(x,y,a,r,claw){
    at(x,y,a);g.scale(r,r);
    shape(B,1,-10,-5,1,-7,6,-4,6,4,2,7,-10,5,-7,0);
    shape(H,1,-8,-4,2,-5,5,-3,4,4,-8,4,-5,0);
    shape(L,1,-8,-4,1,-5,-2,-2,-6,-1,-3,2,-8,4);
    for(var i=-1;i<=1;i++){
      var f=i*3;
      if(claw)bow(L,1,1,f,9,f+i*3,16-abs(i)*4,f+1,0,4);
      else shape(L,.95,2,f-1,5,f-1,5,f+1,1,f+1);
    }
    g.restore();
  }
  at(p.x,p.y,0);
  switch(p.mode){
    case 'standard':

      k=1-Math.pow(1-u,3);b=S(t*13);q=m?sat((u-.28)*2):0;
      if(v===2){
        at(0,-9-8*k,-.14-.33*k);
        bow(H,1,-11,1,7,5,12,-10,0,18);bow(L,1,-11,1,6,8,12,-10,1,5);
        shape(L,1,9,-9,13,-12,20,-4,16,0,7,-6);shape(B,1,12,-10,18,-4,13,-6);
        g.restore();
        for(i=0;i<(m?3:2);i++){
          r=8+26*sat(1.6*u-.3*i)+9*z;
          bow(L,fade,10+r*.35,-22-r*.44,10+r,-21,10+r*.35,-21+r*.44,5,0);
        }
      }else if(v===3){
        steel(3,3,pi*(1.35+1.15*k),21,2.8,fade);
        shield(-9,-17+19*k-q*9,1.5+.42*q,1,false);
      }else{
        at(-7,7-11*(1-k),-.43*(1-k));
        D.line(g,0,0,0,-34,2,B,1);D.line(g,-.5,0,-.5,-34,1,L,1);
        shape(L,1,0,-39,3,-33,0,-31,-3,-33);
        for(i=0;i<(v===1?2:1);i++){
          s=i?-1:1;w=(4+19*k+5*q)*s;h=i?-25:-31;
          shape(H,1,0,h,w*.53,h-2,w,h+b*3,w*.68,h+5+b,w,h+10+b*3,w*.5,h+8,0,h+11);
          bow(L,1,0,h+1,w*.44,h-3,w,h+1+b*3,-2,5);
          shape(L,1,8*s,h+2,11*s,h+4,8*s,h+8,5*s,h+4);
        }
        g.restore();
      }
      if(m)for(s=-1;s<=1;s+=2)for(j=0;j<3;j++)
        bow(j===1?L:H,.88*q,s*5,6,s*17,-2+j*5,s*(30-4*j)*q,-21+10*j,5*s,10);
      if(v!==3)for(i=0;i<p.targets.length;i++){
        d=p.targets[i];q=sat((u-.055*i)*2.3);
        shield(d.x-p.x,d.y-p.y-8-q*6-z*5,(.69+.19*m)*q,fade*q,v===1);
      }
      break;
    case 'effigy':

      k=sat(u*(v===0?4:3));y=-7-12*k+6*slam+5*z;x=beat<0?0:(beat%2?1:-1)*pulse*3*(1-snap);
      at(x,y,.045*x);g.globalAlpha*=.93*fade;
      for(s=-1;s<=1;s+=2){
        g.save();g.scale(s,1);r=10+6*k;
        if(v===4){
          w=6+k*(12+11*(m?S(t*17)*.35:0))+8*snap;
          shape(B,1,3,2,w*.55,-6,w,-11+13*slam,w-6,6,w-9,4,w*.48,16,6,11);
          bow(L,.85,3,3,w*.5,-5,w,-11+13*slam,1,4);
        }else{
          bow(H,.78,1,3,r+11,-6,r,17,2,-15);
          shape(L,.95,5,1,r,-3,r+3,4,r,1,7,4);
        }
        if(v===1)bow(L,1,1,1,12,-6,8,-15,7,7);
        if(v===2||v===3)shape(H,1,1,-5,10,-13,6,-2,2,0);
        g.restore();
      }
      shape(B,1,-8,-4,0,-8,8,-4,6,4,0,10,-6,4);
      shape(H,1,-7,-4,0,-7,7,-4,4,-1,0,6,-4,-1);
      shape(L,1,-6,-3,0,-1,6,-3,4,0,1,1,0,6,-1,1,-4,0);
      if(m)shape(W,1,0,-13,2,-7,0,-4,-2,-7);
      for(s=-1;s<=1;s+=2){
        f=beat<0?0:(beat%2?1:-1)===s?pulse:0;
        w=(13+7*k+5*f)*(1-slam);h=10+f*11-6*snap;
        if(v===0){w+=slam*(m?29:17);h+=(m?-3:12)*slam;}
        else if(v===1){w+=slam*6+(m?23*z:0);h+=slam*(m?2:15);}
        else if(v===2){w+=slam*15;h+=slam*7;}
        else {w+=slam*(m?10:16);h+=slam*8+(m?s*7*S(pi*snap):0);}
        bow(H,.84,9*s,4,s*(w+8),h-12,w*s,h,-s*10,6);
        if(v===2)steel(s*w,h,s<0?pi+.8-f:1.1-f-2*slam,12+12*snap,m?3:1.7,1);
        else fist(w*s,h,v===0?(s<0?pi:0)+s*(.6-.7*slam):1.57+s*(.25+slam*1.1),.74+.25*k,v===3||v===1&&m);
      }
      if(m&&v===4)for(i=0;i<5;i++){
        a=i*1.26-t*7;at(C(a)*23,10+13*S(a),a+1.7);
        shape(B,.96,2,0,-3,-7,4,-3,7,0,4,3,-3,7);g.restore();
      }
      if(v===1&&m)D.glow(g,0,11,5+15*snap+17*z,L,.65*snap);
      g.restore();break;
    case 'bastion':

      if(v===0){
        for(s=-1;s<=1;s+=2){
          k=sat((t-(m?.18:s<0?.15:.55))/.25);x=s*(6+16*(1-k)+4*pulse*(m?1:-.35));
          at(x,-4+11*slam,s*.3*(1-k));
          shape(B,.87,-6,12,-6,-12,-3,-12,-3,-9,3,-9,3,-12,6,-12,6,12);
          shape(H,.96,-5,-8,5,-8,5,10,-5,10);shape(L,1,-5,-8,5,-8,5,-6,-3,-6,-3,10,-5,10);
          for(i=-1;i<=1;i++)D.line(g,-4,i*5+2,4,i*5+2,1,B,.7);
          g.restore();if(m)shield(x+s*9,-7+8*slam-3*pulse,1.1,k,false);
        }
        if(u>.9)shield(0,1,1.2+z,snap,false);
      }else if(v===1){
        for(i=0;i<7;i++){
          a=(i/7)*tau+(m?-3:2)*u;r=9+13*sat(u*4)+11*z;
          at(C(a)*r,4+S(a)*r*.55,a-pi/2);h=(8+7*u)*(1-z*.7);
          shape(H,.91,-4,0,0,-h,4,0,0,4);shape(L,1,0,-h,4,0,0,3);
          g.restore();
        }
        if(m)shield(-8,-4*z,1.5,slam,false);
      }else{
        g.rotate(p.a);n=v===2&&!m?2:3;
        for(i=0;i<n;i++){
          x=reach*(i+1)/(n+.3);q=sat((t-(v===2?.4:.42)+.19-i*(v===2?.2:.16))/.19);
          if(v===3&&!m)q=sat((u-.55)*4-i*.38);
          k=sat((slam*reach-x+10)/14);h=q*(10+3*(i%2));
          for(s=-1;s<=1;s+=2){
            at(x,s*(2+9*k),s*k*.5);g.scale(1,s);g.globalAlpha*=q;
            if(v===2){
              shape(B,.95,-8,0,-3,h,1,h+3,8,0);shape(H,1,-7,0,-1,h+1,2,0);
              shape(L,.95,-1,h+1,2,h-1,6,0);
            }else if(m)steel(0,0,1.06+.51*k,h+5,2.5,fade);
            else shape(L,fade,-10,0,-3,5,0,3,7,h,1,0);
            g.restore();
          }
        }
        x=slam*reach;steel(x,0,(v===2?-1.5:1.9)*(1-snap),17+8*m,3,fade);
      }break;
    case 'breach':
      g.rotate(p.a);k=1-Math.pow(1-u,v===1?2:3);x=k*reach;
      y=(v===1?-14:S(tau*u)*(v===4?8:0))*S(pi*u);
      if(m&&v===0)for(s=-1;s<=1;s+=2)steel(x-11,s*(12-6*k),s*(1-k)*1.6,13,1.7,fade);
      if(v===4&&m)for(i=1;i<9;i++)D.spark(g,x*i/9,6*S(i*.78+u*6),2-k,L,fade);
      for(s=-1;s<=1;s+=2){
        bow(H,.8*fade,-5,5*s,x*.57,y+s*(m?17:10),x,y,-3,s*6);
        bow(L,fade,-1,s*4,x*.56,y+s*9,x,y,0,s*2.5);
      }
      at(x,y,0);
      if(v===2||v===3){
        if(m)for(s=-1;s<=1;s+=2)bow(L,1,0,0,-8,s*20,13,s*10,1,-s*10);
        if(v===2)fist(2,0,-.58*(1-k),1.45,m);
        else{shield(5,0,1.67,1,false);bow(H,1,2,-15,25,1,2,15,-10,0);}
      }else if(v===1){
        g.rotate(u*(m?tau:pi));bow(L,1,-10,13,39,0,-13,-13,-12,3);
        steel(3,2,.23,16,3,1);if(m)steel(-4,-2,pi+.23,16,3,1);
      }else{
        steel(0,0,v===4?.56*(1-k):0,18+6*k,v===4?1.2:3.5,1);
        n=v===4?4:2;
        for(s=-1;s<=1;s+=2)for(i=0;i<n;i++){
          h=s*(6+i*2+5*z);w=9+4*i+6*m;
          bow(i%2?L:H,.94,-i*3,0,-w,h,-w-6,h*(m?1.8:1),-2,-s*6);
        }
      }g.restore();break;
    case 'reel':
      g.rotate(p.a);
      if(v===1){
        q=sat(t/.34);x=reach*q*(1-.52*slam);w=14-11*sat((t-.34)*5);
        for(s=-1;s<=1;s+=2){
          if(m){
            fist(5,s*(4+9*(1-pulse)*(1-slam)),-s*.64,.78,false);
            k=(beat+1+pulse*.15)/p.count;
            bow(L,fade,5,-s*6,reach*.45,s*(13+8*slam),reach*k,0,2,-s*7);
          }else{
            bow(H,fade,0,0,x*.5,s*19*(1-snap),x,0,0,s*5);
            bow(L,fade,x,0,x+22,s*2*w,x+8,0,-15,1);
          }
        }
      }else{
        k=v===0?sat(t/.52)-sat((t-(m?.8:.52))/.34)+(m?.5*slam:0):sat((u-(v===3&&m?.35:.15))/.85);
        x=reach*k;y=v===0?(m?9*S(22*t):9*S(u*tau))*S(k*pi):-abs(S(k*pi*(v===2&&m?2:4)))*(m?18:8);
        bow(H,.8,-2,0,x*.5,y-5,x,y,0,9);at(x,y,(m?-1:1)*tau*u*2);
        if(v===0){
          g.scale(1,.72+.26*C(t*15));shield(0,0,1.46,1,false);
          for(s=-1;s<=1;s+=2)bow(L,1,0,10*s,20*s,0,0,-10*s,5*s,0);
        }else if(v===2){
          D.line(g,-12,0,9,0,3,B,1);D.line(g,-11,-1,9,-1,1,L,1);
          for(s=-1;s<=(m?1:-1);s+=2){
            shape(H,1,1,0,2,6*s,-1,9*s,14,12*s,11,5*s,10,0);
            bow(L,1,-2,9*s,7,14*s,14,12*s,-1,-7*s);
          }
        }else if(m)for(i=0;i<3;i++){
          g.rotate(tau/3);bow(H,1,-6,0,1,-20,10,3,-2,20);bow(L,1,-4,1,3,-11,7,4,1,9);
        }else steel(0,0,0,15,2.5,1);
        g.restore();
        if(v===3&&snap>0)steel(reach*slam,0,0,m?20:9,m?3:1.5,snap);
      }break;
    case 'current':
      if(v===2&&!m){H='#167bd9';L='#c2fcff';}
      if(v===0&&!m){
        k=sat(u*2);x=19*k+10*z;
        bow(H,.95,-x,6,0,4,x,6,0,6*(1-u)+3);bow(L,1,-x,6,0,4,x,6,0,2);
        steel(-6,5,-1.4+slam*1.25,16+11*slam,1.7,1);
      }else{

        if(v>1){g.rotate(p.a);g.translate(reach*sat(u*(v===3?2:1.7)),0);}
        n=v===3?(m?12:6):5;d=v===0?1.8:v===1?1.18:v===2?(m?-2:1.6):(m?1.8:1);
        for(i=n-1;i>=0;i--){
          a=((v===3?tau/n:.72)*-i)+u*tau*d-.7+z;
          r=(v===0?11+10*u-i:v===1?18+4*pulse:v===2?11:15)+7*z;
          at(C(a)*r,S(a)*r*.72,a+1.57);
          bow(H,fade,-17,6,-7,-7,4,0,0,14-i*.36);
          bow(L,fade,-16,5,-7,-6,5,0,1,5);
          if(!i&&m&&v<2){
            shape(B,1,-8,0,-10,-10,-2,-6,5,-5,10,-1,7,1,3,0,7,5,-3,5);
            shape(H,1,-10,-9,0,-5,4,-5,8,-2,2,-1,0,3,-7,3);
            shape(L,1,-3,-3,3,-2,0,0);shape(L,1,6,0,8,0,7,3);
            if(v===0)bow(L,1,-2,-4,-12,-9,-17,-5,3,6);
            else for(j=0;j<3;j++)shape(B,.92,-5+j*2,-5,-4+j*2,-1,-3+j*2,-5);
          }
          g.restore();
        }
        if(v===1&&!m)for(s=-1;s<=1;s+=2)bow(L,slam,0,8,s*16,-8,0,-31*slam,-12*s,1);
      }break;
    case 'dance':
      g.rotate(v===3?0:p.a);n=v===0?2:v===1?3:v===2?(m?5:3):(m?4:2);
      for(i=0;i<n;i++){
        a=tau*(i/n+u*(m?1.75:1));s=i%2?1:-1;r=11+4*pulse;
        x=r*C(a);y=r*S(a)*.8;
        if(v===1||v===2){
          k=slam*reach;x=x*(1-snap)+k;y=y*(1-snap)+(v===1?(i-1)*(m?6:9):5*S(i*tau/n))*snap;
          if(v===1&&!m)y+=s*7*S(snap*pi);
        }
        at(x,y,(a+1.57)*(v===1||v===2?1-snap:1));
        bow(v===0?L:H,fade,-16,9,-8,-7,7,0,-1,10);
        if(v<2)steel(0,0,v===1&&!m?(i-1)*snap*.45:0,11+4*snap,2,1);
        else{bow(L,1,-7,2,1,-9,7,1,0,14);D.spark(g,3,-1,2+pulse,L,fade);}
        g.restore();
      }
      if(v===3||v===2&&m){
        x=v===2?reach*slam:5;y=-17-(m?23:4)*S(pi*snap)+10*slam;
        steel(x,y,1.57,13,2+2*m,v===2?snap:1);
      }else if(v===0&&m)steel(-6,4,pi*(1+u*2),24,3,fade);
      break;
    case 'draw':
      if(v===3&&m){
        for(s=-1;s<=1;s+=2){
          at(p.tx-p.x,p.ty-p.y,0);g.scale(s,1);
          h=26*sat(u*2.3)+11*slam;
          shape(H,.92,-5,-39,8,-24,2,-20,13,-15,0,h-38,6,-14,-4,-18,1,-23);
          shape(L,1,0,-33,5,-24,0,-19,10,-15,0,h-38,7,-14,-2,-19,3,-23);g.restore();
        }
      }
      g.rotate(p.a);x=reach*sat(u*(v===2?2.2:1.2));q=(beat%2===0?1:-1)*pulse;
      if(v===0){
        if(m)for(s=-1;s<=1;s+=2)bow(L,fade,0,s*8,x*.5,-s*18,x,0,-4,s*8);
        for(s=-1;s<=1;s+=2){
          a=s*(1.5-1.9*sat((t-(s<0?.23:0))/.19)+1.5*z*m+(m?.42*C(t*16):0));
          steel(x*.58,s*5,a,13+reach*.48,2.2,1);
        }
      }else if(v===1){
        for(i=0;i<(m?4:2);i++){
          at(x-i*3,0,(1-snap)*(q*.8-i*.42));
          h=13+slam*10;bow(B,fade,-8,-h,18,0,-8,h,-14,0);bow(L,fade,-8,-h,18,0,-8,h,-3,0);g.restore();
        }
        steel(x,0,-1.6+2*slam,19+m*9,3,fade);
      }else if(v===2){
        k=sat(u*2);steel(x-9,3,0,9,2,fade);steel(x,3,pi*(k-1)-.4,13+7*m,2,1);
        if(m)bow(L,fade,-4,-9,x,-13,x+14,6,1,7);
      }else{
        if(!m)shape(L,fade,0,0,x*.5,-6,x*.42,-1,x+7,0,x*.31,3,x*.35,0);
        steel(x*.6,0,-1.27+1.9*snap,13+8*u,2,1);
      }break;
    case 'pinion':
      g.rotate(p.a);x=reach*sat(u*(v===2?slam:1.6));n=v===3?3:4;
      for(s=-1;s<=1;s+=2){
        at(x,0,0);g.scale(1,s);
        for(i=0;i<n;i++){
          h=(5+i*3)*(1+pulse*.3);w=(v===3?18:v===1?7:13)+i*3;
          if(v===3||v===1)bow(i===0?L:H,.9,-w,h+7,10-i*3,h,3-i*4,0,-8,2+6*slam*m);
          else if(v===2&&m)bow(i%2?L:H,.9,1,1,-7,h*.5,-w,3+i*2,-2,7);
          else bow(i%2?L:H,.92,0,2,-w,h,-w+5*i,h+(m?13:7),9,-3);
        }
        g.restore();
      }
      if(v===1&&m)for(s=-1;s<=1;s+=2)bow(L,fade,0,0,x*.5,s*(12-9*slam),x,0,0,s*5);
      if(v===0&&m)for(s=-1;s<=1;s+=2)steel(x-10,s*9,-s*.7*(1-snap),14,1.8,fade);
      if(v===3&&m)for(i=0;i<3;i++){
        x=reach*(i+1)/4;for(s=-1;s<=1;s+=2)bow(L,snap,x-5,13*s,x+1,6*s,x+4*s,(12-16*slam)*s,9,1);
      }else if(v!==3)steel(x*.7,0,(v===2?1.2:1.8)*(1-sat(u*3))+.5*pulse*(beat%2?-1:1),12+x*.31,1.8+1.2*(v===0),1);
      break;
    case 'sky':

      if(!p.steel||p.steel.cut)break;
      g.scale(C(p.a)<0?-1:1,1);
      at(1+2*pulse,-2-pulse,-.23-.19*snap-.12*pulse);
      shape(B,1,1,-1.7,-17,-1.3,-20,-.3,-17,1.3,1,1.7);
      shape(H,1,0,-.9,-17,-.6,-18,0,0,.1);
      shape(p.steel.c.gold,1,1,-2,-1,-2,-1,2,1,2);
      g.restore();break;
  }
  g.restore();
});
})(DS.direction);

(function (A) {
'use strict';
A.register('mag', {
  zhugeliang:['conduit',0,'channel'], endeavor:['conduit',1,'rush'],
  frieren:['conduit',2,'channel'], harry:['conduit',3,'channel'],
  merlin:['fusion',0,'flight'], sentry:['fusion',1,'strike'],
  jongin:['fusion',2,'flight'], denken:['fusion',3,'strike'],
  jeongyakyong:['suspension',0,'trap'], newton:['suspension',1,'field'],
  byeol:['suspension',2,'flight'], jogo:['suspension',3,'field'], hermione:['suspension',4,'trap'],
  sejong:['brocade',0,'buff'], jeonwoochi:['brocade',1,'flight'],
  reed:['brocade',2,'trap'], gangrim:['brocade',3,'trap','#e92c52','#ffce8c'],
  zatanna:['brocade',4,'trap'], saruman:['brocade',5,'channel'],
  yoda:['bastion',0,'counter'], gandalf:['bastion',1,'buff'], mcgonagall:['bastion',2,'summon'],
  toru:['orrery',0,'field'], law:['orrery',1,'field'], curie:['orrery',2,'field'],
  magneto:['flux',0,'channel'], wanda:['flux',1,'channel'],
  rai:['flux',2,'field'], yamamoto:['flux',3,'strike'],
  elssa:['facets',0,'field'], shoto:['facets',1,'strike'],
  rukia:['facets',2,'field'], mera:['facets',3,'strike'],
  youngu:['breach',0,'summon'], euljimundeok:['breach',1,'trap'], jiraiya:['breach',2,'summon'],
  dumbledore:['pinion',0,'summon'], jeangrey:['pinion',1,'strike'], megumi:['pinion',2,'summon']
}, function (g,p,D) {
  var v=p.v,m=p.mode,aw=p.aw,H=p.hue,L=p.light,K='#201535',W='#fffdf4',S=D.sat;
  var pi=Math.PI,tau=2*pi,sin=Math.sin,cos=Math.cos,abs=Math.abs;
  var h=p.h,t=p.t,u=p.tail,o=u*(2-u),lift=sin(pi*u),hit=p.pulse,d=p.len;
  var i,n,s,a,b,k,r,w,z,x,y,X,Y,q,c;
  function at(x,y,a) { g.save(); g.translate(x,y); if(a) g.rotate(a); }
  function poly(c,f) {
    var old=g.globalAlpha; g.globalAlpha*=S(f); g.beginPath(); g.moveTo(arguments[2],arguments[3]);
    for(var j=4;j<arguments.length;j+=2) g.lineTo(arguments[j],arguments[j+1]);
    g.closePath(); g.fillStyle=c; g.fill(); g.globalAlpha=old;
  }
  function line(x,y,X,Y,w,c,f) { D.line(g,x,y,X,Y,w,c,f); }
  function bend(x,y,k,l,X,Y,w,c,f) {
    if(w<=0||f<=0) return;
    var old=g.globalAlpha; g.globalAlpha*=S(f); g.strokeStyle=c; g.lineWidth=w;
    g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(k,l,X,Y); g.stroke(); g.globalAlpha=old;
  }
  function bead(x,y,r,c,f) {
    var old=g.globalAlpha; g.globalAlpha*=S(f); g.fillStyle=c;
    g.beginPath(); g.arc(x,y,r,0,tau); g.fill(); g.globalAlpha=old;
  }
  function shield(c,l) {
    poly(K,.86,-7,-6,0,-9,7,-6,6,3,0,10,-6,3);
    poly(c,.94,-6,-5,0,-8,6,-5,5,2,0,8,-5,2);
    poly(l,.97,-5,-4,0,-7,5,-4,0,-2,0,6,-3,1);
    line(1,4,4,0,1,l,.94);
  }

  if(m==='conduit') {
    at(p.x,p.y,p.a);
    var first=v===0?(aw?.45:.4):v===1?(aw?.6:.4):v===2?(aw?.5:.38):(aw?.62:.3);
    var charge=S(t/first),fire=S((t-first+.15)/.15),last=S(6*h-5)*(1-o);
    if(v===3&&!aw) { H='#ec2445'; L='#ffcf90'; }
    x=Math.min(d*.48,11)-2*hit; X=x+(d-x)*fire;
    if(!v) {
      for(i=-3;i<=3;i++) {
        at(5,0,i*(.04+.26*charge)*(1-.66*o)+.24*sin(12*t));
        poly(i%2?L:H,.88,0,0,12,-2.6,16,0,12,2.6); line(0,0,13,0,.8,K,.8); g.restore();
      }
    } else if(v===1) {
      for(s=-1;s<=1;s+=2) poly(H,.92,8,0,-8,s*9,-5,s*5,-12-15*charge,s*(5+3*sin(29*t)),-5,0);
    } else if(v===3) {
      line(-3,6,x,0,3,K,1); line(-3,5,x,-1,1.3,L,1);
    }
    D.glow(g,x,0,6+9*charge,H,.66); D.spark(g,x,0,3+6*hit,L,.93);
    n=v===2?(aw?6:4):v===3?2:3;
    for(i=0;i<n;i++) {
      k=i-(n-1)/2; y=k*(v===2?6:10)*charge*(1-last); b=x-abs(y)*.35;
      q=v===2?S(1-abs(t-first-i*(aw?.08:.10))/.14):.62+.36*cos(t*18+i*2);
      if(v===2) {
        at(b,y,.24*sin(i+7*t)); poly(H,1,-3,0,0,-4,4,0,0,4); poly(L,1,-2,0,0,-3,1,0,0,2); g.restore();
      }
      Y=v<2?sin(20*t+i)*5:0;
      w=v===2?y*.52:y*(1.5+.5*cos(t*18))+Y;
      bend(b,y,(b+X)/2,w,X,Y,2+2*q,H,q*fire*(1-o));
      bend(b,y,(b+X)/2,w,X,Y,.65+q,L,q*fire*(1-o));
    }
    w=(1-o)*(v===2?.8:1.8+2*hit)+(aw?10:6)*last;
    line(x,0,X,0,w*1.8,H,.55*fire); line(x,0,X,0,w*.72,W,.98*fire);
    if(aw&&v===2) { line(d,0,d-56*sin(p.a),-56*cos(p.a),14*last,H,.65); line(d,0,d-56*sin(p.a),-56*cos(p.a),5*last,W,.96); }
    if(aw&&v===3) {
      for(s=-1;s<=1;s+=2) {
        b=X-10*charge; line(X,0,b,13*s,2,L,.96); line(b,13*s,b-9,s*15,1.6,L,.9);
        line(b,13*s,b+4,s*20,1.5,W,.9); line(b+4,7*s,b-7,9*s,1.2,W,.94);
      }
    }
    if(v<2) {
      for(i=0;i<3;i++) {
        q=(t*3+i/3)%1; at(x+(X-x)*q,aw&&!v?6*sin(q*tau):0);
        if(aw&&!v) { g.rotate(tau*q); poly(H,fire*(1-o),-8,-10,6,-1,9,8,0,4,-6,7); }
        if(aw&&v) g.scale(1.8,.5+1.4*(1-q));
        poly(L,(1-o)*fire,-8,-6,3,0,-8,6,-3,0); g.restore();
      }
    }
    D.spark(g,X,0,4+9*hit+6*last,L,fire); g.restore(); return;
  }

  if(m==='fusion') {
    at(p.x,p.y,p.a);
    q=S(h*(v===1&&aw?2:1)); k=S((q-.25)/.75); b=v===1&&aw?S(2*h-1):o;
    x=d*k*k-6*sin(pi*q)+7*o; n=v===0?2:v===1?5:3;
    for(i=0;i<n;i++) {
      a=tau*i/n+5*q; r=(1-k)*13+(aw?15:6)*sin(pi*b);
      X=x+r*cos(a); Y=r*sin(a); c=v===0?(i?'#ee304b':'#2f99ff'):H;
      bend(0,0,x*.7-r*sin(a),2*Y,X,Y,3,c,.78*(1-o));
      bead(X,Y,3+sin(pi*b),c,.96); bead(X-1,Y-1,1.5,L,1);
    }
    at(x,0); w=1+.4*hit+.45*sin(pi*b); g.scale(w,w);
    if(v===2) {
      poly(H,.98,-32,-4,-14,-2,-20,-8,-4,-4,6,0,-7,5,-24,6,-13,2);
      poly(L,1,-19,0,-6,-2,-12,-5,5,0,-12,5,-6,2);
      if(aw) for(s=-1;s<=1;s+=2) bend(-22,10*s,-5,11*s,5,0,2,W,.88);
    } else if(v===1||v===3&&aw&&h>.68) {
      poly(H,.95,-14,-5,-6,-6,-4,-9,4,-8,7,-3,6,6,1,8,-8,5,-14,5);
      for(i=-2;i<=1;i++) line(0,i*3+1,5-abs(i),i*3+1,2,L,.96);
      poly(L,1,-4,2,0,0,5,4,0,6,-6,5); line(-9,-4,-9,4,2,L,.9);
    } else if(v===3) {
      g.rotate(-p.a);
      for(i=0;i<5;i++) { y=6-5*i; r=5+2*i+3*o; bend(-r,y-3,4*cos(i+32*t),y+6,r,y-6,2+i*.4,i%2?H:L,.88); }
    } else {
      bead(0,0,2+6*k,H,k); D.spark(g,0,0,3+6*k,L,k);
      if(aw) for(s=-1;s<=1;s+=2) poly(W,b,0,0,4,3*s,10,(9+13*b)*s,1,4*s);
    }
    g.restore(); g.restore(); return;
  }
  at(p.tx,p.ty); var cx=p.x-p.tx,cy=p.y-p.ty;
  if(m==='suspension') {

    q=S((h-.34)/.66); y=-35+37*q*q; r=8+3*aw;
    if(!v) {
      bend(cx,cy,cx*.48,-38,0,-38-12*lift,1.5,L,1);
      for(s=-1;s<=1;s+=2) {
        x=s*(aw?10:7); line(x,-36,x,y-6-18*o,1.3,L,1-o);
        at(x,-36-9*o,s*h*8); bead(0,0,4,K,.92); D.ring(g,0,0,3,1.2,L,.95); line(-3,0,3,0,1,L,1); g.restore();
      }
      at(0,y); poly(K,.98,-r,-5,-r+4,-9,r-2,-9,r,-4,r,6,-r,6);
      poly(H,1,1-r,-5,r-2,-5,r-1,4,1-r,4); poly(L,.9,1-r,-5,4-r,-8,r-3,-8,r-1,-5);
      if(aw) for(i=-1;i<=1;i++) poly(H,1,i*7-2,-7,i*7-2,-13,i*7+2,-13,i*7+2,-7);
      g.restore();
    } else if(v===1) {
      for(i=0;i<5;i++) {
        a=i*tau/5+(aw?7:2)*h; r=26-22*h+24*o; x=cos(a)*r; Y=sin(a)*r*.6;
        bend(x*1.4,Y*1.4,x-Y,Y+x,0,0,1,L,.78); poly(K,.82,x-3,Y,x,Y-3,x+4,Y+1,x,Y+3);
      }
      if(aw) { at(0,y,-1+h*2); g.scale(1,.42); D.ring(g,0,0,15,1.5,L,.91); g.restore(); }
      at(0,y-8*lift,.32*sin(h*8)); bead(-3,0,6,H,1); bead(3,0,6,H,1);
      line(0,-3,2,-9,2,K,1); poly('#97ef63',1,1,-7,4,-11,10,-10,6,-7); bead(-4,-3,1.8,L,1); g.restore();
    } else {

      n=v===2?2:4;
      if(v===2) {
        bend(cx,cy,-7,-22,8,-21,1.5,H,1-o);
        for(i=-1;i<=1;i++) { x=i*14; y=-20+6*sin(t*5+i); D.spark(g,x,y,aw?5:3,L,1-o); if(aw) line(x,y,8,-21,1,L,1-o); }
      } else if(v===3) {
        for(i=-1;i<=1;i++) { x=i*15; poly(H,.87,x-6,7,x,3-5*hit,x+9,5,x+1,6,x-3,11); }
      }
      for(i=0;i<n;i++) {
        x=v===2?(i?7:-7):i===3?0:(i-1)*16;
        b=v===2?(i?.7:.1):i===3?(aw?1.6:1.1):(aw?.75+i*.13:.42+i*.16);
        q=S(1+(t-b)/.34); k=S((t-b)/.23);
        if(!q||k>=1&&i<n-1) continue;
        Y=v===3&&!aw?6-(17+8*k)*q:4-44*(1-q*q)-11*k;
        X=x+(v===2?(i?1:-1)*19*(1-q):0); r=i===n-1?10:5;
        line(X,Y,X+(v===2?X*.25:0),Y+(v===3&&!aw?17:-18),r*.6,H,.75);
        if(v===2) { poly(H,.97,X-r,Y,X,Y-r,X+r,Y,X,Y+r); D.spark(g,X,Y,r+4,L,.98); }
        else { poly(H,1,X-r,Y,X-2,Y-r,X+r,Y-3,X+r*.8,Y+r,X-r*.7,Y+r); line(X-r,Y,X-2,Y-r,2,L,1); }
        if(aw&&v===2) line(X,Y,0,5,1,L,.9);
      }
    }
  } else if(m==='brocade') {

    if(v<2) {
      at(cx,cy-9,-.3*sin(t*10)); w=3+8*sin(pi*p.f);
      poly(L,.94,-w,-5,w,-5,w,5,-w,5); line(0,-5,0,5,1,H,.8);
      for(s=-1;s<=1;s+=2) line(s*w,-7,s*w,7,3,H,1);
      if(!v&&aw) poly('#ffd94e',1,-5,-8,0,-15,5,-8,1,-10,1,-3,-1,-3,-1,-10);
      g.restore();
      for(i=-2;i<=2;i++) {
        k=S(h*1.6-.12*abs(i)); x=i*(9+6*o); y=4-(1-k*k)*33-abs(i)*3;
        if(v) { x+=sin(i+8*k)*5; y-=24*o; }
        at(x,y,.3*sin(i+7*t)+i*(aw?o:0)); g.scale(1,1-.8*o);
        poly(L,.98,-3,-8,3,-8,3,5,0,3,-3,5); poly(H,.94,-2,-4,0,-7,2,-4,0,0);
        line(-2,1,2,1,1,H,1); g.restore();
        if(aw&&v) D.spark(g,x,y,8*lift,L,.88);
      }
    } else {
      for(s=-1;s<=1;s+=2) {
        r=8+16*sin(h*pi*.8)-(aw?11:5)*o; y=s*(v===5?7:12)*(1-.75*o);
        x=s*r; X=v===4?x:cx; Y=v===4?9:cy+s*4;
        bend(X,Y,X*.45+s*29,-26*s,x,y,v===2?5:3,H,.95);
        bend(X,Y,X*.45+s*29,-26*s,x,y,1,L,.93);
        if(v===5&&!aw) bend(x,y,x+14*s,0,x,-y,2,L,h);
        else if(v===5&&aw) poly(H,.96,x,6,x-7,-24*lift,x+2,-14*lift,x+6,-32*lift,x+5,5);
        else bend(x,y,-s*12,y+19*s,-x,-y,v===2?4:2,H,.94);
        if(v===4&&aw) { at(cx+s*12*h,cy-27*h-12*o); poly(W,1,-8,-5*cos(25*t),0,0,9,-7*cos(25*t),0,5); g.restore(); }
      }
      if(aw) { at(0,-6,-.76+o); poly(L,h,-5,-5,5,-5,5,5,-5,5); poly(H,h,-3,-3,3,-3,3,3,-3,3); g.restore(); }
    }
  } else if(m==='bastion') {

    if(v===1) {
      at(8,9-18*(1-h),.8*(1-h)); line(0,0,0,-29,3,H,1);
      poly(W,1,0,-19,-5,-29,0,-26,5,-29); D.spark(g,0,-29,6,L,1); g.restore();
    }
    n=aw?5:3;
    for(i=0;i<n;i++) {
      k=i-(n-1)/2; a=k*tau/n+(v===0?3*h+1.4*o:0)+(aw?sin(pi*h):0); r=8+12*h+4*lift;
      if(v===2) {
        x=cx*(1-h)+k*10*sin(p.a)+8*o*cos(p.a); y=cy*(1-h)-k*10*cos(p.a)+7*o*sin(p.a);
        y-=4*abs(sin(h*10+(aw?0:i))); line(x-4,y+2,x-4,y+10,4,K,1); line(x+4,y+3,x+4,y+9,4,H,1);
      } else { x=r*sin(a); y=r*.65*cos(a)-8*lift; }
      at(x,y,v===0?.35*sin(a):0); g.scale(.7+.24*h,.55+.42*h);
      if(v===0) {
        q=2*p.f-1; line(0,0,27*abs(q)*sin(a),17*abs(q)*cos(a),aw?2:1,L,.87);
        poly(L,.95,-6,0,0,-11,6,0,0,11); poly(H,.98,-4,0,0,-7,2,1,0,8);
      } else shield(H,L);
      g.restore();
    }
  } else if(m==='orrery') {
    r=4+15*sin(pi*.64*h)-13*o; b=aw?1.4*sin(pi*p.f):.4;
    bend(cx,cy,cx*.52,-19,0,-r,1.3,L,1-o);
    if(!v) {

      for(i=0;i<8;i++) {
        at(0,0,tau*i/8+6*p.f); at(r,0,b-.9);
        poly(H,.9,-4,-7,4,-4,6,4,-5,11,0,0); line(-4,-7,4,-4,1.3,L,1);
        if(aw) line(-5,11,-13,9,1.2,W,1);
        g.restore(); g.restore();
      }
    } else if(v===1) {
      at(0,4); g.scale(1,.87); bead(0,0,r,H,.23);
      for(i=-1;i<=1;i++) bend(-r,0,0,i*r*1.9,r,0,1.3,L,.84);
      for(s=-1;s<=1;s+=2) {
        a=pi*h+b*o; x=s*r*.75*cos(a); y=s*r*.5*sin(a); at(x,y,s*a);
        poly(s<0?H:L,1,-5,-4,4,-4,4,4,-5,4); line(-5,4,4,-4,1,K,.8); g.restore();
        if(aw) line(x,y,-x,y,1,L,.85);
      }
      g.restore();
    } else {
      for(i=0;i<3;i++) {
        at(0,0,i*pi/3+b); g.scale(1,.32); D.ring(g,0,0,r,1.6,H,.95); g.restore();
        a=i*pi/3+b; k=t*13+i*2; x=r*cos(k); y=.32*r*sin(k);
        at(0,0,a); bead(x,y,3,L,1); g.restore();
        if(aw) poly(H,h,(i-1)*14-6,8,(i-1)*14,-21*lift,(i-1)*14+5,8);
      }
      D.glow(g,0,0,16,H,.8); poly(L,.92,-5,-5,2,-9,6,3,-2,8);
    }
  } else if(m==='flux') {

    q=v===3&&aw?1-h:h; n=v===1?4:6;
    for(i=0;i<n;i++) {
      a=tau*i/n+(v===2?.3:4*p.f); s=i%2?1:-1;
      r=9+q*14+hit*5+o*8; x=r*cos(a); y=r*.67*sin(a);
      if(!v) {
        bend(-9,0,2*x,2*y,9,0,1.1,i%2?H:L,.78);
        at(x,y,aw?a+6*t:s*.4); poly(K,.97,-7,-2,4,-2,8,0,4,2,-7,2); line(-6,-1,5,-1,1.6,L,.92); g.restore();
      } else if(v===1) {
        bend(s*7,0,-s*y*2,s*x*2,x,y,3+2*hit,H,.84); bend(s*7,0,-s*y*2,s*x*2,x,y,1,L,1);
        if(aw) { y-=22*h-22*u*u; poly(K,.94,x-4,y,x,y-5,x+4,y+1,x,y+3); }
      } else {
        at(x,y,a); k=v===2?7+10*h:4+17*q;
        poly(H,.9,-5,1,4,-6,k,-3,4,-2,6,3,-4,6); line(2,-3,k,-3,1.3,L,.92); g.restore();
      }
    }
    if(v===3&&aw) { at(0,0,-.28); line(-28,0,28,0,1+6*hit,W,h); g.restore(); }
    else if(v===3||v===2&&aw) poly(L,.95,-7,6,-4,-28*h,2,-20*h,6,-39*h,5,6);
  } else if(m==='facets') {

    line(cx,cy,cx*(1-h),cy*(1-h)+5,1.6,L,1-o);
    if(v===2) { at(0,5); g.scale(1,.42); D.ring(g,0,0,22*h,2,L,1); g.restore(); }
    for(i=-2;i<=2;i++) {
      q=S(1.6*h-.25*abs(i)); r=(27-abs(i)*6)*q;
      k=v===1&&aw?S(2*o):0; x=i*(8+4*k); y=7-r-16*k;
      if(v===3) y=5-(1-q*q)*41;
      if(v===2) { y=3-29*q-9*o; if(aw) x+=13*lift*sin(i); }
      at(x,y,v===3?pi+i*.18*lift:v===1?i*.25:i*.07);
      z=(v===3?17:r)*(1-.78*o); w=(v===2?2:5)*(1-.64*o);
      poly(k>.2?'#fd4019':H,.94,0,0,w,z*.43,w*.74,z,-w,z,-w,z*.29);
      poly(k>.2?'#ffdc4c':L,.9,0,0,w,z*.43,1,z,-1,z*.51,-w,z*.29);
      if(!v&&aw) { line(-6,6,6,6,2,L,q); line(0,3,0,10,1.4,L,q); }
      if(v===2&&aw) D.spark(g,0,3,6*lift,W,1);
      g.restore();
    }
    if(v===3&&aw&&u>0) { at(0,-5); g.scale(1.7*lift,1.5*lift); shield(H,L); g.restore(); }
  } else if(m==='breach') {
    if(!v) {
      at(0,8-14*h-7*lift,.55*sin(5*p.f)); g.scale(1+.25*aw,.7+.35*h);
      poly(H,1,-5,11,-4,1,-14,-6,-17,-14,-5,-12,0,-7,7,-14,17,-14,12,-4,4,2,6,11);
      poly(L,.9,-12,-7,-4,-5,0,-2,10,-7,1,2,0,9,-2,0);
      if(aw) for(i=-1;i<=1;i++) bend(0,-10,5*i,-30,12*i,-21,1.8,L,.9);
      g.restore();
    } else if(v===2) {
      for(i=0;i<(aw?2:1);i++) {
        at(aw?(i?12:-12):0,1-30*(1-h*h)-8*lift); k=aw?.73:1; g.scale(k,k);
        poly(H,.96,-16,6,-9,-9,8,-9,16,6,10,5,0,9,-9,5);
        for(s=-1;s<=1;s+=2) { bead(s*7,-8,5,H,1); bead(s*7,-8,3,L,1); bead(s*7,-8,1.6,K,1); }
        bend(-8,0,0,6,8,0,1.7,L,1); g.restore();
      }
    }
    for(s=-1;s<=1;s+=2) {
      x=v===1?25-22*h+22*o:6+13*h+5*o; y=(v===1?9+8*h:6)+12*lift;
      at(s*x,7); g.scale(s,1);
      poly(H,.94,-14,0,-5,-6,0,-y,7,-y-1,12,-y+6,6,-y+5,12,0,4,4);
      poly(L,1,0,-y,7,-y-1,12,-y+6,6,-y+3,-5,-3);
      if(v===1&&aw) bend(5,0,23,-34,-6,-y+4,2,L,.9);
      g.restore();
    }
  } else if(m==='pinion') {

    q=S(h*1.4); y=v===2?6-9*h:-6-19*sin(q*pi)-10*lift;
    at(cx*(1-q),cy*(1-q)+y); c=v===2?K:H;
    for(s=-1;s<=1;s+=2) {
      at(0,0); g.scale(s,1);
      g.rotate(v===2?.48-.66*h:.31+.32*cos(9*p.f)-(aw?.25*sin(12*p.f):0));
      for(i=0;i<3;i++) {
        x=23-i*4+6*lift; Y=-14+i*7;
        if(v===1&&!aw) { x=8+i*3; Y=-18+2*i; }
        if(v===2) { x=24-5*i; Y=5-4*i-8*hit; }
        poly(c,.97,0,5,7,Y-3,x,Y-7,x-4,Y+1,9,Y+6);
        line(5,2,x-2,Y-4,1.25,v===2?H:L,.92);
      }
      if(aw) bend(2,4,21,16,27,-6-15*o,2,L,.85);
      g.restore();
    }
    poly(L,1,-4,-4,0,-9,4,-4,0,10); g.restore();
  }
  g.restore();
});
})(DS.direction);

(function(A){
'use strict';

A.register('mon', {
  heojun:       ['paper', 0, 'buff'],
  nightingale:  ['hearth', 0, 'buff'],
  huatuo:       ['veil', 0, 'field'],
  janggeum:     ['hearth', 1, 'channel'],
  hippocrates:  ['garden', 0, 'buff'],
  seondeok:     ['gate', 0, 'buff'],
  leejema:      ['glass', 0, 'buff'],
  simcheong:    ['garden', 1, 'buff'],
  schweitzer:   ['repair', 0, 'buff'],
  chopper:      ['repair', 1, 'avatar'],
  onyu:         ['garden', 2, 'field'],
  dokkaebi:     ['bastion', 2, 'buff'],
  grut:         ['garden', 3, 'buff'],
  doraeng:      ['gate', 1, 'buff'],
  sue:          ['bastion', 0, 'buff'],
  profx:        ['resonance', 0, 'buff'],
  peggy:        ['paper', 2, 'buff'],
  tsunade:      ['garden', 4, 'summon'],
  brook:        ['resonance', 1, 'buff'],
  king:         ['resonance', 2, 'buff'],
  unohana:      ['veil', 2, 'summon'],
  anya:         ['heart', 1, 'buff'],
  leorio:       ['repair', 2, 'buff'],
  dukchun:      ['paper', 3, 'buff'],
  sinbi:        ['resonance', 4, 'buff'],
  dokja:        ['paper', 1, 'buff'],
  genie:        ['hearth', 3, 'buff'],
  olaf:         ['veil', 3, 'buff'],
  grogu:        ['bastion', 3, 'buff'],
  heiter:       ['hearth', 2, 'buff'],
  recoverygirl: ['heart', 0, 'buff'],
  shoko:        ['heart', 2, 'channel'],
  mantis:       ['veil', 1, 'field'],
  tamayo:       ['glass', 1, 'buff'],
  seolhwa:      ['glass', 2, 'buff'],
  byunggu:      ['bastion', 1, 'buff'],
  galadriel:    ['glass', 3, 'buff'],
  dende:        ['resonance', 3, 'buff'],
  josuke:       ['repair', 3, 'avatar']
}, function(g,p,D){
  var v=p.v, aw=p.aw, C=p.hue, L=p.light, ink='#182747';
  var pi=Math.PI, sin=Math.sin, cos=Math.cos, abs=Math.abs, sat=D.sat;
  var h=p.h, q=p.tail, f=p.f, rise=h*(2-h), out=q*(2-q), lift=sin(pi*f);
  var open=sat((h-.27)*1.72), release=aw?sat((f-.33)*2.9):0, beat=sin(pi*h);
  var s,i,j,x,y,a,b,k,n,w;
  function paint(color,alpha,edge,width){
    var old=g.globalAlpha; g.globalAlpha*=sat(alpha);
    if(color){ g.fillStyle=color; g.fill(); }
    if(edge){ g.strokeStyle=edge; g.lineWidth=width; g.stroke(); }
    g.globalAlpha=old;
  }
  function shape(color,edge,alpha,x0,y0){
    g.beginPath(); g.moveTo(x0,y0);
    for(var m=5;m<arguments.length;m+=2)g.lineTo(arguments[m],arguments[m+1]);
    g.closePath(); paint(color,alpha,edge,1);
  }
  function curve(x0,y0,cx,cy,x1,y1,width,color,alpha){
    g.beginPath(); g.moveTo(x0,y0); g.quadraticCurveTo(cx,cy,x1,y1);
    paint(null,alpha,color,width);
  }
  function pose(X,Y,angle,sx,sy){
    g.save(); g.translate(X,Y); g.rotate(angle); g.scale(sx,sy);
  }
  function leaf(X,Y,angle,size,color){
    pose(X,Y,angle,size,size);
    g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(-6,-4,0,-12);
    g.quadraticCurveTo(6,-4,0,0); paint(color,.94,L,.8);
    D.line(g,0,-1,0,-7,1,L,.85); g.restore();
  }
  function blessing(X,Y,size,up){
    pose(X,Y,0,size,size);
    if(up) shape(L,ink,1,-6,0,0,-6,6,0,2,-1,2,5,-2,5,-2,-1);
    else shape(L,ink,1,-2,-5,2,-5,2,-2,5,-2,5,2,2,2,2,5,-2,5,-2,2,-5,2,-5,-2,-2,-2);
    g.restore();
  }
  function shield(X,Y,size){
    pose(X,Y,0,size,size);
    shape(C,L,.95,-6,-5,0,-7,6,-5,5,2,0,8,-5,2);
    shape(L,null,.82,0,-5,4,-4,3,2,0,5); g.restore();
  }
  function fist(X,Y,angle,size,side){
    pose(X,Y,angle,side*size,size);
    shape(C,ink,1,-5,8,-5,2,-8,-3,-6,-6,-4,-6,-4,-8,0,-9,2,-8,5,-8,7,-6,7,0,4,4,4,8);
    shape(L,null,1,-4,-6,-1,-7,-1,-3,0,-7,3,-6,3,-3,4,-6,6,-5,5,-1,-1,-1,-2,2,-6,-3);
    shape(L,ink,1,-5,5,5,3,5,6,-5,8); g.restore();
  }
  g.save(); g.translate(p.x,p.y); g.lineJoin='round'; g.lineCap='round';
  if(p.mode==='paper'){

    y=-8-9*rise-4*out;
    for(s=-1;s<=1;s+=2){
      n=aw?3:2;
      for(i=0;i<n;i++){
        a=(1-rise)*1.18+.18*i+release*(i-.7)*.65;
        if(v===2)a+=.28*sin(9*f+i)-.28;
        if(v===3)a+=.48*lift;
        pose(s*release*3*i,y+2*i-3-release*i*2,-s*a,s,1);
        w=11+i*2+(v===2?5:0);
        shape(i===n-1?L:C,ink,.97,0,0,5,-3,w,-2,w-(v===2?4:0),3,w,8,6,7,0,10);
        if(i===n-1){
          D.line(g,3,5,w-3,3,1.4,C,.95);
          if(v===0||v===3)leaf(7,5,.43,.71,C);
          else shape(C,ink,1,4,-2,9,-3,9,9+beat*4,6,6,4,9);
        }
        g.restore();
      }
    }
    if(v===3||(!v&&aw))shield(0,y-9*open,.87);
    else blessing(0,y-10*open,1,v>0);
  }else if(p.mode==='hearth'){

    y=-8-10*rise+(v===2?6*out:0);
    pose(v===0?5*sin(f*6):0,y,v===0?.48*cos(f*6):0,1,1);
    w=v===1?13:v===0?6:9;
    for(i=-1;i<=1;i++){
      x=i*(3+13*release); k=3+8*open+4*release-abs(i)*3;
      curve(i*3,1,x+5*sin(i+10*f),-k,x,-k-4,2,i?L:C,.85);
      if(v===3||aw)D.spark(g,x,-k-4,2+release,L,open);
    }
    if(v===0){
      curve(-4,-6,0,-18,4,-6,2,L,1);
      shape(C,ink,1,-7,-6,7,-6,5,7,-5,7);
      shape(L,ink,1,-8,-6,-4,-9,4,-9,8,-6);
      D.line(g,-5,6,5,6,2,L,1);
    }else{
      shape(C,ink,1,-w,-3,w,-3,w-4,4,2,6,3,8,6,9,-6,9,-3,8,-2,6,-w+4,4);
      if(v===3){
        curve(w,3,18,-8,5,-1,2,L,1);
        shape(C,L,1,-6,2,-18,-9,-12,-8,-4,-3);
      }
      if(v===1){k=-3-open*9-release*5; shape(C,L,1,-13,k,-6,k-4,6,k-4,13,k);}
      D.line(g,-w,-3,w,-3,2,L,1);
    }
    blessing(0,v===0?0:1,.8,false); g.restore();
  }else if(p.mode==='veil'){

    y=-6-8*rise+(v<2?13*out:-4*out);
    for(s=-1;s<=1;s+=2){
      pose(s*(2+release*4),y,s*((1-rise)*1.4+.32*sin(11*f)-.7*release),s,1);
      if(v<2){
        curve(0,0,4,-16,13,-10,1.6,L,1);
        D.spark(g,13,-10,3,L,.9);
        for(i=0;i<(v===0?2:1);i++){
          pose(1,0,.88+i*1.3+sin(16*f)*.24,1,1);
          g.beginPath(); g.moveTo(0,0); g.bezierCurveTo(-9,-14,-2,-21,5,-18);
          g.quadraticCurveTo(12,-8,0,0); paint(C,.84,L,1);
          leaf(1,-2,.14,.91,L); g.restore();
        }
      }else{
        g.beginPath(); g.moveTo(0,-3);
        if(v===2)g.bezierCurveTo(7,-11,14,-8,24,-14+9*sin(7*f));
        else{g.bezierCurveTo(4,-14,13,-14,14,-7);g.bezierCurveTo(27,-9,25,6,19,5);}
        g.quadraticCurveTo(10,1,0,8);paint(C,.9,L,1.3);
        curve(1,3,6,-3,14,-3,1.4,L,1);
        if(v===3)D.spark(g,13,5+out*9,4,L,1);
      }
      g.restore();
    }
    if(v===2||aw)shield(0,y,1);else blessing(0,y,.86,false);
  }else if(p.mode==='garden'){

    n=!v?6:v===4?4:5; y=-5-10*rise-5*release;
    for(i=0;i<n;i++){
      j=i-(n-1)/2; k=sat(1.5*h-.16*abs(j)); a=j*(.15+.52*k+.23*release);
      x=sin(a)*(4+9*release); b=y+2*abs(j);
      if(v===0||v===4){
        a=2*pi*i/n+(v===4?pi*.25:0)+2*(1-rise)-release;
        x=sin(a)*(3+10*release); b=y-cos(a)*(3+10*release);
      }else if(v===2){
        x=j*(4+6*k)+4*sin(i+9*f); b=-6-(10+i%2*7)*k+(out-release)*19;
      }else if(v===3){
        x=10*j*k; b=8-k*(23-4*abs(j))-6*release;
        curve(0,9,x,7,x,b,3,C,.95);curve(0,9,x,7,x,b,1,L,1);
        if(j&&release>0)leaf(x,b+6,-a,.79*release,L);
      }
      if(v===4){ pose(x,b,a,1,1);shape(C,L,1,0,0,-5,-6,0,-13,5,-6);g.restore(); }
      else leaf(x,b,a,.65+.5*k,i%2===1&&v===1?L:C);
    }
    if(v===1)curve(-18,y+4,0,y+10,18,y+4,2,L,.85);
    if(aw&&(v===2||v===4))shield(0,y,1);else blessing(0,y,1,false);
  }else if(p.mode==='glass'){

    y=-6-6*rise; x=(v===2?-8:0)*rise;
    pose(x,y,v===2?.78*rise:-.4*(1-rise),1,1);
    shape(C,L,.9,-4,-9,4,-9,3,-5,8,0,6,6,0,8,-6,6,-8,0,-3,-5);
    curve(-5,1,0,3*sin(15*f),5,1,2,L,1);
    if(v===2){k=9+16*open;shape('#b76338',ink,1,-3,-k,3,-k,4,-k-4,-4,-k-4);}
    g.restore();
    n=v===0?4:v===3?(aw?2:1):3;
    for(i=0;i<n;i++){
      j=i-(n-1)/2; k=sat(1.6*h-.17*i); a=j*1.2+k*2+release*2;
      w=(v===0?cos(a)*15:j*13)*k; b=y-6-k*(10+sin(a)*6)+10*out-8*release;
      curve(x+4,y-5,w+8*sin(a),b+5,w,b,1.6,L,.87);
      if(v===1)leaf(w,b,a,.82,C);
      else if(v===3){curve(w-9,b,w,b+9,w+9,b,1.6,L,1);D.spark(g,w,b,6,L,1);}
      else if(v===0)leaf(w,b,a,.78,['#fd7647','#42a2ff','#e6c939','#36ddad'][i]);
      else D.spark(g,w,b,3+k,L,1);
    }
    if(v!==3)blessing(x,y+1,.89,false);
  }else if(p.mode==='bastion'){

    n=v===2?6:aw?5:3;
    for(i=0;i<n;i++){
      j=i-(n-1)/2; k=sat(1.6*h-.13*abs(j));
      if(v===2){
        pose(0,-13*rise+5*out,pi*i/3+2*(1-rise)+release,.45+rise,.45+rise);
        D.line(g,0,0,0,-13,2,C,1);
        for(s=-1;s<=1;s+=2)D.line(g,0,-7,s*4,-11-3*release,1.5,L,1);
      }else{
        x=j*(5+5*rise+2*release); y=6-k*(19-abs(j)*4)-5*out;
        if(v===0){x+=j*(1-k)*7;y-=17*(1-k)+2*abs(j);}
        if(v===1){x*=.83;y+=3*abs(j)-7*release;}
        if(v===3){x+=6*cos(10*f+i);y+=6*sin(10*f+i);}
        pose(x,y,v===1?j*(1-.84*rise):j*(.8-.57*rise+.3*release),.5+.5*k,.35+(v===1?1.12:.65)*k);
        shape(C,L,.5,-5,-7,0,-10,5,-7,5,5,0,10,-5,5);
        shape(L,null,.64,-4,-6,0,-8,4,-6,4,-4,0,-6,-4,-4);
      }
      g.restore();
    }
    shield(0,-4-9*rise-5*out,.9+.42*release);
  }else if(p.mode==='repair'){

    y=-6-9*rise;
    if(v===0){
      for(s=-1;s<=1;s+=2){
        pose(0,y,-s*(1.33-.63*rise+.38*sin(f*pi*(aw?5:2))),s,1);
        shape(C,L,1,-2,13,-2,-4,-5,-7,-5,-13,-2,-9,2,-9,5,-13,5,-7,2,-4,2,13);
        g.restore();
      }
    }else if(v===2){
      curve(-5,y-6,0,y-15,5,y-6,2,L,1);
      shape(C,ink,1,-11,y-5,11,y-5,11,y+7,-11,y+7);
      D.line(g,-11,y-5,11,y-5-open*9,3,L,1);
      if(aw)fist(2,y-18*open,.6*(1-rise),.9,1);
    }else{
      n=v===1?2:aw?6:4;
      for(i=n-1;i>=0;i--){
        s=i%2?1:-1; j=i>>1; k=v===1?rise:Math.pow(.5+.5*sin((aw?42:29)*f+3.8*i),2);
        x=s*(v===1?8+7*k+6*release:24-14*k); b=y+6-10*k+(v===1?0:8*j-6);
        D.line(g,s*(v===1?8:25),y+9*j+5,x,b,3,C,.7);
        fist(x,b,-s*(v===1?.5:1.1),v===1?.64+.56*k+.42*release:.61+.18*k,s);
      }
    }
    if(v===3||v===0){
      for(s=-1;s<=1;s+=2){
        x=s*(1-rise)*9; shape(C,L,1,x,y-7,x+s*7,y-2,x,y+7);
      }
    }
    blessing(0,y+1,.9,v===1);
  }else if(p.mode==='resonance'){

    y=-5-10*rise; w=6+15*rise+5*release;
    if(v===1){
      for(i=-1;i<=1;i++)curve(-w,y+4*i,0,y+8*sin(14*f+i),w,y+4*i,1.4,i?C:L,1);
      x=w*.66*sin((aw?18:10)*f); D.line(g,x+5,y-12,x-5,y+9,2,L,1);
      leaf(x-6,y+11,1.3,.7,C);
    }else if(v===2){
      k=4+10*Math.pow(abs(sin((aw?14:9)*f)),4);
      pose(-w,y,0,w/20,k/10);
      g.beginPath();g.moveTo(0,0);
      for(i=0;i<2;i++){x=i*20;g.lineTo(x+5,0);g.lineTo(x+8,-10);g.lineTo(x+12,7);g.lineTo(x+15,0);g.lineTo(x+20,0);}
      paint(null,1,C,3.5);paint(null,1,L,1.2);g.restore();
    }else if(v===4){
      k=abs(cos((aw?10:5)*f)); pose(10,y+4,1.05-k*1.3,1,1);
      D.line(g,0,5,0,-15,3,C,1);shape(C,L,1,-8,-18,8,-18,8,-10,-8,-10);g.restore();
      for(s=-1;s<=1;s+=2)D.spark(g,s*(7+9*k),y-4*k,4*(1-k),L,1);
    }else for(s=-1;s<=1;s+=2){
      if(v===3)fist(11*s,y-8*release,-s*.77,.84,s);
      for(i=0;i<(aw?3:2);i++){
        x=s*(w-6*i);curve(x,y-8,x+s*8,y,x,y+8,2,i?C:L,1);
      }
    }
    blessing(0,y-7*release,1+release*.3,true);
  }else if(p.mode==='heart'){

    y=-7-9*rise-5*release;
    for(s=-1;s<=1;s+=2){
      x=s*(9*(1-rise)+(v===1?6*release:0));
      pose(x,y,s*(1-rise+release*.25),s,1);
      if(v===0)shape(L,C,1,7,0,16+6*release,-7,14,0,16+6*release,6);
      if(v===1)leaf(4,1,.8+release,.91,L);
      g.beginPath();g.moveTo(0,-4);g.bezierCurveTo(5,-15,20,-3,0,10);paint(C,.94,L,1);
      if(v===2)for(i=0;i<3;i++)D.line(g,1,4*i-4,6-i,4*i-7,1.3,ink,sat(h*3-i));
      g.restore();
    }
    if(v===2){
      x=19*(1-rise)-10*release; b=y-17*open;
      curve(0,y,12,y-16,x,b,1.3,L,1); D.line(g,x,b,x-6,b-4,1.5,L,1);
    }
    if(v===1)shield(0,y,.78);else blessing(0,y,.8+release*.36,false);
  }else if(p.mode==='gate'){

    y=-7-10*rise; w=3+9*open;
    if(v===0){
      shape(C,L,.93,-10,1,-5,y+1,-7,y-4,7,y-4,5,y+1,10,1);
      for(i=0;i<3;i++)D.line(g,-6-i,y+4+i*4,6+i,y+4+i*4,1,L,.75);
      for(i=0;i<(aw?2:1);i++){
        a=pi*(f+i);x=cos(a)*19;b=y-9-7*sin(a);
        curve(-x,y-8,0,b-4,x,b,1.5,C,.89);D.spark(g,x,b,5,L,1);
      }
    }else{
      for(s=-1;s<=1;s+=2){
        x=s*w;shape(C,L,.86,0,y-7,x,y-10,x,y+9,0,y+6);
        D.line(g,x,y-10,x,y+9,2,L,1);
        if(aw)shield(x*(1+release*.55),y-10*release,.69);
      }
      blessing(0,y,.6+.65*open,false);
    }
  }
  g.restore();
});
})(DS.direction);

(function(A){
'use strict';

var triple=[.15,.35,.6], cover=[.15,.35,.55], long=[.1,.25,.4,.55,.7], short=[.1,.22,.34,.5],
    palm=[.6,.75,.95], kicks=[.1,.2,.3,.4,.75], gong=[.42,.68,1.08], wake=[.42,.64,.86,1.5],
    whirl=[[.35,.6,.95],[.4,.8],[.55,.95],[.5,.64,.78,1.05],[.3,.44,.58,.85]],
    leap=[.14,.34], vault=[.14,.3,.52], pin=[.32,.5,.68,1.06], thorn=[.32,.47,.62,.77,1.28];
A.register('cle',{
  sunwukong:  ['divide',0,'summon'],
  seosan:     ['parry',2,'buff'],
  wusong:     ['relay',0,'rush'],
  samyeong:   ['parry',3,'counter'],
  luffy:      ['relay',1,'rush'],
  naruto:     ['divide',1,'summon'],
  brucelee:   ['heel',0,'counter'],
  choibaedal: ['pressure',4,'strike'],
  ali:        ['parry',0,'avatar'],
  kenshiro:   ['relay',3,'rush'],
  bitna:      ['peal',0,'channel'],
  sanji:      ['sweep',0,'rush'],
  pito:       ['snare',0,'trap'],
  saita:      ['pressure',0,'channel'],
  shangchi:   ['sweep',2,'flight'],
  beast:      ['vault',0,'rush'],
  kurt:       ['vault',1,'flight'],
  allmight:   ['pressure',1,'strike'],
  jotaro:     ['flurry',0,'avatar'],
  rocklee:    ['flurry',1,'rush'],
  akaza:      ['sweep',3,'field'],
  nezuko:     ['sweep',1,'strike'],
  yor:        ['vault',2,'rush'],
  mori:       ['pressure',2,'flight'],
  hyungseok:  ['flurry',2,'rush'],
  ttochi:     ['sweep',5,'strike'],
  po:         ['pressure',3,'channel'],
  tailung:    ['sweep',4,'rush'],
  elasti:     ['flurry',3,'rush'],
  sakura:     ['pressure',5,'strike'],
  neji:       ['parry',1,'counter'],
  tigress:    ['relay',2,'rush'],
  shifu:      ['heel',1,'counter'],
  tien:       ['divide',2,'summon'],
  widow:      ['snare',1,'trap'],
  ran:        ['parry',4,'counter'],
  garou:      ['relay',4,'rush'],
  daewi:      ['peal',1,'field'],
  gyomei:     ['relay',5,'rush']
},function(g,p,D){
  var v=p.v,aw=p.aw,H=p.hue,L=p.light,I='#20203b',P=Math.PI,C=Math.cos,S=Math.sin,sat=D.sat;
  var t=p.t,h=p.h,f=p.f,z=p.tail,out=z*(2-z),hit=p.pulse,R=p.len,A=p.a,pts=p.targets;
  var i,j,n,a,b,m,r,s,k,q,w,x,y,d,e,o,st,pt;
  function paint(fill,line,alpha,width){
    var old=g.globalAlpha; g.globalAlpha*=sat(alpha);
    if(fill){g.fillStyle=fill; g.fill();}
    if(line){g.strokeStyle=line;g.lineWidth=width||.85;g.stroke();}
    g.globalAlpha=old;
  }
  function poly(fill,edge,alpha,x0,y0){
    g.beginPath();g.moveTo(x0,y0);
    for(var l=5;l<arguments.length;l+=2)g.lineTo(arguments[l],arguments[l+1]);
    g.closePath();paint(fill,edge,alpha);
  }
  function place(X,Y,ang,sz){
    g.save();g.translate(X,Y);g.rotate(ang);g.scale(sz,sz);
  }
  function ribbon(x0,y0,mx,my,x1,y1,dx,dy,alpha){
    g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(mx,my,x1,y1);
    g.quadraticCurveTo(mx+dx,my+dy,x0,y0);g.closePath();paint(H,L,alpha,.7);
  }

  function mitt(X,Y,ang,sz,open,alpha){
    place(X,Y,ang,sz);g.globalAlpha*=sat(alpha);
    poly(H,I,1,-9,-4,-4,-5,-2,-7,4,-7,7,-4,7,4,3,7,-3,6,-5,4,-9,4);
    poly(L,null,.96,-8,-3,-5,-4,-5,4,-8,3);
    if(open){
      g.beginPath();
      for(var l=0;l<4;l++){g.moveTo(3,3*l-5);g.lineTo(10+3*S(l+.1),3*l-6);}
      paint(null,L,1,2.25);
    }else poly(L,null,1,-3,-5,3,-6,6,-4,6,4,4,1,2,4,2,-2,-1,1,0,-4);
    poly(H,L,1,-4,2,0,-1,4,1,1,4,-2,5);
    g.restore();
  }
  function guard(X,Y,sz,turn){
    place(X,Y,turn,sz);
    poly(H,L,.95,-8,-6,0,-9,8,-6,7,3,0,10,-7,3);
    poly(I,null,.52,0,-7,6,-5,5,2,0,7);
    poly(L,null,1,-6,1,0,-5,6,1,2,0,0,5,-2,0);
    g.restore();
  }

  function phase(times){
    var l=0;while(l<times.length-1 && t>times[l]+.025)l++;
    var start=l?times[l-1]+.025:0;
    return l+sat((t-start)/(times[l]-start))*.999;
  }
  g.save();g.translate(p.x,p.y);g.lineJoin='round';g.lineCap='round';
  switch(p.mode){
  case 'relay':
    st=v===1||v===5?long:v===3||v===4?short:triple;
    g.rotate(A);
    for(i=0;i<st.length;i++){
      d=t-st[i];e=i===st.length-1;
      if(d<-.16||(!e&&d>.13))continue;
      q=sat(1+d/(i===0?st[0]:.14));k=e?out:sat(d/.13);s=i%2?1:-1;
      x=(R-3)*q*q-5*(1-q)+(e?8:-14)*k;y=s*(v===2?22:11)*(1-q*q);
      b=(v===4?-1:1)*s*((aw?19:12)+4*S(q*P));o=(1-k)*(.38+.62*q);
      if(v===5){
        g.beginPath();g.moveTo(1,0);g.quadraticCurveTo(x*.55,b,x,y);paint(null,I,o,3.2);
        g.beginPath();
        for(j=0;j<16;j++){
          r=j/16;if(j%2)g.lineTo(r*x,2*r*(1-r)*b+r*r*y);else g.moveTo(r*x,2*r*(1-r)*b+r*r*y);
        }
        paint(null,L,o,1.3);
        place(x,y,6*q+s*P,1+aw*.23);
        if(i%2)poly(H,L,o,-10,-1,1,-2,3,-8,11,-4,11,5,3,8,2,1,-10,1);
        else poly(H,L,o,-9,0,-5,-3,-5,-7,0,-5,4,-8,5,-3,9,0,5,3,5,7,0,5,-4,8,-5,3);
        if(aw)D.glow(g,0,0,12,'#ff6234',o*.8*q);g.restore();
      }else{
        ribbon(0,s*4,x*.46,b,x,y,2,-s*(v===1?14:8),o*.86);
        if(v===0&&!i){for(j=-1;j<=1;j+=2)poly(H,L,o,x-8,y,x+6,y+j*(11-8*q),x-4,y+j*4);}
        else mitt(x,y,-s*(1-q)*.75,(e?1.05:.72)*(aw?1.26:1),v===0&&i===1,o);
        if(v===2||aw&&v===1)for(j=-1;j<=1;j++)ribbon(x+6,y+j*3,x-3,y+j*6,x-13,y+s*8+j*7,0,s*4,o);
      }
      if(aw&&e)ribbon(x-22,0,x-8,-17*k,x+9,0,0,20*k,.9*(1-k));
    }
    if((v===3||v===4)&&z>0){
      place(R,0,(v===4?-1:1)*out*4,1);
      for(i=0;i<3;i++){g.rotate(P*2/3);ribbon(3,0,8,-9,14-8*out,2,5,5,.92);}
      D.glow(g,0,0,8,L,.5);g.restore();
    }
    break;
  case 'parry':
    if(v===2){
      for(i=-1;i<=1;i+=2){
        x=i*(9+(aw?24:18)*f);y=7-10*S(P*f);
        ribbon(0,7,x*.6,y-9,x,y,4*i,12,.85);
        if(aw)ribbon(x,y,x+i*7,y-13,x-i*4,y-18,6*i,8,.86);
      }
      for(i=0;i<pts.length;i++){
        pt=pts[i];q=sat((f-i*.035)*4);
        guard(pt.x-p.x,pt.y-p.y-13*q,.45+.35*q,S(q*P)*.55);
      }
      if(!pts.length)guard(0,-13,1+f*.3,0);
      break;
    }
    q=v<2?sat(t/.49):sat(t/.15);
    for(i=-1;i<=1;i+=2){
      a=v===1?12*t:0;r=9+S(q*P)*6;
      place(0,0,a,1);ribbon(0,-14,i*r*2,0,0,12,i*(aw?11:7),0,.87-.45*z);g.restore();
      if(v===0&&t<.53)mitt(i*(17-12*q),-12,-P/2,.78,true,.9);
    }
    guard(0,-12-4*q,aw?.89:.68,0);
    if(v<2&&t<.47)break;
    b=phase(v<2?palm:cover);i=Math.floor(b);q=b-i;s=i===1?1:-1;
    g.rotate(v<2?A:A+i*2.1);r=v<2?R:16;
    x=r*q*q;y=s*(1-q)*(v===4?17:10);
    ribbon(0,0,x/2,s*14,x,y,0,-s*11,.89);
    mitt(x,y,-s*(1-q),i===2?1.1:.73,v<2&&i<2,1-z);
    if(aw)for(j=-1;j<=1;j+=2)mitt(x*.76,y+j*(9-4*q),j*.32,.53,v<2,.6*(1-z));
    break;
  case 'heel':
    g.rotate(A);b=phase(kicks);i=Math.floor(b);q=b-i;s=i%2?1:-1;
    for(j=0;j<(aw?3:2);j++){
      a=j*2*P/(aw?3:2)+h*(v?4:-4);
      ribbon(0,0,-19*C(a),-17*S(a),-9*C(a+1),-9*S(a+1),5,-3,.75*(1-z));
    }
    if(i<4){
      for(j=0;j<(aw?2:1);j++){
        k=j?-s:s;x=R*q;y=k*18*(1-q*q);
        ribbon(0,0,x,k*24,x,y,8,-k*8,j?.6:1);
        poly(H,L,.9,x-6,y+k*5,x+1,y-5*k,x+7,y-4*k,x+2,y+2*k);
      }
    }else{
      x=R-10+q*q*q*10+out*6;
      if(v){D.line(g,x-28,0,x,0,3,H,1-z);D.line(g,x-27,-1,x,-1,1,L,1-z);D.spark(g,x,0,3+5*q,L,1-z);}
      else mitt(x,0,0,.82+.46*q,false,1-z);
      for(j=-1;j<=1;j+=2)ribbon(x,0,x+4,12*j*q,x-14,16*j*q,7,2*j,.82);
    }
    break;
  case 'pressure':

    b=v===2?.42:.6;e=aw&&(v===1||v===2);q=v>=4?sat(.6+h*2):e?sat(t/b):h;
    k=e?sat((t-b)/(v===2?.53:.65)):0;w=q*q*q*q;
    if(k>0){g.translate(p.tx-p.x,p.ty-p.y);g.rotate(P/2);x=-38*S(P*k)+out*8;y=(v===2?13:-5)*S(P*k);}
    else{g.rotate(A);x=(R+12)*w-12+out*12;y=v===2?20*S(P*q):0;}
    for(i=-1;i<=1;i+=2){
      r=21-16*q+18*out;
      ribbon(x+18,r*i,x-15,i*r,x,y,-9,-i*7,.8);
      if(aw)ribbon(x-28,i*(r+5),x,i*r,x+15,i*r,-8,-i*10,.72);
      if(z>0&&v<4)ribbon(x-17,0,x+12,i*23*out,x+28,i*24*out,7,-i*12,.94);
    }
    if(v===2)ribbon(-10,0,x-20,y+31,x+6,y,18,0,1-z);
    else if(v===3){place(x,0,3*q+out*5,1);for(i=0;i<2;i++){g.rotate(P);ribbon(-3,0,0,-19+13*q,11,0,2,10,.91);}g.restore();}
    else mitt(x,y,0,.6+q*.84,false,1-z);
    if(v>=4)for(i=0;i<(aw?7:4);i++){
      a=A+i*2.4;d=6+19*f;
      place(R,0,a,1);poly(H,L,.88,0,0,d/2,1,d/3,-4,d,-5,d/2,-2,d*.66,3);
      if(v===5)ribbon(d,0,d+6,-4,d+7,-12,-8,3,.9);g.restore();
    }
    break;
  case 'sweep':
    b=v===5?h*.999:phase(whirl[v]);i=Math.floor(b);q=b-i;
    if(v===2){

      for(j=0;j<10;j++){
        s=aw&&j%2?-1:1;a=j*P/5+s*(b*3+out);r=9+22*(i?1-q:q);
        place(C(a)*r,S(a)*r*.84,a,1);g.scale(.61,1);
        D.ring(g,0,0,4,2.7,H,.95);D.ring(g,-1,0,4,1,L,1);g.restore();
      }
      break;
    }
    if(v===3)for(j=0;j<6;j++){
      place(0,5,P*j/3+h*(aw?-2:.26),sat(h*3)+.08);
      poly(H,L,.68,5,0,16,-1,14,-5,21,0,14,5,16,1);g.restore();
    }
    n=v===1?5:v===4?3:v===5?1:2;
    for(j=0;j<n;j++){
      a=A+(aw&&i%2?-1:1)*(b*3+out*2)+(v===4?j*.27:j*2*P/n);r=12+15*q+hit*3;
      place(0,0,a,1);ribbon(3,-6,r,-27,r,0,v===4?-5:-14,7,.88);
      if(v===1)ribbon(r,0,r+10,-9,r-8,-17,-16,0,.95);
      if(v===0||v===5)poly(H,L,.96,5,-6,r+1,-4,r+5,5,r-1,4,r-4,0);
      if(aw)ribbon(r-9,-15,r+13,-7,r+1,6,-9,2,.82);
      if(v===3)mitt(r,0,0,.65,false,.95);
      g.restore();
    }
    break;
  case 'divide':
    n=(v?4:2)+(aw?1:0);q=v?sat(t*10):h;k=v?sat((h-.63)/.37):0;
    for(i=0;i<n;i++){
      a=i*P*2/n+h*(v===1?6:v===2?.5:4)+out;r=5+18*q-16*k+12*out;
      place(0,0,a,1);ribbon(4,0,r*.77,aw?-19:-9,r,0,0,10,.86);
      if(!v){
        place(r,0,f*7,1);D.line(g,-12,0,12,0,3,H,.99);D.line(g,-12,-1,12,-1,1,L,1);
        D.line(g,8,0,13,0,3,L,1);g.restore();
      }else if(v===1)mitt(r,0,a*.3,.62,false,.9);
      else poly(H,L,.94,r-5,-7,r+5,0,r-5,7,r-1,0);
      g.restore();
    }
    if(v===2&&h>.2){
      w=sat((h-.2)*1.25);y=-33+33*w*w*w;
      poly(H,L,.84,-12,y-13,12,y-13,0,y+7);
      if(aw)poly(I,L,.88,-6,y-10,6,y-10,0,y);
    }
    break;
  case 'peal':
    if(!v){
      b=phase(aw?wake:gong);s=Math.floor(b)%2?-1:1;q=b-Math.floor(b);
      place(0,-30,s*hit*.38,(aw?1.17:.93)*(.6+.4*sat(h*4)));
      D.ring(g,0,0,3,2,L,1);D.line(g,0,8,0,20,3,I,1);D.spark(g,0,20,4,L,1);
      g.beginPath();g.moveTo(-11,17);g.bezierCurveTo(-5,11,-11,2,0,2);
      g.bezierCurveTo(11,2,5,11,11,17);g.closePath();paint(H,L,1);
      poly(L,null,.96,-9,15,-7,12,7,12,9,15);D.line(g,-4,6,-5,10,2,L,1);g.restore();
      mitt(s*(18-9*q),-4-14*q,-P/2,.61,false,1-z);
    }
    for(i=-1;i<=1;i+=2){
      q=v?f:1-hit;r=10+(v?33:24)*q;
      place(0,0,0,1);g.scale(i,1);
      if(!v){ribbon(9,-17,r,-11,r,7,9,-6,hit);if(aw)ribbon(8,-17,r+5,-16,r+9,6,5,3,hit);}
      else{
        y=6-(aw?33:22)*S(q*P);g.beginPath();g.moveTo(0,7);g.bezierCurveTo(r,11,r-8,y-10,r+8,y);
        g.quadraticCurveTo(r+16,y,r+9,y+9);g.bezierCurveTo(r+8,y-2,r,16,0,7);paint(H,L,.93);
        if(aw)ribbon(0,4,r*.5,y-23,r,y+7,-10,24,.82);
      }
      g.restore();
    }
    break;
  case 'snare':
    r=6+30*(v?sat(.3+h*1.7):h)+6*out;n=aw?8:6;
    for(i=0;i<n;i++){
      place(0,0,i*2*P/n+(v?.21*S(t*28+i):h*.67),1);
      if(!v)for(j=1;j<=(aw?2:1);j++){
        x=r/j;a=P*2/n;g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x*.55,x*.21,x*C(a),x*S(a));paint(null,L,.93,1.15);
      }
      poly(H,L,.88,5,0,r*.5,2,r*.44,-3,r,0,r*.58,0,r*.65,4);
      if(v&&aw)poly(H,L,.9,r*.5,0,r*.95,-11,r*.75,-3);
      g.restore();
    }
    break;
  case 'vault':
  case 'flurry':

    e=p.mode==='vault';b=e?phase(v===2?(aw?thorn:pin):(aw?vault:leap)):h;
    n=pts.length||1;
    for(i=0;i<n;i++){
      pt=pts[i];x=(pt?pt.x:p.tx)-p.x;y=(pt?pt.y:p.ty)-p.y;
      q=e?b-Math.floor(b):sat((h*n-i+.7)/1.45);
      if(!q)continue;
      s=(i+Math.floor(b))%2?1:-1;k=S(P*q);r=aw?24:14;
      m=e?y*q-r*k:y*q+s*r*k;w=x*q+s*9*k;
      if(e&&v===1){
        ribbon(w,m,w+14*s,m-20,w-5*s,m-11,10*s,16,.8);
        D.glow(g,w,m,14,H,.82);if(aw)ribbon(w,m,w-14*s,m+16,w+2*s,m+7,-12*s,-10,.72);
      }else if(e){
        if(!i)ribbon(0,0,x*.45,y*.45-r,w,m,5,3,.71);
        place(w,m,s*(v===2?2*b:1.2),1);
        if(v===2&&aw&&b>=4){
          for(j=0;j<5;j++){g.rotate(P*.4);ribbon(0,0,13*q,-8,12*q,1,-6,17,.96);}
        }else for(j=-1;j<=1;j+=v===2?2:1)poly(H,L,.98,-16,j*4,4,j*2,-10,j*4+3);
        g.restore();
      }else{
        if(q<1||v===3)ribbon(0,0,x*.5,y*.5+s*r,w,m,0,v===3?10:5,.87-.6*z);
        place(w,m,A+s*(1-q),1);
        if(v===1){
          ribbon(-6,12,17,-1,-4,-16,10,-10,.89);
          if(aw)ribbon(6,12,-17,-1,4,-16,-10,-10,.8);
        }else{
          mitt(0,0,0,.74,false,.96-.64*z);
          if(aw||v===2)poly(H,L,.83,-12,-6,-5,0,-12,6,-10,0);
          if(v===2&&aw)ribbon(-17,-8,-6,11,8,8,0,-14,.9);
        }
        if(!v&&aw){D.line(g,0,0,1,-11,1,L,.94);D.line(g,0,0,-6,3,1,L,.94);}
        g.restore();
      }
    }
    break;
  }
  g.restore();
});
})(DS.direction);

(function(A){
'use strict';

A.register('mar',{
  yisunsin:   ['battery',0,'channel'],
  nelson:     ['plummet',0,'field'],
  jangbogo:   ['convoy',0,'buff'],
  wanggeon:   ['convoy',1,'rush'],
  blackbeard: ['battery',1,'trap'],
  zhenghe:    ['downwind',0,'flight'],
  hook:       ['tackle',0,'counter'],
  sindbad:    ['plummet',1,'strike'],
  popeye:     ['piston',5,'rush'],
  anyongbok:  ['downwind',1,'channel'],
  haesol:     ['tide',0,'channel'],
  nupi:       ['piston',0,'strike'],
  hunk:       ['piston',1,'avatar'],
  ppopa:      ['upend',0,'rush'],
  namor:      ['tide',1,'field'],
  namora:     ['tide',2,'flight'],
  thing:      ['piston',2,'strike'],
  jinbe:      ['breach',2,'summon'],
  akainu:     ['plummet',3,'avatar'],
  koby:       ['tide',3,'channel'],
  alphonse:   ['piston',3,'summon'],
  todo:       ['reversal',0,'counter'],
  panda:      ['piston',7,'rush'],
  gildong:    ['upend',1,'strike'],
  crong:      ['reversal',3,'strike'],
  dooly:      ['plummet',2,'flight'],
  shrek:      ['reversal',2,'field'],
  incredible: ['piston',4,'strike'],
  chewie:     ['reversal',4,'rush'],
  kizaru:     ['plummet',4,'channel'],
  sengoku:    ['piston',6,'avatar'],
  kisame:     ['breach',0,'flight'],
  attuma:     ['breach',1,'summon'],
  blackmanta: ['tackle',1,'counter'],
  captainhook:['battery',2,'trap'],
  tsuyu:      ['tackle',2,'rush'],
  reiner:     ['reversal',1,'avatar'],
  colossus:   ['convoy',2,'flight'],
  hagrid:     ['downwind',2,'flight']
},function(g,p,D){
  var pi=Math.PI,tau=pi*2,S=Math.sin,C=Math.cos,abs=Math.abs,sat=D.sat;
  var v=p.v,m=p.aw,H=p.hue,L=p.light,B='#16203a',W='#fffdf5',G='#ffd15c';
  var t=p.t,u=p.h,z=p.tail,k=p.pulse,d=p.len,dx=p.tx-p.x,dy=p.ty-p.y;
  var i,j,n,a,b,s,q,h,r,w,x,y,f,l,e,o;
  function at(x,y,a){g.save();g.translate(x,y);g.rotate(a);}
  function cut(c,o){
    var old=g.globalAlpha;
    g.globalAlpha*=sat(o);g.fillStyle=c;g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var i=4;i<arguments.length;i+=2)g.lineTo(arguments[i],arguments[i+1]);
    g.closePath();g.fill();g.globalAlpha=old;
  }
  function curl(c,o,x,y,a,b,j,k,h,l){
    var old=g.globalAlpha;g.globalAlpha*=sat(o);g.fillStyle=c;
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(a,b,j,k);g.quadraticCurveTo(h,l,x,y);g.fill();g.globalAlpha=old;
  }
  function breaker(x,y,s,r,a){
    at(x,y,a);g.scale(s,r);
    g.beginPath();g.moveTo(-17,5);g.bezierCurveTo(-3,3,-8,-17,9,-9);
    g.quadraticCurveTo(15,-7,13,-1);g.bezierCurveTo(6,-9,1,1,12,5);g.fillStyle=H;g.fill();
    curl(L,1,-11,3,1,-20,13,-4,2,-14);
    cut(W,.95,2,-10,9,-10,14,-6,14,-1,10,-5,8,-2,8,-6,4,-5,6,-8);
    curl(L,.9,-15,5,-6,4,2,-5,-5,5);g.restore();
  }
  function ship(x,y,r,a){
    at(x,y,a);g.scale(r,r);
    cut(B,1,-13,-3,6,-2,14,-6,8,4,-8,5);
    cut(H,1,-12,-2,8,-1,12,-4,7,2,-8,3);
    D.line(g,-2,-15,-2,-2,1.4,G,1);
    curl(L,1,-1,-15,15,-4,-1,-4,2,-9);
    cut(W,.93,-3,-13,-4,-5,-10,-6);
    cut(G,1,-2,-16,-9,-16,-5,-14,-2,-14);g.restore();
  }
  function ram(x,y,a,r,palm){
    at(x,y,a);g.scale(r,r);
    cut(B,1,-14,-6,-4,-6,0,-9,8,-8,10,-4,10,6,5,9,-6,6,-14,6);
    cut(H,1,-13,-4,1,-7,8,-6,8,6,3,7,-13,4,-9,0);
    cut(L,.86,-11,-5,2,-7,-3,-2,-6,3,-6,-2);
    for(var i=0;i<4;i++){
      var j=-7+3.6*i,l=palm?14-abs(i-1)*2:8-abs(i-1)*.6;
      cut(L,1,2,j,l-1,j,l,j+1,l-1,j+2.8,3,j+2.8);
    }
    cut(W,.92,-4,4,0,-1,6,1,3,3,1,2,-1,5);g.restore();
  }
  at(p.x,p.y,0);
  if(p.mode==='battery'){

    g.rotate(p.a);n=m?6:4;
    for(i=0;i<n;i++){
      s=i%2?1:-1;j=Math.floor(i/2);
      a=v?i*tau/n+(v===2?-.6:.23)+s*(1-u)*.54:0;
      y=v?0:s*(7+j*7)*(.36+.64*sat(t*6)-.35*z);
      x=v?10+4*sat(t*5):4+j*(m?5:3)*(1-2*sat((t-.22)*3));
      q=v?sat((t-.37-.018*j)/(.18-.018*j)):t<.16?sat((t-j*.02)/(.15-j*.02)):sat((t-.34+j*.025)/(.26+j*.025));
      at(0,0,a);g.translate(x-4*k,y);
      if(v&&t<.56)curl(v===2?L:B,.83,0,4,-7,-13,9,-12,-2,-7);
      cut(B,1,-5,-3,5,-2,6,-4,8,-4,8,4,6,4,5,2,-5,3,-7,0);
      cut(H,1,-5,-2,6,-1,6,2,-5,2);
      cut(L,1,-4,-2,8,-3,8,0,6,-1);
      if(q>0){
        b=8+q*q*(v?12:Math.max(0,d-x-8))+z*14;
        h=-y*q*q*.87+s*6*z;
        cut(H,.78,b-19,h+s*3,b+4,h,b-6,h-s*2);
        D.line(g,b-9,h,b+2,h,2,L,1);
        if(k&&j!==2)D.spark(g,9,0,7*k,W,1);
      }
      g.restore();
    }
  }else if(p.mode==='downwind'){

    s=C(p.a)<0?-1:1;n=v===1?(m?4:3):1;
    if(v===1&&m)for(j=-1;j<=1;j+=2){
      at(dx+j*12,dy+5,0);g.scale(j,.2+.8*sat(t*3));
      cut(B,1,-4,0,0,-13,4,-17,9,-6,12,0);cut(L,.8,-4,0,0,-13,4,-17,2,-9);g.restore();
    }
    for(i=0;i<n;i++){
      l=n===1?0:m?[.4,.56,.72,1.3][i]:[.36,.52,.8][i];
      q=l?sat(1+(t-l)/(i===n-1&&m?.5:.31)):u;
      f=i===n-1?z:sat((t-l)*6);if(!q||f===1)continue;
      r=q*q+.12*f;x=dx*r;y=dy*r-(m?13:5)*S(pi*q);
      at(x,y,s*(q-.65)*.5);g.scale(s,1-f*.7);
      breaker(0,6,1,i===n-1?1.2:.78,0);
      if(i===n-1){
        if(v!==2)ship(-4,-4,1,m?-.25*S(pi*q):.08);
        else{
          for(j=-1;j<=1;j+=2)D.ring(g,8*j,0,4.4,2.3,L,1);
          cut(H,1,-13,-5,-3,-4,5,-10,10,-4,8,0,0,-2,-6,0);
          if(m){D.line(g,1,-6,1,-16,1.5,L,1);curl(H,1,-12,-13,1,-30,14,-13,1,-19);}
        }
      }
      g.restore();
    }
    if(v!==1)for(i=1;i<=4;i++){
      q=sat(u*5-i+z*3);r=i/5;if(q)D.line(g,r*dx,r*dy-10*S(pi*q),r*dx,r*dy-10*S(pi*q)+5,3,G,1-q);
    }
  }else if(p.mode==='convoy'){

    q=u*(2-u);n=v?2:3;
    for(i=0;i<n;i++){
      s=i?1:-1;r=v?s*(17-7*q+6*z):(i-1)*(6+13*q+6*z);
      x=dx*q+r;y=dy*q-4-(v===2?32:13)*S(pi*u)-z*8-(v?0:9*(1-abs(i-1)));
      curl(H,.75,0,3,x*.5,y-12,x,y,x*.5+6,y-4);
      h=sat((u-.48)*2.25);
      if(v!==2&&h<1){g.save();g.globalAlpha*=1-h;ship(x,y,.65,r*.02);g.restore();}
      at(x,y,0);g.scale(.3+.7*h,.58+.42*h);
      cut(L,1,-8,-7,0,-10,8,-7,7,2,0,10,-7,2);
      cut(H,1,-6,-6,0,-8,6,-6,5,1,0,7,-5,1);
      cut(W,.9,-4,0,0,-5,4,0,1,-1,1,4,-1,4,-1,-1);
      if(m)for(j=-1;j<=1;j+=2)cut(G,1,j*9,-4,j*(17-7*(1-h)),-10,j*13,-3,j*16,-4,j*10,2,j*8,1);
      g.restore();
    }
  }else if(p.mode==='breach'){

    n=v===2?(m?3:2):v===1?(m?3:1):m?4:2;
    for(i=0;i<n;i++){
      j=i%2;s=j?1:-1;
      q=v===2?sat((t-(m?.85:.54)-i*.04)/((m?.51:.56)-i*.04)):v?u:sat((t-(j?.22:0)-.03*(i>>1))/((j?.38:.15)-.03*(i>>1)));
      if(v===2&&!q){breaker(12*C(i*tau/n),3+12*S(i*tau/n),.75,.65+k,i*tau/n+t*5);continue;}
      if(!q||(!v&&!j&&t>.32))continue;
      f=!v&&!j?sat((t-.15)*6):z;
      a=v?tau*i/n-.9+q*.45:p.a;r=v?8+15*q+10*f:d*q+12*f;
      h=(v?1:0)+s*(i>1?12:5)*S(pi*q);
      x=r*C(a)-h*S(a);y=r*S(a)+h*C(a)-(v===1?19:9)*S(pi*q)+f*7;
      at(x,y,a-.7*C(pi*q));b=(v===1?1.26:i>1?.71:1)*(1-.55*f);
      g.scale(b,C(a)<0?-b:b);
      curl(L,.9,-23,2,-9,8,9,1,-10,12);
      cut(H,1,-12,-6,-6,-1,-3,-3,-5,-9,3,-4,10,-3,14,0,7,3,1,4,-7,1,-13,5,-10,0);
      curl(L,1,-6,0,3,3,13,0,3,7);
      cut(B,1,6,-2,10,-2,8,0);cut(L,1,-3,1,3,0,-4,7);
      if(m)cut(W,.94,7,1,12,0,11,2,10,1,9,3);g.restore();
    }
  }else if(p.mode==='tackle'){

    g.rotate(p.a);q=v===2?sat(u*1.4):sat(t/.15);x=d*q*(1-(v===2?.8:.22)*z);
    n=m?2:1;
    for(i=0;i<n;i++){
      s=i?1:-1;h=s*(v===2?19*S(t*15):v?5:13)*(1-u+.6*z);
      b=v===2?'#fd879e':H;
      curl(b,1,2,s*3,x*.37,h*2,x,0,x*.47,h*2-(v?5:9));
      curl(L,1,3,s*3,x*.35,h*2,x,0,x*.4,h*2-2);
      if(v===2){curl('#e4ffc1',1,x,0,x-4,-12*s,x-14,-6*s,x-8,1);continue;}
      at(x,0,s*sat((u-.26)*3)*1.5);
      cut(L,1,-10,-2,5,-2,6,5,2,9,-4,8,0,3,0,6,3,4,3,1,-10,1);g.restore();
    }
    q=sat((u-.68)*3.2);
    if(v===1&&q)for(s=-1;s<=1;s+=2){
      D.line(g,3,4*s,d*q,0,m?4:2,H,1-z);D.line(g,3,4*s,d*q,0,1,W,1-z);
    }
    if(!v){at(x,0,pi*(1+q));cut(B,1,-3,-23,3,-23,2,4,-2,4);cut(L,1,-2,-23,1,-23,-1,3);g.restore();}
  }else if(p.mode==='plummet'){

    n=v===4?6:v===0?3:v===3?(m?3:2):m?3:1;
    if((m&&v===4)||v===0){
      at(7,-7,-1.25+u*.65+z*.6);
      cut(H,1,0,-3,20,-2,27,0,19,3,0,2);cut(L,1,-3,0,26,0,6,2,3,8,2,2);g.restore();
    }
    for(i=0;i<n;i++){
      j=v===4?i>>1:i;s=i%2?1:-1;
      l=v===4||!v?.25*j:v===3?(m?.42+j*.18:.42+j*.36):0;
      f=l||v===4||!v?sat((t-l)*3.7):z;if(f===1)continue;
      q=l||v===4||!v?sat(1+(t-l)/.26):u;if(!q)continue;
      r=v===4?.52:v===1?1.23:v===3?.93:1;
      x=dx+(i-(n-1)/2)*8+s*(v===2?18:9)*(1-q)+s*f*12;
      if(v===2)x-=dx*(1-q);
      if(!v&&m)x+=s*13*S(pi*q);
      y=dy+3-(1-q*q)*42-18*S(pi*f);
      at(x,y,pi*.5-s*.28+s*f*3);g.scale(r*(1-.64*f),r*(1-.64*f));
      cut(H,.72,-25,-3,-12,-2,-18,-7,3,-5,6,5,-17,4,-11,1);
      if(v===3)ram(0,0,0,.85,false);
      else{
        cut(v===0?B:H,1,-9,0,-4,-7,5,-6,10,0,4,7,-6,5);
        cut(L,1,-8,0,-3,-6,4,-5,9,0,0,-2,2,4,-3,1);
        if(m)cut(W,1,-3,-6,4,-5,9,0,3,-3);
      }
      g.restore();
      if(f&&v===4)D.spark(g,x,dy,9*f,L,1-f);
      else if(f&&v!==3)breaker(x,dy+4,s*.7,f*.9,0);
    }
    if(v===3&&m&&t>.82)for(i=-2;i<=2;i++){
      x=i*10*sat((t-.82)*3.5);h=(21-abs(i)*6)*sat((t-.82)*3.5)*(1-z);
      cut(H,.9,0,4,x-5,3,x,-h,x+3,1,x+7,6);cut(L,1,x-3,5,x,-h+4,x+2,5);
    }
  }else if(p.mode==='tide'){

    q=u*(2-u);x=dx*q;y=dy*q-18*S(pi*u);
    if(!v){
      at(0,-20,0);cut(B,1,-5,11,-3,-4,0,-8,4,-4,6,11);cut(L,1,-3,-3,3,-3,3,1,-3,1);
      g.rotate(m?t*6-14*Math.max(0,t-.84):u*pi);
      cut(G,.62,0,0,29,-7,36,6);if(m)cut(L,.65,0,0,-29,-7,-36,6);g.restore();
    }
    if(v===3){
      if(m){

        var crest=sat((u-.28)*2),fall=sat((u-.77)*4.4);
        if(crest)breaker(-17+31*fall,6-16*crest+14*fall,1.4*crest,1.9*crest*(1-.82*fall),-.48+fall);
      }
      ram(-8+23*k,0,0,.6+u*.5,false);
    }
    n=v===3?2:m?4:3;
    for(i=0;i<n;i++){
      s=i%2?1:-1;a=v===3?pi*(i-.5):tau*i/n+(v?u:3*q-(m?6:1)*sat((u-.59)*2.5));
      r=v?8+12*q+14*z:14+12*S(2*pi*u)+k*10+12*z;
      h=(v?18:8)*(S(pi*u)+k)*(1-z);
      b=x+r*C(a);l=y+.6*r*S(a)+4;
      curl(H,.89,x,y+6,b+9*s,l+3,b,l-h,b-7*s,l);
      breaker(b,l-h,s*.82,.76+k*.3,v?s*.25:a+pi*.5);
    }
  }else if(p.mode==='piston'){

    l=cadence[v][m?1:0];j=0;
    while(j<l.length-1&&t>l[j]+.04)j++;
    b=j?l[j-1]+.04:0;q=sat((t-b)/(l[j]-b));h=S(pi*q);e=j===l.length-1;
    n=(v===5||v===6||v===4||(!m&&!v)||(!e&&v===2))?1:2;
    if(v===3||v===7){
      at(0,5,v===3?.12*S(t*8):0);g.scale(1,.38+.2*k);
      for(i=0;i<2;i++){
        g.rotate((v===3?pi/3:0)+.2*u);
        if(v===3){D.line(g,-20,9,0,-18,2,H,1);D.line(g,0,-18,20,9,2,H,1);D.line(g,-20,9,20,9,1,L,1);}
        else D.ring(g,0,0,18+i*4,2,i?B:L,1);
      }
      g.restore();
    }
    for(i=0;i<n;i++){
      s=i?1:-1;f=(n===2&&!e&&j%2===i&&v!==3)?1-q:q;
      w=f*f*f; x=s*(13+6*h-5*w+8*z);y=-11-12*h+15*w-5*z;a=pi/2+s*.4*h;
      if((v===2&&!e)||v===3){y=10-23*w+9*z;a=-pi/2;x=v===2?(j?14:-14):s*(8+10*h);}
      if(v===4){x=18*w-10*h;y=2-h*14;a=-h+z;}
      if(!v){x*=m?1:.3;y-=9*(1-w);}
      if(v===5||v===6){
        w=sat((u-.36)*1.5625);w*=w;x=dx*w;y=dy*w-(v===6?18:7)*h;a=p.a;
        if(v===5)for(j=1;j<5;j++)D.line(g,x*(j-1)/4,y*(j-1)/4,x*j/4,y*j/4,10-j,j%2?B:L,1-z);
        else for(j=-2;j<=2;j++)curl(G,.84,0,0,x*.4-j*9,-21,x,y,x*.5-j*5,3);
      }
      if(m)curl(H,.72,x-14*C(a),y-14*S(a),x+12*s,y-9,x+7*C(a),y+7*S(a),x-5*s,y-6);
      ram(x,y,a,(v===7?.7:n===1?1.14:.89)*(.72+.28*f+.13*k),v===6);
      if(k&&v<5)cut(L,k,x,5,s*24,0,s*20,5,s*34,1,s*19,9);
    }
  }else if(p.mode==='reversal'){

    n=v===3?1:v===2&&m?4:2;
    for(i=0;i<n;i++){
      s=i%2?1:-1;q=u+z*.2;
      a=v===1?s*(m?S(t*4):u)*pi:v===2?i*tau/n+t*5:s*(-2.4+4*q+(m?1.5:0)*q);
      r=v===0?18*(1-k):v===1?13+8*k:v===2?7+3*i+z*22:12+9*q;
      if(!v)a=pi*i+pi*(p.beat+1-k);
      if(v===1)a+=pi*i;
      at(r*C(a),.65*r*S(a),a);g.scale(1,s);
      curl(H,.89,6,4,4,-21,-20,-19,14,-16);
      curl(L,1,5,-4,-6,-21,-19,-19,-3,-23);
      if(!v){
        if(m&&p.beat>=p.count-2){
          var reach=16+8*k+3*S(t*24);
          curl('#100f22',1,-7,4,3,-19,reach,-16,10,9);
          curl('#f34f61',.93,-6,3,8,-12,reach,-16,3,2);
          curl('#160f24',1,0,1,8,-1,reach+6,-5,8,10);
        }
        ram(0,0,pi,.78,p.beat<p.count-2);
      }
      else if(v===1)cut(L,1,-5,-9,3,-10,9,-2,4,9,-3,10,0,0);
      else if(v===2)curl(L,.93,5,4,14,-2,1,-12,7,-4);
      else for(j=0;j<3;j++)cut(L,1,2,j*4-9,10+j*2,j*4-4,1,j*4-6);
      g.restore();
    }
  }else if(p.mode==='upend'){

    b=v?(m?.82:.62):(m?.76:.66);f=sat((t-b)/(v?(m?.8:.58):(m?.66:.42)));
    if(f<.65){
      a=2.2*S((t-.34)*(v?14:m?22:19))+f*pi;
      at(0,0,a);curl(H,.8,4,0,24,-2,16,-24,35,-3);
      D.line(g,2,0,18,0,2,L,1);cut(v?G:H,1,13,-4,25,-8,25,8,13,4);
      for(i=-1;i<=1;i++)D.line(g,17,2*i,23,4*i,1.3,v?H:W,1);g.restore();
    }
    if(f){
      at(0,2-25*S(pi*f)-6*z,v?pi*f+.15*z:0);
      if(v){
        cut(B,1,-18,-3,18,-3,18,3,-18,3);cut(H,1,-17,-3,17,-3,17,0,-17,0);
        for(s=-1;s<=1;s+=2)D.line(g,13*s,3,14*s,12,3,G,1);
        if(m)for(i=-1;i<=1;i++)curl(W,1,10*i-5,-4,10*i,-4-21*f,10*i+5,-4,10*i,2);
      }else if(m){
        for(i=0;i<4;i++){
          y=4-i*(4+7*S(pi*f));cut(i===1?B:i===2?'#9adc45':G,1,-13,y,14,y,12,y-4,-11,y-4);
          if(i===3)curl(G,1,-11,y-4,0,y-17,12,y-4,0,y-3);
        }
      }else{g.rotate(pi*f);cut(H,1,-18,-4,14,-6,19,2,5,6,-12,5);cut(L,1,-18,-4,14,-6,19,2,-12,0);}
      g.restore();
    }
  }
  g.restore();
});
var cadence=[[[.4],[.36,.9]],[[.44,.82],[.42,.64,1.02]],[[.34,.7],[.32,.56,.96]],
  [[.4,.75],[.38,.62,1]],[[.32],[.42]],[[.1,.6],[.1,.6]],[[.1,.6],[.1,.6]],[[.42,.6,.78,1.16],[.42,.56,.7,.84,1.3]]];
})(DS.direction);

(function(A){
'use strict';
var silk=['#ff6b86','#ffca6c','#ade776','#61dfff','#ec97ff'];
A.register('sha',{
  dracula:      ['vesper',0,'summon'],
  faust:        ['snare',0,'trap'],
  nostradamus:  ['vault',0,'trap'],
  darthvader:   ['talon',0,'channel'],
  frankenstein: ['vault',1,'summon'],
  wednesday:    ['talon',1,'trap'],
  gumiho:       ['vesper',1,'avatar'],
  medusa:       ['quarry',0,'flight'],
  jekyll:       ['mantle',0,'buff'],
  phantom:      ['snare',1,'field'],
  muyeong:      ['talon',2,'strike'],
  narutto:      ['oracle',0,'channel'],
  tanosu:       ['stillness',0,'field'],
  beida:        ['venom',0,'strike'],
  doom:         ['vault',2,'field'],
  mystique:     ['molt',0,'rush'],
  ghost:        ['molt',1,'rush'],
  light:        ['oracle',1,'channel'],
  dio:          ['stillness',1,'strike'],
  madara:       ['quarry',1,'field'],
  makima:       ['venom',1,'strike'],
  mahito:       ['molt',2,'rush'],
  hisoka:       ['snare',2,'trap'],
  sooyoung:     ['molt',3,'rush'],
  frank:        ['quarry',2,'strike','#9533f1','#ffd6ff'],
  agwi:         ['talon',3,'trap'],
  joker:        ['venom',2,'rush'],
  snape:        ['venom',3,'strike'],
  sauron:       ['oracle',2,'field'],
  orochimaru:   ['molt',4,'summon'],
  doflamingo:   ['snare',3,'trap'],
  chrollo:      ['oracle',3,'rush'],
  douma:        ['vesper',2,'field'],
  palpatine:    ['venom',4,'channel'],
  bellatrix:    ['venom',5,'trap'],
  raven:        ['mantle',1,'buff'],
  aura:         ['vault',3,'summon'],
  hela:         ['quarry',3,'flight'],
  ryuk:         ['oracle',4,'trap']
},function(g,p,D){
  var H=p.hue,L=p.light,K='#180f29',W='#fffbe4',R='#ff3852',G='#ffcf64';
  var v=p.v,m=p.aw,t=p.t,u=p.h,q=p.tail,k=p.pulse,sat=D.sat,pi=Math.PI,T=2*pi,S=Math.sin,C=Math.cos;
  var X=p.x,Y=p.y,U=p.tx,V=p.ty,l=p.len,hit=p.beat,fall=1-q,open=sat(u*3),snap=sat(4*u-3);
  var i,j,n,x,y,r,h,w,a,b,s,f,d,z,c,o,point;
  function at(x,y,a){g.save();g.translate(x,y);g.rotate(a);}
  function paint(fill,edge){
    if(fill){g.fillStyle=fill;g.fill();}
    if(edge){g.lineWidth=1;g.strokeStyle=edge;g.stroke();}
  }
  function tile(fill,edge){
    g.beginPath();g.moveTo(arguments[2],arguments[3]);
    for(var j=4;j<arguments.length;j+=2)g.lineTo(arguments[j],arguments[j+1]);
    g.closePath();paint(fill,edge);
  }
  function disk(x,y,r,fill,edge){g.beginPath();g.arc(x,y,r,0,T);paint(fill,edge);}
  function curl(x,y,a,b,c,d,w,h,fill,edge){
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(a,b,c,d);g.quadraticCurveTo(a+w,b+h,x,y);paint(fill,edge);
  }
  function wing(x,y,a,w,h){
    at(x,y,a);g.scale(w,h);
    tile(K,H,0,0,4,-7,11,-9,18,-8,14,-4,13,2,10,0,9,5,6,3,5,8);
    tile(L,null,0,0,4,-7,16,-8,6,-5);g.restore();
  }
  function palm(x,y,a,s,c){
    at(x,y,a);g.scale(s,s);
    tile(K,H,-6,12,-8,3,-13,-3,-11,-6,-6,-3,5,-6,7,3,4,12,0,9);
    for(var j=0;j<4;j++){
      var d=j*3.6-5,b=-11-(j===1?4:j===3?0:2)+c*5;
      tile(K,L,d-2,-2,d-2,b+2,d-3+c*3,b,d-1+c*5,b-1,d+1,b+3,d+1,-3);
    }
    tile(H,null,-5,2,-1,-2,4,0,0,5);g.restore();
  }
  function eye(x,y,r,w){
    at(x,y,0);g.scale(r,r);
    curl(-12,0,0,-13*w,12,0,0,26*w,K,L);
    disk(0,0,5*w,H);tile(W,null,0,-5*w,1.5,0,0,5*w,-1.5,0);g.restore();
  }
  g.save();g.lineJoin='round';
  switch(p.mode){
  case 'vesper':

    at(X,Y,0);
    if(!v){
      n=m?5:3;
      for(i=0;i<n;i++){
        point=p.targets[i%Math.max(1,p.targets.length)];a=T*i/n;
        h=.5+.2*(i%3);b=sat(t/h)*sat(1-(t-h)*3);r=(m?22:13)*S(pi*b);if(m)a+=3.7*t;
        x=(point?point.x-X:25*C(a))*b+r*C(a);y=(point?point.y-Y:20*S(a))*b+r*S(a)-4;
        d=.68*S(29*t+i)+.43;wing(x,y,.32*S(a),.46,d*.6);wing(x,y,.32*S(a),-.46,d*.6);
        disk(x,y,1.6,R,L);
      }
    }else{
      n=v===1?(m?9:5):7;
      for(i=0;i<n;i++){
        j=i-(n-1)*.5;a=j*(v===1?.52:.36)*(m?sat(4*u-.17*Math.abs(j)):open)+(v===1?.09*S(i+9*t):.82-1.65*u);
        at(0,5,a);r=(v===1?32+3*S(i+7*t)-7*k:30)*fall;
        if(v===1){
          curl(0,0,-12,-r*.34,3,-r,19,0,K,H);
          tile(L,null,3,-r,4,-r*.6,0,-r*.7,-2,-r*.56);
        }else{
          tile(i%2?H:K,G,0,0,-5,-r,1,-r-3,6,-r,2,-8);
          tile(L,null,0,-5,-2,-r+2,2,-r+2);
        }
        g.restore();
      }
      if(v===1){
        y=-11-8*open+19*q;r=(4+4*u+2*k)*fall;
        if(m)for(i=0;i<4;i++){a=i*pi/2+t*3;d=5+17*q;disk(d*C(a),y+d*S(a),2,L,H);}
        D.glow(g,0,y,2*r+2,H,.6);disk(0,y,r,K,L);disk(-1,y-1,r*.69,H);disk(-2,y-3,r*.28,W);
      }else if(m){at(19*open,-19*open+15*q,0);tile(H,L,-8,12,-4,-4,0,-7,5,-4,8,12,0,8);disk(0,-9,5,K,L);g.restore();}
    }
    g.restore();break;
  case 'mantle':

    at(X,Y,0);r=12+15*open+8*q;
    for(i=0;i<2;i++){
      s=i?1:-1;at(s*(7+9*q),0,s*(snap+q)*.65);g.scale(s,1);
      if(v)wing(0,-4,.8-1.5*u,open*(m?1.45:1),1);
      else tile(K,H,0,4,1,-15,8,-r,7,-11,15,-17,9,1,5,-6);
      if(m&&v){eye(5,-18,.48,open);eye(11,-11,.39,open);}
      for(j=0;j<(m?3:1);j++)curl(-4,4,21,-3-j*4,6+18*(snap+q),-16+27*snap+j*5,4,9,K,j?H:L);
      g.restore();
    }
    for(i=0;i<2;i++){h=-6-14*open-8*i-11*q;tile(H,L,-7,h+4,0,h-2,7,h+4,0,h+2);}
    g.restore();break;
  case 'snare':

    n=v===3?5:v===2?6:4;
    for(i=0;i<n;i++){
      a=T*i/n+.42;s=i%2?1:-1;j=i-(n-1)/2;
      point=p.targets[i];z=v===2?sat(3*u-2):snap;
      x=point?point.x:U+28*C(a);y=point?point.y:V+17*S(a);
      d=v===3?U+j*7:v===1?U+10*j:X;h=v===3||v===1?V-36+26*z:Y;
      f=(v===2?20*S(T*u):s*(m?28:14))*(1-z)+s*16*q;
      b=(x+d)/2+f;r=(y+h)/2-13*(1-z);
      c=m&&v===3?silk[i]:H;
      if(!v||v===2){w=open*(1-(v?.58:m?.22:0)*z);x=d+(x-d)*w;y=h+(y-h)*w;}
      curl(d,h,b,r,x,y,s*(v===1?12:5),4,K,c);
      if(!v){
        for(j=1;j<5;j++){w=j*.2;o=1-w;D.ring(g,d*o*o+2*b*o*w+x*w*w,h*o*o+2*r*o*w+y*w*w,2.1,1.3,L,fall);}
      }else if(v===1)tile(K,L,d-5,h-9,d+5,h-12,d+4,h,d,h+5,d-5,h);
      else if(v===2)disk(x,y,m?5:3,c,L);
      else tile(c,L,d-2,h-7,d+2,h-7,x,y+4);
    }
    if(!v)eye(X,Y-14,m?1:.67,fall);
    if(m&&v===1)tile(K,H,U-24,h-10,U,h-18,U+24,h-10,U,h);
    if(m&&v===2)tile(H,L,X-13,z*17+Y-19,X+11,Y-17,X+16,Y-6,X-7,Y-8+z*17);
    break;
  case 'talon':

    if(v===1){
      n=Math.min(p.targets.length,m?4:3);if(!n)palm(X,Y-12,pi,.66,open);
      for(i=0;i<n;i++){
        point=p.targets[i];f=sat(4*u-i*.73);x=X+(point.x-X)*f;y=Y+(point.y-Y)*f-12*S(pi*f);
        at(x,y,0);if(m)curl(-9,7,-4,-18,9,5,8,7,K,H);
        palm(1,-6+3*S(33*t),pi,.52,f);
        disk(5,-3-11*q,1+3*snap,L,H);g.restore();
      }
    }else{
      f=v===3?sat(u*1.7):sat(t*5);x=X+(U-X)*f;y=Y+(V-Y)*f;
      if(v===2&&m)disk(U,V-16*open,11*open,'#ffaf34',L);
      if(v===3){
        for(i=-1;i<=1;i++){
          at(x+8*i*(1-snap),y+4-6*S(i+u*pi),i*(.8-.6*u));
          tile(K,L,-5,-8,5,-8,5,8,-5,8);tile(H,null,-3,1,0,-5,3,1,0,5);g.restore();
        }
      }else if(v===2){
        for(i=0;i<4;i++){
          z=sat((t-(i===3?1.2:.42+.18*i)-(m?i===3?.3:.18:0))/.16+1);
          at(U+(i===3?0:9*i-9),V+5-28*(1-z),(i-1)*.28);
          if(m)curl(-8,-15,9,0,-3,8,7,1,K,L);
          else tile(K,L,-1,-14,i===3?5:2,-19,0,4,-2,-16);
          g.restore();
        }
      }else{
        curl(X,Y,(X+x)*.5,(Y+y)*.5-17,x,y,0,m?10:4,K,H);
        if(m)palm(x+10,y-4+4*k,1.4,.86,k);
      }
      if(!v||m)palm(x-(v?0:8),y-(v?22-20*snap:10*open)-8*q,v?pi:-1.42,v?1.26:1,k+snap*.35);
    }
    break;
  case 'vault':

    x=X+(U-X)*open;y=Y+(V-Y)*open;h=y-12-11*open;
    if(v===3){
      a=.61*C(pi*(u+q));D.line(g,x-17,h-17*a,x+17,h+17*a,2,G,1);
      for(i=-1;i<=1;i+=2){
        b=x+17*i;r=h+17*a*i;tile(null,L,b,r,b-6,r+10,b+6,r+10);
        curl(b-7,r+10,b,r+19,b+7,r+10,0,-9,K,G);
      }
    }
    if(v===1||v===3){
      at(x,y+8-17*(v===1?1-u:q)-14*q,(v===1?T*u:0));
      if(v===1)for(i=0;i<(m?5:3);i++){
        at(0,0,T*i/(m?5:3));curl(0,0,29,-17,10,13,-15,5,K,H);g.restore();
      }
      if(m){wing(2,-4,-q,.88,1);wing(-2,-4,q,-.88,1);}
      tile(K,L,-8,-6,0,-11,8,-6,5,4,2,2,0,10,-5,3);eye(0,-4,.48,.91);g.restore();
    }else{
      at(x,y,0);d=1-u*u;
      for(i=-1;i<=1;i+=2){
        at(i*(17*d+11*q),-6*q,i*(m?.56*d:0));g.scale(i,1);
        if(!v)tile(K,H,0,-22,7,-21,13,-13,9,10,0,12);
        else tile(K,L,4,10,4,-21+24*d,10,-29+24*d,13,-8,20,-16,18,8);
        tile(H,L,2,-17*open,5,-8*open,2,7);if(m)tile(K,L,9,-6,18,-19,14,0);g.restore();
      }
      eye(0,-6,.66,u*fall);g.restore();
    }
    break;
  case 'oracle':

    h=Y-13-7*open;r=sat(1.45*u-.45);
    if(v===1||v>=3){
      for(i=-1;i<=1;i+=2){
        at(X,h,i*(1-open));g.scale(i,1);
        tile(K,H,0,0,6,-4,14,-4,14,7,0,10);tile(L,null,1,1,7,-3,12,-3,11,5,1,8);g.restore();
      }
      for(i=0;i<(m?4:2);i++){
        z=sat(r*(1.5-i*.16));a=(i%2?1:-1)*S(pi*z);x=X+(U-X)*z+12*a;y=h+(V-h)*z-18*S(pi*z);
        at(x,y,T*z+i);tile(i%2?K:H,L,-3,-7,4,-5,4,6,-4,5);g.restore();
      }
      if(v===4){for(i=-1;i<=1;i+=2)wing(U,V-5,.85*i*(1-2*r),i*1.35,r+.2);if(m)disk(U+9*q,V-8-14*S(pi*q),5,R,L);}
      else if(m){if(v===3)for(i=-1;i<=1;i+=2)curl(U,V,U+21*i,V-19,U+14*i,V+8,-5*i,3,K,H);eye(U,V-11,r,fall);}
    }else{
      x=v===2?U:X;y=v===2?V-24:h;
      if(v)tile(K,H,x-10,V+6,x-6,y-5,x,y+7,x+7,y-5,x+9,V+6,x,V);
      tile(H,null,x-3,y,U+13*(1-r),V+4,U-7,V+5,x+3,y);
      eye(x,y,v?1.28:1,.16+.84*open*fall);
      for(i=-1;i<=1;i+=2){
        if(m)wing(x+i*8,y,i*.4,i*r,.64);
        curl(U,V+6,U+16*i,V-11,U+6*i,V-21*sat(u+q),-14*i,4,K,H);
      }
    }
    break;
  case 'molt':

    at(X,Y,p.a);
    n=v===4?(m?8:3):v===2?(m?3:2):m?4:v===3?2:3;
    for(i=0;i<n;i++){
      j=i-(n-1)*.5;s=i%2?1:-1;d=sat(1.6*u-i*.085);x=l*d;
      y=v===4?j*3.8*open:v===1?5*S(8*d+i):j*12*S(pi*d);if(m)y+=s*7*S(T*d+i*.5)*fall;
      curl(Math.max(0,x-27),0,x-15,y+14*s,x,y,s*6,8,K,i%2?H:L);
      if(v===4){
        at(x,y,.4*C(11*u+i));tile(K,H,-8,1,-4,-4,5,-2,8,0,1,3);disk(2,-1,1,L);g.restore();
      }else if(v===2)palm(x,y,pi/2,.65,k);
      else{
        at(x,y,-p.a+s*(.4-1.1*d)+q*i);
        if(v===3)wing(1,1,q,s*.83,.87);
        if(v===1)curl(-10,11,-4,-27,6,1,15,7,H,L);
        else tile(i%2?H:K,L,-7,-7,0,-4,7,-7,5,3,0,9,-5,3);
        if(v!==1)tile(L,null,-5,-2,0,1,5,-2,2,2,-2,2);
        if(m)tile(H,L,0,-3,3,3,0,10+10*q,-2,4);g.restore();
      }
    }
    g.restore();break;
  case 'venom':

    if(v===2)for(i=0;i<6;i++){at(X,Y,T*i/6+u);curl(0,0,10,-9,0,-15,-18,0,H,L);g.restore();}
    n=v===5?Math.min(p.targets.length,m?4:3):v===4?m?3:2:1;
    if(!n)eye(X,Y-11,.8,open);
    for(i=0;i<n;i++){
      point=v===5?p.targets[i]:null;x=point?point.x:U;y=point?point.y:V;
      z=v===4||v===5?sat(7*t):v===3?sat(t/(m?.55:.32)):u*u;
      d=X+(x-X)*z;b=Y+(y-Y)*z;s=i%2?-1:1;
      if(v>=4){
        g.beginPath();g.moveTo(X,Y);
        for(j=1;j<8;j++){
          r=j/8;a=27*t+i*7+j*4;h=(4+7*k)*fall;
          g.lineTo(X+(d-X)*r+h*C(a),Y+(b-Y)*r+h*S(a*1.37));
        }
        g.lineTo(d,b);g.strokeStyle=H;g.lineWidth=3+3*k;g.stroke();g.strokeStyle=L;g.lineWidth=1+k;g.stroke();
        if(m)eye(x,y-10,.64,z*fall);
      }else{
        at(X,Y,p.a);h=v===3?18*S(16*t):v===2?12:0;
        curl(0,0,l*z*.5,h,l*z,0,0,7+5*k,K,H);
        D.line(g,3,0,l*z,0,v===1?2.6:1,L,fall);
        if(v===1)for(j=-1;j<=1;j+=2)tile(K,L,l*z-8,-j*8,l*z+8,0,l*z-3,j*-2);
        if(v===2)for(j=0;j<(m?6:3);j++)disk(l*z-7*S(j+u*4),9*C(j*2+u*4),4+5*q,j%2?H:L,K);
        if(v===3)for(j=0;j<=hit&&j<3;j++)curl(l-12,12,l,j*7-5,l+10,-14+8*j,6,8,K,L);
        if(m&&v!==2)for(j=0;j<(v?3:7);j++){
          r=9+14*q;a=j*2.69+u*4;at(l*z+C(a)*r,S(a)*r,a);
          tile(H,L,4,0,-2,2,-6,0,-2,-2);g.restore();
        }
        g.restore();
      }
    }
    break;
  case 'quarry':

    n=v===1?(m?2:1):v===2?(m?3:1):m?7:5;
    for(i=0;i<n;i++){
      j=i-(n-1)/2;s=i%2?1:-1;a=sat(u*(1+.15*(n-i-1)));d=a*a;
      if(v===1||v===2){if(m&&v===1)d=sat((u-.32*i)*1.47);x=U+(v===1?s*21*(1-d):j*10);y=V-37*(1-d*d);}
      else{x=X+(U-X)*d*(i+1)/n;y=Y+(V-Y)*d*(i+1)/n-(v?18:4)*S(pi*d);}
      at(x,y,v===1?u*3+i:v===2?.46*j:v===3?-.35:p.a-pi/2);
      if(v===1){
        tile(K,H,-11,-4,-5,-12,5,-10,12,-4,9,7,-1,12,-10,7);
        tile(H,L,-10,-4,-5,-11,4,-10,-3,-3,0,4,-6,1,-9,7);
        tile(L,null,7,-7,10,-2,5,6,6,1,2,-1);
      }else if(!v)tile(H,L,0,6,-7,-1,-6,-5,-3,-6,0,-3,4,-6,7,-5,7,-1);
      else{r=v===2?21:9;tile(K,H,-1,-r,4,-6,0,8,-4,-6);tile(L,null,-1,-r,0,6,-3,-5);}
      if(m)tile(L,H,0,5,-3,-3,7*s*(1-d),-16-8*q,3,-3);g.restore();
    }
    break;
  case 'stillness':

    at(X,Y,0);n=v?(m?5:4):6;
    for(i=0;i<n;i++){
      a=T*i/n+(v?.8*open:hit===0&&m?-2*u:2*u);
      d=v?sat((t-(m?.6+i*.1:.55+i*.12))/.12+1):k;
      r=v?14+17*d:22-13*d+9*q;
      at(r*C(a),r*S(a)*.8,a);
      if(v){tile(K,L,-6,-1,-2,-2,-2,-4,9,0,-2,3,-2,1);tile(H,null,-1,-2,8,0,-2,0);}
      else tile(m&&hit===0?L:H,K,6,0,0,5,-5,0,0,-5);
      g.restore();
    }
    if(!v)palm(0,-14+8*k,.25,.96,k);
    else if(m){y=-34+30*snap;tile(H,K,-16,y-6,12,y-6,12,y+6,-16,y+6);disk(12,y,7,K,L);disk(12,y,3,H);}
    else D.line(g,0,0,20*C(T*u),20*S(T*u),2,L,fall);
    g.restore();break;
  }
  g.restore();
});
})(DS.direction);

;document.getElementById('firstLight').parts++;
