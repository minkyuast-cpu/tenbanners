// 네 손에 더 잘 맞아. 출전한 셋이 같은 가방을 나눠 쓴다. 입고 있던 물건은 더 좋은 것으로 바꾼 뒤에만 건넬 수 있다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function key(id) {
  var g = id && DS.gear(id), f = g && g.fx && g.fx.eng;
  return (f && f.pair) || '';
}
function compare(a,b) {
  return a.gain - b.gain || a.fit - b.fit || b.moves.length - a.moves.length;
}
// 같은 짝 효과라면 내 앞의 두 사람이 하나씩 가져가도 세 번째 것은 남는다.
// 가방이 커도 사람마다 효과별 상위 세 점과 다른 사람이 벗어 줄 수 있는 것만 남긴다.
function slotPlans(s, team, slot) {
  var bag = Object.create(null), by = Object.create(null), best = Object.create(null);
  var ids = Object.keys(s.gear).filter(function (id) {
    var g = s.gear[id] > 0 && DS.gear(id);
    if (!g || g.slot !== slot) return false;
    bag[id] = s.gear[id]; return true;
  }).sort();
  var worn = team.map(function (c) { return c[slot] || ''; });
  var choices = team.map(function (c,i) {
    var base = DS.gearScore(DS.gear(c[slot]), c), count = Object.create(null);
    var pool = ids.slice();
    worn.forEach(function (id) { if (id && pool.indexOf(id) < 0) pool.push(id); });
    return pool.map(function (id) {
      var h = DS.hlOf(s,id);
      if (id === c[slot] || (h && h.hc !== c.id) || !DS.canEquip(c,id)) return null;
      var g = DS.gear(id), d = DS.gearScore(g,c) - base;
      if (!(d > 0)) return null;
      return { i:i, slot:slot, id:id, old:worn[i], pair:key(id), gain:Math.round(10*d), fit:DS.gearFits(c.cls,g) ? 1 : 0 };
    }).filter(Boolean).sort(function (a,b) { return b.gain - a.gain || b.fit - a.fit; }).filter(function (x) {
      if (!bag[x.id]) return true;
      count[x.pair] = (count[x.pair] || 0) + 1;
      return count[x.pair] <= team.length;
    });
  });
  var pairs = worn.map(key), moves = [];
  function walk(mask,gain,fit) {
    var tag = pairs.join('|'), old = best[tag], cur = { gain:gain, fit:fit, moves:moves };
    if (!old || compare(cur,old) > 0) best[tag] = { gain:gain, fit:fit, moves:moves.slice(), pairs:pairs.slice() };
    choices.forEach(function (list,i) {
      if (mask & (1<<i)) return;
      list.forEach(function (x) {
        var take = x.id, give = x.old;
        if (!bag[take]) return;
        var prev = pairs[i], owner = by[give];
        bag[take]--;
        // 같은 장비가 가방에 또 있으면 누구의 것이라고 단정하지 않는다.
        var m = { i:i, slot:slot, id:take, old:give, from:by[take] };
        if (give) { by[give] = bag[give] ? null : i; bag[give] = (bag[give] || 0)+1; }
        moves.push(m); pairs[i] = x.pair;
        walk(mask | (1<<i),gain+x.gain,fit+x.fit);
        pairs[i] = prev; moves.pop();
        if (give) { bag[give]--; by[give] = owner; }
        bag[take]++;
      });
    });
  }
  walk(0,0,0);
  return Object.keys(best).map(function (t) { return best[t]; });
}
// loot.js gearFx 는 무기 쪽의 짝을 먼저 쓴다. 같은 이름의 칼 두 자루로는 짝이 맺어지지 않는다.
function links(w,a) {
  var tags = w.map(function (k,i) { return k || a[i]; });
  return tags.map(function (t) {
    var family = t.split('.')[0];
    return t && tags.some(function (other) { return other && t !== other && other.split('.')[0] === family; }) ? family : '';
  });
}
function options(s) {
  var team = s.party.map(function (id) { return s.chars[id]; }).filter(function (c,i,all) {
    return c && !c.vac && i === all.indexOf(c) && (c.id === s.hero || DS.bearer(s,c,true));
  });
  if (!team.length || team.length > DS.PARTY_MAX) return [];
  team.sort(function (a,b) { return a.id-b.id; });
  DS.gearRefSave(s);
  var w = slotPlans(s,team,'w'), a = slotPlans(s,team,'a');
  var cur = links(team.map(function (c) { return key(c.w); }), team.map(function (c) { return key(c.a); }));
  var pair, power;
  w.forEach(function (weapon) {
    a.forEach(function (armor) {
      var on = links(weapon.pairs,armor.pairs), n = on.filter(Boolean).length;
      var lost = cur.filter(function (k,i) { return k && k !== on[i]; }).length;
      var p = { team:team, moves:weapon.moves.concat(armor.moves), gain:weapon.gain+armor.gain, fit:weapon.fit+armor.fit,
        on:on, lost:lost, linked:n };
      var withPair = function (q) { return q.lost-p.lost || n-q.linked; };
      if (!pair || (withPair(pair) || compare(p,pair)) > 0) pair = p;
      if (!power || (compare(p,power) || withPair(power)) > 0) power = p;
    });
  });
  if (!power.moves.length) return [];
  var out = pair === power ? [pair] : [pair,power];
  out.forEach(function (p) {
    p.count = team.filter(function (c,i) { return p.moves.some(function (m) { return m.i === i; }); }).length;
    p.token = JSON.stringify([team.map(function (c) { return [c.id,c.cls,c.w,c.a]; }),p.moves,p.on]);
  });
  return out;
}
DS.outfitPlans = function (s) { return DS.gbWithout(s,function () { return options(s); }); };
DS.outfitWear = function (s,token) {
  // 두 번 누르거나 미리 본 사이에 장비가 바뀌어도 다른 것을 입히지 않는다. 후계 몫은 실제 교체가 끝난 뒤 돌려놓는다.
  return DS.gbWithout(s,function () {
    var p = options(s).filter(function (x) { return x.token === token && x.count; })[0];
    if (!p) return null;
    p.moves.forEach(function (m) { DS.equip(s,p.team[m.i],m.id); });
    return p;
  });
};
if (typeof document === 'undefined') return;
var U = DS.ui, esc = U.esc;
function cls(c) { return DS.CLASSES[c.cls].name; }
function names(p) { return p.team.map(function (c,i) { return p.on[i] && cls(c); }).filter(Boolean).join(' · '); }
function gear(m) { return DS.gear(m.id).name; }
function rows(p) {
  return p.moves.map(function (m) {
    var to = p.team[m.i], from = m.from != null ? cls(p.team[m.from])+' → ' : '';
    return '<span class="oft-row">'+DS.iconHtml('gear',m.id,{size:24})+'<span>'+esc(gear(m))+(DS.gearFits(to.cls,DS.gear(m.id)) ? '' : ' · 수치 절반')+'</span><b>'+esc(from+cls(to))+'</b></span>';
  }).join('');
}
// 짝을 택한 쪽과 다른 한 사람의 실제 출전 수치를 비교한다. 점수는 공격이나 방어와 같은 단위가 아니다.
function trade(s,first,second) {
  function preview(p,i) {
    var c = Object.assign({},p.team[i]), hero = c.id === s.hero;
    p.moves.forEach(function (m) { if (m.i === i) c[m.slot] = m.id; });
    return DS.cmdSpec(c,hero,hero ? c.ps : DS.bearer(s,c,true));
  }
  for (var i=0;i<first.team.length;i++) {
    if (!first.on[i] || first.on[i] === second.on[i]) continue;
    var c = first.team[i], a = preview(first,i), b = preview(second,i);
    var power = DS.gearPowKind(null,c.cls) === 'mag' ? ['mag','마공'] : ['atk','공격'];
    var cols = [power,['def','방어'],['res','마방'],['mhp','HP']];
    for (var k=0;k<cols.length;k++) {
      var col = cols[k], from = Math.round(a[col[0]]), to = Math.round(b[col[0]]);
      if (to > from) return cls(c)+' '+col[1]+' '+from+'→'+to;
    }
  }
  return '';
}
DS.outfitHtml = function (s) {
  var all = DS.outfitPlans(s);
  if (!all.length) return '';
  return '<div class="oft">'+all.map(function (p,i) {
    var sub = p.linked ? '<span class="oft-link">'+esc(names(p))+' · 주는 피해 +15% · 받는 피해 −10%</span>' : '';
    if (!p.count) return '<div class="oft-stay">지금 장비로 짝 유지'+sub+'</div>';
    var title = p.lost ? '짝 풀고 장착' : i ? '개별 장착' : '자동 장착';
    var tag = p.lost ? '짝 효과 해제' : p.linked ? '짝 효과' : p.moves.some(function (m) { return m.from != null; }) ? '물려주기' : '';
    if (i) tag = trade(s,all[0],p) || tag;
    return '<button type="button" class="upg oft-pick'+(i ? ' oft-alt' : '')+'" data-upg="'+(i+1)+'" data-kit="'+esc(p.token)+'"><span class="oft-head"><b>'+title+' · '+p.count+'명</b><em>'+esc(tag)+'</em></span>'+rows(p)+sub+'</button>';
  }).join('')+'</div>';
};
function say(p) {
  var m = p.moves.filter(function (x) { return x.from != null; })[0], c, line;
  if (m) {
    c = p.team[m.from];
    line = c.cls === 'mar' ? (m.slot === 'a' ? '악! 지난번 구멍은 다 꿰맸습니다!' : '악! 손잡이는 제가 닦았습니다!') :
      m.slot === 'a' ? '안주머니에 비상금 있으면 내 거야.' :
      DS.gear(m.id).cat === 'bow' ? '네가 쏘니까 화살이 곧게 가네.' :
      c.cls === 'mag' ? '주문은 안 걸었어. 내 손때만 좀 탔지.' : '손잡이 끈은 네 손에 맞춰 다시 감아.';
  } else if (p.linked) {
    c = p.team[p.on.indexOf(p.on.filter(Boolean)[0])];
    line = c.cls === 'mar' ? '악! 짝을 찾았습니다!' : p.on.indexOf('sun') >= 0 ? '내가 해 뜰 때 깨울게. 넌 달 뜰 때 깨워 줘.' : '맏이랑 막내가 정해진 건 아니지?';
  }
  return line ? '<small class="oft-say">'+esc(cls(c))+' 「'+line+'」</small>' : '';
}
DS.outfitClick = function (e,s,redraw) {
  var b = e.target.closest('[data-kit]');
  if (!b) return false;
  if (!b.isConnected || b.disabled || DS.G.save !== s || DS.G.saveStale) return true;
  b.disabled = true;
  var box = b.closest('.oft'), p = DS.outfitWear(s,b.dataset.kit);
  if (!p) {
    box.outerHTML = DS.outfitHtml(s); U.toast('장비가 바뀌었어요. 다시 살펴보세요.'); return true;
  }
  DS.refreshUnits(); U.persist(); U.A('ok');
  var done = '<div class="upg done oft-done"><b>장비 교체 · '+p.count+'명</b>'+rows(p)+say(p)+'</div>';
  if (redraw) {
    // 짝을 지키기로 한 뒤 같은 자리에서 두 번 눌러도 짝이 풀리지 않게 결과를 남긴다.
    redraw();
    var dex = document.querySelector('.lootbag .dexlk');
    if (dex) {
      var next = dex.nextElementSibling;
      if (next && next.classList.contains('oft')) next.innerHTML = done;
      else dex.insertAdjacentHTML('afterend','<div class="oft">'+done+'</div>');
    }
  } else box.innerHTML = done;
  return true;
};
})();
