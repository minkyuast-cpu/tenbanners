// 궁병이 필살기 단추를 누를 때의 조준. 전장의 예고와 실제 명령이 같은 칸을 본다.
// 명령을 쓰기 전까지는 난수, 게이지, 전투 상태를 건드리지 않는다.
(function () {
'use strict';
var DS = globalThis.DS;

function kind(S) {
  if (!S || !S.ult) return '';
  // 윗길 필살기에는 원래 병과가 up에 남는다.
  var cls = S.wi ? DS.WI[S.wi] && DS.WI[S.wi].cls : S.cls || S.up;
  if (cls !== 'arc') return '';
  if (S.tg === 'enemy' || S.tg === 'dir') return S.tg;
  return S.tg === 'tile' && /^r[123]$/.test(S.area) ? 'tile' : '';
}

var words = {
  jumong: '“뒤에 선 녀석이 웃는군. 제 차례는 한참 남은 줄 아나 봐.”',
  nol: '“가운데는 비었다고? 응. 거기 불을 놓으면 다들 잘 보일 거야.”',
  jangyeongsil: '“빈 땅을 맞혔다고요? 잠시만 기다리십시오. 아직 세 발 남았습니다.”',
  choemuseon: '“표적에 동그라미를 좀 크게 그렸소. 화약이 아까워서.”',
  yangmanchun: '“저기, 깃발 뒤에서 손짓하는 놈. 저 손이 멎으면 다들 멈출 게다.”'
};
DS.bowTip = function (S) {
  var k = kind(S);
  if (!k) return '';
  var tip = k === 'dir' ? '적이 가장 많이 서 있는 가로줄이나 세로줄을 노립니다. 빈 줄에는 쏘지 않습니다.' :
    k === 'tile' ? '적 사이의 빈칸까지 살펴 가장 많이 맞힐 자리를 노립니다.' :
    S.eff[0].vs === 'mark' ? '사거리 안에 표식이 있는 적부터 노립니다.' : '너무 가까운 적은 건너뛰고 사거리 안의 보스를 먼저 노립니다.';
  return (words[S.wi] ? words[S.wi] + ' ' : '') + tip + ' 먼저 찍은 적에게 화살이 닿으면 그 적을 우선합니다.';
};

// 왼쪽 조건부터 비교한다. 동점이면 같은 배치에서 조준이 흔들리지 않게 앞선 자리를 쓴다.
function wins(a, b) {
  if (!b) return true;
  for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] > b[i];
  return false;
}
DS.bowPlan = function (sim, u, S) {
  var k = kind(S);
  if (!k || !u || u.arena || u.dead || u.side !== 'ally') return null;
  var pick = u.order && u.order.t === 'attack' && u.order.tid;
  var seen = sim.live('enemy').filter(function (v) { return !v.veil; });
  var foes = seen.filter(function (v) { return v.aggro || v.id === pick; });
  // 싸우던 무리가 있으면 멀리 쉬는 무리를 겨누러 달려가지 않는다.
  if (!foes.length && !u.auto) foes = seen;
  var best, score, far, farScore, lo = S.rng && S.rng[0], hi = S.rng && S.rng[1];
  function choose(rank, target, hits, label) {
    if (!wins(rank, score)) return;
    score = rank;
    best = { target:target, ids:hits.map(function (v) { return v.id; }), label:label };
  }
  function aim(x, y, hits) {
    if (!hits.length) return;
    var picked = false, boss = false, center = Infinity;
    hits.forEach(function (v) {
      if (v.id === pick) picked = true;
      if (v.role === 'boss') boss = true;
      center = Math.min(center, DS.fpTile(x, y, v));
    });
    choose([+picked, hits.length, +boss, -center], {x:x, y:y}, hits, hits.length + '명');
  }
  if (k === 'dir') {
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function (d) {
      var x = u.x + d[0], y = u.y + d[1];
      var line = sim.victims(u, S, sim.areaTiles(u, S, x, y));
      aim(x, y, line.filter(function (v) { return foes.indexOf(v) >= 0; }));
    });
  } else {
    var radius = k === 'tile' ? Number(S.area.charAt(1)) : 0, near = [];
    foes.forEach(function (v) {
      var d = DS.fpDist(v, u), picked = +(v.id === pick), boss = +(v.role === 'boss');
      if (d > hi + radius) {
        var rank = [picked, +(boss && d <= 12), -d];
        if (wins(rank, farScore)) { far = v; farScore = rank; }
      } else if (radius) near.push(v);
      else if (d >= lo) {
        var mark = S.eff[0].vs === 'mark' && DS.vsHit(v, 'mark');
        choose([picked, +mark, boss, -d], {tid:v.id}, [v], mark ? '표식' : '조준');
      }
    });
    // 원형 기술은 적이 서 있는 칸 사이에도 떨어진다. 큰 적은 닿은 칸 수와 무관하게 한 번만 센다.
    if (near.length) sim.diamond(u.x, u.y, hi).forEach(function (p) {
      var x = p[0], y = p[1];
      if (DS.fpTile(x, y, u) < lo) return;
      aim(x, y, near.filter(function (v) { return DS.fpTile(x, y, v) <= radius; }));
    });
  }
  // 겨눈 줄이나 폭발 범위에 싸움에 끼지 않은 적도 있다면, 실제로 맞는 수를 예고한다.
  if (best && k !== 'enemy') {
    var tiles = sim.areaTiles(u, S, best.target.x, best.target.y);
    best.ids = sim.victims(u, S, tiles).filter(function (v) { return v.side === 'enemy'; }).map(function (v) { return v.id; });
    best.label = best.ids.length + '명';
  }
  if (best) return best;
  // 멀면 수동 조작의 기존 접근 명령을 살린다. 자동 조작은 기존 예약으로 넘긴다.
  if (far && !u.auto && (far.id === pick || !foes.some(function (v) { return DS.fpDist(v, u) < lo; }))) return { target:k === 'enemy' ? {tid:far.id} : DS.fpNear(far, u.x, u.y), ids:[], label:'접근' };
  if (!foes.length || u.auto) return { ids:[], label:'대기', hint:'지금 쏠 상대가 없습니다.' };
  if (k === 'dir') return { ids:[], label:'한 줄', hint:'적과 가로나 세로로 한 줄에 서면 쏠 수 있습니다.' };
  return { ids:[], label:'거리', hint:'너무 가깝습니다. ' + lo + '칸 이상 거리를 두세요.' };
};
})();
