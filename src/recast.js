// 전설 제물. 잠금은 이번 창에서만 따로 허락한다. 남은 장비의 잠금이나 내력은 풀지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function rows(s) {
  var list = [];
  Object.keys(s.gear || {}).forEach(function (id) {
    var g = DS.gear(id), n = s.gear[id];
    if (!g || g.bound || !g.uniq || g.grade !== 5 || !(n > 0 && n === Math.floor(n) && isFinite(n))) return;
    list.push({ id:id, g:g, n:n, lock:!!(s.lock && s.lock[id]), heir:!!(DS.hlOf && DS.hlOf(s,id)) });
  });
  return list.sort(function (a,b) {
    return a.heir - b.heir || (a.g.enh || 0) - (b.g.enh || 0) || a.lock - b.lock || b.n - a.n;
  });
}
function count(a,id) { return a.filter(function (x) { return x === id; }).length; }
function kind(slot) { return slot === 'w' ? '무기' : slot === 'a' ? '방어구' : '장비'; }
// 실제 가방의 수량을 다시 센다. 한 종류 세 점도 가능하며 강화 단계가 달라도 같은 전설은 결과에서 뺀다.
DS.recastPlan = function (s, ids, allow) {
  if (!s || !Array.isArray(ids) || ids.length !== 3) return null;
  var list = rows(s), keys = [], slots = [], strong = false;
  for (var i = 0; i < 3; i++) {
    var id = ids[i], r = list.filter(function (x) { return x.id === id; })[0];
    if (!r || r.heir || r.n < count(ids,id) || (r.lock && !(Array.isArray(allow) && allow.indexOf(id) >= 0))) return null;
    keys.push(r.g.core); slots.push(r.g.slot);
    if (r.g.enh) strong = true;
  }
  var slot = slots[0] === slots[1] && slots[0] === slots[2] ? slots[0] : '';
  var pool = [], free = [], rare = false;
  DS.legDex(s).forEach(function (x) {
    if (keys.indexOf(x.id) >= 0) { if (x.kind !== 'zone') rare = true; return; }
    if (x.kind !== 'zone' || (slot && DS.gear(x.id).slot !== slot)) return;
    pool.push(x.id);
    if (x.found !== 2) free.push(x.id);
  });
  return pool.length ? { keys:keys, slot:slot, strong:strong, rare:rare, pool:free.length ? free : pool, fresh:!!free.length } : null;
};
// 바뀌는 네 칸만 복제한다. 저장이 실패하면 선택한 세 점과 기록을 함께 되돌린다.
DS.recast = function (s, ids, allow, rnd, write) {
  var plan = DS.recastPlan(s,ids,allow);
  if (!plan) return null;
  var out = plan.pool[Math.floor((rnd || Math.random)() * plan.pool.length)];
  if (!out) return null;
  var old = {}, fields = ['gear','lock','gh','offered'];
  fields.forEach(function (k) { old[k] = s[k]; });
  var ok = false;
  try {
    s.gear = Object.assign({},s.gear); s.lock = Object.assign({},s.lock); s.gh = Object.assign({},s.gh);
    s.offered = Array.isArray(old.offered) ? old.offered.slice() : [];
    ids.forEach(function (id,i) {
      if (!--s.gear[id]) delete s.gear[id];
      if (s.offered.indexOf(plan.keys[i]) < 0) s.offered.push(plan.keys[i]);
    });
    DS.ghTidy(s);
    if (!DS.lootPut(s,out,{ at:'전설 제물' }) || !(s.gear[out] > 0)) return null;
    ok = !write || write() === true;
    return ok ? out : null;
  } finally {
    if (!ok) fields.forEach(function (k) { if (old[k] === undefined) delete s[k]; else s[k] = old[k]; });
  }
};
DS.recastEntry = function (s) {
  var n = 0;
  rows(s).forEach(function (r) { if (!r.heir) n += r.n; });
  return '<button class="rc-entry" data-recast><span aria-hidden="true"><i></i><i></i><i></i></span><span><b>전설 제물</b><small>전설 3점으로 다른 전설 1점 뽑기</small></span><strong>' + (n >= 3 ? '고르기' : n + ' / 3') + ' ›</strong></button>';
};
DS.openRecast = function (s,redraw) {
  var U = DS.ui, esc = U.esc, chosen = [], allow = [], done = false, top = 0;
  if (DS.townBusy()) return U.toast(DS.townWorkWhy());
  var o = U.overlay('<section class="rc"></section>', 'center rc-ov'), panel = o.querySelector('.rc');
  function icon(id,sz) { return DS.iconHtml('gear',id,{size:sz}); }
  function header(t) { return '<header><h2>' + t + '</h2><button data-close>닫기</button></header>'; }
  function render() {
    var plan = DS.recastPlan(s,chosen,allow), n = chosen.length, list = rows(s);
    var h = header('전설 제물') + '<div class="rc-tray">' + [0,1,2].map(function (i) {
      var id = chosen[i];
      return id ? '<button data-remove="' + i + '" aria-label="' + esc(DS.gear(id).short) + ' 빼기">' + icon(id,35) + '<i>×</i></button>' : '<span>' + (i + 1) + '</span>';
    }).join('') + '<b>›</b><strong aria-live="polite">' + (plan ? '전설 ' + kind(plan.slot) : n + ' / 3') + '</strong></div>';
    h += '<div class="rc-list"><p>무기 3점은 무기로, 방어구 3점은 방어구로 바꿔요. 섞으면 둘 중 하나가 나와요.</p>';
    if (!list.length) h += '<p>가방에 남는 전설이 없어요. 착용한 장비는 여기에 보이지 않아요.</p>';
    list.forEach(function (r,i) {
      var k = count(chosen,r.id), locked = r.lock && allow.indexOf(r.id) < 0, g = r.g;
      h += '<button class="rc-item' + (k ? ' picked' : '') + '" data-pick="' + i + '"' + (r.heir || n === 3 || k >= r.n ? ' disabled' : '') + '>' + icon(r.id,34) +
        '<span><b>' + esc(g.short) + '</b><small>' + esc(g.kind) + ' · ' + r.n + '점' + (r.lock && !locked && !r.heir ? ' · 이번만 허용' : '') + '</small></span><strong>' +
        (r.heir ? '유품 보호' : locked ? '잠금 풀기' : k ? k + '점 선택' + (k < r.n && n < 3 ? ' +' : '') : '담기') + '</strong></button>';
    });
    h += '<p>잠금은 여기서만 풀려요. 입은 장비와 유품은 쓸 수 없어요.</p></div><footer><button class="btn wide gold" data-review' + (plan ? '' : ' disabled') + '>' +
      (plan ? '제물 3점 확인' : (3-n) + '점 더 고르세요') + '</button></footer>';
    panel.innerHTML = h; U.hydrate(panel);
    panel.querySelector('.rc-list').scrollTop = top;
    panel.onclick = function (e) {
      if (!o.isConnected || done) return;
      var b = e.target.closest('button'); if (!b || b.disabled || b.hasAttribute('data-close')) return;
      top = panel.querySelector('.rc-list').scrollTop;
      if (b.hasAttribute('data-review')) { if (plan) review(plan); return; }
      if (b.hasAttribute('data-remove')) chosen.splice(+b.dataset.remove,1);
      else if (b.hasAttribute('data-pick')) {
        var r = list[+b.dataset.pick];
        if (r.lock && allow.indexOf(r.id) < 0) allow.push(r.id);
        else chosen.push(r.id);
      }
      render();
    };
  }
  function review(plan) {
    var start = performance.now();
    panel.innerHTML = header('제물을 바칠까요?') + '<div class="rc-list">' + chosen.map(function (id) {
      return '<div class="rc-item">' + icon(id,32) + '<b>' + esc(DS.gear(id).short) + '</b></div>';
    }).join('') + '<p class="rc-loss">세 점은 사라져요.' + (plan.strong ? ' 강화 단계도 사라져요.' : '') + (plan.rare ? ' 보스나 이야기에서 얻는 전설이 들어 있어요.' : '') + '</p>' +
    '<p>제물과 다른 들판 전설 ' + kind(plan.slot) + ' 1점이 나와요. ' + (plan.fresh ? '지금 없는 ' : '모두 갖고 있어요. 후보 ') + plan.pool.length + '종 중 하나를 뽑아요. 강화는 +0부터예요.</p></div>' +
    '<footer><button class="btn" data-edit>다시 고르기</button><button class="btn gold" data-offer>바치고 뽑기</button></footer>';
    U.hydrate(panel);
    panel.onclick = function (e) {
      if (!o.isConnected || done) return;
      if (e.target.closest('[data-edit]')) return render();
      if (!e.target.closest('[data-offer]') || performance.now() - start < 300) return;
      var G = DS.G, live = DS.recastPlan(s,chosen,allow);
      if (s !== G.save || G.saveStale || DS.townBusy() || !live || live.pool.join() !== plan.pool.join()) {
        o.close(); U.toast('가방과 전투 상태를 다시 확인해 주세요.'); return;
      }
      done = true;
      var out = DS.recast(s,chosen,allow,null,U.persist);
      if (!out) { done = false; U.toast('저장하지 못해 제물을 돌려놓았어요.'); return; }
      var g = DS.gear(out), best = DS.lootBetter(s,g);
      panel.onclick = null;
      panel.innerHTML = header('새 전설') + '<div class="rc-list rc-prize"><div>' + icon(out,66) + '</div><article>' + DS.gearHtml(g,true) + '</article><p>' +
        (best ? esc(DS.charName(best.ch,s)) + '에게 더 좋은 장비예요. ' : '') + '가방에 잠가 두었어요.</p></div><footer><button class="btn wide gold" data-close>가방으로</button></footer>';
      U.hydrate(panel);
      if (redraw) redraw();
    };
  }
  render();
};

// ── 유니크 30점으로 전설 1점 (7.4.0 주인의 말) ──
//   안 쓰는 유니크(DS.lootSpare: 잠금 · 유품 · 강화 · 지금 것보다 좋은 것은 뺀다)를 나쁜 것부터 30점 쓴다. 전설은 근린공원과 같은 후보(아직 없는 들판 전설 먼저)
DS.UNIQ_DRAW = 30;
DS.uniqPlan = function (s) {
  var use = [], n = 0, all = 0;
  DS.lootSpare(s,4).forEach(function (id) {
    var have = s.gear[id], k = Math.min(have,DS.UNIQ_DRAW - n);
    all += have;
    if (k > 0) { use.push({ id:id, n:k }); n += k; }
  });
  return { all:all, use:use, ok:n === DS.UNIQ_DRAW, pool:DS.bladesLegPool(s) };
};
DS.uniqDraw = function (s,rnd,write) {
  var p = DS.uniqPlan(s), out = p.ok && p.pool[Math.floor((rnd || Math.random)() * p.pool.length)];
  if (!out) return null;
  var old = {}, fields = ['gear','lock','gh'], ok = false;
  fields.forEach(function (k) { old[k] = s[k]; });
  try {
    fields.forEach(function (k) { s[k] = Object.assign({},s[k]); });
    p.use.forEach(function (x) { s.gear[x.id] -= x.n; if (!(s.gear[x.id] > 0)) delete s.gear[x.id]; });
    DS.ghTidy(s);
    if (!DS.lootPut(s,out,{ at:'유니크 제물' }) || !(s.gear[out] > 0)) return null;
    ok = !write || write() === true;
    return ok ? out : null;
  } finally {
    if (!ok) fields.forEach(function (k) { if (old[k] === undefined) delete s[k]; else s[k] = old[k]; });
  }
};
DS.uniqEntry = function (s) {
  var p = DS.uniqPlan(s), N = DS.UNIQ_DRAW;
  return '<button class="rc-entry uq' + (p.ok ? ' ready' : '') + '" data-uniq><span aria-hidden="true"><i></i><i></i><i></i></span><span><b>유니크 제물</b><small>유니크 ' + N + '점으로 전설 1점 뽑기</small></span><strong>' + (p.ok ? '뽑기' : p.all + ' / ' + N) + ' ›</strong></button>';
};
DS.openUniqDraw = function (s,redraw) {
  var U = DS.ui, esc = U.esc, N = DS.UNIQ_DRAW, done = false, start = performance.now();
  if (DS.townBusy()) return U.toast(DS.townWorkWhy());
  var o = U.overlay('<section class="rc"></section>', 'center rc-ov'), panel = o.querySelector('.rc'), p = DS.uniqPlan(s);
  function icon(id,sz) { return DS.iconHtml('gear',id,{size:sz}); }
  function header(t) { return '<header><h2>' + t + '</h2><button data-close>닫기</button></header>'; }
  panel.innerHTML = header('유니크 제물') + '<div class="rc-list"><div class="uq-bar"><i style="width:' + Math.min(100,p.all / N * 100) + '%"></i><b>' + Math.min(p.all,N) + ' / ' + N + '</b></div>' +
    '<p>안 쓰는 유니크 ' + N + '점을 바치면 전설 1점이 나와요. ' + (DS.bladesLegPool(s).some(function (id) { return DS.legFound(s,id) !== 2; }) ? '아직 없는 들판 전설부터 나와요.' : '들판 전설을 모두 갖고 있어서 그 가운데 하나가 나와요.') + '</p>' +
    '<p>잠근 것, 유품, 강화한 것, 지금 입은 것보다 좋은 것은 세지 않고 쓰지도 않아요.</p>' +
    (p.ok ? '<p class="rc-loss">아래 ' + N + '점이 사라져요.</p>' : '') +
    p.use.map(function (x) { return '<div class="rc-item">' + icon(x.id,32) + '<span><b>' + esc(DS.gear(x.id).short) + '</b></span><strong>' + x.n + '점</strong></div>'; }).join('') +
    '</div><footer><button class="btn wide gold" data-offer' + (p.ok ? '' : ' disabled') + '>' + (p.ok ? N + '점 바치고 뽑기' : (N - p.all) + '점 더 모으면 뽑을 수 있어요') + '</button></footer>';
  U.hydrate(panel);
  function prize(out) {
    if (!o.isConnected || !panel.querySelector('.uq-melt')) return;
    var best = DS.lootBetter(s,DS.gear(out));
    U.A('rare');
    panel.onclick = null;
    panel.innerHTML = header('새 전설') + '<div class="rc-list rc-prize uq-prize"><div>' + icon(out,66) + '</div><article>' + DS.gearHtml(DS.gear(out),true) + '</article><p>' +
      (best ? esc(DS.charName(best.ch,s)) + '에게 더 좋은 장비예요. ' : '') + '가방에 잠가 두었어요.</p></div><footer><button class="btn wide gold" data-close>가방으로</button></footer>';
    U.hydrate(panel);
  }
  panel.onclick = function (e) {
    if (!o.isConnected || done || !e.target.closest('[data-offer]') || !p.ok || performance.now() - start < 300) return;
    var G = DS.G, live = DS.uniqPlan(s);
    if (s !== G.save || G.saveStale || DS.townBusy() || JSON.stringify(live) !== JSON.stringify(p)) { o.close(); U.toast('가방과 전투 상태를 다시 확인해 주세요.'); return; }
    done = true;
    var out = DS.uniqDraw(s,null,U.persist);
    if (!out) { done = false; U.toast('저장하지 못해 제물을 돌려놓았어요.'); return; }
    if (redraw) redraw();
    // 서른 점이 빛이 되어 한가운데로 모이고, 터지면 전설. 누르면 바로 넘어간다. 결과는 이미 저장되어 있다
    var ids = [], k = 0; p.use.forEach(function (x) { for (var i = 0; i < x.n; i++) ids.push(x.id); });
    panel.innerHTML = '<div class="uq-melt" role="status" aria-label="제물을 바치는 중">' + ids.map(function (id) { var a = k * 2.4, r = 70 + k * 2.6; return '<span style="--x:' + Math.round(Math.cos(a) * r) + 'px;--y:' + Math.round(Math.sin(a) * r) + 'px;--d:' + (k++ * 34) + 'ms">' + icon(id,30) + '</span>'; }).join('') + '<i></i></div>';
    U.hydrate(panel); U.A('ok');
    var t = setTimeout(function () { prize(out); }, U.calm && U.calm() ? 60 : 2300);
    panel.onclick = function () { clearTimeout(t); prize(out); };
  };
};
})();
