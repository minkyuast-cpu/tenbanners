// 네 손에 더 잘 맞아. 출전한 셋이 같은 가방을 나눠 쓴다. 입고 있던 물건은 더 좋은 것으로 바꾼 뒤에만 건넬 수 있다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function key(id) {
  var g = id && DS.gear(id), f = g && g.fx && g.fx.eng;
  return (f && f.pair) || '';
}
function compare(a,b) {
  return (a.learn||0) - (b.learn||0) || a.gain - b.gain || a.fit - b.fit || b.moves.length - a.moves.length;
}
// 같은 짝 효과라면 내 앞의 두 사람이 하나씩 가져가도 세 번째 것은 남는다.
// 가방이 커도 사람마다 효과별 상위 세 점과 다른 사람이 벗어 줄 수 있는 것만 남긴다.
function slotPlans(s, team, slot, tech) {
  var bag = Object.create(null), by = Object.create(null), best = Object.create(null);
  var ids = Object.keys(s.gear).filter(function (id) {
    var g = s.gear[id] > 0 && DS.gear(id);
    if (!g || g.slot !== slot) return false;
    bag[id] = s.gear[id]; return true;
  }).sort();
  var worn = team.map(function (c) { return c[slot] || ''; });
  var choices = team.map(function (c,i) {
    var base = DS.gearScore(DS.gear(c[slot]), c), count = Object.create(null);
    var study=tech && lesson(s,c,slot);
    var pool = ids.slice();
    worn.forEach(function (id) { if (id && pool.indexOf(id) < 0) pool.push(id); });
    return pool.map(function (id) {
      var h = DS.hlOf(s,id);
      if (id === c[slot] || (h && h.hc !== c.id) || !DS.canEquip(c,id)) return null;
      var g = DS.gear(id), d = DS.gearScore(g,c) - base;
      var learn=study ? study(g,d) : 0;
      if (learn<0 || (!(d>0) && !learn)) return null;
      return { i:i, slot:slot, id:id, old:worn[i], learn:learn, pair:key(id), gain:Math.round(10*d), fit:DS.gearFits(c.cls,g) ? 1 : 0 };
    }).filter(Boolean).sort(function (a,b) { return b.learn - a.learn || b.gain - a.gain || b.fit - a.fit; }).filter(function (x) {
      if (!bag[x.id]) return true;
      count[x.pair] = (count[x.pair] || 0) + 1;
      return count[x.pair] <= team.length;
    });
  });
  var pairs = worn.map(key), moves = [];
  function walk(mask,gain,fit,learn) {
    var tag = pairs.join('|'), old = best[tag], cur = { learn:learn, gain:gain, fit:fit, moves:moves };
    if (!old || compare(cur,old) > 0) best[tag] = { learn:learn, gain:gain, fit:fit, moves:moves.slice(), pairs:pairs.slice() };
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
        walk(mask | (1<<i),gain+x.gain,fit+x.fit,learn+x.learn);
        pairs[i] = prev; moves.pop();
        if (give) { bag[give]--; by[give] = owner; }
        bag[take]++;
      });
    });
  }
  walk(0,0,0,0);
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
function options(s,tech) {
  var team = s.party.map(function (id) { return s.chars[id]; }).filter(function (c,i,all) {
    return c && !c.vac && i === all.indexOf(c) && (c.id === s.hero || DS.bearer(s,c,true));
  });
  if (!team.length || team.length > DS.PARTY_MAX) return [];
  team.sort(function (a,b) { return a.id-b.id; });
  DS.gearRefSave(s);
  var w = slotPlans(s,team,'w',tech), a = slotPlans(s,team,'a',tech);
  var cur = links(team.map(function (c) { return key(c.w); }), team.map(function (c) { return key(c.a); }));
  var pair, power;
  w.forEach(function (weapon) {
    a.forEach(function (armor) {
      var on = links(weapon.pairs,armor.pairs), n = on.filter(Boolean).length;
      var lost = cur.filter(function (k,i) { return k && k !== on[i]; }).length;
      var p = { learn:weapon.learn+armor.learn, team:team, moves:weapon.moves.concat(armor.moves), gain:weapon.gain+armor.gain, fit:weapon.fit+armor.fit,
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
// 기술을 남기는 차림은 실제로 출전할 때처럼 영웅의 기술에 두 장비의 기술을 더해 비교한다.
// 같은 기술을 타고난 경우나 현재 최대 마나로 못 쓰는 경우를 새 기술로 세지 않는다.
function fighter(s,c) {
  var hero=c.id===s.hero;
  return DS.cmdSpec(c,hero,hero ? c.ps : DS.bearer(s,c,true));
}
function sealed(u) { return !!(u.fx && u.fx.seal); }
function usable(u) {
  return u.skills.filter(function (k) { return DS.SKILLS[k] && DS.skMp(DS.SKILLS[k]) <= u.mmp; });
}
function lesson(s,c,slot) {
  var before=fighter(s,c), known=usable(before), locked=sealed(before), old=DS.gear(c[slot]);
  var protect=old && old.fx && old.fx.skills;
  return function (g,d) {
    var f=g.fx || {}, release=locked && slot==='w';
    if (f.eng && f.eng.seal) return -1;
    if (!(d>0) && !release) return -1;
    if (!release && !protect && !f.skills) return 0;
    var next=Object.assign({},c);next[slot]=g.id;
    var after=fighter(s,next), skills=usable(after);
    if (release && (sealed(after) || !DS.gearFits(c.cls,g))) return -1;
    if (!locked && known.some(function(k){return skills.indexOf(k)<0;})) return -1;
    var add=skills.filter(function(k){return known.indexOf(k)<0;});
    return (release ? 8 : 0)+(DS.gearFits(c.cls,g) ? add.length : 0);
  };
}
function inspect(s,p) {
  p.changes=[];
  p.team.forEach(function(c,i){
    var next=Object.assign({},c), changed=false;
    p.moves.forEach(function(m){ if(m.i===i){next[m.slot]=m.id;changed=true;} });
    if (!changed) return;
    var a=fighter(s,c), b=fighter(s,next), old=usable(a), now=usable(b), f=sealed(a), t=sealed(b);
    var add=now.filter(function(k){return old.indexOf(k)<0;}), lost=old.filter(function(k){return now.indexOf(k)<0;});
    if (f===t && (t || (!add.length && !lost.length))) return;
    var stat=DS.gearPowKind(null,c.cls)==='mag'?'mag':'atk';
    p.changes.push({i:i,seal:t,open:f&&!t,add:t?[]:add,lost:t||f?[]:lost,stat:stat,
      from:Math.round(a[stat]),to:Math.round(b[stat]),saving:Math.round(1000*(1-Math.max(.6,b.fx && b.fx.atkTick || 1)))/10});
  });
  return p;
}
// 짝을 지키기와 풀기가 이미 갈리면 그 두 길을 우선한다. 한 번에 많아야 두 제안.
// 가방 안에 기술 장비가 없고 벗길 봉인도 없으면 두 번째 탐색을 하지 않는다.
function routes(s) {
  var all=options(s).map(function(p){return inspect(s,p);});
  if (all.length>1) return all;
  var main=all[0], warn=main && main.changes.some(function(r){return r.seal || r.lost.length;});
  function special(id) {
    var g=id && DS.gear(id), f=g && g.fx;
    return f && (f.skills || f.eng && f.eng.seal);
  }
  if (!warn && !s.party.some(function(id){var c=s.chars[id];return c && special(c.w);}) &&
      !Object.keys(s.gear).some(function(id){return s.gear[id]>0 && special(id);})) return all;
  var extra=options(s,true)[0];
  if (!extra || !extra.count || extra.lost || main && extra.linked<main.linked) return all;
  inspect(s,extra);
  if (extra.changes.some(function(r){return r.seal || r.lost.length;})) return all;
  var newSkill=extra.changes.some(function(r){
    var other=main && main.changes.find(function(q){return r.i===q.i;});
    return r.open && !(other && other.open) || r.add.some(function(k){return !other || other.add.indexOf(k)<0;});
  });
  if (!warn && !newSkill) return all;
  extra.tech=true;
  extra.token=JSON.stringify(['tech',extra.token,extra.changes]);
  all.unshift(extra);
  return all;
}
DS.outfitRoutes=function(s){return DS.gbWithout(s,function(){return routes(s);});};
DS.outfitWear = function (s,token) {
  // 두 번 누르거나 미리 본 사이에 장비가 바뀌어도 다른 것을 입히지 않는다. 후계 몫은 실제 교체가 끝난 뒤 돌려놓는다.
  return DS.gbWithout(s,function () {
    var p = routes(s).filter(function (x) { return x.token === token && x.count; })[0];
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
// 손에 쥔 물건이 바꾸는 동작까지 보고 고른다. 단순히 마나가 늘어나는 것도 구별한다.
var hints={
  harpoon:'두세 칸 앞의 적을 맞혀 느리게 해요.', whirl:'옆에 붙은 적들을 한 칸씩 밀어요.',
  thunder:'세 칸 안의 적에게 번개를 내려요.', slow:'적의 게이지가 늦게 차요.',
  cure:'동료의 상태 이상을 풀고 치료해요.', summon:'해골 병사를 불러 함께 싸워요.',
  curse:'적의 공격과 방어를 낮춰요.', deathCloud:'독안개로 여러 적을 중독시켜요.'
};
function delta(r) {
  return (r.stat==='mag'?'마공':'공격')+' '+r.from+(r.from===r.to ? ' 유지' : '→'+r.to);
}
function detail(p,compact) {
  return p.changes.map(function(r){
    var a=cls(p.team[r.i]), tag=[], note=[], bad=r.seal || r.lost.length;
    if (r.seal) {
      tag.push('기본 공격 게이지 '+r.saving+'% 절약');
      note.push('기술과 필살기를 쓸 수 없어요.');
    } else {
      if (r.open) tag.push('기술 봉인 해제');
      r.add.forEach(function(k){tag.push(DS.SKILLS[k].name+' 사용');});
      if (r.lost.length) note.push(r.lost.map(function(k){return DS.SKILLS[k].name;}).join(' · ')+' 사용 불가');
      else if (r.add.length && hints[r.add[0]]) note.push(hints[r.add[0]]);
      if (r.open && !r.add.length) note.push('기술과 필살기를 다시 쓸 수 있어요.');
    }
    var stat=delta(r);
    return '<span class="oft-art'+(bad?' oft-cost':'')+'">'+
      (compact?'':'<b>'+esc((p.count>1?a+' · ':'')+stat)+'</b>')+
      (tag.length?'<strong>'+esc(tag.join(' · '))+'</strong>':'')+esc(note.join(' '))+'</span>';
  }).join('');
}
function titleOf(p,i) {
  if(p.lost)return '짝 풀고 장착';
  if(p.changes.some(function(r){return r.seal;}))return '기본 공격 집중';
  if(p.changes.some(function(r){return r.open;}))return '기술 되찾기';
  if(p.tech)return p.changes.some(function(r){return r.add.length;})?'기술 장착':'기술 지키기';
  return i?'개별 장착':'자동 장착';
}
DS.outfitHtml = function (s) {
  var all = DS.outfitRoutes(s);
  if (!all.length) return '';
  return '<div class="oft">'+all.map(function (p,i) {
    var sub = p.linked ? '<span class="oft-link">'+esc(names(p))+' · 주는 피해 +15% · 받는 피해 −10%</span>' : '';
    if (!p.count) return '<div class="oft-stay">지금 장비로 짝 유지'+sub+'</div>';
    var title = titleOf(p,i);
    var tag = p.lost ? '짝 효과 해제' : p.linked ? '짝 효과' : p.moves.some(function (m) { return m.from != null; }) ? '물려주기' : '';
    if (i && !all[0].tech) tag = trade(s,all[0],p) || tag;
    if (i && all[0].tech && title==='개별 장착') title='능력치 우선';
    var compact=!tag && p.count===1 && p.changes.length===1;
    if (compact) tag=delta(p.changes[0]);
    return '<button type="button" class="upg oft-pick'+(i ? ' oft-alt' : '')+'" data-upg="'+(i+1)+'" data-kit="'+esc(p.token)+'"><span class="oft-head"><b>'+title+' · '+p.count+'명</b><em>'+esc(tag)+'</em></span>'+rows(p)+detail(p,compact)+sub+'</button>';
  }).join('')+'</div>';
};
function say(p) {
  var m = p.moves.filter(function (x) { return x.from != null; })[0], c, line;
  if (p.changes.length) {
    var r=p.changes[0];
    c=p.team[r.i];
    if (c.cls==='mar') line=r.seal?'악! 창이 입을 다물어도 저는 안 다뭅니다!':'악! 한 번 더 보여 드리겠습니다!';
    else if (r.seal) line='이놈 좀 봐. 재주를 부리려니까 딱딱 이를 가네.';
    else if (r.add.indexOf('harpoon')>=0) line='줄 끝 좀 잡아 줘. 지난번엔 내가 딸려 갔어.';
    else if (r.add.indexOf('summon')>=0) line='한 명 더 온대. 밥은 안 먹는대.';
    else if (r.add.indexOf('deathCloud')>=0) line='향이 어때? 아, 맡지는 말고!';
    else if (r.add.indexOf('whirl')>=0) line='다들 한 걸음만 뒤로. 두 걸음이면 더 좋고.';
    else if (r.add.indexOf('thunder')>=0) line='머리카락이 서면 내 옆에서 좀 떨어져.';
    else if (r.add.indexOf('cure')>=0) line='누구야? 아까부터 안 아픈 척하는 사람.';
    else if (r.add.indexOf('curse')>=0) line='처음엔 칭찬인 줄 알걸. 끝까지 들어 봐.';
    else if (r.add.indexOf('slow')>=0) line='도망가도 돼. 천천히.';
    else if (r.open) line='아, 조용해졌다. 자, 어디까지 했더라?';
  }
  if (!line && m) {
    c = p.team[m.from];
    line = c.cls === 'mar' ? (m.slot === 'a' ? '악! 지난번 구멍은 다 꿰맸습니다!' : '악! 손잡이는 제가 닦았습니다!') :
      m.slot === 'a' ? '안주머니에 비상금 있으면 내 거야.' :
      DS.gear(m.id).cat === 'bow' ? '네가 쏘니까 화살이 곧게 가네.' :
      c.cls === 'mag' ? '주문은 안 걸었어. 내 손때만 좀 탔지.' : '손잡이 끈은 네 손에 맞춰 다시 감아.';
  } else if (!line && p.linked) {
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
  var done = '<div class="upg done oft-done"><b>장비 교체 · '+p.count+'명</b>'+rows(p)+detail(p)+say(p)+'</div>';
  if (redraw) {
    // 짝을 지키기로 한 뒤 같은 자리에서 두 번 눌러도 짝이 풀리지 않게 결과를 남긴다.
    redraw();
    var dex = document.querySelector('.lootbag .dexlk');
    if (dex) {
      var next = dex.nextElementSibling;
      if (next && next.classList.contains('oft')) next.innerHTML = done;
      else dex.insertAdjacentHTML('afterend','<div class="oft">'+done+'</div>');
      box = dex.nextElementSibling;
    }
  } else box.innerHTML = done;
  // 아래쪽 제안을 눌렀을 때도 교체한 기술과 마지막 말까지 보이게 한다.
  if (p.changes.length && box && box.isConnected) box.scrollIntoView({block:'nearest'});
  return true;
};
})();
