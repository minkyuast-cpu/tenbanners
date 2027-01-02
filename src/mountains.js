// 십만대산. 지도의 열쇠와 무리 번호는 지난 저장의 현상금, 소굴, 상자를 그대로 잇는다.
var DS = globalThis.DS = globalThis.DS || {};
(function (D) {
'use strict';
var X = D.tenPeaks = {};
// 길 가운데 두 칸은 천마의 발자리. 모퉁이에서도 몸 전체가 들어간다.
X.road = [[70,28],[70,11],[55,11],[55,20],[30,20],[30,10],[12,10],[12,30],[21,30],[21,43],[9,43],[9,58],[34,58],[34,66],[57,66],[57,50],[69,50],[69,37],[49,37],[49,44],[37,44],[37,28]];
// 산문, 운해, 본전, 절벽 위 별당. 그림과 통행 경계를 한 곳에서 정한다.
X.sites = [[72,21,8,6,1],[70,31,10,6,2],[37,11,12,6,2],[3,12,7,8,1],
  [39,32,10,6,3],[23,36,8,6,2],[0,34,8,7,2],[12,48,9,7,3],
  [23,60,10,3,0],[36,59,12,6,2],[61,60,7,6,1],[72,40,8,6,0],
  [57,30,8,3,0],[32,22,6,5,0],[22,1,7,5,0],[60,12,7,4,0]];
var lane = {};
X.carve = function (g, spawns, pois) {
  var h = g.length, w = g[0].length, x, y;
  // 두 물줄기가 돌길을 지나는 곳에 다리를 놓는다.
  for (y=0;y<h;y++) for (x=0;x<w;x++) {
    var row = g[y], d = Math.min(Math.abs(x-24-3*Math.sin(y*.19)),Math.abs(x-60+4*Math.sin(y*.16)));
    if (row[x] === 'r' || row[x] === 'w' || row[x] === 'M') row[x] = '.';
    if (d < 1.42) row[x] = 'w';
    else if (x < 2 || y < 2 || x >= w-2 || y >= h-2) row[x] = 'M';
  }
  function clear(x,y) {
    if (g[y] && (g[y][x] === 'M' || g[y][x] === 'w')) g[y][x] = '.';
  }
  spawns.concat(pois).forEach(function (p) {
    for (var j=-1;j<=1;j++) for (var i=-1;i<=1;i++) clear(p.x+i,p.y+j);
  });
  function pave(x,y) {
    var row=g[y];
    row[x] = row[x]==='w' || row[x]==='=' ? '=' : 'r';
    lane[y*w+x] = true;
  }
  X.road.forEach(function (p,i) {
    var q=X.road[(i+1)%X.road.length], x1=Math.min(p[0],q[0]), x2=Math.max(p[0],q[0])+1,
      y1=Math.min(p[1],q[1]), y2=Math.max(p[1],q[1])+1;
    for (y=y1-1;y<=y2+1;y++) for (x=x1-1;x<=x2+1;x++) {
      if (x>=x1 && x<=x2 && y>=y1 && y<=y2) pave(x,y);
      else clear(x,y);
    }
  });
  for (x=72;x<w;x++) for (y=27;y<=30;y++) g[y][x]= y===28 || y===29 ? 'r' : '.';
  X.sites.forEach(function (s) {
    for (y=s[1];y<s[1]+s[3];y++) for (x=s[0];x<s[0]+s[2];x++) g[y][x]='H';
  });
};
X.ranks = {
  shade:['외당 신도','ma_blade'], mistFake:['환영 신도','ma_veil'], banshee:['혼을 부르는 악사','ma_song'],
  cultist:['홍염 무사','ma_red'], darkMage:['내당 술사','ma_orb'], emberSeer:['화룡 장로','ma_flame'],
  spireEye:['순찰 사자','ma_eye'], magma:['철갑 호위','ma_iron'], hellhound:['비호 무관','ma_fang'],
  darkKnight:['흑기 무관','ma_pike'], golem:['금강 호법','ma_rock'], ashGiant:['흑산 장로','ma_axe'], demon:['좌호법','ma_gold']
};
// 각 무리 첫째의 실제 무공에 맞춘 칭호. 부하와 구별하되 처치 보상과 부활은 원래 무리를 따른다.
X.lords = [
  { group:'g27', type:'shade', name:'월영마존', tip:'그림자를 타고 곁으로 온다.', taunt:'그림자도 베어 보아라!' },
  { group:'g18', type:'cultist', name:'적련마존', tip:'불길이 길을 가르기 전에 빠져나가자.', taunt:'불길을 넘어 보아라.' },
  { group:'g2', type:'spireEye', name:'천안마존', tip:'십자로 갈라지는 빛을 피하자.', taunt:'하늘의 눈을 피할 테냐?' },
  { group:'g4', type:'hellhound', name:'비호마존', tip:'뛰어드는 자리를 비우자.', taunt:'한 걸음이면 닿는다!' },
  { group:'g61', type:'golem', name:'진악마존', tip:'내려찍기 전에 한 발 물러나자.', taunt:'산을 흔들어 주마.' },
  { group:'g15', type:'ashGiant', name:'파군마존', tip:'밀려날 곳을 살피자.', taunt:'여기서 더는 못 간다!' },
  { group:'g44', type:'emberSeer', name:'화룡마존', tip:'불비가 쏟아지면 자리를 옮기자.', taunt:'머리 위를 보아라.' },
  { group:'g40', type:'darkMage', name:'염라마존', tip:'멀리서 불덩이를 날린다.', taunt:'재만 남겨 주마!' },
  { group:'g39', type:'banshee', name:'탈혼마존', tip:'울음소리가 퍼지면 거리를 벌리자.', taunt:'내 노래를 들어라.' },
  { group:'g30', type:'mistFake', name:'환영마존', tip:'세 칸 안에서 마음을 홀린다.', taunt:'나만 바라보아라.' }
];

X.station = function (u,o) {
  if (!u || u.role==='boss' || o.gi == null || !/^g[0-9]+$/.test(o.grp) || !X.ranks[u.type] || u.treasure) return u;
  u.maGuard = 1 + o.gi + Number(o.grp.slice(1)); u.alt6 = 1; u.sprite = X.ranks[u.type][1];
  if (!o.gi) for (var i=0;i<X.lords.length;i++) if (o.grp===X.lords[i].group) {
    u.maLord=i+1;
    // 단독 사냥과 붉은 달 보정 뒤에 적용. 11단 +15 자동 사냥(열 병과 × 열 마존, 시드 401~500)
    // 무공을 쓴 판은 종전 3판, 체력만 올리면 59판, 첫 대기까지 단축하면 88판. 시간 중앙값 1.67 → 11.9초.
    u.hp=u.mhp=u.hp*20;
    u.name=X.lords[i].name+(u.elite!=null ? ' · '+u.name : '');
    u.sprite='ma_lord'+i; u.big=true; break;
  }
  return u;
};
var dirs=[[1,0],[0,1],[-1,0],[0,-1]];
// 순찰도 전투와 같은 점유 검사와 한 칸 걸음을 쓴다. 교전, 귀환, 추적은 원래 두뇌에 맡긴다.
X.guard = function (sim,u,md) {
  var dx=u.x-u.home.x, dy=u.y-u.home.y;
  var sky=sim.sky && sim.sky.u, yieldRoad=sky && !sky.dead && D.fpDist(u,sky)<9;
  var radius=yieldRoad || u.maLord ? 5 : 3;
  // 추격을 막 멈추고 궁병과 거리를 두는 동안 체력을 채우면 같은 싸움이 끝없이 반복된다.
  var retreat=u.maLord && md<=12 && u.calmT>sim.t;
  if (Math.abs(dx)+Math.abs(dy)>radius) {
    if (!retreat) return false;
    sim.goNear(u,u.home.x,u.home.y,2,40);
    return true;
  }
  if (!retreat && u.hp<u.mhp) u.hp=Math.min(u.mhp,u.hp+u.mhp*(md > 22 ? .30 : .08));
  var start=u.maDir==null ? u.maGuard%4 : u.maDir, step=u.maGuard%2?1:3, j=-1, best=99;
  for (var i=0;i<4;i++) {
    var k=(start+i*step)%4, d=dirs[k], x=u.x+d[0], y=u.y+d[1], dest=y*sim.w+x;
    var dist=Math.abs(dx+d[0])+Math.abs(dy+d[1]);
    if (dist>radius || sim.occ[dest] || !sim.pass(u.mt,x,y) || (u.mt==='fly' && !sim.pass('foot',x,y))) continue;
    if (yieldRoad && lane[dest] && !lane[u.y*sim.w+u.x]) continue;
    var cost=i+(yieldRoad && lane[dest] ? 20 : 0);
    if (cost<best) { best=cost; j=dest; u.maDir=k; }
    if (best<4) break;
  }
  if (j<0) sim.wait(u,.6);
  else { u.gauge=100; sim.step(u,j); u.busy=(u.maLord ? .72 : 1.18)+(u.maGuard%7)*.11; }
  return true;
};
X.down = function (sim,u) {
  var f=sim.fld;
  if (!f || f.zone!=='starfall') return;
  // 먼저 마존을 잡으면 그 무리의 남은 호위만 잠깐 흐트러진다. 다시 태어나도 입산 기록은 한 번이다.
  sim.units.forEach(function (v) {
    if (v.maGuard && v.grp===u.grp && !v.dead && v.side==='enemy') sim.addStatus(v,'slow',4,0);
  });
  var seen=f.lords || (f.lords={});
  if (seen[u.maLord]) return;
  seen[u.maLord]=1;
  var n=Object.keys(seen).length;
  if (D.G && D.G.sim===sim && D.ui) {
    if (n===10 && D.ui.A) D.ui.A('rare');
    D.ui.toast(n===10?'열 마존을 모두 꺾었다! 십만대산에 종이 울린다.':X.lords[u.maLord-1].name+' 격파 · 이번 입산 '+n+'/10',3100);
  }
};
})(DS);
