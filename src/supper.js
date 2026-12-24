// 출전 줄에서 마지막으로 합류한 사람이 해밀에 저녁을 부탁한다.
// [음식, 출발할 때, 전투 기록의 조건, 맞으면 돌아온 답, 아니면 돌아온 답]
(function () {
'use strict';
var DS = globalThis.DS;
var menu = {
  inf: ['누룽지', '방패만 한 누룽지 한 장 돼요?', 'hurt', '방패는 수리 맡겨. 이건 먹는 쪽이야.', '테두리까지 멀쩡하네. 방패도, 누룽지도.'],
  cav: ['당근전', '당근전 두 장요. 한 장은 말 몰래.', 'fast', '너보다 말이 먼저 와서 두 장 다 먹었다.', '말이 문을 발로 차더라. 네 몫은 숨겨 뒀어.'],
  fly: ['구름빵', '구름빵 부탁해요. 오늘은 땅에서 먹게.', 'hurt', '의자부터 줘야겠네. 날개 좀 펴고 앉아.', '접시를 날렸더니 받아 내네. 그거 놔. 내가 갈게.'],
  mar: ['문어밥', '악! 문어 다리는 인원수대로 부탁드리는 것이다!', 'kill', '기합 좋네. 문어한테도 한번 해 봐. 솥에서 안 나와.', '악! 밥부터 먹으라는 것이다! 나 잘하지?'],
  pike: ['꼬치구이', '꼬치는 제가 가져갈게요. 긴 걸로.', 'kill', '창 내려놔. 네가 돌아설 때마다 다들 고개 숙이잖아.', '긴 건 잘라 썼다. 한 자루가 열두 꼬치네.'],
  arc: ['꿀떡', '꿀떡 한 접시요. 멀리서도 냄새 나게.', 'kill', '손 뻗으면 닿는 데 뒀어. 밥상에서까지 겨누지 마.', '멀리 던져 줄까 하다가, 얼굴 보고 주려고.'],
  cle: ['잣죽', '잣죽 좀 쑤어 주세요. 다친 사람부터.', 'healed', '남 챙기기 전에 너부터. 네 붕대에 죽 다 묻겠다.', '너도 먹어야 남을 돌보지. 숟가락 들어.'],
  mon: ['달걀찜', '달걀찜이 부풀 때까지 기도할게요.', 'fast', '벌써 왔어? 기도 조금만 더 해 봐. 아직 물이야.', '기도 그만! 솥뚜껑 들린다!'],
  mag: ['군고구마', '고구마는 두세요. 불은 제가 붙이죠.', 'ult', '방금 하늘 번쩍한 거 너지? 넌 물이나 길어 와.', '지난번에 네가 구운 건 아직도 불이 안 꺼졌어.'],
  sha: ['검은콩밥', '콩밥에서 자꾸 누가 제 이름을 불러요.', 'hurt', '내가 불렀어. 아픈데 자꾸 안 들리는 척하길래.', '그건 네 배에서 나는 소리야. 두 그릇 퍼 놨다.'],

  vanguard: ['첫술 국밥', '맹주가 앞장이래요. 국밥도 맹주부터죠?', 'lead', '앞장선 옷이 다 터졌네. 국밥 식기 전에 이리 줘 봐.', '국밥은 맨 뒤부터. 넌 오는 길에 한 술 떴잖니.'],
  allout: ['주먹밥', '가방 묶었어요. 주먹밥은 손에 쥐여 주세요.', 'hurt', '주먹 좀 펴 봐. 손바닥에 밥알 모양으로 멍들었네.', '가방은 열 필요 없었지? 이제 입만 벌려.'],
  swift: ['잔치국수', '면부터 삶아요. 안 불게 뛰어올게요!', 'fast', '거 봐. 물도 안 끓었잖아. 숨부터 골라.', '면이 다 불었냐고? 물은 이제 올렸어. 너희 보이길래.'],
  wall: ['돌솥밥', '오늘은 오래 버텨야 돼요. 불은 약하게요.', 'hurt', '뚜껑 좀 열어 줘. 오늘은 이 돌솥이 제일 단단하네.', '단단한 건 됐지? 밥은 푹 익혀서 줬다.'],
  focus: ['수제비', '제가 하나 세면 수제비 하나씩 떠 주세요.', 'fast', '누가 그렇게 빨리 세래. 밀가루째 넣을 뻔했네.', '하나, 둘, 셋. 돌아온 사람부터 세느라 좀 늦었다.'],
  burst: ['가마솥 팝콘', '제일 큰 소리가 나면 옥수수를 튀기세요.', 'ult', '네 신호 들었다. 뚜껑은 옆집 지붕에 있더라.', '조용해서 내가 먼저 터뜨렸다. 너도 놀랐지?'],
  kin: ['모둠전', '가솔들 것도 세셨죠? 작은 접시론 안 돼요.', 'kin', '그 집 식구들 잘 싸우더라. 상도 같이 들고 가라.', '자리 모자랄까 봐 아예 대문을 떼다 상을 폈다.'],
  b_rage: ['매운탕', '저쪽이 화가 잔뜩 났어요. 이쪽도 맵게 가죠.', 'hurt', '누가 때렸어? 국물 마시고 울면 아무도 몰라.', '상대가 싱거웠지? 여긴 각오해.'],
  b_fast: ['냉면', '저쪽 발이 빠르대요. 냉면 배달도 이길까요?', 'fast', '네가 이겼다. 배달 간 애 좀 데려와. 너 찾고 있어.', '배달 간 애가 이겼다. 면이랑 국물은 따로 보냈어.'],
  b_thick: ['갈비찜', '질긴 건 저쪽으로 충분해요. 푹 익혀 주세요.', 'fast', '벌써 왔어? 갈비한테도 시간 좀 줘라.', '살이 뼈에서 먼저 내려와서 너 기다리더라.'],
  b_bare: ['빈대떡', '가방이 비었어요. 혹시 빈대떡도 외상 돼요?', 'hurt', '돈 됐어. 빈 가방에 약부터 챙겨 가.', '외상이라더니 주머니에서 짤랑짤랑 소리 난다?'],
  b_all: ['왕만두', '두 배 따면 왕만두도 두 배죠?', 'kill', '그래서 한 개를 두 배로 빚었다. 문 좀 열어 봐.', '두 배라며. 하나는 다음 손님 주고 가면 어때?'],

  home: ['따뜻한 밥']
};
// 둘이 나눠 먹기로 한 날은 식당 대신 옆에서 함께 싸운 사람이 답한다.
// 누가 더 맞았는지는 출발할 때 정하지 않고, 돌아왔을 때 실제 받은 피해를 견준다.
var share = {
  inf: ['누룽지 반씩. 자르는 건 제가 할게요.', '내 쪽이 더 크네. 아픈 건 어떻게 알았어?', '방패로 막을 땐 언제고. 큰 쪽은 네가 먹어.'],
  cav: ['당근전 한 장 숨겨 줄래요? 말이 자꾸 세요.', '내 팔에 붕대 감는 사이에 말이 딱 한 장만 남겼어.', '네 말은 셋까지 세더라. 넉 장 시켰어.'],
  fly: ['구름빵, 높은 데 숨겼는데 찾을 수 있겠어요?', '오늘은 네가 좀 내려 줘. 팔이 안 올라가.', '찾았지. 넌 왜 숨길 때마다 거기 앉아서 발을 흔들어?'],
  mar: ['악! 문어 다리 여덟 개를 공평하게 나누는 것이다!', '이 멍을 봐. 다섯 개는 내가 먹어도 되겠지?', '악! 아홉 개다! 하나는 네 젓가락이다!'],
  pike: ['꼬치에서 맨 끝 고기, 먹을래요?', '손이 떨려서 그러는데, 그거 좀 빼 줘.', '주더라도 창은 거두고 줘. 눈 맞추기가 힘들어.'],
  arc: ['꿀떡 던지면 받아먹을 수 있어요?', '나 지금 두 손 다 약 바른 거 보이지? 입으로 바로 줘.', '내 입 옆을 스친 세 개는 못 본 걸로 할게.'],
  cle: ['잣죽 식혀 드릴까요?', '응. 다친 데 불어 달란 말은 좀 쑥스러워서.', '둘이 불다가 그릇 한쪽으로 다 몰렸잖아.'],
  mon: ['달걀찜 꺼지기 전에 소원 빌어요.', '내일은 약 말고 반찬만 세 번 먹게 해 달라고 빌었어.', '한 솥 더 달랬더니 뒤에서 국자가 날아왔어.'],
  mag: ['고구마 익으면 반 나눠요. 어디까지 익힐까요?', '껍질도 좀 까 줘. 손에 붕대 감았거든.', '연기 나기 직전. 아, 늦었네.'],
  sha: ['검은콩 한 알이 자꾸 굴러가요. 어디로 가죠?', '내 멍 옆이야. 색이 닮긴 했지.', '내 밥그릇. 지금 네 번째야. 그냥 더 달라고 해.']
};
function own(o, k) { return typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k); }
function quiet(s) { return s.opt && s.opt.bark === false; }
function meal(s) {
  var m = s.firstMeal;
  if (!m || !own(menu, m.k) || !own(menu, m.c) || !own(DS.CLASSES, m.c) ||
      !Number.isSafeInteger(m.g) || m.g < 1 || m.g > 1000000) return null;
  return { g:m.g, k:m.k, c:m.c, wi:DS.wiOf(m) };
}
// 저장에는 주문 하나만 둔다. 입력한 이름이나 대사 원문은 넘기지 않는다.
DS.mealFix = function (s) {
  var m = meal(s);
  if (m) s.firstMeal = m; else delete s.firstMeal;
};
function label(m) {
  return (m.wi ? DS.WI[m.wi].n : DS.CLASSES[m.c].name) + '의 ' + menu[m.k][0];
}
// 험한 장에서는 소란을 줄인다. 막판에도 같은 말이 이어지지 않게 한다.
var late = {
  9: ['따끈한 물 한 잔만 먼저 줄래요?', '잔에 손을 좀 대 봐. 떨리는 게 가실 때까지.'],
  13: ['사과 하나만 남겨 놔 주세요.', '씨는 따로 뒀다. 내년에 같이 심자.'],
  20: ['밥 냄새가 멀리까지 났으면 좋겠어요.', '부엌 창을 다 열어 놨더니, 길 잃은 애가 하나 찾아왔어.'],
  26: ['오늘은 저도 불 옆에 좀 앉을게요.', '여긴 네 자리야. 아무도 안 앉혔어.'],
  27: ['밥 하는 소리 좀 들려 주세요.', '톡. 토독. 뜸 들이는 소리야. 뚜껑은 조금 있다 열자.'],
  28: ['돌아오면 다 같이 앉을 수 있을까요?', '옆집에서 상을 빌렸어. 의자는 다들 들고 오더라.'],
  29: ['내일 아침 것도 같이 해 두세요.', '내일 건 내일 같이 하자. 아침에 깨워 줄게.'],
  30: ['양말이 다 젖었어.', '빈 그릇에 발 좀 올려 봐. 밑에 따뜻한 물 받쳐 뒀어.'],
  31: ['올라올 땐 못 봤는데, 우리 집이 보여.', '손 흔들어 봐. 나도 같이 흔들게.'],
  32: ['좀 늦어도 상은 치우지 말아 주세요.', '오늘은 문을 안 닫을 거야. 다들 앉기 전까지는.']
};
function again(s, n, later) {
  if (later) return ['벽에 걸린 첫 주문, 지금도 돼요?', '그거 기다렸어요. 할머니가 첫 손님한텐 돈 받지 말랬거든요.'];
  var a = DS.chPick(s, 3), b = DS.chPick(s, 13), c = DS.chPick(s, 24);
  if (n === 6) return ['이번엔 바르간 몫도요. 그릇 큰 거 있죠?',
    a === 'a' ? '길 안내는 잘하더라. 부엌 불을 보고 동네 사람들을 죄 데려왔어.' :
    a === 'b' ? '휘파람 두 번에 문 열었더니 지게가 먼저 들어오더라. 대체 몇 인분이니?' :
    '큰 그릇은 다 나갔어. 솥에 손잡이 달아 줄까?'];
  if (n === 12) return ['한 그릇은 싸 주세요. 문 앞에 갖다주게.', '또 식었다고 하면 나한테 오라고 해. 냄비째로 안고 갈 테니까.'];
  if (n === 18) return ['장부에 한 그릇 더 달아 주세요. 이름은…',
    b === 'a' ? '마루. 저 깃대 보고 적었어. 글씨는 내가 좀 낫지?' :
    b === 'b' ? '안 적어도 돼. 흥얼거리는 소리 들리면 내다 주마.' : '동그라미 하나면 돼. 누구든 와서 먹게.'];
  if (n === 24) return ['손님이 열둘인데, 상을 몇 개 펴죠?', '하나. 모여 앉아서 싸워야 반찬도 서로 집어 주지.'];
  return ['첫날처럼 차려 주세요. 한 자리만 더요.',
    c === 'a' ? '막내가 발판을 두고 갔어. 나보고 이제 앉아서 같이 먹으래.' :
    c === 'b' ? '당번표에 오늘은 내 이름이 없더라. 밥 먹는 쪽에 앉으래.' :
    '내 자리구나. 앞치마만 벗고 올게.'];
}
function plan(s, sc, key) {
  if (!sc || sc.pit || sc.stand || !s.party || !s.chars) return null;
  var so = s.sortie || [], ch, who, i;
  for (i = so.length - 1; i >= 0; i--) {
    ch = s.chars[so[i].h];
    if (ch && !ch.down && s.party.indexOf(ch.id) >= 0 && (who = DS.bearer(s, ch, 1))) break;
  }
  if (!who) { ch = s.chars[s.hero]; who = ch && !ch.down && !ch.vac && ch.ps; }
  if (!who || !own(menu, ch.cls)) return null;
  var g = DS.egGen(s), prev = meal(s), soft = late[sc.id];
  var k = soft ? 'home' : own(menu, key) ? key : ch.cls;
  var name = ch.id === s.hero ? DS.charName(ch, s) : who.ttl || who.n || DS.CLASSES[ch.cls].name;
  var p = { k:k, c:ch.cls, w:DS.wiOf(who), g:g, id:'c' + ch.id, name:name, ask:menu[k][1] };
  if (soft) { p.ask = soft[0]; p.reply = soft[1]; }
  // 중요한 길목에서는 예전 식탁 얘기를 꺼낸다. 카드를 고르면 오늘 작전을 먼저 따른다.
  if (prev && !key && ([6, 12, 18, 24].indexOf(sc.id) >= 0 || sc.boss === 'herald' || (g > prev.g && !DS.egDone(s)))) {
    p.old = label(prev);
    var pair = again(s, sc.id, g > prev.g && !DS.egDone(s));
    p.ask = pair[0]; p.reply = pair[1];
  } else if (!key && !soft && sc.id % 2 === 0 && ch.id !== s.hero) {
    var other = s.chars[s.hero], friend;
    for (i = so.length - 1; i >= 0; i--) {
      var mate = s.chars[so[i].h];
      if (mate && mate !== ch && !mate.down && s.party.indexOf(mate.id) >= 0 && (friend = DS.bearer(s, mate, 1))) {
        other = mate; break;
      }
    }
    if (other && !other.down && !other.vac && s.party.indexOf(other.id) >= 0) {
      p.mate = 'c' + other.id;
      p.to = other.id === s.hero ? DS.charName(other, s) : friend.ttl || friend.n;
      p.ask = share[ch.cls][0];
    }
  }
  return p;
}
DS.mealOrder = plan;
// 돌솥밥은 실제로 엄호를 받은 사람이 내민다. 사건이 있는 화의 쪽지와 전사자의 자리는 그대로 둔다.
var lid = {
  inf:'방패 뒤에서 안 보일 줄 알았는데 어떻게 봤지? 자, 누룽지 제일 큰 거.',
  cav:'네가 받아쳐 준 거 말한테도 얘기했어. 얘가 고맙다고 당근을 반이나 남겼다.',
  pike:'창을 거둘 한 뼘이 모자랐어. 네가 벌어 준 그 한 뼘 덕에 오늘도 밥을 먹네.',
  fly:'위에서 보니까 네가 딱 보였어. 내 쪽으로 돌아서는 게. …밥 더 줄까?',
  mar:'악! 엄호를 받았으니 이번엔 내가 숭늉을 지키는 것이다! 앗 뜨거!',
  arc:'시위 다시 걸 때까지 등을 맡길 사람이 생겼네. 내 옆자리 비워 뒀어.',
  cle:'네 덕에 붕대 감을 손이 남았어요. 그런데 손 좀 줘 봐요. 거기, 그 손.',
  mon:'아까 눈 감고 기도할 때 옆에서 누가 받아친 거예요? 아, 어쩐지 대답이 빠르더라.',
  mag:'네가 막아 준 덕에 주문을 끝까지 외웠어. 밥은 그냥 데운 거야. 진짜로.',
  sha:'아까 날 노리던 녀석한테 무슨 짓을 한 거야? 내 그림자가 네 옆에 앉겠대.'
};
function answer(sim,p) {
  var a = sim.tacAim, f = a && a.first, who = f && sim.byId[f.mate], partner = f && sim.byId[f.id];
  if (!who || !partner || who.dead || partner.dead || p.reply || p.k !== sim.tacKey || p.mate) return;
  if (p.k === 'wall') return { from:who.name, reply:f.actor + ', ' + (lid[who.cls] || '덕분에 밥이 안 식었어. 내 누룽지도 가져가.') };
  if (p.k === 'vanguard') return { from:who.name, reply:f.actor + ', 내 뒤에 붙어 온 줄 알았는데 벌써 옆이더라. 국밥 둘이 같이 먹자.' };
  if (p.k === 'kin') return { from:who.name, reply:f.actor + ', 아까처럼 내가 먼저 갈게. 전은 내가 뒤집을 테니 넌 접시 대.' };
}
DS.mealWin = function (g, out) {
  var st = g.stats, p = st && st.supper, sim = g.sim, s = g.save;
  if (!p || !sim || sim.result !== 'win' || sim.mode !== 'scn' || !sim.byId || !sim.byId[p.id] || sim.byId[p.id].dead ||
      DS.battleLoss(g) || (g.lineageQ || []).some(function (e) { return e && e.t === 'death'; })) return;
  var u = sim.byId[p.id], r = menu[p.k], taken = st.taken || {};
  var flags = {
    hurt:taken[p.id] > 0, lead:taken['c' + s.hero] > 0, fast:sim.t < 30,
    kill:(st.kills || {})[p.id] > 0, healed:(st.healed || {})[p.id] > 0, ult:u.ultN > 0,
    kin:sim.units.some(function (v) { return v.side === 'ally' && v.role === 'merc' && (st.dmg || {})[v.id] > 0; })
  };
  var reply = p.reply || (flags[r[2]] ? r[3] : r[4]);
  if (p.mate) {
    if (!sim.byId[p.mate] || sim.byId[p.mate].dead) return;
    reply = share[p.c][(taken[p.mate] || 0) > (taken[p.id] || 0) ? 1 : 2];
  }
  var first = !meal(s);
  if (first) s.firstMeal = { g:p.g, k:p.k, c:p.c, wi:p.w };
  if (!quiet(s)) {
    var talk = answer(sim,p);
    out.supper = { from:talk ? talk.from : p.to, dish:p.old || r[0], reply:talk ? talk.reply : reply, first:first, gen:p.g };
  }
};
// 다음 세대의 식당에서만 옛 주문을 읽는다. 지난 장을 다시 봐도 첫 주문은 바뀌지 않는다.
DS.mealMemory = function (s) {
  var m = meal(s);
  return m && DS.egGen(s) > m.g ? label(m) : '';
};
if (typeof document === 'undefined' || !DS.ui) return;
var esc = DS.ui.esc;
function line(head, text, note) {
  return '<div class="supper"><b>' + esc(head) + '</b><span>' + esc(text) + '</span>' +
    (note ? '<small>' + esc(note) + '</small>' : '') + '</div>';
}
DS.mealGate = function (s, sc, key) {
  var p = !quiet(s) && plan(s, sc, key);
  return p ? line(p.name + (p.to ? ' → ' + p.to : '') + ' · ' + (p.old || menu[p.k][0]), p.ask) : '';
};
DS.mealResult = function (m) {
  return m ? line((m.from || (m.gen > 1 ? '솔이' : '식당 할머니')) + ' · ' + m.dish, m.reply,
    m.first ? '첫 주문을 적어 뒀다. 다음 대에도 이 맛을 기억하도록.' : '') : '';
};
})();
