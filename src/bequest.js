// 먼저 겨눈 이름. 들판에서 이미 만난 숙적과 호위만 고른다. 정찰 중에는 길만 그려 둔다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function alive(s,v) { return v && !v.dead && !v.gone && !v.veil && !v.nmBorn && s.byId[v.id]===v; }
DS.vowPack = function (s) {
  var x=s && s.nmF;
  if (!x || s.mode!=='zone' || x.done || !alive(s,x.u) || x.u.nem!==x.R.id || x.u.nmT>s.t) return [];
  return [x.u].concat(x.esc.filter(function (v) { return alive(s,v) && v.grp===x.u.grp; }));
};
function dist(u,v) { return Math.abs(u.x-v.x)+Math.abs(u.y-v.y); }
// 들판의 다른 무리가 알아채는 칸은 걸음값을 더 쳐서 돌아간다. 적이 움직여도 들키지 않는 보장은 없다.
DS.vowPath = function (s,u,v) {
  if (!u || u.dead || DS.vowPack(s).indexOf(v)<0) return null;
  var w=s.w, cost=new Uint8Array(w*s.h), reach=s.reach(u);
  s.units.forEach(function (a) {
    if (a.side!=='enemy' || a.grp===v.grp || !alive(s,a) || a.calmT>s.t) return;
    var r=s.noticeRange(a);
    for (var y=Math.max(0,a.y-r);y<=Math.min(s.h-1,a.y+r);y++) {
      var h=r-Math.abs(y-a.y);
      for (var x=Math.max(0,a.x-h);x<=Math.min(w-1,a.x+h);x++) cost[y*w+x]=6;
    }
  });
  var list=s.flood(u,900,1,cost), best=-1, low=Infinity, path=[], i,j;
  for (i=0;i<list.length;i++) {
    j=list[i];
    var d=Math.abs(j%w-v.x)+Math.abs(Math.floor(j/w)-v.y);
    if (d<1 || d>reach) continue;
    var score=s._d[j]+(s.kind[j]==='lava'?6:0);
    if (score<low) { low=score; best=j; }
  }
  if (best<0) return null;
  for (j=best;j!==u.y*w+u.x;j=s._p[j]) path.push(j);
  return { t:'move', vow:s.nmF.R.id, tid:v.id, x:best%w, y:Math.floor(best/w), path:path.reverse() };
};
// 걸어가는 동안 다른 무리가 붙으면 평소대로 싸운다. 직접 새 명령을 내리면 이 길도 함께 사라진다.
DS.vowStep = function (s,u,o) {
  var v=s.byId[o.tid], pack=DS.vowPack(s);
  if (!pack.length || s.nmF.R.id!==o.vow || s.leader!==u.id || pack.indexOf(v)<0 || s.safe) {
    u.order=null; return false;
  }
  if (!v.aggro && s.combat) { o.path=null; return false; }
  if (v.aggro || dist(u,v)<=7) {
    o.t='attack'; o.path=null;
    if (DS.BAL.ordSafe && s.ordGuard(u)) return true;
    return s.runOrder(u);
  }
  var j=o.path && o.path[0];
  if (j==null || !s.adj(u,j) || !s.pass(u.mt,j%s.w,Math.floor(j/s.w)) || s.occ[j] && !s.canSwap(u,s.occ[j])) {
    var next=DS.vowPath(s,u,v);
    if (!next || !next.path.length || (o.stuck||0)>=8) {
      u.order=null; s.emit({t:'blocked',id:u.id,x:o.x,y:o.y}); return false;
    }
    o.path=next.path; o.x=next.x; o.y=next.y; j=o.path[0];
    o.stuck=(o.stuck||0)+1;
  }
  if (s.step(u,j)) { o.path.shift(); o.stuck=0; }
  return true;
};
// 게이지가 모여 실제로 휘두른 한 번만. 마지막 일격으로 곧장 승리해도 대사를 고를 수 있게 피해 계산 전에 남긴다.
DS.vowSwing = function (s,u,v) {
  var o=u.order, x=s.nmF;
  if (!x || !o || o.t!=='attack' || o.tid!==v.id || o.vow!==x.R.id) return;
  u.order=null;
  if (!x.first && DS.vowPack(s).indexOf(v)>=0) x.first=v===x.u?'mark':'guard';
};
DS.vowLine = function (av,kind) {
  if (kind!=='guard' && kind!=='mark') return '';
  var g=kind==='guard';
  if (av.cls==='mar') return g?'악! 돌아갈 인원부터 세겠습니다! 한 번 더 세겠습니다!':'악! 보고할 말이 많아서, 오늘은 좀 오래 앉아 있겠습니다!';
  switch (av.rel) {
    case 'kid': return g?'뒤도 좀 보라더니. 오늘은 제가 뒤를 봤어요.':'얼굴을 잊을까 봐 겁났는데, 활짝 웃던 날이 생각났어요.';
    case 'gkid': return g?'우리 집 무용담엔 옆에서 지켜 준 사람도 넣을래요.':'이제 집에 가면 옛날 얘기 뒷부분은 제가 할게요.';
    case 'sp': return g?'여보, 나 이제 옆자리 좀 내줘도 되지? 다들 걸음이 느려서.':'집에 가면 당신한테 제일 먼저 말해야지 했어. 또 그랬어.';
    case 'par': return g?'다들 제 발로 돌아가라. 집에서 발소리부터 듣는다.':'이제 네 얘기 할 때, 네가 웃긴 얘기부터 할란다.';
    case 'sib': return g?'등은 내가 봐 줬다. 집에 가서 일러라, 이번엔 진짜야.':'이번엔 내가 빨랐지? 한 번쯤은 져 줄 만도 하잖아.';
    case 'heir': return g?'깃발 뒤에 이렇게 사람이 많았구나. 이제 자꾸 돌아보게 돼요.':'녀석을 보고도 당신 이름이 먼저 나왔어요. 잘했냐고 묻고 싶어서.';
  }
  return g?'옆에서 내 소매 잡아 준 사람, 이따 밥 먹을 때 내 옆에 앉아.':'끝나면 할 말 다 적어 왔는데. 종이가 땀에 젖어 버렸네.';
};
if (typeof document==='undefined') return;
DS.vowCard = function (s,pack,held) {
  var U=DS.ui,x=s.nmF, v=x.u, R=x.R, pl=DS.partyL(DS.G.save);
  var victims=R.v.slice(0,2).map(function (v) {return v.n;}).join(', ')+(R.v.length>2?' 외 '+(R.v.length-2)+'명':'');
  var n=pack.length-1, guard=pack[1];
  var info=DS.NEM_TRAIT[R.tr]||DS.NEM_TRAIT.tough, face=DS.unitSprite(v);
  function choice(target,k,txt) {
    var reason=!target?'호위 없음':s.combat?'싸우는 중':held?'이동 불가':'';
    return '<button data-vow="'+k+'"'+(reason?' disabled':'')+'>'+ (reason || txt) +'</button>';
  }
  return '<div class="vow-card"><div class="vow-who">'+U.sprTag(U.esc(face[0]),U.esc(face[1]||''),2,true)+
    '<div><strong>'+U.esc(v.name)+'</strong><small>'+U.esc(victims)+'의 숙적 · 호위 '+n+'명</small></div></div>'+
    '<p><b>'+(pl<DS.halfOfL(v.L)?'위험 · ':'')+DS.lvText(v.L)+'</b> · 우리 평균 '+DS.lvText(pl)+'<br>'+U.esc(info.name)+' · '+U.esc(info.info)+'</p>'+
    '<div class="vow-choices">'+choice(v,'mark','숙적 먼저')+choice(guard,'guard','호위 먼저')+'</div>'+
    '<small>'+(s.combat?'전투가 끝나면 추적할 수 있어요.':held?'지금은 움직일 수 없어요.':'걸어서 접근 · 첫 공격 뒤 원래 조작으로')+'</small></div>';
};
// 임의로 유언을 붙이지 않는다. 가계에 마지막 말이 있으면 복수 장면의 답이 그 말과 마주 앉는다.
DS.vowEcho = function (s,e) {
  var v=e.av && e.av.vic, p=v && v.pid && s.lin && s.lin.P && s.lin.P[v.pid];
  if (!v || !e.first || !p || p.st!=='dead' || typeof p.lw!=='string' || !p.lw) return '';
  return v.n+'  “'+p.lw.slice(0,24)+'”';
};
DS.vowPaint = function (c,s,u,target,S) {
  var plan=DS.vowPath(s,u,target);
  if (!plan) return;
  var g=c.getContext('2d');g.save();g.lineCap='round';g.lineJoin='round';g.beginPath();
  g.moveTo((u.x+.5)*S,(u.y+.5)*S);
  plan.path.forEach(function (j){g.lineTo((j%s.w+.5)*S,(Math.floor(j/s.w)+.5)*S);});
  g.strokeStyle='#130e1e';g.lineWidth=7;g.stroke();
  g.strokeStyle='#ffdaa1';g.lineWidth=3;g.setLineDash([6,6]);g.stroke();g.restore();
};
})();
