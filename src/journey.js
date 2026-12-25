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
DS.MEALS_OFF = 1;
var meals = [1, 5, 10, 15, 20, 25, 32];
function progress(s) {
  if (!s.eg || s.eg.gen < 2 || !DS.egOn(s) || DS.egPassOn(s)) return 0;
  var n = DS.SCENARIOS.filter(function (sc) { return s.eg.c[sc.id]; }).length;
  // 끝낸 옛 장의 마지막 식탁은 다시 볼 수 있다. 새 장과 진행 중인 장은 실제 승리 수로만 연다.
  return !s.eg.on && s.openedAt30 && n === 30 && s.eg.c[32] ? 32 : n;
}
DS.springChapter = function (s, n) {
  if (DS.MEALS_OFF) return null;
  if (meals.indexOf(n) < 0 || n > progress(s)) return null;
  var a = DS.chPick(s, 3), b = DS.chPick(s, 13), c = DS.chPick(s, 24);
  var dish = DS.mealMemory(s);
  var tied = s.eg.table === 'knot', packed = s.eg.table === 'bag';
  // 아이들이 지난 대의 소품을 꺼내 이번 답으로 손본다. 대가 끊긴 판은 물려받은 소품 없이 시작한다.
  var old = DS.chOld(s,3), song = DS.chOld(s,13), seat = DS.chOld(s,24);
  var reverse = n===5 && !!DS.r2Walk(s,s.eg.gen);
  var path = a === 'a' ? 'guide' : a === 'b' ? 'lift' : 'runner';
  var seatNow = c === 'a' ? 'stool' : c === 'b' ? 'many' : 'child';
  function sol(t) { return { w:'솔이', t:t }; }
  function gran(t) { return { w:'식당 할머니', t:t }; }
  function watch(t) { return { w:'문지기', t:t }; }
  function page(name, recap, lines) {
    return { name:name, title:'문 앞 식당 · '+name, lines:lines, recap:recap,
      prop:n===5 ? (old==='a'?'guide':old==='b'?'lift':'runner') : n===10 ? path :
        n===20 ? (b==='a'?'pole':b==='b'?'tune':'plain') : n===32 ? seatNow : '' };
  }
  switch (n) {
  case 1:
    return page('찬밥 한 그릇', '회관에 돌아오면 늘 밥이 식어 있어요. 어린 솔이가 한빛탑 문지기에게 직접 가기로 했어요.', [
      tied ? '전민동 회관. 유품에 매인 빨간 끈을 보자 밤 학교 아이들이 몰려왔다. 「우리 인형극에 나오는 나무패다!」' :
        packed ? '전민동 회관. 가방 속 보자기를 풀자 나무패가 떨어졌다. 밤 학교 아이들이 외쳤다. 「우리 인형극에 나오는 거다!」' :
        '전민동 회관에 불이 꺼졌다. 밤 학교 아이들이 식탁 밑으로 쏙 들어가 인형극을 시작했다.',
      (dish ? '첫 주문 「'+dish+'」 옆에 ' : '그록이 걸어 둔 「문 앞 식당」 팻말 옆에 ')+
        '종이 인형이 고개를 내밀었다. 「저는 식당 할머니 손녀, 솔이예요.」',
      '옛 맹주가 돌아온 지 며칠 뒤였다. 한빛탑에서 밤을 새운 문지기가 회관에 와서 찬밥에 물을 부었다.',
      sol('할머니, 아저씨가 또 밥을 물에 씻어요.'),
      gran('딱딱해서 그래. 교대하고 오면 늘 이 시간이야. 장작이 모자라서 불을 두 번 때지도 못하고.'),
      '문지기가 물에 뜬 밥알을 하나씩 건졌다. 솔이가 제 숟가락으로 반대쪽을 막아 줬다.',
      sol('내일은 제가 뜨거울 때 가져다드릴게요. 한빛탑 어디로 가면 돼요?'),
      watch('탑 아래 북쪽 문이야. 근데 너, 밥알도 놓치면서 나를 찾겠어?')
    ]);
  case 5:
    return page('국이 가는 길', '갑천을 건너도 교대할 때까지는 밥을 먹을 수 없대요. 국이 다 식겠어요.', [
      '솔이가 회관 식탁에 지도를 폈다. 갑천을 따라 한빛탑까지 손가락을 쭉 밀어 봤다.',
      old==='a' ? '지난 맹주가 바르간에게 길을 맡겼을 때 쓰던 팻말이다. 아이들이 그걸 눕혀 다리를 놓았다.' :
        old==='b' ? '지난 맹주가 바르간에게 짐을 맡겼을 때 쓰던 지게다. 아이들이 거기 국 냄비를 올렸다.' :
        '밤 학교 아이들이 종이로 엑스포다리를 접어 놓았다. 다리 한가운데 국 냄비가 올라갔다.',
      sol('한 뼘이면 되는데 왜 못 찾아요? 저 아저씨 모자만 해도 우리 솥보다 커요.'),
      {w:'전령',t:'가져가도 교대할 때까지 못 먹어. 내가 어제 점심에 갖다준 국, 오늘 아침에 빈 그릇 받았다.'},
      gran('그동안 네가 들고 서 있었니? 어쩐지 팔이 길어졌더라.'),
      reverse ? '두 번째 길을 보여 주려고 전령이 지도를 거꾸로 돌렸다. 국이 그의 바지에 쏟아졌다.' :
        '전령이 지도를 접어 회관과 북쪽 문을 붙였다. 국이 그의 바지에 쏟아졌다.',
      {w:'전령',t:'아이고 뜨거라! 솔이야, 너 솜씨 좋다. 근데 다음엔 내 입에다 줘.'}
    ]);
  case 10:
    return page('가게가 간다', (a==='a'?'바르간이 등불로 길을 밝혀 줘요.':a==='b'?'바르간이 수레를 통째로 들어요.':'전령이 냄비를 꼭 붙들어요.')+' 회관에서 한빛탑까지 부뚜막을 옮겨요.', [
      sol('할머니, 아저씨가 언제 밥을 먹을 수 있을지 모르잖아요. 그럼 거기서 끓여요.'),
      gran('그래. 부뚜막에 바퀴라도 달지 그러니.'),
      '대문 밖에서 끼익, 끼익. 중앙상가에서 바퀴를 단 부뚜막이 굴러왔다. 할머니는 국자를 떨어뜨렸다.',
      a==='a' ? (old==='b'?'아이들이 지게를 세워 팻말을 달았다. ':'')+'바르간이 등불을 들었다. 「갑천 쪽으로 와. 돌부리마다 하나씩 켜 놨어.」' :
        a==='b' ? (old==='a'?'아이들이 팻말을 지게로 바꿨다. ':'')+'바르간이 수레를 통째로 짊어졌다. 「바퀴요? 내릴 때 쓰면 되지.」' :
        '전령이 국 냄비를 두 손으로 받쳤다. 오늘은 바지를 두 벌 입고 왔다.',
      gran('회관에서 먹을 밥은 덜어 놨다. 솔이야, 너 팻말은 왜 떼니?'),
      sol('당기라고 쓰여 있잖아요.'),
      '솔이는 「당기시오」만 베껴 수레 앞에 붙였다. 한빛탑에 닿을 때까지 동네 사람들이 번갈아 끌었다.'
    ]);
  case 15:
    return page('첫 손님', '솔이가 밥상을 돌려 놨어요. 문지기는 북쪽 문을 지켜보면서 처음으로 뜨거운 국을 먹었어요.', [
      '북쪽 문 앞을 벌써 세 바퀴째 돌고 있다. 솔이가 문지기의 옷자락을 붙들었다.',
      sol('저희 국 냄새만 세 그릇 드셨어요. 앉으세요, 좀.'),
      watch('등을 돌린 사이에 문이 열리면 어떡해. 지난번엔 안에 아이들이 있었잖아.'),
      '할머니가 밥상 한쪽을 들었다. 솔이가 반대쪽을 밀었다. 문지기 의자에서 북쪽 문이 훤히 보였다.',
      gran('이제 보여?'),
      watch('네. 근데 그쪽에 앉으면 너희는 내 뒤통수만 보잖아.'),
      sol('그래서 몰래 고기 한 점 더 드릴 수 있죠.'),
      '문지기가 고개를 숙였다. 뜨거운 걸 급하게 먹으면 눈물이 난다고 했다. 아직 한 입도 안 먹고서.'
    ]);
  case 20:
    return page('두 사람 몫', '수레에 동그라미가 늘어요. 먼저 다녀간 손님이 다음 사람 몫으로 남긴 한 끼예요.', [
      (dish ? '수레에 적힌 첫 주문 「'+dish+'」 아래로 ' : '수레 옆판에 ')+'동그라미가 두 줄이나 생겼다.',
      sol('할머니, 우리 수레에 바퀴가 또 생겼어요.'),
      gran('한 그릇 먹고 한 그릇 더 내고 간 사람들이야. 배고픈 사람이 오면 하나씩 지우면 돼.'),
      b==='a' ? (song==='b'?'지난번엔 노래로만 듣던 이름이다. ':'')+'아이들이 깃대에서 「마루」를 베껴 썼다. 동그라미 하나에 왕의 웃는 입이 생겼다.' :
        b==='b' ? (song==='a'?'깃대에 새긴 이름을 이번엔 노래로 불렀다. ':'')+'「마루야, 밥 먹자아!」 무대 뒤에서 왕이 대답했다. 「내 건 지우지 마라! 지금 간다!」' :
        '처음 그린 동그라미 한가운데 말라붙은 밥풀이 있었다. 문지기가 손톱으로 살살 떼 냈다.',
      tied ? '한 손님이 두 사람 몫을 남겼다. 솔이가 두 자리를 그린 나무패에 빨간 끈을 달아 줬다.' :
        packed ? '한 손님이 두 그릇을 싸 달라고 했다. 솔이가 나무패에 「싸 갈 것」이라고 새겼다.' :
        '국을 다 먹은 전령이 제 그릇을 또 내밀었다.',
      tied ? sol('두 분이 언제 나란히 오실 거예요? 그때 의자 두 개 빼놓게요.') :
        packed ? sol('어디까지 가시는데요? 멀면 제가 보자기를 하나 더 둘러 드릴게요.') :
        {w:'전령',t:'나도 하나 남길게. 내 바지에 쏟은 건 안 쳐 주냐?'},
      tied ? '「내가 좀 늦는 버릇이 있어.」 손님은 끈을 매만지며 부엌에 서 있는 솔이를 한참 보았다.' :
        packed ? '「딱 네 걸음이면 돼.」 손님은 그 자리에서 부엌까지 발을 내디뎌 보았다.' :
        sol('두 그릇 아니었어요?'),
      tied || packed ? '손님은 나무패 뒷면에 한 줄을 새겼다. 아이들이 인형을 멈췄다. 「아직 뒤집지 마세요!」' :
        gran('얘야, 저 사람 바지 좀 그만 봐라. 다 말랐다.')
    ]);
  case 25:
    return page('오늘은 쉽니다', '할머니 손목이 부은 날, 손님들이 앞치마를 둘렀어요. 한 사람은 문지기 모자를 빌려 갔고요.', [
      '할머니가 국자를 놓쳤다. 솔이가 손을 잡아 보니 손목이 퉁퉁 부어 있었다.',
      sol('오늘은 하루만 쉴게요. 여기까지 오셨는데 죄송해서 어떡해요.'),
      seat==='a' ? '아이들이 지난 대에 창을 지킨 막내의 발판을 꺼냈다. 솔이가 올라서서 보니 손님들이 다 사라졌다.' :
        seat==='b' ? '지난 대에 형제들이 돌아가며 쓰던 당번표가 펄럭였다. 그 밑에 줄을 섰던 사람들이 모두 사라졌다.' :
        '줄을 섰던 사람들이 하나둘 돌아갔다. 솔이는 빈 의자를 닦고 또 닦았다.',
      '잠시 뒤 전민시장에서 씻은 쌀이, 엑스포코아에서 썬 무가 왔다. 앞치마를 두른 문지기가 파를 내밀었다.',
      watch('누가 내 모자를 쓰고 교대를 해 줬어. 그래서 나도 한번 썰어 봤는데…'),
      '할머니가 파 한 가닥을 집어 올렸다. 나머지 일곱 가닥이 줄줄이 따라왔다.',
      sol('할머니, 우리 오늘 문어도 들어왔어요.'),
      gran('문어야, 고생했다. 이리 와서 내 옆에 앉아라.')
    ]);
  case 32:
    return page('돌아오는 길', (c==='a'?'막내가':c==='b'?'열두 형제가':'전령이')+' 대신 북쪽 문을 지켜 줬어요. 문지기가 드디어 식구들 쪽을 보고 앉았어요.', [
      '마지막 싸움을 마치고 전민동 회관에 돌아왔다. 밤 학교 아이들이 마지막 장면을 남겨 두고 기다리고 있었다.',
      dish ? '첫 주문 그대로 「'+dish+'」. 인형들 앞에 진짜 음식이 놓이자 종이 숟가락이 쏙 나왔다.' :
        '할머니 인형이 부엌을 가리켰다. 「오늘은 부엌에 서서 먹는 애부터 앉혀라.」',
      tied ? '유품에 달린 나무패를 아이에게 건넸다. 아이가 빨간 끈을 풀어 솔이 인형의 허리에 둘렀다.' :
        packed ? '가방에서 나무패를 꺼냈다. 손님 인형이 두 그릇을 들고 꼭 네 걸음을 걸어 부엌에 닿았다.' :
        sol('저는 서서 먹는 게 편한데요.'),
      tied ? '「내가 늦으면 솔이 네가 같이 먹어.」 나무패 뒷면의 글을 읽고서야 솔이는 두 자리 중 하나에 앉았다.' :
        packed ? '「하나는 부엌에서 서서 먹는 애 거. 꼭 앉혀서 먹일 것.」 솔이는 밥그릇을 든 채 의자에 털썩 앉았다.' :
        gran('그래. 그럼 네 무릎이 편한지는 내가 물어보마. 이리 와.'),
      c==='a' ? '문지기 모자가 들썩였다. 이번에 창을 맡은 막내가 발판에 올라 모자 밑으로 얼굴을 내밀었다. 「제가 볼게요!」' :
        c==='b' ? '열두 형제가 문지기 모자 하나를 잡아당겼다. 「이번 달은 나잖아!」 「넌 지난달이야.」' :
        '문지기 모자 아래서 전령이 손을 흔들었다. 「이제 제 차례예요! 천천히 드세요.」',
      '솔이가 수레에서 「당기시오」를 떼어 문지기 의자에 걸었다. 다들 의자를 살살 당겨 문지기를 식구들 쪽으로 돌렸다.',
      sol('이제 우리 보여요?'),
      watch('그러게. 다들 이렇게 생겼구나.'),
      '이번엔 얼굴을 하나하나 보느라 국이 다 식었다. 문지기 인형을 들고 있던 아이가 코를 훌쩍였다.',
      '솔이 인형이 종이 숟가락을 내려놨다. 아이들이 식탁 밑에서 기어 나왔다. 한 아이가 식은 국을 내밀었다.',
      {w:'작은 손님',t:'우리 것까지 데우면 불을 두 번 때야 하는데요.'},
      {w:'솔이 역을 맡은 아이',t:'오늘은 세 번도 때지. 자, 인형은 내가 들게. 너도 두 손으로 먹어.'}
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
  if (DS.MEALS_OFF) return '';
  var read = meals.filter(function (at) { return at <= n; }), next = meals[read.length];
  var latest = DS.springChapter(s, read[read.length-1]);
  var buttons = (compact ? read.slice(-1) : read).map(function (at) {
    return '<button data-meal="' + at + '"><small>' + (meals.indexOf(at) + 1) + '화</small> ' + esc(DS.springChapter(s, at).name) + ' ›</button>';
  }).join('');
  return '<section class="jr-meals"><h4>문 앞 식당 <b>' + (next ? '다음 이야기까지 ' + (next - n) + '판' : '완결 · 7편') + '</b></h4>' +
    (latest ? '<p class="hw-recap">'+esc(latest.recap)+'</p>' : '') +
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
  var record = '';
  var o = U.overlay('<header class="sh"><h3>이야기 다시 보기</h3><b>' + done.length + ' / ' + DS.SCENARIOS.length + '편</b></header>' +
    '<div class="jr-acts">' + tabs + '</div><div class="sb">' +
    (recap ? '<section class="trail-now"><b>' + (n ? '이번 선택으로 읽는 본편' : '지금까지의 이야기') + '</b>' + esc(recap) + '</section>' : '<p>지금의 동료와 이번 선택으로 읽어요.</p>') + rows +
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
