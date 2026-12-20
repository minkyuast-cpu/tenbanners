// 하루 동안 같은 길을 다시 걸으며 다른 선택을 시험한다. 싸움은 부대의 사본이 하고, 본편에는 기록과 보상만 남긴다.
// 저장: save.exp5 = { d: 날짜(한국 시간 YYYYMMDD), f: 그날 최고 깃발 0~10, b: 얻은 깃발 문양 0~31 } (DS.expFix, save.js 의 fixSave 가 부른다)
// 보상: 그날 최고 기록을 넘긴 깃발마다 골드(되풀이해 벌 수 없다), 깃발 문양을 처음 얻을 때 모집권 한 장.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var F = DS.expFight, U = DS.ui, names = ['노을 나루', '솔바람 길', '달빛 고개', '별의 성문', '새벽 산성'];
var story = ['해가 지기 전에 강을 건너자. 저 불빛이 우리 배다.', '솔잎이 흔들린다. 바람이 아니다.', '달이 밝다. 발밑에 그림자가 하나 더 있다.', '문 너머에서 북이 세 번 울렸다. 우리도 세 번 답했다.', '저 성에 첫 햇살이 닿을 때, 우리 깃발도 거기 있을 거다.'];
var gifts = {heal:['야영','모두 체력 절반 회복 · 쓰러진 한 명도 일어남'], atk:['칼 갈기','공격과 마법 공격이 20% 오른다'], def:['갑옷 손질','방어와 마법 방어가 20% 오른다']};
var active;
DS.EXP5 = { gold: [30, 6], tk: 1 };      // 깃발 하나의 골드 = 30 + 6 × 부대 레벨 · 문양 하나에 모집권 한 장
DS.expFix = function (s) {
  if (!s || typeof s !== 'object') return s;
  var e = s.exp5; if (e == null) return s;
  if (typeof e !== 'object' || Array.isArray(e)) { delete s.exp5; return s; }
  var d = Math.round(+e.d || 0), f = Math.round(+e.f || 0), b = Math.round(+e.b || 0);
  s.exp5 = { d: d >= 20000101 && d <= 99991231 ? d : 0, f: Math.max(0, Math.min(10, f)), b: b >= 0 && b <= 31 ? b : 0 };
  return s;
};
function state5(s) { DS.expFix(s); return s.exp5 || (s.exp5 = { d: 0, f: 0, b: 0 }); }
DS.expFlagGold = function (s) { var K = DS.EXP5.gold; return Math.round(K[0] + K[1] * Math.max(1, DS.partyL(s))); };
// 싸움 하나가 끝난 뒤의 정산 (순수). 돌려주는 것: { gold, tk, fresh: 새 문양, rec: 오늘 최고를 넘겼다 }
DS.expSettle = function (s, seed, flags, medal) {
  var e = state5(s), out = { gold: 0, tk: 0, fresh: 0, rec: false };
  out.fresh = medal & ~e.b & 31;
  if (out.fresh) {
    e.b |= out.fresh;
    for (var i = 0; i < 5; i++) if (out.fresh & (1 << i)) out.tk += DS.EXP5.tk;
    s.tickets = (+s.tickets || 0) + out.tk;
  }
  // 시계를 뒤로 돌린 날에는 기록도 보상도 없다
  if (seed < e.d) return out;
  var prev = e.d === seed ? e.f : 0;
  flags = Math.max(0, Math.min(10, Math.round(+flags || 0)));
  if (flags > prev) {
    out.gold = (flags - prev) * DS.expFlagGold(s); out.rec = true;
    s.gold = (+s.gold || 0) + out.gold;
    e.d = seed; e.f = flags;
  }
  return out;
};
function day() {
  var d = new Date(Date.now() + 32400000);
  return d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate();
}
function best(seed) { var e = DS.G && DS.G.save && DS.G.save.exp5; return e && e.d === seed ? e.f : 0; }
function flag() { return '<svg width="18" height="19" viewBox="0 0 18 19" aria-hidden="true"><path d="M3 18V1" stroke="currentColor" stroke-width="1.6"/><path fill="currentColor" d="M4 2Q8 0 11 2T17 2L14 6L17 10Q14 12 11 10T4 10Z"/></svg>'; }
// 같은 고개도 다른 방법으로 넘어 볼 수 있게, 다섯 문양은 하루가 지나도 저장에 남긴다.
var cloth = [
  ['첫 빛','다섯 고개를 넘는다','#bf5542','M7 22L11 14L14 16L18 10L25 22ZM10 8H14V12H10Z'],
  ['한마음','한 명도 쓰러지지 않고 끝까지 간다','#197b73','M16 23L7 14L7 10L11 7L16 11L21 7L25 10L25 14Z'],
  ['먼 길','야영 없이 끝까지 간다','#5657a3','M20 6A9 9 0 1 0 25 18A9 9 0 0 1 20 6M21 7L22 10L25 11L22 12L21 15L20 12L17 11L20 10Z'],
  ['세 가지 수','야영과 칼 갈기, 갑옷 손질을 모두 쓰고 이긴다','#316896','M16 5L21 13L16 20L11 13ZM6 14L13 21L11 24L6 20ZM26 14L19 21L21 24L26 20Z'],
  ['열 깃발','험한 길로만 다섯 번 이긴다','#90354a','M6 9L12 14L16 5L20 14L26 9L23 20H9ZM10 22H22V24H10Z']
];
function owned() { var e = DS.G && DS.G.save && DS.G.save.exp5; return e ? e.b & 31 : 0; }
function badgeRow(mask, fresh, tk) {
  var h = '<div class="xe-badges">';
  cloth.forEach(function (c,i) {
    var on = mask & (1 << i);
    h += '<button data-xe="badge" data-index="' + i + '" aria-label="' + c[0] + (on ? ' 획득' : ' 잠김') + '" class="' + (on ? 'on' : '') + (fresh & (1 << i) ? ' fresh' : '') + '">' +
      '<svg viewBox="0 0 32 36" width="32" height="36" aria-hidden="true"><path fill="' + c[2] + '" stroke="#eaba78" d="M4 3H28V25L16 34L4 25Z"/><path fill="#ffe8ab" d="' + c[3] + '"/><path stroke="#f1c273" stroke-width="2" d="M1 3H31"/></svg>' + c[0] + '</button>';
  });
  return h + '</div><p class="xe-aim" aria-live="polite">' + (fresh ? '새 문양을 얻었다! ' + cloth.filter(function (c,i) { return fresh & (1 << i); }).map(function (c) { return c[0]; }).join(' · ') + ' · 모집권 +' + tk : '문양을 누르면 얻는 방법이 보인다. 처음 얻으면 모집권 한 장.') + '</p>';
}
function medals(run, safe) {
  if (run.round !== 5 || run.state !== 'done' || run.flags < 5) return 0;
  return 1 | (safe ? 2 : 0) | (run.boons.indexOf('heal') < 0 ? 4 : 0) |
    (Object.keys(gifts).every(function (id) { return run.boons.indexOf(id) >= 0; }) ? 8 : 0) | (run.flags === 10 ? 16 : 0);
}
var rows = DS.ltTownRows, click = DS.ltTownClick;
DS.ltTownRows = function (row) {
  var s = DS.G && DS.G.save, n = s ? best(day()) : 0;
  return rows.apply(this, arguments) + row('exp', 'it_flag', '다섯 고개', '하루 도전 · 골드와 모집권', n >= 10 ? '' : n ? '오늘 ' + n + '/10' : '오늘 도전');
};
DS.ltTownClick = function (k) {
  if (k !== 'exp') return click.apply(this, arguments);
  DS.expOpen(); return true;
};
DS.expOpen = function () {
  if (active && active.isConnected) return active;
  var why = DS.arenaCan(), g = DS.G;
  if (why) { U.toast('지금은 도전할 수 없다'); return null; }
  var run = F.create(g.save, day()), log = [], cleanup, record = false, paid = 0, paidTk = 0;
  if (!run) { U.toast('출전할 사람이 없다'); return null; }
  var mask = owned(), fresh = 0, safe = true;
  var ov = active = U.overlay('<div class="xe"></div>', 'xe-ov'), root = ov.querySelector('.xe');
  ov.onclose = function () { if (cleanup) cleanup(); active = null; };
  function header() {
    var s = String(run.seed);
    return '<header><button data-xe="exit" aria-label="닫기">‹</button><b>다섯 고개</b><span>' + s.slice(4,6) + '.' + s.slice(6) + ' · 하루 도전</span></header>';
  }
  function trail() {
    var h = '<div class="xe-art">' + DS.expArt(run.round, run.seed) + '<div><span>' + run.round + ' / 5</span><strong>' + names[run.round-1] + '</strong></div></div><div class="xe-path">';
    names.forEach(function (name,i) {
      var r = log[i];
      h += '<span class="' + (r ? (r.win ? 'won' : 'lost') : i+1 === run.round ? 'here' : '') + '">' + (r ? (r.win ? flag() + r.flags : '×') : i+1) + '</span>';
    });
    return h + '</div><div class="xe-score"><b>' + flag() + '깃발 ' + run.flags + ' / 10</b><span>오늘 최고 ' + best(run.seed) + '개</span></div>';
  }
  function party() {
    var alive = 0, h = '';
    run.party.forEach(function (u) {
      var hp = Math.ceil(u.hp / u.mhp * 100);
      if (hp) alive++;
      var face = DS.unitSprite(u);
      h += '<div><span class="xe-face">' + U.sprTag(U.esc(face[0]),U.esc(face[1] || ''),1.25) + '<em>' + U.esc(String(u.name)) + '</em></span><b>' + (hp ? hp + '%' : '쓰러짐') + '</b><i><i style="width:' + hp + '%;background:' + (hp <= 30 ? '#ff9178' : '#7bdcc3') + '"></i></i></div>';
    });
    return '<section><div class="xe-row"><b>우리 부대 · ' + alive + '/' + run.party.length + (run.reserve ? ' · 대기 ' + run.reserve + '명' : '') + '</b><span>' + run.boons.map(function (id) { return gifts[id][0]; }).join(' · ') + '</span></div><div class="xe-party">' + h + '</div></section>';
  }
  function road(hard) {
    var p = F.preview(run,hard);
    return '<button class="xe-road ' + (hard ? 'red' : '') + '" data-xe="' + (hard ? 'hard' : 'easy') + '"><b>' + (hard ? '험한 길' : '큰길') + '</b><span>' + U.esc(String(p.name)) + ' 무리 · ' + p.count + '마리</span><strong>' + flag() + '+' + p.flags + '</strong>' + U.sprTag(p.sprite,p.pal,1.8,true) + '</button>';
  }
  function giftIcon(k) {
    var d = k === 'heal' ? '<path fill="#e58144" d="M5 20L7 9L10 13L16 1L17 12L21 8L23 18Q23 27 14 27Q6 27 5 20"/><path fill="#ffdf85" d="M10 22L15 13L18 20L16 26H12Z"/>' : k === 'atk' ? '<path fill="#d4ebfc" d="M7 18L22 3L27 2L26 8L11 22Z"/><path fill="#70a0bf" d="M9 20L27 2L26 8L11 22Z"/><path stroke="#f5bf5a" stroke-width="3" d="M4 14L15 25M3 26L10 19"/>' : '<path fill="#6a96bc" stroke="#ffdc8b" stroke-width="2" d="M3 6L14 2L25 6L24 18L14 27L4 18Z"/><path fill="#29405d" d="M14 4L23 7L22 17L14 24Z"/><path fill="#ffe7a4" d="M14 7L18 13L14 19L10 13Z"/>';
    return '<svg viewBox="0 0 29 29" aria-hidden="true">' + d + '</svg>';
  }
  function render() {
    var h = header() + trail(), last = log[log.length-1];
    if (run.state === 'ready') {
      h += '<p class="xe-story">' + story[run.round-1] + '</p>' + party() + '<h3>어느 길로 갈까?</h3><div class="xe-roads">' + road(false) + road(true) + '</div><p>싸움은 자동이다. 90초 안에 이기면 남은 체력으로 다음 고개에 오른다. 험한 길은 적이 더 세다.</p><p>훈련이라 본편에서 죽거나 물건을 잃지 않는다. 오늘 최고 기록을 넘긴 깃발마다 ' + DS.expFlagGold(g.save) + '골드를 받는다. 한국 시간 밤 12시에 새 도전이 열린다.</p>';
    } else if (run.state === 'camp') {
      h += '<h3>고개를 넘었다! 깃발 +' + last.flags + (last.gold ? ' · ' + last.gold + '골드' : '') + '</h3>' + party() + '<h3>쉬어 가며 하나를 고르자</h3>';
      Object.keys(gifts).forEach(function (id) { h += '<button class="xe-gift" data-xe="' + id + '">' + giftIcon(id) + '<b>' + gifts[id][0] + '</b><span>' + gifts[id][1] + '</span></button>'; });
    } else {
      h += '<h3 class="xe-end">' + (last.win ? (run.flags === 10 ? '열 깃발의 주인' : '다섯 고개를 넘었다!') : '여기서 발을 돌렸다') + '</h3><p>' + (record ? '오늘 최고 기록을 세웠다! ' : '') + (paid ? '받은 골드 ' + paid + '. ' : '') + (last.win ? '해가 뜬다. 성 위에 우리 깃발이 올랐다.' : '다음에는 다른 길을 골라 보자.') + '</p>';
      log.forEach(function (r,i) {
        h += '<div class="xe-log"><b>' + names[i] + '</b><span>' + (r.hard ? '험한 길' : '큰길') + ' · ' + r.time + '초' + (run.boons[i] ? ' · ' + gifts[run.boons[i]][0] : '') + '</span><b>' + (r.win ? '+' + r.flags : '패배') + '</b></div>';
      });
      h += '<button class="xe-again" data-xe="again">다시 도전</button><button class="xe-back" data-xe="exit">돌아가기</button>';
    }
    if (run.state === 'ready' || run.state === 'done') h += badgeRow(mask, fresh, paidTk);
    root.innerHTML = h; U.hydrate(root); root.scrollTop = 0;
  }
  function start(hard) {
    root.innerHTML = header() + '<h3>' + names[run.round-1] + ' · ' + (hard ? '험한 길' : '큰길') + '</h3><div class="xe-view"></div>';
    root.scrollTop = 0;
    cleanup = DS.expView(root.querySelector('.xe-view'), run, hard, function (result,sim) {
      cleanup = null;
      if (!ov.isConnected) return;
      var row = {hard:hard, flags:sim.expFlags, win:result === 'win', time:Math.ceil(sim.t - 0.000001)};
      log.push(row);
      if (run.party.some(function (u) { return !u.hp; })) safe = false;
      // 날이 바뀐 뒤에 끝난 판은 기록과 골드가 없다. 문양은 언제든 남는다.
      var medal = result === 'win' && run.state === 'done' ? medals(run, safe) : 0, today = run.seed === day();
      var got = DS.expSettle(g.save, today ? run.seed : 0, today && result === 'win' ? run.flags : 0, medal);
      mask = owned(); fresh = got.fresh; paidTk = got.tk;
      if (got.rec) record = true;
      if (got.gold) { row.gold = got.gold; paid += got.gold; }
      if (got.gold || got.tk) { if (U.persist) U.persist(); }
      U.A(result === 'win' ? 'win' : 'cancel'); render();
    });
  }
  root.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-xe]'); if (!b || !root.contains(b)) return;
    var k = b.dataset.xe;
    U.A('tap');
    if (k === 'badge') {
      var i = +b.dataset.index;
      if (!cloth[i]) return;
      root.querySelector('.xe-aim').textContent = (mask & (1 << i) ? '획득 · ' : '') + cloth[i][1];
      return;
    }
    if (k === 'exit') {
      if (run.state === 'done' || run.state === 'ready' && !log.length || root.querySelector('.xe-check')) { ov.close(); return; }
      var pause = root.querySelector('[data-ev="pause"]'), resume = pause && root.querySelector('.ev-stop').hidden;
      if (resume) pause.click();
      var box = document.createElement('div'); box.className = 'xe-check';
      box.innerHTML = '<b>도전을 끝낼까?</b><button data-xe="stay">계속</button><button data-xe="exit">끝내기</button>';
      box.resume = resume; root.prepend(box); root.scrollTop = 0; return;
    }
    if (k === 'stay') { var again = b.parentNode.resume; b.parentNode.remove();
      if (again) root.querySelector('[data-ev="pause"]').click();
      return; }
    if (run.state === 'ready' && (k === 'easy' || k === 'hard')) { start(k === 'hard'); return; }
    if (run.state === 'camp' && F.boon(run,k)) render();
    if (run.state === 'done' && k === 'again') { run = F.create(g.save,day()); log = []; safe = true; fresh = 0; record = false; paid = 0; paidTk = 0; render(); }
  });
  render(); return ov;
};
})();
