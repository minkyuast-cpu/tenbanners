// 마을과 부대의 길찾기. 저장에는 쓰지 않고 지금 열려 있는 메뉴로 바로 이어 준다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var U = DS.ui; if (!U || typeof document === 'undefined') return;
var esc = U.esc, glass = '<svg class="findglass" aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="10" r="6.5"/><path d="M15 15L21 21"/></svg>';
function icon(k) { return '<i aria-hidden="true">' + U.svg(k,22) + '</i>'; }
function compact(t) { return t.toLowerCase().replace(/\s+/g, ''); }
function terms(t) {
  t = compact(t);
  return t + '|' + t.replace(/[가-힣]/g, function (c) { return 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor((c.charCodeAt(0)-44032)/588)]; });
}
// 도감 세 곳의 공통 찾기. 보이는 글과 이미 알아낸 약점만 찾는다. 숨은 이름을 검색으로 맞힐 수 없게 한다.
DS.dexBrowse = function (o, kind, rows, detail) {
  var trio = kind === 'trio', mon = kind === 'mon', selected, panel;
  var kinds = { boss: '시나리오 보스', scn: '시나리오 보상', zone: '들판의 적', field: '들판 보스', pit: '갱도' };
  var labels = {}, index = {}, states = { seen: mon ? '만난 몬스터' : trio ? '함께 출전' : '찾은 장비', new: mon ? '못 만난 몬스터' : trio ? '아직 안 나감' : '못 찾은 장비' };
  if (mon) states.weak = '약점 확인';
  else if (!trio) { states.held = '가진 장비'; states.had = '지금은 없음'; }
  if (mon) Object.keys(DS.ZONES).forEach(function (k) { if (DS.ZONES[k].mobs) labels[k] = DS.ZONES[k].name; });
  rows.forEach(function (x) {
    if (trio) x.split('+').forEach(function (c) { labels[c] = DS.trioClsName(c); });
    else if (mon) labels[x.zone || '_'] = x.zone ? DS.ZONES[x.zone].name : '그 밖의 곳';
    else labels[x.kind] = kinds[x.kind];
    index[trio ? x : mon ? x.type : x.id] = x;
  });
  function select(label, choices) {
    return '<select aria-label="' + label + '"><option value="">' + label + '</option>' + Object.keys(choices).map(function (k) {
      return '<option value="' + esc(k) + '">' + esc(choices[k]) + '</option>';
    }).join('') + '</select>';
  }
  var hint = trio ? '병과나 삼합 이름' : mon ? '몬스터, 지역, 약점' : '장비 이름이나 얻는 곳';
  o.querySelector('.dexhd').insertAdjacentHTML('afterend', '<div class="dxfilter"><div class="findline"><label>' + glass +
    '<input type="search" maxlength="40" autocomplete="off" enterkeyhint="search" aria-label="' + hint + '" placeholder="' + hint + '"></label><button data-clear>지우기</button></div><div class="dxcho">' +
    select(trio ? '첫 병과' : mon ? '모든 지역' : '얻는 곳', labels) + (trio ? select('둘째 병과', labels) : '') + select('모든 상태', states) + '</div><p class="findcount" role="status"></p></div>');
  var bar = o.querySelector('.dxfilter'), input = bar.querySelector('input'), choices = bar.querySelectorAll('select'), status = choices[choices.length - 1];
  var cards = [].map.call(o.querySelectorAll('[data-mdx],[data-dex],[data-combo]'), function (b) {
    var x = index[b.dataset.mdx || b.dataset.dex || b.dataset.combo], seen = trio ? DS.trioSeen(DS.G.save, x) : mon ? x.n : x.found;
    var loc = trio ? x.split('+') : [mon ? x.zone || '_' : x.kind], words = b.textContent;
    if (mon && x.places.length) loc = x.places;
    if (!trio) words += ' ' + loc.map(function (k) { return labels[k]; }).join(' ');
    if (mon && seen && x.weak) words += ' ' + x.weak;
    b.setAttribute('aria-expanded','false');
    return { b: b, home: b.parentNode, row: trio ? b.parentNode : b, x: x, seen: seen, loc: loc, words: terms(words) };
  });
  // 평소 첫 지역에 한 번만 놓는 몬스터도, 지역을 고르면 그곳에 나오는 종류를 모두 모아 준다.
  var zoneGrid;
  if (mon) {
    zoneGrid = document.createElement('div'); zoneGrid.className = 'dexg dxzone'; zoneGrid.hidden = true;
    o.appendChild(zoneGrid);
  }
  function clear() {
    if (panel) panel.remove();
    if (selected) { selected.b.setAttribute('aria-expanded','false'); selected.b.classList.remove('cur'); }
    selected = panel = null;
  }
  function filter() {
    clear();
    var q = input.value.toLowerCase().trim().split(/\s+/), state = status.value, n = 0;
    if (trio) {
      if (choices[0].value === choices[1].value) choices[1].value = '';
      [].forEach.call(choices[1].options, function (c) { c.disabled = !!c.value && c.value === choices[0].value; });
    }
    cards.forEach(function (c) {
      c.row.hidden = !q.every(function (w) { return c.words.indexOf(w) >= 0; }) ||
        (!!choices[0].value && c.loc.indexOf(choices[0].value) < 0) || (trio && !!choices[1].value && c.loc.indexOf(choices[1].value) < 0) ||
        (state === 'seen' && !c.seen) || (state === 'new' && !!c.seen) || (state === 'weak' && !c.x.weak) ||
        (state === 'held' && c.seen !== 2) || (state === 'had' && c.seen !== 1);
      if (!c.row.hidden) n++;
    });
    if (mon) {
      var region = choices[0].value;
      if (region || !zoneGrid.hidden) cards.forEach(function (c) { (region ? zoneGrid : c.home).appendChild(c.b); });
      zoneGrid.hidden = !region;
    }
    if (mon) o.querySelectorAll('.dexg:not(.dxzone)').forEach(function (grid) {
      var h = grid.previousElementSibling;
      grid.hidden = !grid.querySelector('.dexc:not([hidden])');
      if (h.matches('.dexmore')) { h.hidden = grid.hidden; h = h.previousElementSibling; }
      h.hidden = grid.hidden;
    });
    bar.querySelector('.findcount').textContent = !n ? '맞는 항목이 없어요. 조건을 바꿔 보세요.' : n === cards.length ? '' : n + '개 표시 · 전체 ' + cards.length + '개';
    var sb = o.closest('.sb'); if (sb) sb.scrollTop = 0;
  }
  bar.addEventListener('change', function (e) { if (e.target.tagName === 'SELECT') filter(); });
  input.oninput = filter;
  input.onkeydown = function (e) { if (e.key === 'Enter' && !e.isComposing) input.blur(); };
  bar.querySelector('[data-clear]').onclick = function () { input.value = ''; choices.forEach(function (s) { s.value = ''; }); filter(); };
  function expand(c, st) {
    var sb = o.closest('.sb'), b = c.b, last = c.row;
    clear();
    selected = c; b.setAttribute('aria-expanded', 'true'); if (!trio) b.classList.add('cur');
    // 줄 끝에 넣어 같은 줄의 다른 칸이 밀리지 않게 한다. 숨겨진 칸은 세지 않는다.
    var y = last.offsetTop;
    for (var a = last.nextElementSibling; a; a = a.nextElementSibling) {
      if (a.hidden) continue;
      if (a.offsetTop !== y) break;
      last = a;
    }
    last.insertAdjacentHTML('afterend', detail(c.x, st));
    panel = last.nextElementSibling;
    if (st) panel.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
    var box = sb.getBoundingClientRect(), rect = panel.getBoundingClientRect();
    if (rect.top < box.top || rect.bottom > box.bottom) sb.scrollTop += Math.min(rect.top - box.top - 6, rect.bottom - box.bottom + 8);
  }
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-mdx],[data-dex],[data-combo],[data-stage]');
    if (!b || b.disabled) return;
    if (DS.ui.A) DS.ui.A('tap');
    if (b.dataset.stage) { if (selected) expand(selected, +b.dataset.stage); return; }
    var c = cards.find(function (r) { return r.b === b; });
    if (c === selected) clear(); else if (c) expand(c);
  });
  // 밖에서 한 칸을 바로 펼친다 (도감 쪽지). 조건에 가려진 칸이면 조건을 지우고 펼친다.
  o.dxShow = function (key) {
    var c = cards.find(function (r) { return (r.b.dataset.mdx || r.b.dataset.dex || r.b.dataset.combo) === key; });
    if (!c) return false;
    if (c.row.hidden) { input.value = ''; choices.forEach(function (s) { s.value = ''; }); filter(); }
    if (c !== selected) expand(c);
    return true;
  };
};
DS.menuShortcuts = function () {
  return '<nav class="quickways" aria-label="바로 가기"><button data-dxhall="1">' + icon('tw_book') + '도감소</button><button data-twopen="1">' + icon('house') + '마을 일</button><button data-hj="bar">' + icon('it_camp') + '막사</button></nav>';
};
DS.menuFindButton = function (o) {
  var hd = o.querySelector('.sh');
  hd.querySelector('h3').insertAdjacentHTML('afterend','<button class="findgo" type="button" aria-label="메뉴 찾기">' + glass + '<span>메뉴 찾기</span></button>');
  hd.querySelector('.findgo').addEventListener('click', function () { find(o); });
};
// 이름, 하는 일, 자주 쓰는 말. 잠긴 곳도 어디에 있는지와 언제 열리는지 보여 준다.
var groups = [
  ['도감소', [
    ['mon','skull','몬스터','지역과 약점','도감 적 사냥 몹'],
    ['leg','shop_weapon','전설 장비','얻는 곳','전설도감 드롭 획득처 무기 방어구 아이템'],
    ['wi','crown','위인','찾기와 기술 비교','도감 각성 위인도감 영웅 필살기'],
    ['trio','people','삼합','세 병과의 기술','도감 조합 삼합기'],
    ['nem','sk_attack','숙적','마지막으로 본 곳','도감 원수 복수']
  ]],
  ['마을 일', [
    ['merc','shop_merc','영웅관','영웅 모집','뽑기 용병 모집권 뽑는곳 위인'],
    ['forge','tw_anvil','대화공단','대장간 · 장비 강화','장비강화 무기 방어구 전민동 공단'],
    ['church','church','성당','치료 · 합일 · 초월','부상 회복 11단'],
    ['item','shop_item','엑스포코아','잡화점 · 약초','약 사기 물약 소모품 상점 포션 부적 전민동'],
    ['blades','tw_grave','근린공원','칼 뽑기','검 무기 뽑기 칼무덤 전민동 전민근린공원'],
    ['skills','sk_attack','기술 구경','연습 결투','스킬 미리보기 연습전 필살기']
  ]],
  ['부대와 가문', [
    ['party','party','부대','출전과 편성','가주 가문 교체 대열 배치'],
    ['bar','it_camp','막사','대기 중인 사람','부대원 방출 용병'],
    ['people','people','인물','사람과 가족','레벨 순서 비교'],
    ['bag','bag','가방','장비와 소모품','판매 팔기 아이템 착용 인벤토리'],
    ['tree','house','가계도','가문의 기록','조상 가족 족보 후계'],
    ['wed','tw_rings','혼인과 이별','맹주의 혼인','결혼 배우자 이혼'],
    ['mus','tw_museum','가문 박물관','지난 대의 기록','유물 추억'],
    ['saga','scroll','가문사','가문의 이야기','역사 지난 이야기']
  ]],
  ['지도와 도전', [
    ['map','map','지도','지역과 시나리오','이동 보스 다음판 바닥없는갱도 길찾기'],
    ['exp','it_flag','다섯 고개','하루 도전','일일 모집권'],
    ['wk','tw_medal','주간 도전','이번 주 점수','주간도전 기록'],
    ['arena','sk_attack','중앙광장','연무장 · 우리끼리 대련','엑스포아파트 중앙광장 콜로세움 무술대회 겨루기'],
    ['hall','tw_trophy','전설의 전당','다른 부대와 결투','순위 실시간 대전 pvp 챔프'],
    ['shrine','tw_medal','전설의 성소','가장 값진 장비 다섯 점','무기 방어구 가치 순위 주인 전 서버 구경']
  ]],
  ['도움과 설정', [
    ['opt','settings','설정','소리와 진동','음악 배경음 효과음 음량'],
    ['o2','party','조작','이동 방식','터치 조이스틱 화면켜두기'],
    ['o3','settings','화면과 연출','효과와 지도 크기','화질 확대 축소 움직임 그림 이름표'],
    ['o4','map','들판 설정','사냥 수칙','습격 자동사냥'],
    ['o5','scroll','기록과 저장','소식과 계정','공지사항 계정 클라우드 로그인 저장하기 이어하기'],
    ['help','help','도움말','게임하는 법','설명 가이드 초보'],
    ['online','online','현황','모험가 현황','온라인 다른 사람'],
    ['notes','scroll','패치 노트','이번 판 소식','공지 업데이트 버전 변경']
  ]]
];
function find(parent) {
  var s = DS.G.save, dest = Object.create(null), locked = DS.townBusy();
  var html = '<div class="findline"><label>' + glass + '<input type="search" aria-label="메뉴 이름이나 하는 일" placeholder="치료, 강화, 약점…" maxlength="40" autocomplete="off" enterkeyhint="search"></label><button data-clear>지우기</button></div>';
  html += '<p class="findcount" role="status"></p>';
  groups.forEach(function (g, i) {
    html += '<section class="findgroup"><h4>' + g[0] + '</h4><div>';
    g[1].forEach(function (r) {
      var k = r[0], town = i === 1 || ['exp','wk','hall','shrine','arena','wed','mus'].indexOf(k) >= 0;
      if ((!s.lin && ['tree','saga','wed'].indexOf(k) >= 0) || (k === 'o4' && !DS.fieldOptRow)) return;
      var why = town && locked ? (DS.G.scn ? '시나리오가 끝나면' : '전투가 끝나면') : k === 'wk' && DS.wkCan(s) === 'lockScn' ? '시나리오 3을 깬 뒤' : '';
      dest[k] = { key: terms(g[0]+'|'+r[2]+'|'+r[3]+'|'+r[4].replace(/ /g,'|')), dex: i === 0, town: town };
      html += '<button data-place="' + k + '"' + (why ? ' disabled' : '') + '>' + icon(r[1]) + '<span><b>' + esc(r[2]) + '</b><small>' + esc(why || r[3]) + '</small></span></button>';
    });
    html += '</div></section>';
  });
  var o = U.sheet('메뉴 찾기', function () { return html; }, 'findmenu');
  var input = o.querySelector('input'), box = o.querySelector('.sb'), count = o.querySelector('.findcount');
  function filter() {
    var q = compact(input.value), n = 0;
    o.querySelectorAll('.findgroup').forEach(function (group) {
      var start = n;
      group.querySelectorAll('[data-place]').forEach(function (b) {
        b.hidden = dest[b.dataset.place].key.indexOf(q) < 0;
        if (!b.hidden) n++;
      });
      group.hidden = n === start;
    });
    count.textContent = !q ? '' : n ? n + '곳을 찾았습니다' : '찾는 곳이 없어요. 다른 말로 찾아보세요.';
    box.scrollTop = 0;
  }
  input.addEventListener('input', filter);
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) input.blur(); });
  o.addEventListener('click', function (e) {
    if (e.target.closest('[data-clear]')) { input.value = ''; filter(); input.focus(); return; }
    var b = e.target.closest('[data-place]'); if (!b || b.disabled || b.hidden) return;
    var k = b.dataset.place, d = dest[k]; if (!d) return;
    o.close();
    if (d.dex) return DS.dexHallOpen(k);
    if (d.town) return DS.townVisit(k, parent);
    if (k === 'tree') return DS.openLineage('tree', null, parent);
    if (k === 'saga') return DS.sagaOpen();
    if (k === 'notes') return DS.openNotes();
    // 탭 안에서 찾았으면 이미 열린 창의 탭을 바꿔 스크롤 기록을 보전한다.
    var section = /^o[2-5]$/.test(k), tab = k === 'bar' ? 'party' : section ? 'opt' : k, menu = parent;
    if (!menu.classList.contains('menu')) { parent.close(); menu = document.querySelector('.ov.menu:not(.ghost)'); }
    if (menu) menu.querySelector('[data-tab="' + tab + '"]').click();
    else menu = DS.openMenu(tab);
    if (k === 'bar' || section) menu.querySelector('[data-hj="' + k + '"]').click();
    else menu.querySelector('.sb').scrollTop = 0;
  });
}
})();
