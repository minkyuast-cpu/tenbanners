// 손바닥 시계. 다음 습격의 세 갈래와 인원은 실제 대기열을 따른다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var sides = ['왼쪽','가운데','오른쪽'];
function doors(w) {
  var a = [];
  w.units.slice().sort(function (l,r) { return l.x-r.x || l.y-r.y; }).forEach(function (u) {
    var p = a[a.length-1];
    // 두 번째 길에서는 원래 자리의 한 칸 옆에 지원병이 온다.
    if (!p || u.x-p.x > 1) { p={x:u.x,y:u.y,list:[]}; a.push(p); }
    p.list.push(u);
  });
  return a;
}
DS.watchStart = function (sim,sc) {
  if (sc.id !== 17 || sc.pit || sc.stand || sc.boss || sim.mode !== 'scn' || sim.objective !== 'all' || sim.waves.length !== 2) return;
  var sets=sim.waves.map(doors);
  if (sets.some(function (a) { return a.length !== 3; })) return;
  // 같은 칸의 적도 서로 다른 빈칸에 선다. 번호를 넘겨 실제로 나타난 사람만 찾는다.
  sets.forEach(function (a,i) {
    a.forEach(function (p,j) { p.list.forEach(function (u) { u.watchDoor = (i+2)*10+j; }); });
  });
  sim.watch = {sets:sets,now:1,pick:null,ink:null,gen:!!sc.gen};
};
function free(u) {
  return u && !u.dead && u.side === 'ally' && u.role === 'cmd' && !u.rsv && (!u.order || u.order.t === 'attack');
}
DS.watchPick = function (s,u,i) {
  var r=s.watch;
  if (!r || s.result || !r.sets[r.now-1] || !r.sets[r.now-1][i] || !u || s.byId[u.id] !== u || u.dead) return false;
  if (r.pick && r.pick.id === u.id && r.pick.i === i) { r.pick=null; return true; }
  if (!free(u)) return false;
  r.pick={id:u.id,i:i};
  return true;
};
// 별도 공격을 만들지 않는다. 눌러 둔 쪽의 적 하나에게 평소의 기본 공격 명령을 보낸다.
DS.watchWave = function (s,n) {
  var r=s.watch;
  if (!r || n !== r.now+1 || n>3 || s.waves.length !== 3-n) return null;
  var pick=r.pick;
  r.now=n; r.pick=null;
  if (!pick || s.result) return null;
  var u=s.byId[pick.id];
  if (!free(u) || (u.order && s.byId[u.order.tid] && !s.byId[u.order.tid].dead)) return null;
  var target=null, near=Infinity;
  s.units.forEach(function (v) {
    if (v.side !== 'enemy' || v.dead || v.watchDoor !== n*10+pick.i) return;
    var d=DS.fpDist(u,v);
    if (d < near) { target=v; near=d; }
  });
  if (!target) return null;
  var o={t:'attack',tid:target.id};
  s.setOrder(u.id,o);
  if (u.order !== o) return null;
  r.ink=pick.i;
  return {u:u,target:target,i:pick.i};
};
function valid(x) {
  return x && typeof x==='object' && !Array.isArray(x) && typeof x.k==='string' && /^g\d{1,8}r\d{1,8}$/.test(x.k) && [0,1,2].indexOf(x.i)>=0;
}
DS.watchFix = function (s) {
  var x=s.naruInk;
  if (!valid(x)) delete s.naruInk;
  else s.naruInk={k:x.k,i:x.i};
};
DS.watchWin = function (s,sv,out) {
  var r=s && s.watch;
  if (r && !r.gen && s.result==='win' && out.first && r.ink!=null && DS.egGen(sv)===1)
    sv.naruInk={k:DS.cycKey(sv),i:r.ink};
};
// 망루와 역 뒷문을 잇는 두 줄에 손짓을 남긴다. 편지 갈림과 마지막 인사는 남긴다.
var words = [
  ['나루가 왼손에 작은 창문을 그렸다. 그 안에 동그라미 하나를 찍었다.',
   '여기 불 좀 켜 놔요. 제가 역 뒷문에서 알아볼 수 있게요.',
   '왼손에 불 켜진 집 보이죠? 여기서 뒷문까지 불빛을 따라오세요.',
   '아이의 손금 사이에 조그만 집이 있었다. 문패에는 맹주의 이름이 적혀 있었다.'],
  ['나루가 손바닥 한가운데에 시계를 그렸다. 바늘을 그리려다 연필을 멈췄다.',
   '시계탑에 가실 거죠? 길을 그려 드릴게요.',
   '바늘 대신 여기다 이름을 썼어요. 글씨 끝에 뒷문이 있어요.',
   '맹주의 이름이 시계 한가운데를 가로질렀다. 아홉 시와 세 시가 그제야 다리로 이어졌다.'],
  ['물에 비친 나루가 새끼손가락에 실을 맸다. 반대쪽 끝이 수면 위로 떠올랐다.',
   '그쪽 끝도 손가락에 묶고 역에서 당겨요. 뒷문까지 안내할게요.',
   '손가락에 실 묶으셨죠? 끝을 따라가면 뒷문이 나와요.',
   '나루가 손바닥에 붙인 실이 철길 옆 창고에서 멈췄다. 그 뒤에 문이 있었다.']
];
DS.watchPicture = function (id,t) {
  var j=id===17?0:2;
  for (var i=0; i<words.length; i++) if (t===words[i][j] || t===words[i][j+1]) return i;
  return null;
};
// 손바닥에 그렸던 길을 시계탑에서 다시 쓴다. 어느 쪽도 고르지 않았으면 본문의 발 주머니로 이어진다.
var rescue=[
  ['Window','창문을 열어 줘요! 왼손에 그린 집처럼 불빛이 비치면 어느 실이 오빠를 당기는지 보여요!',
   '나루가 창에 손을 댔다. 불빛에 드러난 실을 끊자 추가 이불에 묻혔다. 벨마르가 동생을 와락 안았다.'],
  ['Pin','제 손에 그린 다리 기억나요? 아홉 시랑 세 시 사이에 깃대를 걸어요. 바늘이 못 가게요!',
   '분침이 깃대에 딱 걸렸다. 나루가 추를 이불로 감쌌다. 실이 풀리자 벨마르가 동생을 와락 안았다.'],
  ['Pull','새끼손가락에 맨 실을 당기면 제가 이불을 들어 올릴게요. 오빠 손이 펴지기 바로 전에요!',
   '실이 톡 당겨졌다. 나루가 번쩍 든 이불에 추가 쏙 들어갔다. 풀려난 벨마르가 동생을 와락 안았다.']
];
DS.watchInk = function (sv) {
  var x=sv && sv.naruInk;
  return valid(x) && x.k===DS.cycKey(sv) && DS.egGen(sv)===1 ? x.i : null;
};
DS.watchLines = function (sv,id,k,lines) {
  var side=DS.watchInk(sv);
  if (side==null || !Array.isArray(lines)) return lines;
  var a=words[side], b=lines.slice(), j=b.length-4;
  function say(l,t) { var o=Object.create(Object.getPrototypeOf(l)); Object.keys(l).forEach(function (p) { o[p]=l[p]; }); o.t=t; return o; }
  // 원촌교에서 그린 길로 이번에는 나루가 오빠를 마중 나간다. 두 번째 줄만 바꾼다.
  if (id===32 && k==='outro') {
    var cue=DS.naruSignal(sv),start=cue==='l'?'불빛이 두 번 깜빡이자 ':cue==='r'?'긴 휘파람을 따라 ':'동생이 부르는 소리에 ';
    var ends=['오빠가 왔다. 나루는 왼손에 그린 집에 오빠 얼굴을 그려 넣었다.',
      '오빠가 달려왔다. 나루가 손을 펴자 두 손가락이 아홉 시부터 세 시까지 걸어왔다.',
      '오빠가 왔다. 나루가 실 한쪽을 오빠 새끼손가락에 매고 다른 쪽을 제 손에 맸다.'];
    return lines.map(function(l){
      if (!l || l.parcel!=='porchHome') return l;
      var o=say(l,start+ends[side]);
      o.parcel='porch'+['Pane','Bridge','Thread'][side];
      return o;
    });
  }
  if (id===20 && (k==='intro'||k==='outro')) {
    var plan=rescue[side], before=k==='intro';
    return lines.map(function(l){
      if(!l || l.parcel!==(before?'railPlan':'railStill'))return l;
      var o=say(l,plan[before?1:2]);
      o.parcel='rail'+plan[0]+(before?'':'Done');
      return o;
    });
  }
  if (id===17 && k==='outro' && j>=0 && b[j+1] && b[j+1].w==='나루') {
    b[j]=a[0]; b[j+1]=say(b[j+1],a[1]);
  } else if (id===18 && k==='intro' && b[1] && b[1].w==='나루' && typeof b[2]==='string') {
    b[1]=say(b[1],a[2]); b[2]=a[3];
  } else return lines;
  return b;
};
if (typeof document==='undefined') return;
var G=DS.G, V=DS.View.prototype, ground=V.drawGround, strip=null, observer=null;
function place() {
  if (!strip) return;
  var el=document.getElementById('quest'), b=el.querySelector('b');
  if (!b) return;
  strip.style.left=(el.offsetLeft+3)+'px'; strip.style.top=el.offsetTop+'px';
  strip.style.width=Math.max(0,el.offsetWidth-b.offsetWidth-13)+'px'; strip.style.height=el.offsetHeight+'px';
}
function clear() {
  if (!strip) return;
  if (observer) observer.disconnect();
  window.removeEventListener('resize',place);
  strip.remove(); strip=null;
  document.getElementById('quest').classList.remove('has-watch');
}
DS.watchHud = function (s) {
  var r=s && s.watch, a=r && r.sets[r.now-1];
  if (!a || G.ending || s.result || G.sim!==s) { clear(); return; }
  if (strip && strip.sim!==s) clear();
  if (!strip) {
    var q=document.getElementById('quest');
    strip=document.createElement('div'); strip.id='watchFace'; strip.sim=s;
    q.classList.add('has-watch'); q.parentNode.appendChild(strip);
    strip.innerHTML='<strong></strong>'+sides.map(function (t,i) {
      return '<button type="button" data-door="'+i+'"><span>'+t+'</span><small></small></button>';
    }).join('');
    strip.addEventListener('pointerdown',function () { this.press={n:r.now,id:G.sel}; });
    strip.addEventListener('click',function (e) {
      var b=e.target.closest('[data-door]'), h=this.press, u=s.byId[G.sel]; this.press=null;
      if (!b || G.sim!==s || G.hold || G.ending || G.aim || G.itemsOpen || (e.detail && h && (h.n!==r.now || h.id!==G.sel))) return;
      if (!DS.watchPick(s,u,+b.dataset.door)) { DS.ui.toast('지금 명령이 끝나면 골라 주세요.'); return; }
      DS.ui.A('tap'); DS.watchHud(s);
    });
    window.addEventListener('resize',place);
    if (window.ResizeObserver) { observer=new ResizeObserver(place); observer.observe(q); observer.observe(q.parentNode); }
    place();
  }
  if (r.pick && (!s.byId[r.pick.id] || s.byId[r.pick.id].dead)) r.pick=null;
  var p=r.pick, key=[r.now,p && p.id,p && p.i].join('/');
  if (strip.key===key) return;
  strip.key=key;
  strip.firstChild.innerHTML='<span>'+(r.now+1)+'차</span>예약';
  a.forEach(function (d,i) {
    var b=strip.children[i+1], on=p && p.i===i, nm=on && s.byId[p.id].name;
    b.setAttribute('aria-pressed',on?'true':'false');
    b.setAttribute('aria-label','다음 습격 '+sides[i]+' '+d.list.length+'명'+(on?' · '+nm+' 취소':' 먼저 공격'));
    b.querySelector('small').textContent=on?'예약':d.list.length+'명';
  });
};
DS.watchChime = function (s,e) {
  var pick=DS.watchWave(s,e.n);
  if (pick && pick.u.id===G.sel) G.view.tgt=pick.target.id;
  DS.watchHud(s);
  var spoken=pick ? ['왼쪽 창가, 거기예요!','가운데로 와요. 지금!','오른쪽! 아까랑 똑같아.'][pick.i] :
    (e.n===2 ? '어라? 시계가 거꾸로 가요.' : '이번엔 제가 먼저 셀게요.');
  var line=G.save.opt.bark===false ? '' : '나루  “'+spoken+'”';
  DS.vban('watch-chime',e.n+'번째 습격',line,1900);
  var el=document.getElementById('vban');
  if (el) {
    var m=document.getElementById('msn'), y=document.getElementById('top').offsetHeight;
    if (m && !m.hidden && innerHeight>480) y=Math.max(y,m.offsetTop+m.offsetHeight+5);
    el.style.setProperty('--watch-y',y+'px');
  }
};
// 바닥의 회중시계는 다음 무리가 들어올 자리다. 애니메이션을 줄이면 바늘도 멈춘다.
V.drawGround=function (g) {
  ground.apply(this,arguments);
  var s=this.sim,r=s && s.watch,a=r && r.sets[r.now-1];
  if (!a || G.sim!==s || this!==G.view || this.aim || G.ending || s.result) return;
  var turn=this.calmN?0:-this.time*1.6;
  a.forEach(function (p,i) {
    var on=r.pick && r.pick.i===i, col=on?'#ffe396':'#a9fcfa';
    g.save(); g.translate(p.x*16+8,p.y*16+8);
    function ring(rad,fill) { g.beginPath();g.arc(0,0,rad,0,Math.PI*2);if(fill)g.fill();else g.stroke(); }
    g.fillStyle=on?'#4d2a12':'#163048'; g.globalAlpha*=on?1:0.85; ring(8,true);
    g.strokeStyle=col; g.lineWidth=1; ring(7);
    g.fillStyle=col; g.fillRect(-2,-10,4,2);
    for(var j=0;j<4;j++){g.fillRect(-0.5,-6,1,1.5);g.rotate(Math.PI/2);}
    g.fillRect(-4,-0.5,4,1);g.rotate(turn);g.fillRect(-0.5,-5,1,6);
    if(on){g.rotate(-turn);ring(10); g.beginPath();g.moveTo(-3,-16);g.lineTo(3,-16);g.lineTo(0,-12);g.fill();}
    g.restore();
  });
};
})();
