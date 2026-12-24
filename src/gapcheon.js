// 갑천. 첫 물길의 실제 디딘 칸을 기억한다. 자동 사냥이나 직접 걷기도 똑같이 센다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.gapStart=function(s,sc){
  if(!sc || (sc.id!==4 && sc.id!==8 && sc.boss!=='sluice') || sc.pit || sc.stand || sc.gen || s.expRound || s.mode!=='scn')return;
  var bands=[], y, x, band=null;
  // 긴 싸움터에는 물줄기가 둘이다. 막사를 놓으며 생기는 짧은 다리는 건널목이 아니다.
  for(y=s.h-1;y>=0;y--){
    var water=0;
    // 수문은 양쪽 가장자리도 강이다. 가로질러 흐르는 물만 건널목으로 센다.
    var edge=sc.boss==='sluice'?1:0;
    for(x=edge;x<s.w-edge;x++)if(/^(water|ford)$/.test(s.kindAt(x,y)))water++;
    if(!water){band=null;continue;}
    if(!band){band={bottom:y,ways:[]};bands.push(band);}
    band.top=y;
  }
  bands.forEach(function(b){
    for(var x=0;x<s.w;x++){
      var k=s.kindAt(x,b.bottom);
      if(k!=='bridge' && k!=='ford')continue;
      for(var y=b.bottom-1;y>=b.top && s.kindAt(x,y)===k;y--){}
      if(y<b.top)b.ways.push({x:x,y:b.bottom,end:b.top,bridge:k==='bridge'});
    }
  });
  bands=bands.filter(function(b){return b.ways.length && b.top<b.bottom;});
  if(bands.length)s.gap={id:sc.id,bands:bands,walk:{},found:''};
};
// 명령을 눌렀다가 취소하거나 밀려나는 경우에는 건넌 길로 쓰지 않는다.
DS.gapFoot=function(s,u,from){
  var r=s.gap;
  if(!r || r.found || r.rescue || (r.id!==4 && r.id!==8) || u.side!=='ally' || u.role!=='cmd' || u.dead)return;
  var b=r.bands[0], p=r.walk[u.id];
  if(from===b.bottom+1 && u.y===b.bottom)p=r.walk[u.id]={deck:true};
  if(!p)return;
  // 물 안에서 밀려나도 기록은 남긴다. 입구와 출구는 모두 스스로 걸은 발만 센다.
  if(from<b.top || from>b.bottom+1 || u.y>b.bottom || u.y<b.top-1){delete r.walk[u.id];return;}
  if(u.y===b.top-1){
    // 다리 끝에서 줄을 당기거나 물속에서 그물을 자른다. 지시만 했거나 중간에 돌아서면 아직이다.
    if(r.id===8){
      r.rescue=p.deck?'tow':'cut';
      r.dockAt=s.t;
    }else r.found=p.deck?'arch':'river';
    r.who=u.id;return;
  }
  if(s.kindAt(u.x,u.y)!=='bridge')p.deck=false;
};
function open(s,u,j,fight){
  return !s.dz.ally[j] && s.pass(u.mt,j%s.w,Math.floor(j/s.w)) && (!s.occ[j] || s.canSwap(u,s.occ[j]) || (fight && s.occ[j].side==='enemy' && s.occ[j].aggro)) &&
    !s.hz.some(function(h){return h.side!=='ally' && h.t>0 && h.y*s.w+h.x===j;});
}
function ready(s,u){
  return s.gap && !s.result && u && u.side==='ally' && u.role==='cmd' && s.leader===u.id && !u.dead &&
    !u.veil && !u.casting && !u.leash && !(s.tri && s.tri.run);
}
// 누른 나루까지는 이쪽 둑 위에서만 간다. 건너는 길은 눈앞의 한 줄로 고정한다.
DS.gapPlan=function(s,u,w){
  if(!ready(s,u) || u.order || u.rsv || u.y<=w.y || u.y>w.y+7 || s.dz.ally[u.y*s.w+u.x] || s.at(w.x,w.y))return null;
  var path=[], h=u.y-w.y, dx=w.x-u.x, col=u.x, row=u.y, sign=dx<0?-1:1;
  // 곧장 가는 두 길 중 막히지 않은 길. 먼길을 돌아서 다른 무리를 깨우지 않는다.
  for(var turn=0;turn<h;turn++){
    path=[];col=u.x;row=u.y;
    while(row>u.y-turn)path.push(--row*s.w+col);
    while(col!==w.x){col+=sign;path.push(row*s.w+col);}
    while(row>w.end-1)path.push(--row*s.w+col);
    if(path.every(function(j){return open(s,u,j);}))return {t:'move',gap:true,path:path,x:w.x,y:w.end-1};
  }
  return null;
};
DS.gapStep=function(s,u,o){
  var j=o.path && o.path[0];
  if(j==null || !ready(s,u) || s.dz.ally[u.y*s.w+u.x])return false;
  // 적이 밀쳤다면 바로 앞에 두었던 발판까지만 한 칸씩 되짚는다.
  // 밀려난 거리도 이동력을 내고, 다른 건널목으로 우회하거나 위험한 칸을 밟지 않는다.
  if(!s.adj(u,j)){
    var x=u.x,y=u.y,tx=j%s.w,ty=Math.floor(j/s.w),back=[];
    if(y<=o.y || Math.abs(y-ty)+Math.abs(x-tx)>4)return false;
    // 전투 중 앞으로 끌려갔을 때는 이미 지나온 둑으로 돌아가지 않는다.
    while(ty>y && o.path.length>1){
      o.path.shift();j=o.path[0];tx=j%s.w;ty=Math.floor(j/s.w);
    }
    if(ty>y)return false;
    while(x!==tx){x+=x<tx?1:-1;back.push(y*s.w+x);}
    while(y>ty)back.push(--y*s.w+x);
    o.path=back.concat(o.path.slice(1));
    j=o.path[0];
  }
  return j!=null && s.adj(u,j) && open(s,u,j,true);
};
function valid(x,dock){
  return x && typeof x==='object' && !Array.isArray(x) && typeof x.k==='string' && /^g\d{1,8}r\d{1,8}$/.test(x.k) &&
    (dock ? (x.way==='tow' || x.way==='cut') : (x.way==='arch' || x.way==='river'));
}
DS.gapFix=function(s){
  var x=s.gapcheon;
  if(valid(x))s.gapcheon={k:x.k,way:x.way};else delete s.gapcheon;
  x=s.redBoat;
  if(valid(x,true))s.redBoat={k:x.k,way:x.way};else delete s.redBoat;
};
DS.gapWin=function(s,sv,out){
  var r=s.gap;
  if(!r || !out.first || s.result!=='win' || DS.egGen(sv)!==1)return;
  if(r.id===4 && r.found)sv.gapcheon={k:DS.cycKey(sv),way:r.found};
  if(r.id===8 && r.rescue)sv.redBoat={k:DS.cycKey(sv),way:r.rescue};
};
DS.dockRescue=function(s){
  var x=s && s.redBoat;
  return valid(x,true) && x.k===DS.cycKey(s) && DS.egGen(s)===1 ? x.way : '';
};
function landing(s,id,k,ls){
  var how=DS.dockRescue(s);
  if(!how || !Array.isArray(ls))return ls;
  var tow=how==='tow';
  if(id===8 && k==='outro'){
    return ls.map(function(line){
      if(!line || line.parcel!=='lastBoat')return line;
      var saved=DS.say('volko',tow?'다리에서 줄 당겨 주신 분! 조금만 더요! 됐다, 빨간 배가 그물을 넘어왔어요.':
        '여울에 들어가서 그물 끊어 주신 분, 손 괜찮아요? 덕분에 빨간 배가 빠져나왔어요!');
      saved.parcel=tow?'towBoat':'cutBoat';return saved;
    });
  }
  if(id===30 && k==='outro'){
    return ls.map(function(line){
      if(!line || line.parcel!=='seatHold')return line;
      var text=tow?'옥분 씨, 그때 내 배 끌어 준 줄이에요! 내가 이쪽 끝 잡았어요. 창틀 짚고 일어나요!':
        '옥분 씨, 배에서 끊어 낸 그물 밟아요! 내가 밑에 펼쳤어요. 그래요, 거기서 창틀 잡고!';
      var v=DS.say('volko',text);
      v.parcel=tow?'seatTow':'seatNet';return v;
    });
  }
  if(id===26 && k==='outro'){
    return ls.map(function(line){
      if(!line || line.parcel!=='replyBoat')return line;
      var answer=DS.say('volko',tow?'다리에서 빨간 배 끌어 주셨죠? 이번엔 내가 줄을 당길게요. 영차! 기차가 똑바로 섰네요.':
        '여울에서 끊어 주신 그물, 이럴 때 쓰네요. 기운 쪽에 받쳐서… 됐다! 기차가 바로 섰어요.');
      answer.parcel=tow?'replyTow':'replyCut';return answer;
    });
  }
  if(id===9 && k==='intro'){
    var a=ls.slice();
    a[0]=tow?'추동 나루에 내리자 옥분이 배를 끌어 준 손에 약을 발라 줬다. 물이 차오르자 돌지기가 한 걸음 물러났다.':
      '추동 나루에 내리자 옥분이 젖은 옷자락에 걸린 그물코를 풀어 줬다. 물이 차오르자 돌지기가 한 걸음 물러났다.';
    return a;
  }
  return ls;
};
// 난간에서 발견한 키 눈금 또는 물 아래 손자국. 대사의 갈래만 바꾸고 원래 표와 편지는 그대로 둔다.
DS.firstCrossing=function(s){
  var x=s && s.gapcheon;
  return valid(x) && x.k===DS.cycKey(s) && DS.egGen(s)===1 ? x.way : '';
};
DS.gapLines=function(s,id,k,ls){
  if(id===8 || id===9 || id===26 || id===30)return landing(s,id,k,ls);
  var way=DS.firstCrossing(s);
  if(!way || !Array.isArray(ls))return ls;
  var arch=way==='arch', a=ls.slice();
  if(id===4 && k==='outro'){
    a[0]=arch?'헤론이 튜브에 끼여 빙빙 돌았다. 난간에 새긴 눈금 옆에 「해준, 일곱 살」.':
      '헤론이 튜브에 끼여 빙빙 돌았다. 여울 돌 밑에서 작은 손이 윤슬의 발바닥을 간질였다.';
    a[2]=DS.say('heron','그날 배를 돌려 왔을 때 왜 두고 갔냐고 날 탓하는 줄 알았어요. 집이 어디냐고 물은 거였네요.');
    a[1]={w:'윤슬',t:arch?'내가 키 재 주고 해준이가 이름 썼는데… 그날 이후로 한 줄도 안 늘었네.':
      '해준아? 너 맞지? 나 물에 들어가기 싫다고 하면 맨날 그랬잖아.'};
  }else if(id===14 && k==='intro'){
    var j=a.findIndex(function(l){return l && l.w==='해준' && l.t==='마흔 번. 왜, 티 나?';});
    if(j<0 || typeof a[j+2]!=='string')return ls;
    a[j+1]={w:'윤슬',parcel:arch?'heels':'splash',t:arch?'조금. 다리 난간에 재 둔 키도 옛날 그대로더라.':'조금. 갑천에서 내 발 간질인 것도 연습했어?'};
    a[j+2]={parcel:a[j+1].parcel,t:arch?'“그때 나 발꿈치 들었어.” 해준이 누나 귀에다 속삭였다.':
      '“누나 발가락을 내가 왜 몰라?” 해준이 웃으며 그때처럼 누나의 발을 간질였다.'};
  }else if(id===28 && k==='outro'){
    // 앞 줄이 줄어든 경우에도 창가의 마지막 세 박자만 맞바꾼다.
    var n=a.findIndex(function(line){return line && line.parcel==='replyAnswer';});
    if(n<1 || n+1>=a.length)return ls;
    var picture=arch?'replyHeels':'replyRipple';
    a[n-1]={w:'해준',parcel:picture,t:arch?'저 기억 안 나세요? 엑스포다리 난간에 누나랑 키 재던 애예요. 내년엔 제가 이겨요.':
      '갑천에서 누나 발 간질이다 제 슬리퍼 떠내려보낸 애예요. 엄마한텐 말하지 마세요.'};
    a[n]={parcel:'replyAnswer',t:arch?'만두집 아주머니가 외쳤다. 「해준아! 네 누나도 발꿈치 들어!」 전민시장 골목마다 「해준아!」':
      '「해준아! 네 슬리퍼 지난여름에 창고에서 찾았어!」 전민시장 골목마다 「해준아!」'};
    a[n+1]={w:'해준',parcel:picture,t:arch?'누나도? 어쩐지 매년 제가 졌어요.':'…엄마, 그거 도둑이 가져갔다는 건 제가 지어낸 얘기예요.'};
  }else return ls;
  return a;
};
})();

// 빨간 아치와 파란 아치가 물 위에서 교차한다. 발판과 위험 예고는 가리지 않는다.
(function(){
'use strict';
if(typeof document==='undefined')return;
var G=DS.G, V=DS.View.prototype, ground=V.drawGround;
function rails(g,w){
  var x=w.x*16,y=w.end*16,h=(w.y-w.end+1)*16;
  function bow(xx,d,c,lit){
    g.beginPath(); g.moveTo(xx,y);g.quadraticCurveTo(xx+d,y+h*.42,xx,y+h);
    g.strokeStyle='#29304a';g.lineWidth=3.6;g.stroke();
    g.strokeStyle=c;g.lineWidth=2.3;g.stroke();
    g.lineWidth=.65;g.strokeStyle=lit;
    for(var i=1;i<=7;i++){
      var t=i/8;
      g.beginPath();g.moveTo(xx,y+t*h);g.lineTo(xx+d*t*(1-t)*2,y+t*h);g.stroke();
    }
    g.fillStyle=lit;g.fillRect(xx-1,y,2,2);g.fillRect(xx-1,y+h-2,2,2);
  }
  bow(x, -13,'#f25763','#ffe4b8');bow(x+16,13,'#4087ed','#b8f2ff');
}
// 가로로 눕히면 강 입구가 초상화 뒤에 숨는다. 그때만 실제 걸어갈 둑 위의 빈 칸에 표시한다.
// w.y는 건넘을 판정할 원래 물가. 그림과 손끝만 같은 표지 칸을 보고, 이동 경로와 비용은 다시 확인한다.
function visibleSign(view,u,w,order){
  var row=w.y;
  if(view.W>view.H)row=Math.max(row,Math.ceil((view.cam.y+view.inset.top/view.k)/16));
  if(row===w.y)return w;
  var s=view.sim;
  while(row<u.y){
    if(order.path.indexOf(row*s.w+w.x)>=0 && !s.at(w.x,row))
      return {x:w.x,y:w.y,end:w.end,bridge:w.bridge,signY:row};
    row++;
  }
  return w;
}
function sign(g,w){
  var x=w.x*16,y=(w.signY || w.y)*16,c=w.bridge?'#ffcc82':'#79f8ff';
  g.fillStyle='#0b1b32';g.fillRect(x,y,16,16);g.strokeStyle=c;g.lineWidth=1;g.strokeRect(x+.5,y+.5,15,15);
  g.beginPath();g.moveTo(x+4,y+8);g.lineTo(x+8,y+4);g.lineTo(x+12,y+8);
  g.moveTo(x+8,y+4);g.lineTo(x+8,y+12);g.lineWidth=2;g.stroke();
}
// 물 위 작은 배는 배경 그림이다. 길과 적의 위험 칸, 부대의 위치와 판정에 손대지 않는다.
function redBoat(g,s,r,calm){
  var b=r.bands[0], rescue=r.rescue, cut=rescue==='cut', tow=rescue==='tow';
  var f=!rescue?0:calm?1:Math.min(1,Math.max(0,(s.t-r.dockAt)/1.25));
  var x=16*5.96+(cut?6:-5)*f,y=(b.bottom-1.35)*16-16*f;
  g.save();
  g.translate(x,y);g.lineWidth=.85;g.lineCap='round';
  function line(a,b,c,d,color){
    g.strokeStyle=color;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke();
  }
  function box(a,b,c,d,color){g.fillStyle=color;g.fillRect(a,b,c,d);}
  // 떠내려가지 않게 육지에서 잡은 줄. 그물은 뱃전에만 걸쳐 보인다.
  if(tow)line(-7,-2,-17,-20,'#ffe28e');
  box(-9,5,19,1,'#225276');box(-6,7,10,.7,'#c1efff');
  box(-7,-4,12,5,'#612737');box(-6,-3,10,4,'#ffcb76');
  box(-2,-10,1,8,'#52283b');box(-1,-10,6,3,'#d93634');box(-1,-10,5,.7,'#ffd897');
  box(-10,-1,21,4,'#632636');box(-9,-1,19,2,'#fa553d');box(-7,2,15,2,'#ae322e');
  box(-10,-2,21,1,'#ffe48b');
  if(!tow && f<1){
    g.globalAlpha=1-f;
    for(var i=0;i<3;i++){
      var k=i*4;
      line(-9+k,-6,-4+k-7*f,4,'#f8f2d4');line(9-k,-6,4-k+7*f,4,'#f8f2d4');
    }
  }
  g.restore();
}
function available(s,u){
  return s===G.sim && u && u.id===G.sel && !G.hold && !G.ending && !G.pause && !G.aim && !G.itemsOpen &&
    !G.beatArm && performance.now()>=(G.beatT||0) && !(DS.Joy && (DS.Joy.live || DS.Joy.steer)) &&
    !(DS.trioUI && DS.trioUI.aim);
}
DS.gapTap=function(s,u,t){
  var marks=s.gap.marks;
  if(!marks || (!u || marks.unit!==u.id) || !available(s,u))return null;
  for(var i=0;i<marks.list.length;i++){
    var w=marks.list[i];
    if(w.x===t.x && (w.signY || w.y)===t.y)return DS.gapPlan(s,u,w);
  }
  return null;
};
V.drawGround=function(g){
  ground.apply(this,arguments);
  var s=this.sim,r=s && s.gap;
  if(!r || this!==G.view)return;
  r.marks=null;
  if(this.aim || this.dz || G.ending || G.sim!==s)return;
  var u=s.byId[G.sel], way=u && u.order, show=available(s,u);
  var view=this, marks=r.marks={unit:u && u.id,list:[]};
  g.save();
  if(r.id===8)redBoat(g,s,r,this.calmN);
  r.bands.forEach(function(b){
    b.ways.forEach(function(w){
      if(w.bridge && r.id===4)rails(g,w);
      var order=show && DS.gapPlan(s,u,w);
      if(order){
        var pin=visibleSign(view,u,w,order);
        marks.list.push(pin);sign(g,pin);
      }
    });
  });
  if(way && way.gap && way.path){
    g.fillStyle='#fff7bc';
    way.path.forEach(function(j){g.fillRect(j%s.w*16+7,Math.floor(j/s.w)*16+7,2,2);});
  }
  g.restore();
};
})();
