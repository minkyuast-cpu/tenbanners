// 하루 동안 같은 길을 다시 걸으며 다른 선택을 시험한다. 본편과 분리해 기기에는 오늘의 최고 기록만 남긴다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var F = DS.expFight, U = DS.ui, names = ['노을 나루', '솔바람 길', '달빛 고개', '별의 성문', '새벽 산성'];
var story = ['해가 지기 전에 강을 건너자. 저 불빛이 우리 배다.', '솔잎이 흔들린다. 바람이 아니다.', '달이 밝다. 발밑에 그림자가 하나 더 있다.', '문 너머에서 북이 세 번 울렸다. 우리도 세 번 답했다.', '저 성에 첫 햇살이 닿을 때, 우리 깃발도 거기 있을 거다.'];
var gifts = {heal:['야영','모두 체력 절반 회복 · 쓰러진 한 명도 일어남'], atk:['칼 갈기','공격과 마법 공격이 20% 오른다'], def:['갑옷 손질','방어와 마법 방어가 20% 오른다']};
var key = 'tb.expedition.day', active;
function day() {
  var d = new Date(Date.now() + 32400000);
  return d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate();
}
function best(seed) {
  try {
    var rec = JSON.parse(localStorage.getItem(key));
    if (rec && rec.day === seed && Number.isInteger(rec.flags) && rec.flags >= 0 && rec.flags <= 10) return rec.flags;
  } catch (e) {}
  return 0;
}
function flag() { return '<svg width="18" height="19" viewBox="0 0 18 19" aria-hidden="true"><path d="M3 18V1" stroke="currentColor" stroke-width="1.6"/><path fill="currentColor" d="M4 2Q8 0 11 2T17 2L14 6L17 10Q14 12 11 10T4 10Z"/></svg>'; }
// 같은 고개도 다른 방법으로 넘어 볼 수 있게, 다섯 깃발은 하루가 지나도 기기에 남긴다.
var cloth = [
  ['첫 빛','다섯 고개를 넘는다','#bf5542','M7 22L11 14L14 16L18 10L25 22ZM10 8H14V12H10Z'],
  ['한마음','한 명도 쓰러지지 않고 끝까지 간다','#197b73','M16 23L7 14L7 10L11 7L16 11L21 7L25 10L25 14Z'],
  ['먼 길','야영 없이 끝까지 간다','#5657a3','M20 6A9 9 0 1 0 25 18A9 9 0 0 1 20 6M21 7L22 10L25 11L22 12L21 15L20 12L17 11L20 10Z'],
  ['세 가지 수','야영과 칼 갈기, 갑옷 손질을 모두 쓰고 이긴다','#316896','M16 5L21 13L16 20L11 13ZM6 14L13 21L11 24L6 20ZM26 14L19 21L21 24L26 20Z'],
  ['열 깃발','험한 길로만 다섯 번 이긴다','#90354a','M6 9L12 14L16 5L20 14L26 9L23 20H9ZM10 22H22V24H10Z']
];
var badgeKey = 'tb.expedition.flags';
function owned() {
  try { var n = JSON.parse(localStorage.getItem(badgeKey)); if (Number.isInteger(n) && n >= 0 && n <= 31) return n; } catch (e) {}
  return 0;
}
function badgeRow(mask, fresh) {
  var h = '<div class="xe-badges">';
  cloth.forEach(function (c,i) {
    var on = mask & (1 << i);
    h += '<button data-xe="badge" data-index="' + i + '" aria-label="' + c[0] + (on ? ' 획득' : ' 잠김') + '" class="' + (on ? 'on' : '') + (fresh & (1 << i) ? ' fresh' : '') + '">' +
      '<svg viewBox="0 0 32 36" width="32" height="36" aria-hidden="true"><path fill="' + c[2] + '" stroke="#eaba78" d="M4 3H28V25L16 34L4 25Z"/><path fill="#ffe8ab" d="' + c[3] + '"/><path stroke="#f1c273" stroke-width="2" d="M1 3H31"/></svg>' + c[0] + '</button>';
  });
  return h + '</div><p class="xe-aim" aria-live="polite">' + (fresh ? '새 깃발을 얻었다! ' + cloth.filter(function (c,i) { return fresh & (1 << i); }).map(function (c) { return c[0]; }).join(' · ') : '깃발을 누르면 얻는 방법이 보인다.') + '</p>';
}
function medals(run, safe) {
  if (run.round !== 5 || run.state !== 'done' || run.flags < 5) return 0;
  return 1 | (safe ? 2 : 0) | (run.boons.indexOf('heal') < 0 ? 4 : 0) |
    (Object.keys(gifts).every(function (id) { return run.boons.indexOf(id) >= 0; }) ? 8 : 0) | (run.flags === 10 ? 16 : 0);
}
var rows = DS.ltTownRows, click = DS.ltTownClick;
DS.ltTownRows = function (row) {
  return rows.apply(this, arguments) + row('exp', 'it_flag', '다섯 고개', '하루 도전 · 부대');
};
DS.ltTownClick = function (k) {
  if (k !== 'exp') return click.apply(this, arguments);
  DS.expOpen(); return true;
};
DS.expOpen = function () {
  if (active && active.isConnected) return active;
  var why = DS.arenaCan(), g = DS.G;
  if (why) { U.toast('지금은 도전할 수 없다'); return null; }
  var run = F.create(g.save, day()), log = [], cleanup, record = false;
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
      h += '<p class="xe-story">' + story[run.round-1] + '</p>' + party() + '<h3>어느 길로 갈까?</h3><div class="xe-roads">' + road(false) + road(true) + '</div><p>싸움은 자동이다. 90초 안에 이기면 남은 체력으로 다음 고개에 오른다. 험한 길은 적이 더 세다.</p><p>훈련이라 본편에서 죽거나 물건을 잃지 않는다. 기록과 깃발은 이 기기에만 남는다. 한국 시간 밤 12시에 새 도전이 열린다.</p>';
    } else if (run.state === 'camp') {
      h += '<h3>고개를 넘었다! 깃발 +' + last.flags + '</h3>' + party() + '<h3>쉬어 가며 하나를 고르자</h3>';
      Object.keys(gifts).forEach(function (id) { h += '<button class="xe-gift" data-xe="' + id + '">' + giftIcon(id) + '<b>' + gifts[id][0] + '</b><span>' + gifts[id][1] + '</span></button>'; });
    } else {
      h += '<h3 class="xe-end">' + (last.win ? (run.flags === 10 ? '열 깃발의 주인' : '다섯 고개를 넘었다!') : '여기서 발을 돌렸다') + '</h3><p>' + (record ? '오늘 최고 기록을 세웠다! ' : '') + (last.win ? '해가 뜬다. 성 위에 우리 깃발이 올랐다.' : '다음에는 다른 길을 골라 보자.') + '</p>';
      log.forEach(function (r,i) {
        h += '<div class="xe-log"><b>' + names[i] + '</b><span>' + (r.hard ? '험한 길' : '큰길') + ' · ' + r.time + '초' + (run.boons[i] ? ' · ' + gifts[run.boons[i]][0] : '') + '</span><b>' + (r.win ? '+' + r.flags : '패배') + '</b></div>';
      });
      h += '<button class="xe-again" data-xe="again">다시 도전</button><button class="xe-back" data-xe="exit">돌아가기</button>';
    }
    if (run.state === 'ready' || run.state === 'done') h += badgeRow(mask, fresh);
    root.innerHTML = h; U.hydrate(root); root.scrollTop = 0;
  }
  function start(hard) {
    root.innerHTML = header() + '<h3>' + names[run.round-1] + ' · ' + (hard ? '험한 길' : '큰길') + '</h3><div class="xe-view"></div>';
    root.scrollTop = 0;
    cleanup = DS.expView(root.querySelector('.xe-view'), run, hard, function (result,sim) {
      cleanup = null;
      if (!ov.isConnected) return;
      log.push({hard:hard, flags:sim.expFlags, win:result === 'win', time:Math.ceil(sim.t - 0.000001)});
      if (run.party.some(function (u) { return !u.hp; })) safe = false;
      if (result === 'win' && run.state === 'done') {
        mask |= owned();
        fresh = medals(run, safe) & ~mask;
        mask |= fresh;
        try { localStorage.setItem(badgeKey, JSON.stringify(mask)); } catch (e) {}
      }
      if (run.seed === day() && run.flags > best(run.seed)) {
        try { localStorage.setItem(key, JSON.stringify({day:run.seed, flags:run.flags})); record = true; } catch (e) {}
      }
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
    if (run.state === 'done' && k === 'again') { run = F.create(g.save,day()); log = []; safe = true; fresh = 0; record = false; render(); }
  });
  render(); return ov;
};
})();
