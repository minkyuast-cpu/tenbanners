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
// 문 앞 식당. 판 번호 대신 이번 장에서 이긴 서로 다른 판을 센다.
// 길을 거꾸로 걷거나 32번을 먼저 깨도 이어진다. 읽을 때는 지금의 선택으로 들려준다.
var meals = [1, 5, 10, 15, 20, 25, 32];
function progress(s) {
  if (!s.eg || s.eg.gen < 2 || !DS.egOn(s) || DS.egPassOn(s)) return 0;
  var n = DS.SCENARIOS.filter(function (sc) { return s.eg.c[sc.id]; }).length;
  // 끝낸 옛 장의 마지막 식탁은 다시 볼 수 있다. 새 장과 진행 중인 장은 실제 승리 수로만 연다.
  return !s.eg.on && s.openedAt30 && n === 30 && s.eg.c[32] ? 32 : n;
}
DS.springChapter = function (s, n) {
  if (meals.indexOf(n) < 0 || n > progress(s)) return null;
  var a = DS.chPick(s, 3), b = DS.chPick(s, 13), c = DS.chPick(s, 24);
  var dish = DS.mealMemory(s);
  var tied = s.eg.table === 'knot', packed = s.eg.table === 'bag';
  function sol(t) { return { w: '솔이', t: t }; }
  function gran(t) { return { w: '식당 할머니', t: t }; }
  function page(name, lines) { return { name: name, title: '문 앞 식당 · ' + name, lines: lines }; }
  switch (n) {
  case 1:
    return page('찬밥 한 그릇', [
      tied ? '물려받아 차고 온 유품에 빨간 끈이 매여 있었다. 끝에 달린 나무패를 보자 솔이가 웃었다. “두 분 자리, 아직 있어요.”' :
        packed ? '가방 속 유품을 싼 보자기에서 나무패가 툭 떨어졌다. 솔이가 주워 앞치마에 닦았다. “두 그릇. 싸 드릴까요?”' :
        '첫 편지를 받았던 날의 일이다. 그땐 솔이도 식탁 밑에 쏙 들어갔다.',
      (tied || packed ? '솔이가 식탁 밑에 쏙 들어가던 시절. ' : '') + (dish ? '전민시장 골목 끝 식당. 벽에 붙은 첫 주문은 「' + dish + '」. 손님은 하나 남았다.' :
        '전민시장 골목 끝, 식당에 손님이 하나 남았다.'),
      '손님은 수저로 툭툭 밥덩이를 깼다. 꼭 작은 돌을 깨듯이.',
      sol('할머니, 저 아저씨는 왜 맨날 찬밥 줘요?'),
      gran('저 양반이 늦게 오잖니. 불을 두 번 땔 순 없지.'),
      '아저씨가 밥에 물을 말았다. 장화엔 아직도 진흙이 뚝뚝 떨어졌다.',
      sol('그럼 제가 밥을 들고 가면 되겠네. 어디서 일하세요?'),
      { w: '문지기', t: '…너 지도 있니?' }
    ]);
  case 5:
    return page('국이 가는 길', [
      '솔이가 지도를 펴고 국그릇을 올렸다. 전민동에서 문까지 딱 한 뼘.',
      sol('이만큼 가는 건데 왜 매번 식어요?'),
      '그 사이로 전령의 손이 쑥 들어왔다. 손등에 산 이름이 빼곡했다.',
      { w: '전령', t: '요 앞이 우리 집. 해 뜰 때 출발하면 밤에 도착해요.' },
      gran('네 손가락 밑에 산이 세 개다.'),
      DS.r2Walk(s, s.eg.gen) ? '두 번째 길을 걷던 전령이 지도를 뒤집었다. 국이 바지에 쏟아졌다.' : '전령이 지도를 접어 두 마을을 붙였다. 국이 바지에 쏟아졌다.',
      { w: '전령', t: '일단, 뜨겁게 하는 건 성공입니다.' }
    ]);
  case 10:
    return page('가게가 간다', [
      sol('할머니. 밥을 옮기면 식잖아요.'),
      gran('그래서 가게를 옮기자고?'),
      '솔이가 문을 열었다. 중앙상가에서 고친 수레에 부뚜막이 통째로 올라가 있었다.',
      a === 'a' ? '바르간이 수레가 지날 길을 작은 돌로 표시했다. 솔이는 바위 위에 올라가 손을 흔들었다.' :
        a === 'b' ? '바르간이 수레를 한 손으로 들었다. 다른 손으로는 쏟아질까 봐 국그릇을 받쳤다.' :
        '지난번에 바지를 버린 전령이 두 손으로 국그릇을 꼭 붙들었다.',
      gran('잠깐. 간판도 챙겨야지.'),
      sol('왜요?'),
      gran('그거 두고 가면 네 할아버지가 또 집에서 장사하셔.')
    ]);
  case 15:
    return page('첫 손님', [
      '문 앞에 도착한 날, 문지기가 가게 앞을 세 번이나 지나갔다.',
      sol('아저씨! 밥 다 됐어요!'),
      { w: '문지기', t: '나도 알아. 근데 내가 들어가면 누가 문을 보니.' },
      '할머니가 식탁을 반 바퀴 돌렸다. 앉으면 문이 정면으로 보였다.',
      gran('이제 보여?'),
      { w: '문지기', t: '…아직 자리가 하나 비네. 나 대신 온 애도 곧 올 텐데.' },
      gran('네가 좀 옆으로 비키면 앉을 만하겠구나.'),
      '문지기는 한참 고개를 끄덕였다. 뜨거운 걸 급하게 먹으면 눈물이 난다고 했다.'
    ]);
  case 20:
    return page('외상 장부', [
      dish ? '외상 장부. 「' + dish + '」 밑에 동그라미가 두 장 가득 이어졌다.' :
        '외상 장부에 동그라미만 가득했다.',
      sol('이름을 적어야 나중에 받죠.'),
      gran('그거 밥값 아니야. 먼저 먹고 간 사람들이 한 그릇씩 더 내고 갔다.'),
      b === 'a' ? '첫 동그라미 옆엔 깃대에서 베껴 쓴 삐뚤빼뚤한 두 글자가 있었다. 마루.' :
        b === 'b' ? '첫 동그라미 옆엔 작은 왕관이 하나. 이름은 자기만 아는 거라며 그려 놓고 갔다.' :
        '첫 동그라미 옆에 마른 진흙이 묻어 있었다. 장화 자국이었다.',
      tied ? '한 손님이 동그라미 두 개를 샀다. 솔이가 나무패에 빨간 끈을 달아 줬다.' :
        packed ? '한 손님이 동그라미 두 개를 샀다. 나무패에다 굳이 「싸 갈 것」까지 새겨 달랬다.' :
        '숟가락을 내려놓고 문가에 선 손님 하나가 조심스레 물었다.',
      tied ? sol('두 분이 나란히 오시면 되겠네요!') :
        packed ? sol('그 먼 데까지요? 다 식을 텐데.') :
        { w: '여행객', t: '동그라미 하나만 그려도 될까요? 저도 여기서 먹었는데.' },
      tied ? '손님이 끈을 한 번 더 묶었다. “약속은 안 돼. 내가 시간을 잘 못 지켜.”' :
        packed ? '손님이 쿡 웃었다. “금방 갈걸. 아무리 멀어도 네 걸음이야.”' :
        sol('그럼 다음 손님은 뭐라고 해요?'),
      tied || packed ? '솔이가 새 손님을 맞는 사이, 그 사람은 나무패 뒷면에 한 줄을 더 팠다.' :
        gran('잘 먹었습니다. 그거면 되지.')
    ]);
  case 25:
    return page('오늘은 쉽니다', [
      '어느 날 간판이 뒤집혀 있었다. 할머니가 국자도 못 들 만큼 손목이 부었다.',
      sol('딱 하루만 쉴게요. 죄송해요.'),
      '기다리던 사람들이 줄에서 빠졌다. 솔이는 혼자 빈 의자를 닦았다.',
      '전민시장에서 씻은 쌀이, 엑스포코아에서 썬 무가 왔다. 파는 누가 발로 썬 것 같았다.',
      { w: '문지기', t: '나는 파는 영 안 되겠다. 설거지는 잘해.' },
      '할머니가 파 한 줄기를 들어 올렸다. 그 아래로 작은 줄기 일곱이 이어졌다.',
      sol('어라. 문어다.'),
      gran('그럼 이리 앉아. 오늘은 네가 파를 다 먹어야겠다.')
    ]);
  case 32:
    return page('돌아오는 길', [
      '그날의 이야기를 다 들은 아이들이 식탁 밑에서 기어 나왔다.',
      dish ? '마지막 싸움이 끝났다. 긴 상에 첫 접시가 나왔다. 「' + dish + '」.' :
        '마지막 싸움이 끝났다. 문 앞 식당에 길고 긴 상이 놓였다.',
      tied ? '두 사람 자리에 한 사람만 왔다. 솔이가 빈 그릇을 치우려는데 손님이 나무패를 뒤집었다.' :
        packed ? '솔이가 싼 두 그릇을 받아 든 손님은 딱 네 걸음을 걸어 부엌으로 들어왔다. 나무패를 뒤집어 보였다.' :
        { w: '작은 손님', t: '할머니, 이제 다들 오세요.' },
      tied ? '「내가 늦으면 솔이 네가 같이 먹어.」 솔이가 할머니 자리에 앉았다. “늦긴요. 아주 많이 늦으셨지.”' :
        packed ? '「하나는 부엌에서 서서 먹는 애 거. 꼭 앉혀서 먹일 것.」 솔이가 할머니 의자를 끌어왔다. “나 이젠 앉아서 먹는데.”' :
        '솔이가 지난날 할머니가 늘 앉던 자리에 국 한 그릇을 놓았다.',
      c === 'a' ? '막내 대공이 첫 번째로 도착했다. 제 발판을 가져와 솔이의 발 아래 받쳤다.' :
        c === 'b' ? '으능정이의 당번 열둘이 서로 오늘은 자기 차례라고 우겼다. 설거지를 두고 그랬다.' :
        '전령이 지도를 돌돌 말았다. 오늘은 마른 바지로 집에 갈 수 있겠다고.',
      '솔이가 문지기 앞에 국을 놓았다. 이번엔 문을 등지고 앉은 자리였다.',
      sol('오늘은 안 봐도 돼요.'),
      { w: '문지기', t: '그러게. 다들 이렇게 생겼구나.' },
      '그는 국이 다 식을 때까지 한 사람씩 얼굴을 봤다.',
      sol('줘 봐요. 데워 줄게요.'),
      { w: '작은 손님', t: '불을 두 번 때요?' },
      sol('오늘은 세 번도 때지.')
    ]);
  }
};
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
function mealShelf(s, n, compact) {
  var read = meals.filter(function (at) { return at <= n; }), next = meals[read.length];
  var buttons = (compact ? read.slice(-1) : read).map(function (at) {
    return '<button data-meal="' + at + '"><small>' + (meals.indexOf(at) + 1) + '화</small> ' + esc(DS.springChapter(s, at).name) + ' ›</button>';
  }).join('');
  return '<section class="jr-meals"><h4>문 앞 식당 <b>' + (next ? '다음 이야기까지 ' + (next - n) + '판' : '완결 · 7편') + '</b></h4>' +
    '<div class="jr-dots" aria-hidden="true">' + meals.map(function (at) { return '<i' + (at <= n ? ' class="lit"' : '') + '></i>'; }).join('') + '</div>' +
    '<div class="jr-pages">' + buttons + (compact && read.length > 1 ? '<button data-library>지난 이야기 ›</button>' : '') + '</div></section>';
}
function readMeal(s, at) {
  var c = DS.springChapter(s, +at);
  if (c) { U.A('tap'); U.story(c.lines, null, c.title, { stage:DS.homeStage(s,c,+at) }); }
}
function pathNote(sc) {
  var t = sc.r2 ? DS.r2Twist(sc.r2.tw) : null, b = sc.boss && DS.BOSSES[sc.boss];
  return '<small>' + (t ? esc(t.n) : b ? esc(b.name) : '방어전') + ' · 권장 ' + lv(DS.recLOf(sc)) + '</small>';
}
function pathAhead(s, goal) {
  var n = progress(s), r = goal.r2, tw = r && DS.r2Twist(r.tw), g = s.eg.gen;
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
  return banner + stage(s, goal, (s.pin ? '고른 목표' : '다음 판') + ' · ' + DS.ZONES[goal.zone].name, pathNote(goal)) +
    (note ? '<p class="jr-tip">' + note + '</p>' : '') + mealShelf(s, n, true) + grow(s, goal) +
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
  return buttons ? '<section class="jr-meals nc-pages"><h4>밤 학교 <b>'+s.eg.gen+'대째</b></h4><div class="jr-pages">'+buttons+'</div></section>' : '';
}
// 이미 지나간 장면만 읽는다. 같은 이야기라도 가주와 선택은 지금 저장을 따른다.
// 전투, 보상, 선택 처리와 엔딩 기록은 거치지 않는다.
DS.storybook = function () {
  var s = G.save, done = DS.SCENARIOS.filter(function (sc) { return !!s.cleared[sc.id]; });
  if (!done.length) return;
  var recap = DS.storySoFar(s);
  var n = progress(s), rows = n ? mealShelf(s, n, false) + nightShelf(s) + '<h4>본편</h4>' : '', tabs = '', acts = ['저녁을 부탁한 사람', '물속 대전으로', '스물여덟 번째 아이'];
  rows += '<button class="jr-end dr-run" data-run-drama>저녁 먹고 가세요 · 첫 장면부터 이어 보기 ▷</button>';
  for (var i = 0; i < 3; i++) {
    var start = i * 10 + 1, end = i === acts.length - 1 ? DS.SCENARIOS.length : start + 9;
    var part = done.filter(function (sc) { return sc.id >= start && sc.id <= end; });
    if (!part.length) continue;
    tabs += '<button data-act="' + i + '">' + start + ' ~ ' + end + '번</button>';
    rows += '<h4 data-part="' + i + '">' + acts[i] + '</h4>';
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
  var record = DS.ferryRecord && DS.ferryRecord(s);
  var o = U.overlay('<header class="sh"><h3>이야기 다시 보기</h3><b>' + done.length + ' / ' + DS.SCENARIOS.length + '편</b></header>' +
    '<div class="jr-acts">' + tabs + '</div><div class="sb">' +
    (recap ? '<section class="trail-now"><b>지금까지의 이야기</b>' + esc(recap) + '</section>' : '<p>지금의 동료와 이번 선택으로 읽어요.</p>') + rows +
    (record ? '<p>' + esc(record) + '</p>' : '') + '</div>' +
    '<div class="sfoot"><button class="btn" data-close>돌아가기</button></div>', 'journey jr-book');
  o.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || !o.isConnected || s !== G.save) return;
    var d = b.dataset;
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
    if (d.meal) { readMeal(s, d.meal); return; }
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
    if (d.meal) { readMeal(s, d.meal); return; }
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
