// 본편과 이번 장의 기록은 따로 둔다. 한 장에서는 처음 고른 길로만 걷는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function clock(s, sc) {
  if (!s || !sc || sc.pit || sc.stand || !DS.scn(sc.id)) return null;
  if (sc.gen) return s.eg && sc.gen === s.eg.gen && s.eg.c[sc.id] ? s.eg : null;
  return !sc.r2 && !DS.egActive(s) && s.cleared[sc.id] ? s : null;
}
function best(book, id) {
  var t = book.bestTenths && book.bestTenths[id];
  return typeof t === 'number' && t > 0 && t <= 864000 && Math.floor(t) === t ? t : 0;
}
DS.journeyClean = function (book, cleared) {
  var raw = book.bestTenths, clean = {};
  if (cleared && raw && typeof raw === 'object' && !Array.isArray(raw)) {
    DS.SCENARIOS.forEach(function (sc) { var t = best(book, sc.id); if (t && cleared[sc.id]) clean[sc.id] = t; });
  }
  if (Object.keys(clean).length) book.bestTenths = clean; else delete book.bestTenths;
};
DS.journeyFix = function (s) { DS.journeyClean(s, s.cleared); };
DS.journeyWin = function (s, sc, sim, out) {
  var book = clock(s, sc);
  if (!book || !sim || sim.mode !== 'scn' || sim.result !== 'win' || !(sim.t > 0) || sim.t > 86400) return;
  // 마지막 판은 결과 창 전에 이미 장이 닫혀 있다. 이번 승리의 장 번호로 확인한다.
  if (sc.gen && (!out.eg || out.eg.g !== sc.gen || !!sc.r2 !== !!out.r2)) return;
  var t = Math.max(1, Math.round(sim.t * 10)), old = best(book, sc.id);
  if (!old || t < old) (book.bestTenths || (book.bestTenths = {}))[sc.id] = t;
  out.race = { time: t, prev: old };
};
function stamp(t) { return (t >= 600 ? Math.floor(t / 600) + '분 ' : '') + ((t % 600) / 10).toFixed(1) + '초'; }
DS.journeyTime = function (s, sc) {
  var book = clock(s, sc), t = book && best(book, sc.id);
  return t ? stamp(t) : '';
};
DS.journeyMark = function (r) {
  if (!r) return '';
  var won = !r.prev || r.time < r.prev;
  var compare = !r.prev ? '' : won ? stamp(r.prev - r.time) + ' 단축' : r.time === r.prev ? '최고 기록과 같음' : '최고 ' + stamp(r.prev);
  return '<span class="pace-label">' + (!r.prev ? '첫 기록' : won ? '새 기록' : '걸린 시간') + '</span><b class="pace-value">' +
    stamp(r.time) + (compare ? ' <small>' + compare + '</small>' : '') + '</b>';
};
DS.journeyGoal = function (s) { return DS.pinScn(s) || DS.nextScn(s); };
function hasStories(s) { return DS.SCENARIOS.some(function (sc) { return !!s.cleared[sc.id]; }); }
DS.journeyAvailable = function (s) { return DS.egActive(s) ? !DS.egPassOn(s) && !DS.r2Offer(s) : hasStories(s); };
// 한 번에 한 판만 권하되, 후보는 다 볼 수 있다. 아직 못 끝낸 판은 재도전 목록에 들이지 않는다.
function replayList(s) {
  var gen = DS.egActive(s), cleared = gen ? s.eg.c : s.cleared;
  return DS.SCENARIOS.filter(function (sc) { return cleared[sc.id]; }).map(function (sc) {
    if (gen) sc = DS.egScn(sc.id, s.eg.gen, s);
    var stars = DS.starsOf(s, sc.id), mission = !DS.msnDone(s, sc.id);
    return { sc: sc, stars: stars, mission: mission, missing: (stars < 3 ? 1 : 0) + (mission ? 1 : 0) };
  }).sort(function (a, b) { return b.missing - a.missing || b.sc.id - a.sc.id; });
}
// 이번 장에서 이긴 서로 다른 판의 수
function progress(s) {
  if (!s.eg || s.eg.gen < 2 || !DS.egOn(s) || DS.egPassOn(s)) return 0;
  var n = DS.SCENARIOS.filter(function (sc) { return s.eg.c[sc.id]; }).length;
  // 끝낸 옛 장(30판이던 때)은 서른두 판으로 친다. 새 장과 진행 중인 장은 실제 승리 수로만
  return !s.eg.on && s.openedAt30 && n === 30 && s.eg.c[32] ? 32 : n;
}
if (!DS.ui || typeof document === 'undefined') return;
var U = DS.ui, G = DS.G, esc = U.esc, lv = DS.lvText;
function portrait(sc) {
  var b = sc.boss && DS.BOSSES[sc.boss];
  return '<i class="jr-face" aria-hidden="true">' + (b ? U.sprTag(b.sprite, b.pal, 2) : U.svg('shield', 25)) + '</i>';
}
function stage(s, sc, label, details) {
  var tag = DS.recTag(s, sc);
  return '<button class="jr-stage" data-jsc="' + sc.id + '">' + portrait(sc) +
    '<span><small>' + esc(label) + '</small><b>' + sc.id + '. ' + esc(sc.name) + '</b>' + details + '</span>' +
    '<strong><em class="' + tag.k + '">' + esc(tag.tag || '권장 충족') + '</em>입구로 ›</strong></button>';
}
function grow(s, sc) {
  if (!sc || !s.crest || DS.partyTier(s) >= 8 || !sc.tier) return '';
  var p = DS.fuseProg(s), rows = p.ready.concat(p.low).slice(0, p.of);
  return '<section class="jr-grow"><h4>합일 준비 <b>' + p.n + ' / ' + p.of + '</b></h4>' +
    '<p>' + (p.ok ? '성당에서 한 명을 남기고 두 가문을 잠재울 수 있어요.' : !p.can ? '서로 다른 병과의 가주 셋이 필요해요.' : '7단 Lv10까지 키울 가주 셋을 골라 보세요. 쉬는 가주도 경험치를 받아요.') + '</p>' +
    '<div>' + rows.map(function (c) {
      var ch = c.ch, name = c.role === 'hero' ? DS.charName(ch) : c.who.ttl || c.who.n;
      return '<span>' + U.charSpr(ch, 2) + '<b>' + esc(DS.CLASSES[ch.cls].name) + '</b><small>' + esc(name || '가주') + '</small>' +
        '<small>' + (c.L >= DS.FUSE_MIN ? '준비 끝' : lv(c.L)) + '</small><i><u style="width:' + Math.round(100 * c.L / DS.FUSE_MIN) + '%"></u></i></span>';
    }).join('') + '</div><button data-jwork="party">부대 편성</button><button data-jwork="church">성당에서 보기</button></section>';
}
function hunts(s) {
  var list = DS.bountyList(s).filter(function (b) { return !b.done; });
  if (!list.length) return '';
  return '<section class="jr-hunts"><h4>현상 수배 <b>' + list.length + '건</b></h4>' + list.map(function (b) {
    var z = DS.ZONES[b.zone], risk = z && z.L && DS.partyL(s) < z.L[0];
    return '<button class="jr-stage" data-jhunt="' + esc(b.id) + '"><span><small>' + (risk ? '위험 · ' : '') + esc(b.zoneName) +
      ' · ' + b.have + '/' + b.need + '</small><b>' + esc(b.title) + '</b><small>' + esc(b.reward) + '</small></span><strong>' +
      (G.hunt && G.hunt.id === b.id ? '안내 중' : '길 안내 ›') + '</strong></button>';
  }).join('') + '</section>';
}
function replay(s, candidates, index) {
  var c = candidates[index], sc = c.sc, t = DS.journeyTime(s, sc);
  var info = '<small>' + (c.stars === 3 ? '별 셋 달성' : '별 ' + c.stars + '/3 · 아무도 잃지 않고 승리') + '</small>';
  info += '<small>' + (c.mission ? '훈수 · ' + esc(DS.msnRwText(DS.msnReward(s, sc))) : '훈수 완료') + '</small>';
  if (t) info += '<small class="jr-time">' + (sc.gen ? '이번 대 최고 ' : '내 최고 ') + t + '</small>';
  return '<h4>다시 도전 <b>' + (index + 1) + ' / ' + candidates.length + '</b></h4>' +
    stage(s, sc, c.missing ? '남은 목표' : t ? '기록 단축' : '첫 기록 세우기', info) +
    (candidates.length > 1 ? '<div class="jr-flip"><button data-jflip="-1">‹ 이전 판</button><button data-jflip="1">다른 판 ›</button></div>' : '');
}
function pathNote(sc) {
  var t = sc.r2 ? DS.r2Twist(sc.r2.tw) : null, b = sc.boss && DS.BOSSES[sc.boss];
  return '<small>' + (t ? esc(t.n) : b ? esc(b.name) : '방어전') + ' · 권장 ' + lv(DS.recLOf(sc)) + '</small>';
}
function pathAhead(s, goal) {
  var r = goal.r2, tw = r && DS.r2Twist(r.tw), g = s.eg.gen;
  var more = DS.r2Sort(s, DS.SCENARIOS.filter(function (sc) { return sc.id !== goal.id && !s.eg.c[sc.id]; })).slice(0, 2);
  var note = '';
  if (tw) {
    note = esc(tw.d) + '.';
    if (r.tw === 'twin') note += ' 목표는 ' + esc(DS.BOSSES[goal.boss].name) + '.';
    if (r.rear) note += ' ' + DS.R2.rearT + '초 뒤에 뒤쪽을 살펴요.';
    if (r.tw === 'hero') note += ' ' + DS.R2.heroT + '초에는 영웅이 와요.';
  } else if (DS.partyL(s) < DS.recLOf(goal)) {
    note = '권장보다 낮아요. 출전할 세 명과 장비를 먼저 살펴보세요.';
  }
  var last = s.eg.roll && s.eg.roll[s.eg.roll.length - 1];
  var banner = '<div class="jr-road"><b>' + (r ? '두 번째 길' : '아는 길') + '</b><span>' +
    (last && last.g === g && last.y > 0 && last.y <= 60 ? esc(DS.standYW(+last.y)) + '의 평화 뒤 · ' : '') + '우리 ' + lv(DS.partyL(s)) + '</span></div>';
  var sky = DS.egDawnGoal(s);
  return banner + stage(s, goal, (s.pin ? '고른 목표' : '다음 판') + ' · ' + DS.ZONES[goal.zone].name, pathNote(goal)) +
    (note ? '<p class="jr-tip">' + note + '</p>' : '') + grow(s, goal) +
    '<p class="jr-tip"><b>' + esc(sky.title) + '</b><br>' + esc(sky.text) + '</p>' +
    (more.length ? '<section><h4>이어지는 길</h4>' + more.map(function (sc) {
      var x = DS.egScn(sc.id, g, s);
      return stage(s, x, DS.ZONES[x.zone].name, pathNote(x));
    }).join('') + '</section>' : '');
}
DS.journeyLink = function (s) {
  if (!hasStories(s)) return '';
  var book = '<button class="jr-open" data-storybook>이야기 다시 보기 ›</button>';
  if (!DS.journeyAvailable(s)) return book;
  return '<div class="jr-links"><button class="jr-open" data-journey>' + U.svg('star', 17) + '<b>' + (DS.egActive(s) ? s.eg.gen + '대 길잡이' : '도전 찾기') + '</b></button>' + book + '</div>';
};
// 이번 대의 짧은 맺음만 곧장 다시 본다. 본편의 긴 다시 보기는 그대로 둔다.
function nightPage(s,id) {
  if (!s.eg || !s.eg.c || !DS.egOn(s)) return null;
  if (!s.eg.c[id] && !(id===29 && s.seen && s.seen['gen'+s.eg.gen+'_29'])) return null;
  return DS.nightClass(s,id);
}
function nightShelf(s) {
  var buttons = [3,13,24,29].map(function(id){
    var scene=nightPage(s,id);
    return scene ? '<button data-night="'+id+'"><small>'+id+'화</small> '+esc(scene.title)+' ›</button>' : '';
  }).join('');
  return buttons ? '<section class="jr-meals nc-pages"><h4>다시 만난 갈림길 <b>'+s.eg.gen+'대째</b></h4><div class="jr-pages">'+buttons+'</div></section>' : '';
}
// 이미 지나간 장면만 읽는다. 같은 이야기라도 가주와 선택은 지금 저장을 따른다.
// 전투, 보상, 선택 처리와 엔딩 기록은 거치지 않는다.
DS.storybook = function () {
  var s = G.save, done = DS.SCENARIOS.filter(function (sc) { return !!s.cleared[sc.id]; });
  if (!done.length) return;
  var recap = DS.storySoFar(s);
  var n = progress(s), rows = n ? nightShelf(s) + '<h4>본편</h4>' : '', tabs = '', acts = DS.ACTS;
  var dawn = DS.egDawn(s);
  if (dawn) rows = '<button class="jr-end" data-dawn>' + dawn.g + '대째의 아침 · ' + esc(dawn.title) + ' ›</button>' + rows;
  rows += '<button class="jr-end dr-run" data-run-drama>첫 장면부터 이어 보기 ▷</button>';
  for (var i = 0; i < acts.length; i++) {
    var start = acts[i].a, end = acts[i].z;
    var part = done.filter(function (sc) { return sc.id >= start && sc.id <= end; });
    if (!part.length) continue;
    tabs += '<button data-act="' + i + '">' + (i + 1) + '막</button>';
    rows += '<h4 data-part="' + i + '">' + (i + 1) + '막 ' + esc(acts[i].n) + ' <b>' + start + ' ~ ' + end + '화</b></h4><div class="act-q"><b>' + esc(acts[i].q) + '</b>' + (s.cleared[end] ? ' ' + esc(DS.founderText ? DS.founderText(acts[i].r, s) : acts[i].r) : '') + '</div>';
    rows += part.map(function (sc) {
      var pick = DS.chPick(s, sc.id), choice = pick && DS.CHOICE_TXT[sc.id][pick];
      return '<div class="jr-chapter">' + portrait(sc) + '<div><b>' + sc.id + '. ' + esc(sc.name) + '</b>' +
        '<small>' + esc(DS.DRAMA_TITLES[sc.id-1]) + '</small>' + (choice ? '<small>내 선택 · ' + esc(choice.tag) + '</small>' : '') + '</div>' +
        '<button data-read="' + sc.id + '" aria-label="' + sc.id + '번 전투 전">전투 전</button>' +
        '<button data-recall="' + sc.id + '" aria-label="' + sc.id + '번 전투 후">전투 후</button>' +
        '<div class="trail-found">' + esc(DS.storyTrail(s,sc.id).found) + '</div></div>';
    }).join('');
  }
  if (s.cleared[DS.SCENARIOS.length]) rows += '<button class="jr-end" data-endstory>엔딩 다시 보기 ›</button>';
  var o = U.overlay('<header class="sh"><h3>이야기 다시 보기</h3><b>' + done.length + ' / ' + DS.SCENARIOS.length + '편</b></header>' +
    '<div class="jr-acts">' + tabs + '</div><div class="sb">' +
    (recap ? '<section class="trail-now"><b>' + (n ? '이번 선택으로 읽는 본편' : '지금까지의 이야기') + '</b>' + esc(recap) + '</section>' : '<p>지금의 동료와 이번 선택으로 읽어요.</p>') + rows +
    '</div>' +
    '<div class="sfoot"><button class="btn" data-close>돌아가기</button></div>', 'journey jr-book');
  o.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || !o.isConnected || s !== G.save) return;
    var d = b.dataset;
    if (b.hasAttribute('data-dawn') && dawn) {
      U.A('tap');
      U.story(dawn.lines, null, dawn.title, { shot: { id: 33, gen: dawn.g, dawn: dawn } });
      return;
    }
    if (d.night) {
      var page=nightPage(s,+d.night);
      if (page) {
        U.A('tap');
        U.story(page.lines, null, DS.scn(+d.night).name, {shot:{id:+d.night,after:+d.night!==29},
          night:page.pick ? DS.nightShot(s,+d.night,page.pick) : null});
      }
      return;
    }
    if (d.runDrama != null) { U.A('tap'); DS.runDrama(s, o); return; }
    if (d.act != null) {
      U.A('tap'); o.querySelector('[data-part="' + d.act + '"]').scrollIntoView({ block: 'start' }); return;
    }
    if (d.endstory != null && s.cleared[DS.SCENARIOS.length]) { U.A('tap'); U.story(DS.LORE.ending, null, '엔딩'); return; }
    var id = +(d.read || d.recall), sc = id && DS.scn(id);
    if (!sc || !s.cleared[id]) return;
    var lines = d.read ? sc.intro : sc.outro, pick = DS.chPick(s, id);
    if (d.recall && pick) lines = lines.concat(DS.CHOICE_TXT[id][pick].after);
    U.A('tap'); U.story(lines, null, sc.name);
  });
};
DS.journeyOpen = function (choose) {
  var s = G.save;
  if (!DS.journeyAvailable(s)) return;
  var candidates = replayList(s), index = 0, goal = DS.journeyGoal(s);
  var gen = DS.egActive(s), extra = gen ? '' : grow(s, goal), wanted = hunts(s);
  if (gen && !goal) return;
  var title = gen ? s.eg.gen + '대 길잡이' : '도전 찾기';
  var count = gen ? progress(s) + ' / ' + DS.SCENARIOS.length + '판' : '모은 별 ' + DS.starsTotal(s) + ' / ' + DS.starsMax();
  var top = gen ? pathAhead(s, goal) : goal ? stage(s, goal, s.pin ? '고른 목표' : '다음 시나리오',
    '<small>우리 ' + lv(DS.partyL(s)) + ' · 권장 ' + lv(DS.recLOf(goal)) + '</small>') : '';
  var o = U.overlay('<header class="sh"><h3>' + title + '</h3><b>' + count + '</b></header><div class="sb">' + top +
    extra + (extra ? wanted : '') + (candidates.length ? '<section class="jr-retry" aria-live="polite">' + replay(s, candidates, 0) + '</section>' : '') +
    (extra ? '' : wanted) + '</div><div class="sfoot"><button class="btn" data-close>돌아가기</button></div>', 'journey');
  o.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || !o.isConnected || s !== G.save) return;
    var d = b.dataset;
    if (d.library != null) { U.A('tap'); DS.storybook(); return; }
    if (d.jflip) {
      index = (index + (+d.jflip) + candidates.length) % candidates.length;
      var r = o.querySelector('.jr-retry'); r.innerHTML = replay(s, candidates, index); U.hydrate(r); U.A('tap');
      r.querySelector('[data-jflip="' + d.jflip + '"]').focus({ preventScroll: true });
      r.scrollIntoView({ block: 'nearest' }); return;
    }
    if (!d.jsc && !d.jhunt && !d.jwork) return;
    o.close(); choose({ id: +d.jsc || 0, hunt: d.jhunt, work: d.jwork });
  });
  return o;
};
//  결과 창은 맺음 이야기, 후계 의식, 장례가 모두 끝나야 들판으로 돌아온다.
//  이동은 그 뒤에만 한다. 다른 창을 닫거나 이동 제한을 건너뛰지 않는다.
DS.journeyRun = function (s, action, parent) {
  if (!action || G.save !== s || parent && !parent.isConnected) return;
  var sc = action.id && DS.scn(action.id), hunt = action.hunt && DS.bountyList(s).filter(function (b) { return String(b.id) === action.hunt; })[0];
  if (!sc && !hunt && !action.work) { U.toast('이 수배는 끝났어요.'); return; }
  var why = action.work ? (DS.townBusy() ? DS.townWorkWhy() : '') : DS.warpWhy(sc ? sc.zone : hunt.zone);
  if (why) { U.A('cancel'); U.toast(why); return; }
  if (parent) parent.close();
  if (sc) DS.journeyGate(sc.id);
  else if (hunt) DS.huntGo(hunt);
  else if (action.work === 'church') DS.townVisit('church');
  else if (action.work === 'party') DS.openMenu('party');
};
DS.journeyAfter = function (s, action) {
  if (G.save !== s || G.scn || G.ending) return;
  if (G.hold || document.querySelector('.ov:not(.ghost)')) { U.toast('소식을 확인한 뒤 지도에서 도전을 고르세요.'); return; }
  DS.journeyRun(s, action);
};
})();
