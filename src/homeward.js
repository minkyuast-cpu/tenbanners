// 두 사람 몫. 새 맹주의 빈 칸만 입혀 본다. 미리 본 두 벌은 입구가 열려 있는 동안만 기억한다.
(function () {
'use strict';
var DS = globalThis.DS, slots = ['w','a'];
function first(s,sc) {
  return sc && !sc.pit && !sc.stand && sc.gen >= 2 && DS.egActive(s) && !DS.egPassOn(s) &&
    s.eg.gen === sc.gen && !DS.egDone(s);
}
function own(s,h,id) {
  var old = DS.hlOf(s,id);
  return old && old.hc === h.id ? old : null;
}
function fits(h,id) {
  var g = DS.gear(id);
  return g && DS.gearFits(h.cls,g) && DS.canEquip(h,id);
}
// 같은 싸움터에서 곧장 입구를 열면 막 돌아온 장비가 아직 이 사람 앞으로 맡겨져 있기도 하다.
function reserved(s,h) {
  var held = DS.gbHeld(s);
  DS.gbHeldFor(s,h.id).forEach(function (id) { if (held[id]) held[id]--; });
  return held;
}
function spec(h,kit) { return DS.cmdSpec(Object.assign({},h,kit),true,h.ps); }
DS.homeKits = function (s,sc) {
  if (!first(s,sc)) return null;
  var h = s.chars[s.hero];
  if (!h || h.vac || h.down || (h.w && h.a)) return null;
  var held = reserved(s,h), base = spec(h,{}), old = {}, best = {}, trick = {};
  function take(group,g) {
    var k = g.slot;
    if (!group[k] || DS.gearScore(g,h) > DS.gearScore(DS.gear(group[k]),h)) group[k] = g.id;
  }
  Object.keys(s.gear).forEach(function (id) {
    if (!(s.gear[id] > (held[id] || 0)) || !fits(h,id)) return;
    var g = DS.gear(id);
    if (h[g.slot]) return;
    if (DS.hlOf(s,id)) {
      if (own(s,h,id)) take(old,g);
      return;
    }
    take(best,g);
    if (g.fx && g.fx.skills && g.fx.skills.some(function (k) {
      return DS.SKILLS[k] && base.skills.indexOf(k) < 0;
    })) take(trick,g);
  });
  var inherited = !!(old.w || old.a), a = Object.assign({},best,inherited ? old : trick);
  if (!a.w && !a.a) return null;
  // 같은 칸을 채울 수 있을 때만 두 벌을 낸다. 다른 쪽도 입어 보는 동안 맨몸이 되지 않는다.
  var kits = [a];
  if ((a.w !== best.w || a.a !== best.a) && (!a.w || best.w) && (!a.a || best.a)) kits.push(best);
  return { h:h, pid:h.pid, cls:h.cls, kits:kits, on:-1, base:base };
};
DS.homeWear = function (s,sc,p,i) {
  var h = s.chars[s.hero], kit = p && p.kits[i];
  if (!kit || !first(s,sc) || h !== p.h || h.pid !== p.pid || h.cls !== p.cls || h.vac || h.down || p.on === i) return false;
  var worn = p.kits[p.on] || {}, held = reserved(s,h);
  if (!slots.every(function (sl) {
    var id = kit[sl];
    if (!id) return true;
    if ((h[sl] || null) !== (worn[sl] || null) || !fits(h,id) || DS.gear(id).slot !== sl) return false;
    if (DS.hlOf(s,id) && !own(s,h,id)) return false;
    return h[sl] === id || s.gear[id] > (held[id] || 0);
  })) return false;
  slots.forEach(function (sl) { if (kit[sl] && kit[sl] !== h[sl]) DS.equip(s,h,kit[sl]); });
  DS.gbRelease(s,h.id);
  p.on = i;
  return true;
};
function gear(id,size) {
  return DS.iconHtml('gear',id,{size:size})+'<span>'+DS.ui.esc(DS.gear(id).name)+'</span>';
}
function effect(g,u,base,cls) {
  var sk = g.fx && g.fx.skills && g.fx.skills.filter(function (k) { return u.skills.indexOf(k) >= 0 && base.skills.indexOf(k) < 0; });
  if (sk && sk.length === 1 && sk[0] === 'slow') return '둔화 · 15초 동안 적의 게이지 회복을 늦춘다';
  if (sk && sk.length) return '기술 · '+sk.map(function (k) { return DS.SKILLS[k].name; }).join(', ');
  var t = DS.temper(g,false,cls);
  return t ? t.text : g.affix && g.affix.length ? g.affix[0].desc : '';
}
DS.homeHtml = function (s,p) {
  if (!p) return '';
  var h = p.h, esc = DS.ui.esc, a = p.kits[0], b = p.kits[1], common = '', name = '';
  slots.forEach(function (sl) {
    var hl = own(s,h,a[sl]);
    if (hl && !name) name = hl.n;
    if (b && a[sl] && a[sl] === b[sl]) common = '<div class="hw-same">두 차림 모두 '+gear(a[sl],22)+'</div>';
  });
  var cards = p.kits.map(function (k,i) {
    var active = p.on === i, u = spec(h,k), fx = '', pieces = '', bonus = [];
    slots.forEach(function (sl) {
      var id = k[sl], hl = own(s,h,id);
      if (!id || (b && a[sl] === b[sl])) return;
      pieces += '<span class="hw-gear">'+gear(id,30)+'</span>';
      if (hl) bonus.push(DS.hlStat(h.cls,sl)[1]+' +'+Math.round(100*DS.HL.step*DS.hlStep(hl))+'%');
      fx = fx || effect(DS.gear(id),u,p.base,h.cls);
    });
    var power = DS.hlStat(h.cls,'w'), guard = DS.hlStat(h.cls,'a');
    var edge = DS.temper(DS.gear(k.w && (!b || b.w !== a.w) ? k.w : k.a),false,h.cls);
    var title = bonus.length ? '유품 · '+bonus.join(' / ') : !i && b ? '기술 중심' : edge ? edge.name : b ? '내 차림' : '추천 차림';
    return '<button data-homekit="'+i+'" aria-pressed="'+active+'"><span class="hw-label">'+title+'</span>'+pieces+
      '<strong>'+power[1]+' '+u[power[0]]+' · '+guard[1]+' '+u[guard[0]]+'</strong>'+
      (fx ? '<span class="hw-fx">'+esc(fx)+'</span>' : '')+
      '<span class="hw-act">'+(active ? '✓ 착용 중' : '착용')+'</span></button>';
  }).join('');
  var line = '';
  if (p.on >= 0 && name) {
    var mar = h.cls === 'mar';
    line = p.on === 0 ? (mar ? '악! 매듭은 풀지 않겠습니다!' : '끈을 새로 갈까 했는데… 이 매듭은 못 풀겠다.') :
      (mar ? '악! 가방 맨 위에 모셨습니다!' : '오늘은 제 걸로 갈게요. 가방에서 슬쩍 보세요.');
  }
  return '<section class="home-kit"><div class="hw-title">'+(name ? esc(name)+'의 유품' : '첫 출전 준비')+
    '<small>맹주의 빈칸만 착용</small></div><div class="hw-pair">'+cards+'</div>'+common+
    (line ? '<div class="hw-line"><b>'+esc(DS.heroCall(s))+'</b> '+line+'</div>' : '')+'</section>';
};
// 첫 승리 때 실제로 입은 것과 가방에 둔 것으로 갈린다. 다시 볼 때의 장비나 다음 맹주로 바뀌지 않는다.
DS.homeWin = function (s,out) {
  if (!out.eg || !out.eg.fresh || out.eg.n !== 1 || out.eg.g !== s.eg.gen) return;
  var h = s.chars[s.hero], worn = own(s,h,h.w) || own(s,h,h.a);
  var stored = Object.keys(s.gear).some(function (id) { return s.gear[id] > 0 && own(s,h,id); });
  if (worn || stored) s.eg.table = worn ? 'knot' : 'bag';
};
})();
