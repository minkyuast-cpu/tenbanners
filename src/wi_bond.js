// 전민 2.18 「위인」을 게임에 잇는다 (wi_bond.js): 숨은 인연 · 핏줄 · 위인의 유품 · 숙적의 이름 · 세월의 썰 · 마을의 위인 손님 · 이번 주의 위인 · 마지막 물결의 위인 모습
//   ①-2 작품 인연 (DS.WI_WORK, 5.26.0): 같은 작품에서 온 위인 셋 이상이 한 집에 살아 있으면 맺어진다. 덤과 장면은 숨은 인연과 같다.
//   ① 숨은 인연 (DS.WI_BOND): 정해진 위인 셋(또는 위인 + 맹주 가문)이 한 집에 함께 살아 있으면 맺어진다. 싸움에 나선 그 사람들은 작은 덤(높은 단계의 삼합 효과 만큼)을 받고,
//      하나가 필살기를 쓰면 싸움에 함께 나선 나머지의 필살 게이지가 조금 찬다. 처음 맺어질 때 한 번 「숨은 인연」 장면 (save.wtr = [맺은 열쇠]).
//   ② 핏줄: 위인의 아이 · 손주 · 증손에게 가계도 줄 p.wb = { i 위인 id, g 대 } — 그 위인의 숨결(작은 덤)이 대마다 옅어진다 (1 · 0.6 · 0.3, 넷째 대부터 없다). 가계도에 「세종의 2대손」.
//   ③ 위인의 유품: 위인인 가주 · 맹주가 영영 떠나며 남긴 유품(heirloom.js)에 hl.wi — 누가 들든 그 위인의 숨결 절반.
//   ④ 숙적: 위인을 쓰러뜨린 적은 「계백을 쓰러뜨린 …」 (숙적 줄 R.wv) · 갚으면 보상이 크다 (nemesis.js 의 작은 칸).
//   ⑤ 세월(years.js): 위인이 집에 살아 있는 동안 그 위인의 썰(표의 an)이 해의 썰로 가끔 나온다.
//   ⑥ 마을의 위인 손님 (화면만): 드물게 위인 하나가 광장에 선다. 시험(겨루기)에서 이기면 함께 간다 — 모집이 아니다 · 한 세대에 한 번 · 이미 있는 위인이면 각성 몫으로 친다 (save.wiv).
//   ⑦ 이번 주의 위인: 주 번호로 정한 위인 하나. 주간 도전에서만 나선 한 사람이 그 필살기를 빌려 쓴다.
//   ⑧ 마지막 물결: 「이름 잃은 영웅」이 가끔 위인의 모습으로 나온다 (보이는 것만 · 능력치와 난수는 그대로).
// 새 저장 칸 (모두 없어도 된다 · DS.fixSave 가 고친다): save.wtr · save.wiv · lin.P[].wb · gh[].hl.wi/wa · nem.live[].wv · nem.past[].wv
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var W = DS.WI || {}, LIST = DS.WI_LIST || [];
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function okId(id) { return typeof id === 'string' && own(W, id); }
function jong(w) { w = String(w || '').replace(/[^가-힣a-zA-Z0-9]+$/, ''); var c = w.charCodeAt(w.length - 1); return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 > 0 : /[013678]$/.test(w); }
function jo(w, a, b) { return w + (jong(w) ? a : b); }
function LP(s) { return (s && s.lin && s.lin.P) || {}; }
function mercOf(s, id) { var a = s && Array.isArray(s.mercs) ? s.mercs : []; for (var i = 0; i < a.length; i++) if (a[i] && a[i].id === id) return a[i]; return null; }
function h2(a, b, c) { return DS.hash2 ? DS.hash2(a | 0, b | 0, c | 0) : 0.5; }
function seedOf(s) { return Math.abs((s && s.eg && +s.eg.seed) | 0) % 100000; }
function keep(w, o) { return DS.wiKeep ? DS.wiKeep(w, o) : w; }
// 싸움의 유닛 → 그 사람 줄 (맹주 = ch.ps · 가주 = 깃발을 든 부대원 · 가문원 = 부대원)
function whoU(s, u) {
  if (!s || !u) return null;
  if (u.role === 'cmd' && u.ch != null && +u.ch === +s.hero) { var h = s.chars && s.chars[s.hero]; return h ? h.ps || null : null; }
  if (u.bear) return mercOf(s, u.bear);
  if (u.mid != null) return mercOf(s, u.mid);
  return null;
}
DS.wiWhoU = whoU;

// ───────── ① 숨은 인연 ─────────
// pas: d 주는 피해 · r 받는 피해 · h 받는 회복 · g 필살 게이지 차는 빠르기 (모두 % · 3·4단계 삼합 효과 무리) · echo: 필살기를 쓰면 함께 나선 나머지의 필살 게이지 +
var BOND = DS.WI_BOND = [
  { k: 'peach', n: '도원결의', ids: ['liubei', 'guanyu', 'zhangfei'], fl: '복숭아꽃 아래에서 맺은 세 형제의 약속', pas: { d: 8, r: 6 } },
  { k: 'three', n: '세 번의 큰 승리', ids: ['euljimundeok', 'gangkamchan', 'yisunsin'], fl: '살수와 귀주와 한산의 이름', pas: { d: 8, g: 10 } },
  { k: 'doctors', n: '세 명의', ids: ['heojun', 'huatuo', 'janggeum'], fl: '세 사람의 손이 한 사람을 살린다', pas: { h: 12, r: 6 } },
  { k: 'joseon', n: '조선의 손', ids: ['sejong', 'jangyeongsil', 'jeongyakyong'], fl: '글과 별과 도르래', pas: { g: 12, d: 6 } },
  { k: 'goguryeo', n: '고구려의 하늘', ids: ['jumong', 'gwanggaeto', 'euljimundeok'], fl: '활과 말과 물이 한 하늘 아래', pas: { d: 8, r: 4, g: 6 } },
  { k: 'force', n: '빛과 어둠', ids: ['yoda', 'darthvader'], lord: '스카이워커', fl: '스승과 제자, 그리고 그 핏줄', pas: { d: 8, r: 8 } },
  { k: 'ice', n: '불과 얼음', ids: ['daenerys', 'jonsnow'], lord: '타르가르옌', fl: '용의 불과 북쪽의 눈', pas: { d: 10, r: 4 } },
  { k: 'breath', n: '물의 호흡', ids: ['tanjiro'], lord: '카마도', mar: 1, fl: '카마도의 숨과 바다의 물결', pas: { d: 6, g: 12 } },
  // 2.19: 셋째 묶음
  { k: 'camelot', n: '왕과 두 주술사', ids: ['arthur', 'lancelot', 'merlin'], fl: '둥근 탁자에 앉은 왕과 창잡이와 선생님', pas: { d: 8, r: 6 } },
  { k: 'troy', n: '벽 앞의 세 사람', ids: ['hector', 'achilles', 'odysseus'], fl: '벽 앞에서 물러서지 않은 세 영웅', pas: { d: 10, g: 6 } },
  { k: 'imjin', n: '임진년의 의병', ids: ['gwonyul', 'gwakjaeu', 'samyeong'], fl: '행주의 돌, 붉은 옷, 승병의 주먹', pas: { r: 8, d: 6 } },
  { k: 'fists', n: '세 주먹', ids: ['brucelee', 'choibaedal', 'ali'], fl: '물과 스매시와 감사의 주먹', pas: { d: 8, g: 10 } }
];
DS.WI_BOND_P = { echo: 12 };
// 5.26.0 작품 인연 (DS.WI_WORK): 같은 작품에서 온 위인 셋 이상(need)이 한 집에 살아 있으면 맺어진다. 사람은 정해져 있지 않다 (그 작품의 누구든).
//   덤과 필살기 메아리, 처음 맺어질 때의 장면, 저장 칸(save.wtr)은 숨은 인연과 같다. 숨은 인연의 수(DS.WI_BOND)에는 넣지 않는다.
//   사람은 위인 표의 묶음 이름(era.set)으로 모으고(sets), 묶음 이름이 다른 이는 id 로 더한다(add). 셋이 안 되는 작품은 인연이 없다.
var WORK_NEED = 3;
var WORK_DEF = [
  ['w_op', '원피스', '한 배를 탄 사이', '같은 바다에서 다투고 웃던 사이', { d: 8, r: 6 }, ['위대한 항로', '원피스', '밀짚 해적단', '해군 본부'], ['luffy', 'chopper']],
  ['w_nrt', '나루토', '불의 의지', '마을을 지키려는 마음이 대를 잇는다', { d: 8, g: 10 }, ['나뭇잎 마을'], ['naruto']],
  ['w_jjk', '주술회전', '저주를 푸는 사람들', '무서운 것을 대신 맡는 사람들', { g: 12, d: 6 }, ['주술 고등', '주술회전'], []],
  ['w_kny', '귀멸의 칼날', '해가 뜰 때까지', '밤을 버티면 아침이 온다', { r: 8, d: 6 }, ['귀살대', '귀멸의 칼날'], ['tanjiro']],
  ['w_blc', '블리치', '영혼의 칼', '칼의 이름을 부르면 대답이 온다', { d: 8, g: 10 }, ['호정 13대', '블리치'], []],
  ['w_hxh', '헌터헌터', '사냥꾼 시험', '시험에 붙었고 친구도 얻었다', { g: 12, d: 6 }, ['헌터헌터', '헌터 협회'], []],
  ['w_mha', '나의 히어로 아카데미아', '더 멀리', '한계 너머로 한 걸음 더', { d: 8, r: 6 }, ['히어로 아카데미아', '웅영 고등학교'], []],
  ['w_aot', '진격의 거인', '심장을 바쳐라', '벽 밖으로 나가는 사람들의 인사', { r: 8, d: 6 }, ['조사병단', '진격의 거인'], []],
  ['w_db', '드래곤볼', '일곱 구슬', '다 모으면 소원 하나', { d: 8, g: 10 }, ['일곱 구슬'], []],
  ['w_frn', '장송의 프리렌', '용사 일행', '십 년의 여행이 평생을 바꿨다', { h: 12, r: 6 }, ['용사 일행'], []],
  ['w_slv', '나 혼자만 레벨업', '그림자 군단', '부르면 일어나는 이들', { d: 8, r: 6 }, ['한국 헌터 협회'], []],
  ['w_orv', '전지적 독자 시점', '끝까지 읽은 사람', '이야기의 끝을 아는 세 사람', { g: 12, d: 6 }, ['멸망한 세계'], []],
  ['w_tog', '신의 탑', '탑을 오르는 셋', '악어와 거북이와 파란 머리', { r: 8, d: 6 }, ['탑'], []],
  ['w_dly', '아기공룡 둘리', '고길동네 식구', '쫓아내도 쫓아내도 식구', { h: 12, r: 6 }, ['쌍문동'], []],
  ['w_csm', '체인소 맨', '악마 사냥꾼', '월급날을 기다리는 사냥꾼들', { d: 8, g: 10 }, ['악마 사냥꾼'], []],
  ['w_fma', '강철의 연금술사', '같은 값', '얻으려면 같은 값을 치른다', { r: 8, d: 6 }, ['연금술사 형제'], ['schweitzer']],
  ['w_avg', '어벤져스', '다 모였다', '따로 싸우던 이들이 한자리에', { d: 8, r: 6 }, ['어벤져스'], []],
  ['w_xmn', '엑스맨', '남다른 아이들', '남다르다는 것이 힘이 되는 학교', { g: 12, d: 6 }, ['엑스맨'], []],
  ['w_tbt', '썬더볼츠', '어쩌다 한 편', '영웅은 아니어도 할 일은 한다', { r: 8, d: 6 }, ['썬더볼츠'], []],
  ['w_ff4', '판타스틱 4', '첫 번째 가족', '싸워도 저녁은 같이 먹는다', { h: 12, r: 6 }, ['판타스틱 4'], []],
  ['w_wkd', '와칸다와 탈로칸', '두 나라', '숲의 나라와 바다의 나라', { d: 8, r: 6 }, ['와칸다와 탈로칸'], []],
  ['w_dc', '정의의 동맹', '정의의 동맹', '밤과 낮과 번개가 한편', { d: 8, g: 10 }, ['정의의 동맹'], []],
  ['w_hp', '해리 포터', '마법 학교', '기숙사는 달라도 식탁은 하나', { g: 12, d: 6 }, ['마법 학교'], []],
  ['w_lotr', '반지의 제왕', '반지 원정대', '아홉이 떠났다. 길은 멀다', { r: 8, d: 6 }, ['반지 원정대'], ['legolas', 'gandalf']],
  ['w_sw', '스타워즈', '머나먼 은하', '아주 먼 옛날, 아주 먼 곳에서', { d: 8, r: 6 }, ['머나먼 은하'], ['yoda', 'darthvader']],
  ['w_dawn', '새벽 수호대', '새벽 수호대', '전민동의 첫 불빛을 지키는 넷', { r: 8, d: 6 }, ['새벽 수호대'], []],
  ['w_moon', '달그늘 문파', '달그늘 문파', '달이 지면 일하는 사람들', { g: 12, d: 6 }, ['달그늘 문파'], []],
  ['w_sail', '붉은돛 해적단', '붉은돛 해적단', '붉은 돛 하나에 탄 셋', { d: 8, g: 10 }, ['붉은돛 해적단'], []],
  ['w_got', '왕좌의 게임', '일곱 왕국', '겨울이 오면 누구나 불가로 모인다', { r: 8, d: 6 }, ['칠왕국'], ['jonsnow', 'daenerys']],
  ['w_cnn', '명탐정 코난', '탐정 사무소', '범인은 이 안에 있다. 우리도 이 안에 있다', { g: 12, d: 6 }, ['탐정 사무소'], []],
  ['w_aqua', '아쿠아맨', '바닷속 왕국', '파도 밑에서도 집안싸움은 시끄럽다', { d: 8, r: 6 }, ['바닷속 동아리'], []]
];
var WORK = DS.WI_WORK = [];
WORK_DEF.forEach(function (X) {
  var ids = LIST.filter(function (w) { return w && okId(w.id) && (X[6].indexOf(w.id) >= 0 || ((w.era && w.era.set) || []).some(function (t) { return X[5].indexOf(t) >= 0; })); }).map(function (w) { return w.id; });
  if (ids.length >= WORK_NEED) WORK.push({ k: X[0], work: X[1], n: X[2], fl: X[3], pas: X[4], ids: ids, need: WORK_NEED });
});
// 5.44.0 단짝 인연 (DS.WI_DUO): 위인이 둘뿐인 작품은 그 둘이 한 집에 살아 있으면 맺어진다. 틀은 작품 인연과 같고(need 2 · duo 1),
//   덤은 작품 인연의 절반이며 필살기 메아리도 절반이다 (DS.WI_BOND_P.duoEcho). 작품 인연의 수(DS.WI_WORK)에는 넣지 않는다.
//   사람은 묶음 이름(era.set)으로 찾는다. 그 묶음의 위인이 둘보다 적으면 만들지 않는다. 100명이 새로 와서 셋이 된 묶음도 그 가운데 둘이면 맺어진다 (예전에 맺은 단짝이 풀리지 않게).
var DUO_DEF = [
  ['d_hero', '영웅 협회', '한 방과 소문', '한 사람은 정말로 세고 한 사람은 소문이 세다', { d: 4, r: 3 }],
  ['d_snow', '겨울 왕국', '녹지 않는 눈사람', '여름을 좋아하는 눈사람과 그를 빚은 사람', { h: 6, r: 3 }],
  ['d_star', '별의 핏줄', '멈춘 시간', '멈춘 시간 속에서 둘만 움직인다', { d: 4, g: 5 }],
  ['d_home', '위장 가족', '비밀 많은 식구', '서로 숨기는 것이 많아도 식구는 식구', { r: 4, d: 3 }],
  ['d_play', '뽀롱뽀롱 숲', '노는 게 제일', '싸워도 다음 날이면 또 같이 논다', { h: 6, r: 3 }],
  ['d_card', '화투판', '마지막 한 장', '마지막 한 장에 다 건 두 사람', { d: 4, g: 5 }],
  ['d_dead', '저승 삼차사', '저승길 길잡이', '손을 잡고 일곱 문을 함께 지난다', { r: 4, d: 3 }],
  ['d_tea', '귀족', '주인과 집사', '차는 늘 알맞게 식혀서 낸다', { g: 6, d: 3 }],
  ['d_toy', '장난감 방', '보안관과 우주 대원', '한 상자에 사는 두 장난감', { d: 4, r: 3 }],
  ['d_bog', '늪', '늪의 두 친구', '시끄러운 친구와 조용히 살고 싶은 친구', { r: 4, d: 3 }],
  ['d_fam', '초능력 식구', '힘센 아빠와 늘어나는 엄마', '집안일도 나쁜 놈도 둘이 나눠 맡는다', { d: 4, r: 3 }],
  ['d_city', '동물들의 도시', '토끼 경찰과 여우', '누구나 무엇이든 될 수 있는 도시의 짝', { g: 6, d: 3 }],
  ['d_noodle', '평화의 골짜기', '국수와 표범', '같은 스승 밑에서 다른 길을 간 둘', { d: 4, g: 5 }],
  ['d_never', '네버랜드', '요정 가루와 갈고리', '시계 소리가 나면 한 사람만 웃는다', { g: 6, d: 3 }, ['peterpan']],
  ['d_lune', '달빛 세일러', '달과 토성', '달이 지켜 주면 토성도 낫을 내려놓는다', { h: 6, r: 3 }],
  ['d_high', '고등학교 무술 대회', '첫 상대', '한 번 붙어 보면 친구가 된다', { d: 4, r: 3 }],
  ['d_note', '검은 공책', '사과 한 알', '공책을 주운 사람과 떨어뜨린 사람', { d: 4, g: 5 }]
];
// 8.6.0 작품 단짝의 첫마디. 누가 만나도 말이 통하게 모두에게 한마디씩 있다. 우리가 새로 쓴 말만 (원작의 대사는 옮기지 않는다)
var DUO_TALK = {
  d_hero: [['saita', '장 보러 가는 길인데, 금방 끝나지?'], ['king', '이 쿵쿵 소리? 내 심장이다. 무서운 건 아니다.'], ['mumen', '늦었습니다! 자전거 바퀴에 바람이 빠져서요!'], ['tatsumaki', '다들 비켜. 혼자 하는 게 빨라.'], ['garou', '센 놈이 이렇게 많아? 오늘 운이 좋네.']],
  d_snow: [['elssa', '또 녹으면 다시 빚어 줄게.'], ['olaf', '그럼 이번엔 키도 조금만 늘려 주세요!']],
  d_star: [['jotaro', '말이 길면 해가 진다. 가자.'], ['dio', '시계는 보지 마라. 지금이 몇 시인지는 내가 정한다.'], ['polnareff', '둘이 그렇게 노려보지 마! 나까지 굳잖아!'], ['josuke', '다치면 말해요. 머리 모양 흉만 안 보면 고쳐 줄게요.']],
  d_home: [['yor', '저녁은 제가 할게요. 이번에는 안 태울게요.'], ['anya', '아냐는 땅콩이면 돼!']],
  d_play: [['pororo', '오늘은 눈싸움 말고 진짜 싸움이래!'], ['crong', '크롱! 크롱크롱!']],
  d_card: [['goni', '이번 판은 내가 먼저 뗀다.'], ['agwi', '손이 떨리는데? 천천히 해라.']],
  d_dead: [['dukchun', '저 사람들, 아직 명부에 이름이 없어요.'], ['gangrim', '앞만 보고 걸어라. 뒤는 내가 본다.'], ['haewonmaek', '그럼 오늘은 칼 말고 입만 써도 됩니까?']],
  d_tea: [['rai', '차가 아직 뜨겁군.'], ['frank', '싸움이 끝나면 딱 맞게 식어 있을 겁니다.']],
  d_toy: [['woody', '상자 밖은 오랜만이야. 다들 발밑 조심해!'], ['buzz', '여기가 새 행성인가? 공기는 괜찮군.'], ['jessie', '달리기라면 자신 있어! 누가 먼저 갈래?']],
  d_bog: [['donkey', '우리 같이 가는 거지? 노래해도 되지?'], ['shrek', '노래는 안 돼. 따라오는 건 봐준다.'], ['puss', '나는 발소리가 안 난다오. 장화를 신었는데도.']],
  d_fam: [['incredible', '허리띠가 좀 끼는군. 그래도 간다!'], ['elasti', '오른쪽은 내가 볼게. 여기서도 손이 닿거든.'], ['dash', '아직도 출발 안 했어? 난 벌써 다녀왔어!']],
  d_city: [['judy', '출동이에요! 안전띠 매요!'], ['nick', '우리 걸어가는 건데, 안전띠를 어디에 매?']],
  d_noodle: [['po', '싸우기 전에 국수 한 그릇만 먹으면 안 돼요?'], ['tailung', '두 그릇 먹어라. 그래도 내가 이긴다.'], ['tigress', '둘 다 입보다 발이 먼저다.'], ['shifu', '조용히. 찻잔에 물결이 일었다.']],
  d_never: [['peterpan', '하늘로 가면 금방이야. 걱정은 두고 와!'], ['tinker', '가루는 한 사람에 한 줌만이야!'], ['captainhook', '똑딱 소리가 들리면 나는 먼저 가겠네.']],
  d_lune: [['sera', '무서워도 같이 서면 괜찮아.'], ['saturn', '네가 앞에 서면, 나는 낫을 내려놓을게.']],
  d_high: [['mori', '한 판 더 붙자! 아, 오늘은 같은 편이지?'], ['daewi', '같은 편일 때가 더 힘들어. 너를 말려야 하니까.']],
  d_note: [['light', '이름은 묻지 마. 묻는 건 내가 한다.'], ['ryuk', '사과 있어? 있으면 구경하고 갈게.']]
};
var DUO = DS.WI_DUO = [];
DUO_DEF.forEach(function (X) {
  var ids = LIST.filter(function (w) { return w && okId(w.id) && (((w.era && w.era.set) || []).indexOf(X[1]) >= 0 || (X[5] || []).indexOf(w.id) >= 0); }).map(function (w) { return w.id; });
  if (ids.length >= 2 && !ids.some(function (id) { return WORK.some(function (B) { return B.ids.indexOf(id) >= 0; }); })) DUO.push({ k: X[0], work: X[1], n: X[2], fl: X[3], pas: X[4], ids: ids, need: 2, duo: 1, talk: (DUO_TALK[X[0]] || []).filter(function (t) { return ids.indexOf(t[0]) >= 0; }) });
});
// 6.4.0 옛사람 단짝: 역사와 옛이야기 속에서 이어지는 짝. 사람은 정해져 있고(ids), 처음 맺어질 때 서로 한마디씩 한다(talk). 덤의 크기는 다른 단짝과 같다.
//   [열쇠, 어디의 단짝, 이름, 한 줄, 덤, [[위인, 말], …]]. 셋이면 그 가운데 둘만 있어도 맺어지고, 있는 사람만 말한다.
var OLD_DEF = [
  ['h_silla', '서라벌', '도로 띄운 별', '별이 떨어진 밤, 연에 불을 달아 도로 띄웠다', { r: 4, d: 3 }, [['seondeok', '별이 떨어졌다. 다들 내가 진다고 하는구나.'], ['kimyusin', '연에 불을 달아 도로 올려 두었습니다.']]],
  ['h_teach', '묘향산', '스승과 제자', '나라가 어려울 때 두 스님이 산에서 내려왔다', { h: 6, r: 3 }, [['seosan', '나는 늙었다. 앞은 네가 서거라.'], ['samyeong', '스승님은 천천히 오십시오. 길은 제가 내겠습니다.']]],
  ['h_visit', '초가집', '세 번 찾아간 집', '세 번째에야 문이 열렸다', { g: 6, d: 3 }, [['liubei', '오늘도 안 계시면 네 번째 오려고 했습니다.'], ['zhugeliang', '계속 있었습니다. 낮잠이 조금 길었지요.']]],
  ['h_imjin', '임진년', '땅과 바다', '한 사람은 산성에서, 한 사람은 바다에서 버텼다', { r: 4, d: 3 }, [['gwonyul', '땅은 내가 막겠소.'], ['yisunsin', '그럼 바다는 걱정 마십시오.']]],
  ['h_wall', '고구려 성벽', '강과 성', '큰 군대가 두 번 왔고, 두 번 다 돌아갔다', { r: 4, d: 3 }, [['euljimundeok', '강이 얕아 보이면 다들 그냥 건너더군.'], ['yangmanchun', '성이 낮아 보이면 다들 그냥 올라옵니다.']]],
  ['h_horse', '고구려 들판', '왕의 말, 온달의 말', '비쩍 마른 말도 잘 먹이면 바람처럼 달린다', { d: 4, r: 3 }, [['ondal', '비쩍 마른 말을 사다 먹였더니 이 녀석이 됐습니다.'], ['gwanggaeto', '그 말, 나도 탐나는구나.']]],
  ['h_goryeo', '고려 바다', '배와 화약', '배로 나라를 연 사람과 그 배에 화포를 실은 사람', { d: 4, g: 5 }, [['wanggeon', '나는 배를 타고 나라를 열었네.'], ['choemuseon', '그 배에 화포를 실어 두었습니다. 귀 막으십시오.']]],
  ['h_star', '고려 싸움터', '별과 성벽', '별이 떨어진 집의 아이와 성벽을 혼자 오른 장수', { d: 4, r: 3 }, [['gangkamchan', '내가 태어난 집에 별이 떨어졌다더군.'], ['cheokjungyeong', '저는 별은 모릅니다. 성벽만 올랐습니다.']]],
  ['h_clock', '경복궁', '스스로 울리는 시계', '임금이 묻고, 기술자가 만들었다', { g: 6, d: 3 }, [['sejong', '밤에도 지금이 몇 시인지 알 수 있겠느냐?'], ['jangyeongsil', '물이 알아서 종을 치게 하겠습니다.']]],
  ['h_isle', '우리 바다', '바다를 지킨 사람들', '한 사람은 해적을 쫓았고, 한 사람은 섬을 지키러 배를 탔다', { r: 4, d: 3 }, [['jangbogo', '해적은 내가 다 쫓아냈네.'], ['anyongbok', '저는 배 타고 가서 따졌습니다. 우리 섬이라고요.']]],
  ['h_book', '약방', '책과 사람', '한 사람은 약을 책에 적었고, 한 사람은 사람마다 다른 몸을 보았다', { h: 6, r: 3 }, [['heojun', '약은 책에 다 적어 두었네.'], ['leejema', '저는 책보다 사람부터 읽습니다. 다 다르거든요.']]],
  ['h_care', '아픈 사람 곁', '등불과 죽 한 그릇', '밤에는 등불이 돌고, 아침에는 죽이 끓는다', { h: 6, r: 3 }, [['nightingale', '밤에는 제가 돌아볼게요.'], ['janggeum', '그럼 아침 죽은 제가 끓일게요.']]],
  ['h_wing', '하늘', '날고 싶은 사람들', '한 사람은 날개를 그렸고, 한 사람은 수레를 띄웠다', { g: 6, d: 3 }, [['davinci', '그림으로는 벌써 날아 봤소.'], ['jeongpyeonggu', '저는 타 봤습니다. 내릴 때가 문제더군요.']]],
  ['h_thief', '의적', '의로운 도둑', '부자의 창고가 비면 가난한 집 앞에 쌀이 놓였다', { g: 6, d: 3 }, [['robinhood', '나는 쫓기면 숲에 숨지.'], ['honggildong', '저는 여덟 명이 됩니다. 일곱은 가짜고요.']]],
  ['h_magic', '도술', '털 한 올, 그림 한 장', '둘이 술래잡기를 하면 아무도 못 찾는다', { d: 4, g: 5 }, [['sunwukong', '나는 털을 뽑아 나를 백 명 만든다.'], ['jeonwoochi', '나는 그림 속으로 숨소. 털은 안 아깝소?']]],
  ['h_armor', '갑옷', '투구 속의 얼굴', '투구를 벗자 모두가 놀랐다', { d: 4, r: 3 }, [['mulan', '나는 아버지 대신 나왔어.'], ['jeanne', '나는 부르는 소리를 듣고 나왔어. 안 무서웠어?']]],
  ['h_king', '정복자', '앞사람의 이야기', '뒤에 온 사람은 앞사람의 이야기를 읽느라 밤을 새웠다', { d: 4, g: 5 }, [['alexander', '땅끝까지 가 보려 했는데, 끝이 없더군.'], ['caesar', '알렉산드로스가 다 이긴 나이에 나는 아무것도 못 했소. 울었지.'], ['napoleon', '그 이야기, 어릴 때 다 읽었습니다.']]],
  ['h_light', '실험실', '사과와 빛', '궁금한 것이 있으면 잠이 안 온다', { g: 6, d: 3 }, [['newton', '사과가 왜 떨어지나 생각하다 밤을 새웠소.'], ['curie', '저는 그 밤에 빛나는 돌을 보고 있었어요.']]],
  ['h_steed', '삼국지', '붉은 말과 흰 말', '하루에 천 리를 가는 말과 아기를 안고 달린 장수', { d: 4, r: 3 }, [['lubu', '내 말이 세상에서 제일 빠르다.'], ['zhaoyun', '제 말은 아기가 안 깨게 달립니다.']]],
  ['h_night', '옛날이야기', '산속의 두 친구', '밤길에 만나면 하나는 묻고 하나는 씨름하자고 한다', { d: 4, g: 5 }, [['gumiho', '간은 이제 안 먹어. 끊었어.'], ['dokkaebi', '잘됐다. 메밀묵 먹고 씨름하자!']]],
  ['h_lotus', '하늘과 바다', '날개옷과 연꽃', '한 사람은 하늘에서 내려왔고, 한 사람은 바다에서 올라왔다', { h: 6, r: 3 }, [['seonnyeo', '저는 하늘에서 내려왔어요.'], ['simcheong', '저는 바다에서 올라왔어요. 연꽃을 타고요.']]]
];
OLD_DEF.forEach(function (X) {
  var ids = X[5].map(function (t) { return t[0]; }).filter(okId);
  if (ids.length >= 2 && !ids.some(function (id) { return WORK.some(function (B) { return B.ids.indexOf(id) >= 0; }); })) DUO.push({ k: X[0], work: X[1], n: X[2], fl: X[3], pas: X[4], ids: ids, need: 2, duo: 1, old: 1, talk: X[5] });
});
// 처음 만나 나누는 말: 지금 이 집에 있는 사람의 것만 차례대로 (없으면 '')
DS.wbTalk = function (s, B, all) {
  if (!B || !B.talk) return ''; var mine = all ? B.ids : DS.wbMine(s, B), L = B.talk.filter(function (t) { return mine.indexOf(t[0]) >= 0; }); if (L.length < 2) return ''; if (!all) L = L.slice(0, 3);      // 장면에서는 셋까지, 도감에서는 모두
  return '<div class="wbtalk">' + L.map(function (t, i) { return '<p class="' + (i % 2 ? 'r' : 'l') + '" style="--i:' + i + '"><b>' + esc0(W[t[0]].n) + '</b><span>' + esc0(t[1]) + '</span></p>'; }).join('') + '</div>';
};
DS.WI_BOND_P.duoEcho = 6;
var BK = {}; BOND.forEach(function (B) { BK[B.k] = B; }); WORK.forEach(function (B) { BK[B.k] = B; }); DUO.forEach(function (B) { BK[B.k] = B; });
DS.wbByKey = function (k) { return typeof k === 'string' && own(BK, k) ? BK[k] : null; };
// 그 인연을 부르는 말 · 메아리의 크기
DS.wbKind = function (B) { return !B ? '' : B.duo ? '단짝 인연' : B.need ? '작품 인연' : '숨은 인연'; };
DS.wbEchoN = function (B) { return B && B.duo ? DS.WI_BOND_P.duoEcho : DS.WI_BOND_P.echo; };
// 도감과 기술 구경에서 같은 명단을 쓴다. 별도 이름표로 더한 위인도 빠뜨리지 않는다.
DS.wbWorkOf = function (id) {
  for (var i = 0; i < WORK.length; i++) if (WORK[i].ids.indexOf(id) >= 0) return WORK[i];
  for (i = 0; i < DUO.length; i++) if (DUO[i].ids.indexOf(id) >= 0) return DUO[i];      // 5.44.0: 단짝도 (need 2 · duo 1)
  return null;
};
// 그 인연의 사람 가운데 지금 이 집에 살아 있는 위인
DS.wbMine = function (s, B) { return (B && B.ids || []).filter(function (id) { return okId(id) && DS.wiLive && DS.wiLive(s, id); }); };
function heroCh(s) { var h = s && s.chars && s.chars[s.hero]; return h && !h.vac ? h : null; }
function lordHouse(s) { var h = heroCh(s); if (!h) return ''; try { return DS.houseSur ? DS.houseSur(s, h) : ''; } catch (x) { return ''; } }
function base(c) { return DS.trioBase ? DS.trioBase(c) : c; }
function marHouse(s) { return (DS.charList ? DS.charList(s) : []).some(function (c) { return c && !c.vac && base(c.cls) === 'mar'; }); }
// 그 인연이 지금 이 집에서 맺어져 있는가
DS.wbOn = function (s, B) {
  if (!s || !B) return false;
  if (B.need) return DS.wbMine(s, B).length >= B.need;      // 작품 인연: 그 작품의 누구든 셋
  if (!B.ids.every(function (id) { return okId(id) && DS.wiLive && DS.wiLive(s, id); })) return false;
  if (B.lord && lordHouse(s) !== B.lord) return false;
  if (B.mar && !marHouse(s)) return false;
  return true;
};
DS.wbList = function (s) { return BOND.concat(WORK, DUO).filter(function (B) { return DS.wbOn(s, B); }); };
function seenB(s, k) { return !!(s && Array.isArray(s.wtr) && s.wtr.indexOf(k) >= 0); }
DS.wbSeen = seenB;
function markB(s, k) { if (!s || !BK[k] || seenB(s, k)) return false; if (!Array.isArray(s.wtr)) s.wtr = []; s.wtr.push(k); return true; }
// 그 인연의 사람이 싸움터에 선 유닛인가
function memberOf(s, B, u) {
  if (u.side !== 'ally' || u.dead || u.shade || u.arena) return false;
  var w = whoU(s, u);
  if (w && okId(w.wi) && B.ids.indexOf(w.wi) >= 0) return true;
  if (B.lord && u.role === 'cmd' && +u.ch === +s.hero) return true;
  if (B.mar && u.role === 'cmd' && base(u.cls) === 'mar') return true;
  return false;
}
DS.wbPasTxt = function (B) {
  var p = B.pas || {}, out = [];
  if (p.d) out.push('주는 피해 +' + p.d + '%'); if (p.r) out.push('받는 피해 −' + p.r + '%'); if (p.h) out.push('받는 회복 +' + p.h + '%'); if (p.g) out.push('필살 게이지 +' + p.g + '%');
  return out.join(', ');
};
function clearWb(sim) { sim.units.forEach(function (u) { if (u._wb) delete u._wb; }); sim._wbOn = null; }
// 싸움 앞에 단다 (DS.trioArm 바로 뒤 · 화면 · 봇 · 물결이 같은 길)
DS.wbArm = function (sim, s) {
  if (!sim || !sim.units) return [];
  clearWb(sim); sim._wbS = s || null;
  if (!s || sim.mode === 'town' || sim.units.some(function (u) { return u.arena; })) return [];
  var on = DS.wbList(s), live = DS.wkLive ? DS.wkLive() : null, real = !(live && live.clone === s), fresh = [];
  on.forEach(function (B) {
    var us = sim.units.filter(function (u) { return memberOf(s, B, u); });
    us.forEach(function (u) {
      var p = B.pas || {}, o = u._wb || (u._wb = { d: 0, r: 0, h: 0, g: 0, k: [] });
      o.d = Math.max(o.d, (p.d || 0) / 100); o.r = Math.max(o.r, (p.r || 0) / 100); o.h = Math.max(o.h, (p.h || 0) / 100); o.g = Math.max(o.g, (p.g || 0) / 100);
      if (o.k.indexOf(B.k) < 0) o.k.push(B.k);
    });
    if (real && markB(s, B.k)) fresh.push(B);
  });
  sim._wbOn = on.map(function (B) { return B.k; });
  if (fresh.length) { sim.emit({ t: 'wbFound', ks: fresh.map(function (B) { return B.k; }) }); if (DS.wbShowLater) DS.wbShowLater(fresh); }
  return on;
};
var ta0 = DS.trioArm;
if (ta0) DS.trioArm = function (sim, s) { var r = ta0.apply(this, arguments); try { DS.wbArm(sim, s); } catch (x) { if (DS.DEBUG) throw x; } return r; };

// ───────── ② 핏줄 · ③ 위인의 유품: 숨결 ─────────
DS.WB_ECHO = { k: [1, 0.6, 0.3], hl: 0.5, g: 0.06, d: 0.04, r: 0.03, h: 0.08, sum: 0.04 };
// 그 위인의 필살기 꼴에서 숨결 한 가지: 치는 기술 → 주는 피해 · 고치는 기술 → 받는 회복 · 지키는 기술 → 받는 피해 · 부르는 기술 → 필살 게이지 더
function echoKind(id) { var w = W[id], e = w && w.sk && w.sk.eff && w.sk.eff[0]; if (!e) return 'd'; if (e.t === 'heal' || e.t === 'cleanse') return 'h'; if (e.t === 'summon') return 'g'; if (e.t === 'buff' && (e.p || 0) > 0) return 'r'; return 'd'; }
function echoOf(id, k) {
  var E = DS.WB_ECHO, f = echoKind(id), o = { i: id, k: k, f: f, g: E.g * k, d: 0, r: 0, h: 0 };
  if (f === 'g') o.g += E.sum * k; else o[f] = E[f] * k;
  return o;
}
DS.wbEcho = echoOf;
DS.wbEchoTxt = function (e) {
  if (!e) return ''; var out = [], pc = function (v) { return Math.round(v * 1000) / 10; };
  if (e.d) out.push('주는 피해 +' + pc(e.d) + '%'); if (e.r) out.push('받는 피해 −' + pc(e.r) + '%'); if (e.h) out.push('받는 회복 +' + pc(e.h) + '%'); if (e.g) out.push('필살 게이지 +' + pc(e.g) + '%');
  return out.join(', ');
};
// 핏줄: 그 사람에게 남은 위인의 피 { i, g } (위인 자신 · 넷째 대부터는 null). 적힌 칸(p.wb)이 먼저, 없으면 부모를 거슬러 올라가 본다
function wiOfP(s, q) { return DS.wiOfP ? DS.wiOfP(s, q) : (q && okId(q.wi) ? q.wi : ''); }
function wbOf(s, p) {
  if (!p || typeof p !== 'object' || wiOfP(s, p)) return null;
  if (p.wb && okId(p.wb.i) && p.wb.g >= 1 && p.wb.g <= 3) return { i: p.wb.i, g: p.wb.g };
  var P = LP(s), lv = [p], seen = {}; seen[p.id] = 1;
  for (var d = 1; d <= 3; d++) {
    var nx = [];
    for (var i = 0; i < lv.length; i++) (lv[i].pa || []).forEach(function (id) { var q = P[id]; if (q && !seen[q.id]) { seen[q.id] = 1; nx.push(q); } });
    for (var j = 0; j < nx.length; j++) { var wi = wiOfP(s, nx[j]); if (wi) return { i: wi, g: d }; }
    lv = nx; if (!lv.length) break;
  }
  return null;
}
DS.wbOf = function (s, pid) { return wbOf(s, LP(s)[pid]); };
DS.wbTag = function (s, pid) { var b = DS.wbOf(s, pid); return b ? W[b.i].n + '의 ' + b.g + '대손' : ''; };
// 아이가 태어나면 적어 둔다 (가계도의 앞 대가 걷혀도 남게)
var lby0 = DS.linBirthYear;
if (lby0) DS.linBirthYear = function (s) {
  var evs = lby0.apply(this, arguments);
  try { (evs || []).forEach(function (e) { if (!e || e.t !== 'birth') return; var p = LP(s)[e.a]; if (!p || p.wb) return; var b = wbOf(s, p); if (b) p.wb = b; }); } catch (x) { if (DS.DEBUG) throw x; }
  return evs;
};
function pEcho(s, who) {
  var p = who && who.pid ? LP(s)[who.pid] : null, b = wbOf(s, p);
  return b ? echoOf(b.i, DS.WB_ECHO.k[b.g - 1] || 0) : null;
}
function hlEcho(s, ch) {
  var best = null;
  ['w', 'a'].forEach(function (sl) { var h = ch && ch[sl] && DS.hlOf ? DS.hlOf(s, ch[sl]) : null; if (h && okId(h.wi) && !best) best = echoOf(h.wi, DS.WB_ECHO.hl); });
  return best;
}
function addE(a, b) { if (!a) return b; if (!b) return a; return { i: a.i, k: a.k, f: a.f, i2: b.i, g: a.g + b.g, d: a.d + b.d, r: a.r + b.r, h: a.h + b.h }; }
(DS.UNIT_KEYS = DS.UNIT_KEYS || []).push('wiE');
var cs0 = DS.cmdSpec;
if (cs0) DS.cmdSpec = function (ch, hero, who) {
  var u = cs0.apply(this, arguments);
  try { var s = DS.G && DS.G.save; if (u && s && ch && ch.id != null && s.chars && s.chars[ch.id] === ch) { var e = addE(pEcho(s, who), hlEcho(s, ch)); if (e) u.wiE = e; } } catch (x) { if (DS.DEBUG) throw x; }
  return u;
};
var ms0 = DS.mercSpec;
if (ms0) DS.mercSpec = function (ch, m) {
  var u = ms0.apply(this, arguments);
  try { var s = DS.G && DS.G.save; if (u && s && m && mercOf(s, m.id) === m) { var e = pEcho(s, m); if (e) u.wiE = e; } } catch (x) { if (DS.DEBUG) throw x; }
  return u;
};
// 위인의 유품: 떠난 이가 위인이면 유품 줄에 적는다
var hm0 = DS.hlMake;
if (hm0) DS.hlMake = function (s, ch, who) {
  var r = hm0.apply(this, arguments);
  try {
    if (r && r.id && s && s.gh && s.gh[r.id] && s.gh[r.id].hl) {
      var p = who && who.p ? LP(s)[who.p] : null, id = p && okId(p.wi) ? p.wi : '', wa = !!(p && p.wa);
      if (!id && DYING && (!who.p || !DYING.p || +DYING.p === +who.p)) { id = DYING.id; wa = !!DYING.wa; }
      if (id) { s.gh[r.id].hl.wi = id; if (wa) s.gh[r.id].hl.wa = 1; }
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
var hf0 = DS.hlFix;
if (hf0) DS.hlFix = function (s) {
  var keepW = {};
  try { if (s && s.gh && typeof s.gh === 'object') for (var id in s.gh) { var r = s.gh[id]; if (r && r.hl && typeof r.hl === 'object' && okId(r.hl.wi)) keepW[id] = { wi: r.hl.wi, wa: r.hl.wa ? 1 : 0 }; } } catch (x) { keepW = {}; }
  var out = hf0.apply(this, arguments);
  try { for (var k in keepW) { var q = s.gh && s.gh[k]; if (q && q.hl && typeof q.hl === 'object') { q.hl.wi = keepW[k].wi; if (keepW[k].wa) q.hl.wa = 1; } } } catch (x) {}
  return out;
};
var hh0 = DS.hlHtml;
if (hh0) DS.hlHtml = function (s, id) {
  var h = hh0.apply(this, arguments);
  try { var o = DS.hlOf ? DS.hlOf(s, id) : null; if (h && o && okId(o.wi)) { var e = echoOf(o.wi, DS.WB_ECHO.hl); h = h.replace(/<\/span>$/, '<small class="wbhl">위인의 숨결: ' + esc0(DS.wbEchoTxt(e)) + '</small></span>'); } } catch (x) {}
  return h;
};
function esc0(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

// ───────── 엔진: 덤 · 게이지 · 메아리 · 숙적의 이름 ─────────
var P = DS.Sim && DS.Sim.prototype;
if (P) {
  var calc0 = P.calc;
  P.calc = keep(function (u, v) {
    var d = calc0.apply(this, arguments);
    if (!(u && (u._wb || u.wiE)) && !(v && (v._wb || v.wiE))) return d;
    var k = 1;
    if (u._wb && u._wb.d) k *= 1 + u._wb.d; if (u.wiE && u.wiE.d) k *= 1 + u.wiE.d;
    if (v._wb && v._wb.r) k *= 1 - v._wb.r; if (v.wiE && v.wiE.r) k *= 1 - v.wiE.r;
    return k === 1 ? d : Math.max(1, Math.round(d * k));
  }, calc0);
  var uu0 = P.ultUp;
  P.ultUp = keep(function (u) { var r = uu0.apply(this, arguments); if (u && (u._wb || u.wiE)) r *= 1 + (u._wb ? u._wb.g : 0) + (u.wiE ? u.wiE.g || 0 : 0); return r; }, uu0);
  var hl0 = P.heal;
  P.heal = keep(function (v, amt) {
    if (v && (v._wb || v.wiE) && amt > 0) { var k = 1 + (v._wb ? v._wb.h : 0) + (v.wiE ? v.wiE.h || 0 : 0); if (k !== 1) { var a = Array.prototype.slice.call(arguments); a[1] = amt * k; return hl0.apply(this, a); } }
    return hl0.apply(this, arguments);
  }, hl0);
  var cast1 = P.cast;
  P.cast = keep(function (u, id) {
    var S = DS.SKILLS[id], uc0 = u ? u.uc : 0, ok = cast1.apply(this, arguments);
    if (ok && u && u._wb && S && S.ult && (uc0 || 0) >= 100) {      // 인연의 메아리: 함께 나선 나머지의 필살 게이지
      var ks = u._wb.k, self = this;
      this.units.forEach(function (v) {
        if (v === u || v.dead || !v._wb || !v.ult) return;
        var both = v._wb.k.filter(function (k) { return ks.indexOf(k) >= 0; }); if (!both.length) return;
        var add = both.some(function (k) { return !(BK[k] && BK[k].duo); }) ? DS.WI_BOND_P.echo : DS.WI_BOND_P.duoEcho;      // 5.44.0: 단짝만 이어져 있으면 절반
        v.uc = Math.min(100, (v.uc || 0) + add); self.emit({ t: 'wbEcho', id: v.id, by: u.id });
      });
    }
    return ok;
  }, cast1);
  var kill1 = P.kill;
  P.kill = keep(function (v, by) {
    var r = kill1.apply(this, arguments);
    try {
      if (v && v.dead && v.side === 'ally' && v.role === 'cmd' && by) {      // 숙적이 된 적: 쓰러뜨린 이가 위인이면 이름이 바뀐다
        var k = by; for (var n = 0; k && n < 3 && k.summoned && k.owner != null && this.byId[k.owner]; n++) k = this.byId[k.owner];
        var s = this._wbS || (this.nmx && this.nmx.save) || (DS.G && DS.G.sim === this ? DS.G.save : null), w = s ? whoU(s, v) : null;
        if (k && k.nmk && k.nmN && w && okId(w.wi)) {
          k.name = jo(W[w.wi].n, '을', '를') + ' 쓰러뜨린 ' + k.nmN; k.wiNv = w.wi;
          for (var i = this.ev.length - 1, j = 0; i >= 0 && j < 40; i--, j++) { var e = this.ev[i]; if (e && e.t === 'nem' && e.id === k.id && e.k === 'mark') e.name = k.name; }      // 웃으며 서는 글씨도 같은 이름
        }
      }
    } catch (x) { if (DS.DEBUG) throw x; }
    return r;
  }, kill1);
}
function rKey(R) { return R ? R.id + ':' + (R.w || 0) + ':' + (R.v ? R.v.length : 0) : ''; }
// 숙적의 이름 앞: 쓰러뜨린 위인 (적히기 전이면, 지금 가계에 죽음이 적히는 위인 · 이 죽음으로 생기거나 자란 숙적만)
DS.nemWiTitle = function (R) {
  var id = R && okId(R.wv) ? R.wv : '';
  if (!id && R && R.v && DYING && DYING.n0 && DYING.n0.indexOf(rKey(R)) < 0) id = DYING.id;
  return id ? jo(W[id].n, '을', '를') + ' 쓰러뜨린' : '';
};
// 숙적 줄에 쓰러뜨린 위인을 적는다 (가계에 죽음이 적힌 바로 뒤 · 가장 늦게 쓰러진 위인)
function nemTag(s) {
  var N = s && s.nem; if (!N || !Array.isArray(N.live)) return;
  var P2 = LP(s);
  N.live.forEach(function (R) {
    if (!R || !Array.isArray(R.v) || R.wv) return;
    for (var i = R.v.length - 1; i >= 0; i--) { var p = R.v[i] && P2[R.v[i].pid]; if (p && okId(p.wi)) { R.wv = p.wi; return; } }
  });
}
var DYING = null;      // 지금 가계에 죽음이 적히는 위인 (유품이 만들어질 때 읽는다 — 가계도 줄의 wi 는 그 뒤에 적힌다)
['linMercDied', 'linSettle'].forEach(function (k) {
  var f = DS[k]; if (!f) return;
  DS[k] = function (s, m) {
    var d0 = DYING, h = s && s.chars && s.chars[s.hero], w = k === 'linMercDied' ? m : h && h.ps;
    var N0 = s && s.nem && Array.isArray(s.nem.live) ? s.nem.live.map(rKey) : [];
    DYING = w && okId(w.wi) ? { id: w.wi, wa: w.wa ? 1 : 0, p: w.pid || (k === 'linSettle' && h ? h.pid : 0), n0: N0 } : null;
    var dy = DYING;
    try { var r = f.apply(this, arguments); } finally { DYING = d0; }
    try {      // 이 죽음으로 새로 생기거나 자란 숙적 = 이 위인을 쓰러뜨린 숙적 (가계도 줄이 없는 부대원도)
      if (dy && s.nem && Array.isArray(s.nem.live)) s.nem.live.forEach(function (R) {
        if (!R || !R.v || N0.indexOf(rKey(R)) >= 0) return;
        R.wv = dy.id;
      });
    } catch (x) { if (DS.DEBUG) throw x; }
    try {      // 부대원 줄에 pid 가 없으면 가계도 줄에 위인 id 가 안 적힌다: 죽음 이벤트의 사람에게 적는다
      if (dy && Array.isArray(r)) { var P3 = LP(s); r.forEach(function (e) { var q = e && e.t === 'death' && P3[e.a]; if (q && !q.wi && (!dy.p || +dy.p === +e.a || k === 'linMercDied')) { q.wi = dy.id; if (dy.wa) q.wa = 1; } }); }
      nemTag(s);
    } catch (x) { if (DS.DEBUG) throw x; }
    return r;
  };
});

// ───────── ⑤ 세월의 썰 ─────────
DS.WI_YR = { p: 0.35 };
function wiTale(s, o) {
  var Yr = DS.yrOf ? DS.yrOf(s) : null; if (!Yr || !Array.isArray(Yr.T)) return;
  var live = LIST.filter(function (w) { return DS.wiLive && DS.wiLive(s, w.id); }); if (!live.length) return;
  if (h2(o.y, seedOf(s), 2181) >= DS.WI_YR.p) return;
  var used = {}; Yr.T.forEach(function (t) { if (t && t.i <= -1000) used[t.i] = 1; });
  var cand = []; live.forEach(function (w) { var n = LIST.indexOf(w); for (var i = 0; i < 3; i++) { var c = -1000 - n * 3 - i; if (!used[c] && (w.an || [])[i]) cand.push({ w: w, i: i, c: c }); } });
  if (!cand.length) return;
  var c = cand[Math.floor(h2(o.y, seedOf(s), 2183) * cand.length) % cand.length], t = { y: o.y, t: DS.wiAnec(c.w, s, c.i), m: 'w', s: 1, i: c.c };
  if (!t.t || /\{|undefined/.test(t.t)) return;
  o.tales.push(t); Yr.T.push(t); if (DS.YR && Yr.T.length > DS.YR.tMax) Yr.T.splice(0, Yr.T.length - DS.YR.tMax);
}
var yn0 = DS.yrNote;
if (yn0) DS.yrNote = function (s, r) {
  var o = yn0.apply(this, arguments);
  try { if (o && Array.isArray(o.tales) && !o.done && !(r && r.stop && r.stop.t === 'head')) wiTale(s, o); } catch (x) { if (DS.DEBUG) throw x; }
  return o;
};

// ───────── ⑦ 이번 주의 위인 ─────────
DS.wkWi = function (key) { if (!LIST.length) return null; key = Math.round(+key) || (DS.wkKey ? DS.wkKey() : 1); return LIST[Math.floor(h2(key, 7, 218) * LIST.length) % LIST.length]; };
var wks0 = DS.wkSpecs;
if (wks0) DS.wkSpecs = function (s, plan) {
  var us = wks0.apply(this, arguments);
  try {
    if (plan && !plan.spar && us && us.length && !(DS.wkHas && DS.wkHas(plan, 'noult')) && !(DS.BAL && DS.BAL.ult === false)) {
      var w = DS.wkWi(plan.key), id = w ? 'w_' + w.id : null;
      if (w && DS.ULTS[id]) {
        var nw = function (x) { return !(x.ult && DS.SKILLS[x.ult] && DS.SKILLS[x.ult].wi); };      // 제 위인 필살기를 지닌 이는 되도록 그대로 둔다
        var u = us.filter(function (x) { return base(x.cls) === w.cls && nw(x); })[0] || us.filter(nw)[0] || us[0], std = { L: (DS.WK && DS.WK.L) || 100, g: 3 };
        u.ult = id; u.wkWi = w.id; if (DS.ultPow) u.ultP = DS.ultPow(std); if (DS.ultRate) u.ultR = DS.ultRate(std);
      }
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return us;
};

// ───────── 저장 고치기 ─────────
DS.wbFix = function (s) {
  if (!s || typeof s !== 'object') return s;
  if (s.wtr != null) { var a = Array.isArray(s.wtr) ? s.wtr.filter(function (k, i, L) { return typeof k === 'string' && own(BK, k) && L.indexOf(k) === i; }) : []; if (a.length) s.wtr = a; else delete s.wtr; }
  if (s.wiv != null) {
    var v = s.wiv;
    if (!v || typeof v !== 'object' || Array.isArray(v)) delete s.wiv;
    else { var o = {}; if (+v.g >= 1) o.g = Math.min(1e6, Math.floor(+v.g)); if (+v.t > 0 && +v.t <= Date.now() + 864e5) o.t = Math.floor(+v.t); if (okId(v.id)) o.id = v.id; if (+v.n > 0) o.n = Math.min(9999, Math.floor(+v.n)); s.wiv = o; }
  }
  var P2 = s.lin && s.lin.P;
  if (P2 && typeof P2 === 'object') for (var k in P2) { var p = P2[k]; if (!p || typeof p !== 'object' || p.wb == null) continue; var b = p.wb; if (!b || typeof b !== 'object' || !okId(b.i) || !(Math.round(+b.g) >= 1 && Math.round(+b.g) <= 3)) delete p.wb; else p.wb = { i: b.i, g: Math.round(+b.g) }; }
  if (s.gh && typeof s.gh === 'object') for (var id in s.gh) { var r = s.gh[id], h = r && r.hl; if (!h || typeof h !== 'object') continue; if (h.wi != null && !okId(h.wi)) { delete h.wi; delete h.wa; } else if (h.wi == null) delete h.wa; else if (h.wa) h.wa = 1; }
  return s;
};
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) { var r = fx0.apply(this, arguments); if (r) { try { DS.wbFix(r); } catch (x) { delete r.wtr; delete r.wiv; if (DS.DEBUG) throw x; } } return r; };

// ═════════ 화면 (브라우저에서만) ═════════
var U = DS.ui; if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc, A = U.A;
function calm() { return !!(U.calm && U.calm()); }
function cmode() { return DS.cineMode ? DS.cineMode() : 'full'; }
function lookOf(id, px) { var w = W[id]; return U.sprTag(DS.wiDressAdd(DS.dressName(DS.lookName(w.cls, 6), { x: w.look && w.look.sx === 'f' ? 'f' : 'm' }), id, 0), '', px || 3); }
function heroFace(px) { var s = G.save, h = s && heroCh(s); try { return h ? U.charSpr(h, px) : ''; } catch (x) { return ''; } }

// ── ① 숨은 인연 장면 ──
DS.WB_CUT = { full: 4400, short: 2600, guard: 600, talk: 2400 };
var wbQ = [], wbBusy = false;
DS.wbShowLater = function (list) {
  if (G.quiet && !DS.wbForce) return;
  list.forEach(function (B) { wbQ.push(B); });
  if (!wbBusy) { wbBusy = true; setTimeout(nextWb, 900); }
};
function nextWb(tries) {
  tries = tries || 0;
  var B = wbQ[0]; if (!B) { wbBusy = false; return; }
  if (document.querySelector('.ov.modal:not(.wbcutov), .ov.wicutov') && tries < 20) { setTimeout(function () { nextWb(tries + 1); }, 1000); return; }
  wbQ.shift();
  DS.wbShow(B, function () { setTimeout(nextWb, 300); });
}
// 이 인연으로 칭호가 올랐으면 알림 끝에 한 줄 (bondrecord.js 의 「인연 기록」. 없으면 빈 글)
function upLine(B) { try { return DS.brUpLine ? DS.brUpLine(B) || '' : ''; } catch (x) { return ''; } }
DS.wbShow = function (B, cb) {
  var done = function () { if (cb) { var f = cb; cb = null; f(); } };
  var kind = DS.wbKind(B) || '숨은 인연';
  if (!B || (G.quiet && !DS.wbForce) || cmode() === 'off') { if (B) U.toast(kind + ' 「' + B.n + '」이 맺어졌다. ' + DS.wbPasTxt(B) + upLine(B), 3600); return done(); }
  var cm = calm(), md = cmode(), talk = DS.wbTalk(G.save, B), dur = (md === 'short' || cm ? DS.WB_CUT.short : DS.WB_CUT.full) + (talk ? DS.WB_CUT.talk : 0);
  var faces = (B.need ? DS.wbMine(G.save, B).slice(0, talk ? 3 : B.need) : B.ids).map(function (id) { return '<span class="wbf"><i class="wbmar">' + lookOf(id, 4) + '</i><b>' + esc(W[id].n) + '</b></span>'; });
  if (B.lord) faces.push('<span class="wbf"><i class="wbmar">' + (heroFace(4) || '') + '</i><b>' + esc(B.lord + ' 맹주') + '</b></span>');
  if (B.mar) faces.push('<span class="wbf"><i class="wbmar">' + U.sprTag(DS.lookName('mar', 6), '', 4) + '</i><b>해병</b></span>');
  var html = '<div class="wicut wbcut' + (cm ? ' calm' : '') + (md === 'short' ? ' short' : '') + '" role="dialog" aria-label="' + esc(kind + ' ' + B.n) + '"><div class="wicbd"></div>' +
    '<div class="wicin"><p class="wichd">' + (B.duo ? esc(B.work) + '의 단짝' : B.need ? esc(B.work) + '의 인연' : '숨은 인연') + '</p><div class="wbfs">' + faces.join('') + '</div><b class="wicn">' + esc(B.n) + '</b><q class="wicq">' + esc(B.fl) + '</q>' + talk + '<p class="wics">' + esc('함께 싸우면 ' + DS.wbPasTxt(B)) + '</p></div>' +
    '<small class="wictap">누르면 닫힌다</small></div>';
  var o = U.overlay(html, 'modal wicutov wbcutov'), t0 = performance.now(), tm = 0;
  U.hydrate(o); A('rare');
  function end() { if (!o.isConnected) return; clearTimeout(tm); o.close(); }
  o.onclose = function () { clearTimeout(tm); var up = upLine(B); U.toast(kind + ' 「' + B.n + '」. 위인 도감에 남았다' + up, up ? 4200 : 2600); done(); };
  o.addEventListener('click', function () { if (performance.now() - t0 < DS.WB_CUT.guard && !DS.wbForce) return; end(); });
  tm = setTimeout(end, dur); o.wbEnd = end;
  return o;
};
// 도감 목록 위에 숨은 인연 (찾은 것만 이름 · 사람)
function bondHtml(s) {
  var found = BOND.filter(function (B) { return seenB(s, B.k); });
  return '<details class="wbbox"><summary>숨은 인연 ' + found.length + '/' + BOND.length + '<small>' + esc(found.map(function (B) { return B.n; }).join(' · ')) + '</small></summary><div class="wbrows">' + BOND.map(function (B) {
    var seen = seenB(s, B.k), on = DS.wbOn(s, B);
    if (!seen) return '<div class="wbr none"><b>???</b><small>함께 모이면 무언가 일어난다</small></div>';
    var who = B.ids.map(function (id) { return W[id].n; }).concat(B.lord ? [B.lord + ' 맹주'] : []).concat(B.mar ? ['해병'] : []).join(' · ');
    return '<div class="wbr' + (on ? ' on' : '') + '"><b>' + esc(B.n) + '</b><small>' + esc(who) + '</small><i>' + esc((on ? '맺어져 있다 · ' : '흩어졌다 · ') + DS.wbPasTxt(B)) + '</i></div>';
  }).join('') + '</div></details>' + workHtml(s) + workHtml(s, 1);
}
// 도감: 작품 인연. 숨기지 않는다 (작품 이름과 모인 수를 보여 줘서 모으는 재미가 되게)
function workHtml(s, duo) {
  var LS = duo ? DUO : WORK;
  if (!LS.length) return '';
  var rows = LS.map(function (B) { var mine = DS.wbMine(s, B); return { B: B, mine: mine, on: mine.length >= B.need, seen: seenB(s, B.k) }; });
  rows.sort(function (a, b) { return (b.on ? 1 : 0) - (a.on ? 1 : 0) || b.mine.length - a.mine.length; });
  var on = rows.filter(function (r) { return r.on; });
  var near = rows.filter(function (r) { return r.mine.length === r.B.need - 1; });
  var hint = near.length ? '한 명 더 모으면 · ' + near.slice(0, 3).map(function (r) { return r.B.work; }).join(' · ') + (near.length > 3 ? ' 외 ' + (near.length - 3) : '') : duo ? '눌러서 짝을 보기' : '작품을 눌러 위인 보기';
  return '<details class="wbbox wkbox' + (duo ? ' wkduo' : '') + '"><summary>' + (duo ? '단짝 인연 ' : '작품 인연 ') + on.length + '/' + LS.length + '<small>' + esc(on.map(function (r) { return r.B.n; }).join(' · ') || hint) + '</small></summary>' +
    '<p class="wkintro">' + (duo ? '둘이 한 집에 있으면 맺어져요. 덤은 작품 인연의 절반이에요.' : '한 집에 셋이면 맺어져요. 작품을 눌러 누가 있는지 보세요.') + '</p><div class="wbrows">' + rows.map(function (r) {
    var B = r.B, names = r.mine.map(function (id) { return W[id].n; }).join(' · ');
    var close = r.mine.length === B.need - 1, count = r.mine.length + ' / ' + B.need + '명';
    return '<button type="button" data-work="' + esc(B.k) + '" class="wbr' + (r.on ? ' on' : close ? ' wknear' : r.mine.length ? '' : ' wk0') + '"><b>' + esc(r.on ? B.n : B.work) + '</b>' +
      '<small>' + esc((r.on && B.n !== B.work ? B.work + ' · ' : '') + (names || '아직 아무도 없다')) + '</small>' +
      '<i>' + esc(r.on ? '맺어져 있다 · ' + DS.wbPasTxt(B) : count + (close ? ' · 한 명 더' : '') + (r.seen ? ' · 흩어졌다' : '')) + '</i></button>';
  }).join('') + '</div></details>';
}
DS.wbBondHtml = bondHtml;
// ── ② 가계도: 「세종의 2대손」 ──
var lgT = 0;
function lgScan() {
  lgT = 0; var s = G.save; if (!s) return;
  var els = document.querySelectorAll('.lgn[data-lgp]:not([data-wb])');
  for (var i = 0; i < els.length; i++) {
    var e = els[i]; e.setAttribute('data-wb', '1');
    var t = DS.wbTag(s, e.getAttribute('data-lgp')); if (!t) continue;
    var b = DS.wbOf(s, e.getAttribute('data-lgp')), em = document.createElement('small'); em.className = 'wbt'; em.textContent = t;
    em.title = '핏줄: ' + DS.wbEchoTxt(echoOf(b.i, DS.WB_ECHO.k[b.g - 1] || 0)); e.appendChild(em);
  }
}
DS.wbTreeScan = lgScan;
if (typeof MutationObserver !== 'undefined') {
  var mo = new MutationObserver(function () { if (!lgT) lgT = setTimeout(lgScan, 200); });
  var boot = function () { var app = document.getElementById('app') || document.body; if (app) mo.observe(app, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
}
// ── ⑥ 마을의 위인 손님 ──
DS.WIV = { gap: 1800000, chance: 0.08, stay: 1200000, minScn: 3 };
var wv = null;      // { id, until, done }
function wvAround() { return wv && !wv.done && Date.now() < wv.until ? wv : null; }
DS.wivCur = wvAround;
function wvRec(s, make) { if (s && !s.wiv && make) s.wiv = {}; return s ? s.wiv || null : null; }
function gen(s) { return DS.egGen ? DS.egGen(s) : 1; }
// 올 수 있는 위인: 지금 자리가 있어 새로 올 수 있는 이 · 살아 있되 아직 각성하지 않은 이
function wvPool(s) { return (DS.wiPool ? DS.wiPool(s) : []).filter(function (r) { return !(r.L && r.L.who && r.L.who.wa); }); }
DS.wivPool = wvPool;
function wvCan(s) {
  if (!s || !LIST.length) return false;
  var h = heroCh(s); if (!h || h.down) return false;
  var R = wvRec(s, false); if (R && R.g === gen(s)) return false;      // 한 세대에 한 번
  return Object.keys(s.cleared || {}).length >= DS.WIV.minScn;
}
function wvRoll(s) {
  if (wvAround() || !wvCan(s)) return;
  var R = wvRec(s, false), now = Date.now(); if (R && R.t && now - R.t < DS.WIV.gap && now >= R.t) return;
  if (Math.random() >= DS.WIV.chance) return;
  var pl = wvPool(s); if (!pl.length) return;
  var pk = pl[Math.floor(Math.random() * pl.length) % pl.length];
  wvRec(s, true).t = now; wv = { id: pk.w.id, until: now + DS.WIV.stay, done: 0 };
}
DS.wivForce = function (id) { var s = G.save, pl = wvPool(s); var pk = pl.filter(function (r) { return !id || r.w.id === id; })[0]; if (!pk) return null; wv = { id: pk.w.id, until: Date.now() + DS.WIV.stay, done: 0 }; return wv; };      // 시험: 세운 뒤 마을에 다시 들어선다 (DS.enterZone)
function spotOf(z) {
  var cand = [], cx = z.w / 2, cy = z.h / 2, x0, y0;      // 마을 한가운데에 가까운 빈 땅 (길 · 집 · 가게 · 사람 곁은 피한다)
  for (y0 = 1; y0 < z.h - 1; y0++) for (x0 = 1; x0 < z.w - 1; x0++) cand.push([x0, y0]);
  cand.sort(function (a, b) { return (Math.abs(a[0] - cx) + Math.abs(a[1] - cy)) - (Math.abs(b[0] - cx) + Math.abs(b[1] - cy)) || a[1] - b[1] || a[0] - b[0]; });
  for (var i = 0; i < cand.length; i++) {
    var x = cand[i][0], y = cand[i][1]; if (!z.rows[y] || x < 1 || x >= z.w - 1) continue;
    var k = DS.TILE_CH[z.rows[y][x]]; if (k !== 'plain' && k !== 'sand') continue;
    if (z.pois.some(function (q) { return Math.abs(q.x - x) + Math.abs(q.y - y) <= 1 || (q.t === 'shop' && x >= q.bx - 1 && x <= q.bx + 3 && y >= q.by && y <= q.by + 3) || (q.t === 'exit' && Math.abs((q.inx == null ? q.x : q.inx) - x) + Math.abs((q.iny == null ? q.y : q.iny) - y) <= 2); })) continue;
    return [x, y];
  }
  return null;
}
function wvSprite(id) { var w = W[id]; return DS.wiDressAdd(DS.dressName(DS.lookName(w.cls, 6), { x: w.look && w.look.sx === 'f' ? 'f' : 'm' }), id, 0); }
function wvDrop(z, p) {
  try {
    if (G.zone !== z || !G.sim || !G.view || G.scn || G.stand) return;
    var D = G.view.decor || [], i; for (i = D.length - 1; i >= 0; i--) if (D[i].poi === p || (D[i].x === p.x && D[i].y === p.y && D[i].sprite === p.sprite)) D.splice(i, 1);
    var B = G.sim.block; if (B) B[p.y * z.w + p.x] = 0;
  } catch (x) { if (DS.DEBUG) throw x; }
}
function wvSync(z, entering) {
  var a = wvAround(), has = false, i;
  for (i = z.pois.length - 1; i >= 0; i--) { var p = z.pois[i]; if (p.kind !== 'wivisit') continue; if (a && p.wid === a.id && !entering) { has = true; continue; } z.pois.splice(i, 1); if (!entering) wvDrop(z, p); }
  if (!has && entering && a) {
    var sp = spotOf(z); if (!sp) return;
    var w = W[a.id], p2 = { t: 'npc', kind: 'wivisit', fp: 1, x: sp[0], y: sp[1], look: 0, sprite: wvSprite(a.id), text: '', label: w.n, sub: '위인 손님', lx: sp[0], ly: sp[1] - 1.25, wid: a.id };
    z.pois.push(p2);
  }
}
var bz0 = DS.buildZone;
if (bz0) DS.buildZone = function (id) {
  var z = bz0.apply(this, arguments);
  try {
    if (z && z.town && z.pois) {
      var entering = G.zone !== z || !G.sim, s = G.save, lv = DS.wkLive ? DS.wkLive() : null;
      if (entering && !G.scn && !G.stand && !lv) wvTxtBack();
      if (entering && !G.scn && !G.stand && !lv && s) wvRoll(s);
      if (entering || z.pois.some(function (p) { return p.kind === 'wivisit'; })) wvSync(z, entering);
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return z;
};
function wvLeave(quiet) { var a = wv; if (!a) return; a.done = 1; if (G.zone && G.zone.town) wvSync(G.zone, false); if (!quiet) U.toast(jo(W[a.id].n, '이', '가') + ' 길을 떠났다', 2200); }
DS.wivOpen = function () {
  var a = wvAround(), s = G.save; if (!a || !s) { if (G.zone && G.zone.town) wvSync(G.zone, false); return null; }
  var w = W[a.id], why = DS.wkSparWhy ? DS.wkSparWhy() : 'lockBusy', live = DS.wiLive && DS.wiLive(s, a.id), canGo = !why && wvCan(s) && wvPool(s).some(function (r) { return r.w.id === a.id; });
  var sub = live ? '이기면 ' + jo(w.n, '이', '가') + ' 각성한다' : '이기면 우리와 함께 간다';
  var html = '<div class="result vzs wivs"><small class="eyebrow">위인 손님</small><div class="vzface wivface" aria-hidden="true">' + lookOf(a.id, 4) + '</div><h2>' + esc(w.n) + '</h2><p class="vzwho">' + esc(w.t + ' · ' + ((DS.CLASSES[w.cls] || {}).name || '')) + '</p><q class="vzsay">' + esc(w.q) + '</q>' +
    '<p class="hint sm">' + esc('솜씨를 보고 싶다고 한다. ' + sub + '. 한 세대에 한 번뿐이다.') + '</p>' +
    '<div class="vzopts"><button class="vzo" data-wivdo="go"' + (canGo ? '' : ' disabled') + '><b>시험을 받는다</b><small>' + esc(canGo ? '잃는 것 없는 한 판. 능력치를 맞춘다' : '지금은 겨룰 수 없다') + '</small></button></div>' +
    '<button class="btn wide" data-close>다음에</button></div>';
  var ov = U.overlay(html, 'modal center vzov wivov'); U.hydrate(ov);
  ov.addEventListener('click', function (e) {
    var b = e.target.closest('[data-wivdo]'); if (!b || b.disabled) return;
    A('ok'); ov.close();
    var VT = DS.VISIT_TXT || {}, t0 = { sparName: VT.sparName, sparBan: VT.sparBan, sparWinL: VT.sparWinL, sparLoseL: VT.sparLoseL }, ok = false;      // 여는 글씨 · 끝 글씨: 이 한 판만 위인의 것으로
    VT.sparName = '위인의 시험'; VT.sparBan = jo(w.n, '이', '가') + ' 솜씨를 본다'; VT.sparWinL = '「' + String(w.q || '좋은 솜씨다.').slice(0, 40) + '」'; VT.sparLoseL = '「아직은 함께 갈 때가 아니다.」';
    try { ok = DS.wkSpar && DS.wkSpar({ name: w.n, cls: w.cls, sx: w.look && w.look.sx === 'f' ? 'f' : 'm', v: 0 }); } finally { if (!ok) for (var k0 in t0) VT[k0] = t0[k0]; }
    if (ok) wvTxt = t0;
    var L = ok && DS.wkLive ? DS.wkLive() : null;
    if (L && L.plan && L.plan.spar) { L.plan.spar.wi = a.id; L.plan.spar.title = '위인의 시험'; L.plan.spar.ban = jo(w.n, '이', '가') + ' 솜씨를 본다'; a.done = 1; }
  });
  return ov;
};
var po0 = DS.playOpen;
if (po0) DS.playOpen = function (p) { if (p && p.kind === 'wivisit') { A('ok'); DS.wivOpen(p); return; } return po0.apply(this, arguments); };
// 시험의 상대: 그 위인의 모습 (보이는 것만)
var hs0 = DS.standHeroSpec;
if (hs0) DS.standHeroSpec = function () {
  var u = hs0.apply(this, arguments);
  try { var L = DS.wkLive ? DS.wkLive() : null, sp = L && L.plan && L.plan.spar; if (u && sp && okId(sp.wi)) { u.wiShow = sp.wi; u.arSide = 1; } } catch (x) {}
  return u;
};
// 시험이 끝나 마을로: 이겼으면 함께 간다 (모집이 아니다 — 영웅관의 천장 · 수열은 그대로)
DS.wivJoin = function (s, id) {
  if (!s || !okId(id) || !wvPool(s).some(function (r) { return r.w.id === id; })) return null;
  var R = DS.wiRec(s), p0 = R.p, t0 = R.t, pi = s.pity, hp = s.hpity, r = null;
  try { r = DS.recruitHero(s, Math.random, { wi: id }); }
  finally { R.p = p0; R.t = t0; if (pi === undefined) delete s.pity; else s.pity = pi; if (hp === undefined) delete s.hpity; else s.hpity = hp; }
  if (!r || !r.wi) return null;
  var V = wvRec(s, true); V.g = gen(s); V.id = id; V.n = (V.n || 0) + 1;
  return r;
};
var wvTxt = null;      // 시험 동안 바꿔 둔 겨루기 글씨 (떠날 때 되돌린다)
function wvTxtBack() { var VT = DS.VISIT_TXT, t = wvTxt; wvTxt = null; if (VT && t) for (var k in t) VT[k] = t[k]; }
var sl0 = DS.standLeave;
if (sl0) DS.standLeave = function () {
  var L = DS.wkLive ? DS.wkLive() : null, sp = L && L.plan && L.plan.spar, id = sp && okId(sp.wi) ? sp.wi : '', win = !!(id && G.stand && G.stand.std && G.stand.std.win);
  var r = sl0.apply(this, arguments);
  wvTxtBack();
  if (id) {
    try {
      wv = null;
      var s = G.save, got = win ? DS.wivJoin(s, id) : null;
      if (got) { U.persist(); setTimeout(function () { if (DS.wiPullShow) DS.wiPullShow(got, function () { U.persist(); }); }, 600); }
      else if (win) U.toast(jo(W[id].n, '이', '가') + ' 웃으며 떠났다. 지금은 자리가 없다', 2600);
      else U.toast(jo(W[id].n, '이', '가') + ' 다음을 기약하며 떠났다', 2400);
    } catch (x) { if (DS.DEBUG) throw x; }
  }
  return r;
};
// ── ⑧ 마지막 물결: 이름 잃은 영웅이 가끔 위인의 모습으로 ──
DS.WI_STD = { p: 0.25 };
var ud0 = DS.unitDress;
if (ud0) DS.unitDress = function (u) { var o = ud0.apply(this, arguments); if (o && u && okId(u.wiShow)) { o.wi = u.wiShow; if (u.wiShowA) o.wa = 1; } return o; };
var oh0 = DS.standOnHero;
DS.standOnHero = function (std, e) {
  try {
    var sim = G.sim, u = sim && e && sim.byId[e.id], s = G.save;
    if (u && u.std === 'h' && u.stdCls && !u.arSide && !(std && std.plan && std.plan.spar)) {
      var c = LIST.filter(function (w) { return w.cls === base(u.stdCls); });
      if (c.length && h2((e.n | 0) * 7 + (e.k | 0), seedOf(s), 2185) < DS.WI_STD.p) {
        var w = c[Math.floor(h2(e.n | 0, (e.k | 0) + seedOf(s), 2187) * c.length) % c.length];
        u.arSide = 1; u.wiShow = w.id; u.sx = w.look && w.look.sx === 'f' ? 'f' : 'm';
        if (G.view && G.view.float) G.view.float(u.x, u.y, jo(w.n, '을', '를') + ' 닮았다', '#ffd77a', { dy: -36, life: 2.6, delay: 1.0 + (e.k || 0) * 0.3 });
      }
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return oh0 ? oh0.apply(this, arguments) : undefined;
};
// ── ⑦ 주간 도전 창: 이번 주의 위인 한 줄 ──
var wo0 = DS.wkOpen;
if (wo0) DS.wkOpen = function () {
  var o = wo0.apply(this, arguments);
  try {
    if (o && o.draw) {
      var d0 = o.draw, put = function () {
        var at = o.querySelector('.wkwho'); if (!at || o.querySelector('.wkwi')) return;
        var key = DS.wkKey(), plan = DS.wkPlan(key), w = DS.wkWi(key); if (!w) return;
        var s = G.save, us = DS.wkSpecs(s, plan), u = us.filter(function (x) { return x.wkWi; })[0], nm = u ? u.wkN || u.name : '';
        var S = DS.SKILLS['w_' + w.id], txt = DS.wkHas(plan, 'noult') ? '이번 주는 필살기를 쓸 수 없어 쉬어 간다' : nm ? jo(nm, '이', '가') + ' 「' + S.name + '」' + '을(를) 빌려 쓴다' : '';
        txt = txt.replace(/을\(를\)/, jong(S.name) ? '을' : '를');
        at.insertAdjacentHTML('afterend', '<div class="wkwi"><span class="wkwif">' + lookOf(w.id, 2) + '</span><div><small>이번 주의 위인</small><b>' + esc(w.n) + '</b><p>' + esc(txt) + '</p></div></div>');
      };
      o.draw = function () { var r = d0.apply(this, arguments); try { put(); } catch (x) {} return r; };
      put();
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return o;
};
})();
