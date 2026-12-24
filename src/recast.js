// 전설 제물. 잠금은 이번 창에서만 따로 허락한다. 남은 장비의 잠금이나 내력은 풀지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function rows(s) {
  var list = [];
  Object.keys(s.gear || {}).forEach(function (id) {
    var g = DS.gear(id), n = s.gear[id];
    if (!g || !g.uniq || g.grade !== 5 || !(n > 0 && n === Math.floor(n) && isFinite(n))) return;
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
})();
