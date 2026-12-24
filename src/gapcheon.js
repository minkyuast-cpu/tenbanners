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
  if(!r || r.found || r.id!==4 || u.side!=='ally' || u.role!=='cmd' || u.dead)return;
  var b=r.bands[0], p=r.walk[u.id];
  if(from===b.bottom+1 && u.y===b.bottom)p=r.walk[u.id]={deck:true};
  if(!p)return;
  // 물 안에서 밀려나도 기록은 남긴다. 입구와 출구는 모두 스스로 걸은 발만 센다.
  if(from<b.top || from>b.bottom+1 || u.y>b.bottom || u.y<b.top-1){delete r.walk[u.id];return;}
  if(u.y===b.top-1){r.found=p.deck?'arch':'river';r.who=u.id;return;}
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
function valid(x){
  return x && typeof x==='object' && !Array.isArray(x) && typeof x.k==='string' && /^g\d{1,8}r\d{1,8}$/.test(x.k) &&
    (x.way==='arch' || x.way==='river');
}
DS.gapFix=function(s){
  var x=s.gapcheon;
  if(valid(x))s.gapcheon={k:x.k,way:x.way};else delete s.gapcheon;
};
DS.gapWin=function(s,sv,out){
  if(s.gap && s.gap.id===4 && s.gap.found && out.first && s.result==='win' && DS.egGen(sv)===1)
    sv.gapcheon={k:DS.cycKey(sv),way:s.gap.found};
};
// 난간에서 발견한 키 눈금 또는 물 아래 손자국. 대사의 갈래만 바꾸고 원래 표와 편지는 그대로 둔다.
DS.gapLines=function(s,id,k,ls){
  var x=s && s.gapcheon;
  if(!valid(x) || x.k!==DS.cycKey(s) || DS.egGen(s)!==1 || !Array.isArray(ls))return ls;
  var arch=x.way==='arch', a=ls.slice();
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
    var n=a.length;
    if(n<4 || !a[n-1] || a[n-1].w!=='해준')return ls;
    a[n-3]={w:'해준',t:arch?'엑스포다리에서 누나랑 키 재던 애예요. 내년엔 제가 이겨요.':
      '갑천에서 누나 발 간질이다 물에 빠진 애예요. 누나한테 맞아서요.'};
    a[n-2]=arch?'전민시장에서 만두집 아주머니가 외쳤다. “걔도 발꿈치 들어! 조심해!”':
      '전민시장 쪽에서 “지난여름에 내 발도 누가 간질였어!” 하는 소리가 열 번은 났다.';
    a[n-1]={w:'해준',t:arch?'어쩐지 매년 제가 졌어요.':'…전 누나한테만 그랬는데요. 그건 제가 아니에요!'};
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
