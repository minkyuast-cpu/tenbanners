// 따끄쎄이버 — 줄기: 이야기와 싸움을 잇는 표 하나 (설계는 작가실 clear/STEM.md)
//   ① 겉옷: 이 화 · 이 들판에서는 이 졸개를 이 이름과 이 모습으로 본다. 싸움의 숫자(능력치 · 기술 · 수 · 자리 · 보상)와 열쇠, 저장은 하나도 건드리지 않는다
//   ② 목표: 화마다 무엇을 하려는 싸움인가 (시작 띠 · 목표 줄 · 입구 창이 같은 말을 쓴다)와 졸개가 누구이고 왜 덤비나 (입구 창의 「적」 칸)
//   ③ 무리마다 한 문장 (몬스터 도감) · 들판의 말 (들어설 때의 띠). 본편을 깬 만큼 달라진다
//   읽는 곳: DS.foeLook(열쇠, 어디) → { n 이름, s 그림, i 소개 } · DS.stemGo(시나리오, 저장) · DS.stemSay(시나리오, 저장) · DS.stemWho(시나리오, 저장) · DS.stemZone(지역, 저장) · DS.stemKin(열쇠, 저장)
//   화를 더하거나 졸개를 바꾸면 여기 한 줄만 고친다. 그림은 mon6*.js 와 stemart.js
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var EN = DS.ENEMIES; if (!EN) return;
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }

// ───────── ① 겉옷 ─────────
//   [이름, 그림]. 적지 않은 졸개는 본래 모습 그대로다. 말과 그림은 원고(docs/story6/ep)의 싸움 앞 끝줄을 따른다
var K = 'knight_', D = 'dusk_', C = 'echo_', L = 'lost_', S = 'star_', X = 'stem_';
var SCN = {
  // 늑대 어깨의 어스름이 흘러내린 것. 다 까맣다
  2: { boar: ['그늘 멧돼지', X + 'd_boar'] },
  // 거인의 발목을 쏘는 성심기사단과, 용암 발자국에서 기어 나온 도마뱀
  3: { salamander: ['용암 도마뱀', L + 'salamander'], goblin: ['하얀 막내 기사', K + 'soldier'] },
  // 별지기의 눈들이 다리로 내려온다
  4: { orc: ['별 구름지기', S + 'stormcaller'] },
  // 거인의 귀에서 흘러나온 어스름
  5: { orc: ['그늘 투사', D + 'demon'], rockOrc: ['그늘 돌팔매', X + 'd_rock'] },
  // 고리를 쫓아 문마다 뛰어드는 흰 갑옷들. 그늘 술사만 까치의 등짐에서 나왔다
  6: { goblin: ['하얀 막내 기사', K + 'soldier'], gobArcher: ['하얀 쇠뇌병', K + 'archer'], gobShaman: ['꿀물 사제', K + 'darkPriest'], gobRider: ['하얀 말기사', K + 'darkKnight'] },
  // 사당을 지키는 흙인형
  7: { skeleton: ['흙인형 칼잡이', X + 'clay_sword'], skelGuard: ['흙인형 방패', X + 'clay_shield'] },
  // 배를 돌려 막으러 온 기사들. 물 묻은 그늘은 선장의 손에서 풀려 나왔다
  8: { lizard: ['노 젓는 기사', K + 'orc'], stormcaller: ['그늘 물술사', D + 'darkMage'] },
  // 섬을 지키던 것들
  9: { golem: ['꼬마 장승', X + 'jangseung'], lizard: ['섬지기 흙인형', L + 'lizard'], harpy: ['섬지기 솟대', X + 'sotdae'], crab: ['섬지기 꽃게', L + 'crab'] },
  // 못에서 줄줄이 일어선 젖은 것들
  10: { lizard: ['젖은 창병', X + 'w_pike'], harpy: ['젖은 솟대', X + 'w_bird'], skelArcher: ['젖은 활잡이', X + 'w_bow'], stormcaller: ['젖은 구름', X + 'w_cloud'], spring: ['젖은 샘지기', X + 'w_jar'] },
  // 여왕전갈의 새끼들
  11: { scorpion: ['새끼 전갈', L + 'scorpion'], mummy: ['모래 전갈', X + 'scorp_sand'], skelArcher: ['독침 전갈', X + 'scorp_red'] },
  // 갈라진 댐에서 새어 둑 밑에서 기어 올라온 까만 것들
  12: { scorpion: ['그늘 전갈', X + 'd_scorp'], mummy: ['그늘 거머리', D + 'leech'], skelArcher: ['그늘 활잡이', D + 'gobArcher'], sandworm: ['그늘 지렁이', X + 'd_worm'] },
  // 눈을 감은 채 일어난 병사들
  13: { mummy: ['잠든 문지기', X + 'napgate'], skeleton: ['잠든 병사', X + 'nap'], mistFake: ['잠꼬대', C + 'mistFake'] },
  // 진흙 속에서 따라 일어선 까만 것들
  14: { ghost: ['꺼진 가로등', S + 'frostWisp_dim'], skeleton: ['진흙 그늘', X + 'm_man'], darkPriest: ['진흙 술사', X + 'm_mage'], toad: ['진흙 덩이', X + 'm_toad'] },
  // 저쪽 탑의 벽에서 쏟아져 나온 까만 것들
  15: { darkPriest: ['그늘 북잡이', D + 'gobShaman'], banshee: ['그늘 울음', X + 'd_song'], mistFake: ['그늘 웃음', X + 'd_smile'] },
  // 보라매와 함께 다리를 지켜 온, 저쪽 전민동의 다리지기들
  16: { darkKnight: ['다리지기 말잡이', X + 'ride'], archer: ['다리지기 활잡이', X + 'bow'], soldier: ['다리지기 문지기', X + 'gate'] },
  // 까만 눈의 이웃 하나와, 새 떼처럼 날아온 어스름
  17: { shade: ['묻는 이웃', X + 'neighbor'], harpy: ['그늘 까마귀', X + 'crow'], frostWisp: ['꺼진 등불', S + 'frostWisp_dim'] },
  // 승강장에 뛰어든 하얀 말기사들
  19: { demon: ['하얀 말기사', K + 'darkKnight'], lizard: ['하얀 기사', K + 'soldier'] },
  // 아씨가 꼭 붙든 꿈들
  21: { iceGolem: ['때밀이 눈사람', X + 'snowman'], imp: ['종이학', X + 'crane'], darkPriest: ['꿈꾸는 손님', X + 'bather'] },
  // 기관차 화덕에서 뛰어내린 불붙은 석탄들
  22: { magma: ['불붙은 석탄', X + 'coal'], demon: ['석탄 덩치', X + 'coal_big'], cultist: ['불티 석탄', X + 'coal_spit'] },
  // 등잔을 덮은 왕파리네 식구와 콩고물
  23: { boomer: ['콩고물 떡', X + 'tteok'], demon: ['덩치 파리', X + 'fly_big'], gargoyle: ['시장 파리', X + 'fly'], imp: ['새끼 파리', X + 'fly_s'] },
  // 하늘길을 삼키며 쫓아온 어스름
  24: { darkKnight: ['그늘 말잡이', D + 'gobRider'], archer: ['그늘 활잡이', D + 'gobArcher'] },
  // 제 소리를 가방에 빼앗긴 사람들
  25: { boneCaller: ['끊긴 지휘자', C + 'boneCaller'], darkPriest: ['끊긴 간호사', C + 'darkPriest'], demon: ['끊긴 환자', C + 'mummy'], skeleton: ['끊긴 보호자', C + 'skeleton'] },
  // 모래에 묻혔다가 어스름을 얹고 일어난 할아버지네 이웃들
  26: { sandworm: ['그늘 지렁이', X + 'd_worm'], mummy: ['끊긴 장꾼', C + 'mummy'] },
  // 이름을 태우고 돌아오지 못한 기사들과 불개
  27: { demon: ['재투성이 기사', X + 'a_knight'], darkPriest: ['재투성이 사제', X + 'a_priest'], emberSeer: ['재투성이 불티꾼', X + 'a_seer'] },
  // 얼음 속에서 깨운 어스름
  28: { iceGolem: ['언 그늘 투사', X + 'i_demon'], ghost: ['언 그늘 자객', X + 'i_shade'], iceThorn: ['언 그늘 왕방울', X + 'i_drop'], frostWisp: ['언 그늘 박쥐', X + 'i_bat'] },
  // 해를 핥던 불개들과, 해에서 떨어진 부스러기
  29: { magma: ['해 부스러기', X + 'sunbit'], ashGiant: ['그늘 거인', X + 'd_giant'] },
  // 강에 떠내려와 줄을 선 어스름들
  30: { iceGolem: ['그늘 왕방울', D + 'bigSlime'], lizard: ['그늘 창병', X + 'd_pike'], darkKnight: ['그늘 말잡이', D + 'gobRider'], ghost: ['그늘 방울', D + 'slime'] },
  // 창밖에서 들이친 까만 날개들
  31: { harpy: ['그늘 까마귀', X + 'crow'], ghost: ['그늘 박쥐', D + 'imp'] },
  // 왕이 남겨 둔 마지막 어스름
  32: { ghost: ['그늘 자객', D + 'shade'], emberSeer: ['그늘 불티꾼', X + 'd_spark'] }
};
var ZONE = {
  windy:  { skelArcher: ['하얀 쇠뇌병', K + 'archer'] },
  stone:  { skeleton: ['흙인형 칼잡이', X + 'clay_sword'], skelGuard: ['흙인형 방패', X + 'clay_shield'], skelArcher: ['하얀 쇠뇌병', K + 'archer'], boneCaller: ['그늘 북잡이', D + 'gobShaman'], iceGolem: ['산길 장승', X + 'jangseung'] },
  coast:  { skeleton: ['젖은 병사', X + 'w_man'], skelArcher: ['젖은 활잡이', X + 'w_bow'], skelGuard: ['젖은 방패', X + 'w_shield'] },
  isle:   { golem: ['꼬마 장승', X + 'jangseung'], lizard: ['섬지기 흙인형', L + 'lizard'], harpy: ['섬지기 솟대', X + 'sotdae'], crab: ['섬지기 꽃게', L + 'crab'], skelArcher: ['젖은 활잡이', X + 'w_bow'] },
  desert: { skeleton: ['잠든 병사', X + 'nap'], skelArcher: ['독침 전갈', X + 'scorp_red'], skelGuard: ['끊긴 방패', C + 'skelGuard'] },
  mire:   { skeleton: ['묻는 이웃', X + 'neighbor'], skelArcher: ['다리지기 활잡이', X + 'bow'], darkKnight: ['다리지기 말잡이', X + 'ride'], darkPriest: ['진흙 술사', X + 'm_mage'], toad: ['진흙 덩이', X + 'm_toad'] },
  spire:  { cultist: ['화덕 사제', K + 'cultist'] },
  ash:    { darkKnight: ['그늘 말잡이', D + 'gobRider'], darkPriest: ['끊긴 간호사', C + 'darkPriest'], iceGolem: ['때밀이 눈사람', X + 'snowman'], boomer: ['콩고물 떡', X + 'tteok'], magma: ['불붙은 석탄', X + 'coal'], cultist: ['불티 석탄', X + 'coal_spit'] },
  end:    { darkKnight: ['재투성이 기사', X + 'a_knight'], cultist: ['재투성이 사제', X + 'a_priest'], emberSeer: ['재투성이 불티꾼', X + 'a_seer'], iceGolem: ['언 그늘 투사', X + 'i_demon'], iceThorn: ['언 그늘 왕방울', X + 'i_drop'], frostWisp: ['언 그늘 박쥐', X + 'i_bat'], golem: ['언 장승', X + 'jangseung_ice'], magma: ['해 부스러기', X + 'sunbit'], ashGiant: ['그늘 거인', X + 'd_giant'] },
  beyond: { darkKnight: ['그늘 말잡이', D + 'gobRider'], golem: ['언 장승', X + 'jangseung_ice'], ashGiant: ['그늘 거인', X + 'd_giant'] },
  starfall: { darkKnight: ['그늘 말잡이', D + 'gobRider'], cultist: ['그늘 불티꾼', X + 'd_spark'], ashGiant: ['그늘 거인', X + 'd_giant'] }
};
function has6(s) { return !!(DS.mon6 && DS.mon6.MON6[s]); }
function pick(type, tab) {
  var E = EN[type], w = tab && own(tab, type) ? tab[type] : null; if (!E) return { n: '', s: '', i: '', alt: false };
  return { n: w ? w[0] : E.name, s: w && has6(w[1]) ? w[1] : E.sprite, i: E.info || '', alt: !!w };
}
// 어디: 시나리오(객체) · 지역 열쇠(글자) · 비우면 지금 있는 곳. 갱도 · 마지막 물결 · 주간 도전은 본래 모습
function tabOf(at) {
  if (at == null) { var G = DS.G; if (!G || !G.sim) return null; if (G.scn) at = G.scn; else if (G.stand || !G.zone) return null; else at = G.zone.id; }
  if (typeof at === 'string') return ZONE[at] || null;
  return at && !at.pit && !at.stand && own(SCN, at.id) ? SCN[at.id] : null;
}
DS.foeLook = function (type, at) { return pick(type, tabOf(at)); };
DS.STEM = { scn: SCN, zone: ZONE };
// 이름 속의 본래 이름만 갈아 끼운다 (「정예 ○○」 「외눈 ○○」 「금빛 ○○」 도 그대로 이어진다)
DS.foeName = function (nm, type, at) { var E = EN[type], w = pick(type, tabOf(at)); nm = String(nm || ''); return E && w.alt && nm.indexOf(E.name) >= 0 ? nm.replace(E.name, w.n) : nm; };
function dress(u, at) {
  if (!u || u.side !== 'enemy' || u.role === 'boss' || !own(EN, u.type) || u.st6) return u;
  var t = tabOf(at); if (!t || !own(t, u.type)) return u;
  var w = pick(u.type, t); u.name = DS.foeName(u.name, u.type, at); if (u.sprite === EN[u.type].sprite) u.sprite = w.s;
  return u;
}
var bs0 = DS.buildScenario;
if (bs0) DS.buildScenario = function (s) {
  var r = bs0.apply(this, arguments); if (!r || !s || !tabOf(s)) return r;
  (r.units || []).forEach(function (u) { dress(u, s); });
  var mk0 = r.mk; if (mk0) r.mk = function () { return dress(mk0.apply(this, arguments), s); };
  return r;
};
var fs0 = DS.fieldSpec;
if (fs0) DS.fieldSpec = function (type, L0, o) { var u = fs0.apply(this, arguments); return o && typeof o.zone === 'string' ? dress(u, o.zone) : u; };
// 픽셀 그림 모드에서는 본래의 옛 격자를 빌린다
if (DS.SPR) [SCN, ZONE].forEach(function (T) { for (var k in T) for (var t in T[k]) if (EN[t] && /^stem_/.test(T[k][t][1]) && DS.SPR[EN[t].sprite]) DS.SPR[T[k][t][1]] = DS.SPR[EN[t].sprite]; });

// ───────── ② 무엇을 하려는 싸움인가 ─────────
//   go 목표 줄과 시작 띠 · say 시작 띠가 달라야 할 때만 · who 졸개는 누구이고 왜 덤비나
var GO = {
  1:  { go: '만석의 어깨에서 어스름을 떼자', who: '강물에서 떨어진 까만 방울들이다. 병사처럼 일어나 길을 막는다.' },
  2:  { go: '늑대가 문 등불을 지키자', who: '늑대 어깨에서 흘러내린 어스름이다. 등불을 핥아 끄려 한다.' },
  3:  { go: '못 멈추는 거인의 발을 세우자', who: '성심기사단이 고리를 노려 거인의 발목을 쏜다. 용암 발자국에서는 도마뱀이 기어 나온다.' },
  4:  { go: '끊긴 다리로 가는 말을 세우자', who: '별지기의 빨간 눈들이 다리를 지킨다. 삿갓의 어깨에는 어스름이 앉았다.' },
  5:  { go: '거인의 귀에서 어스름을 털자', who: '귀에서 흘러나온 어스름이 우리 목소리를 덮는다. 별 연은 지켜보는 꿈돌이의 눈이다.' },
  6:  { go: '까치에게서 고리 다섯을 되찾자', who: '성심기사단도 고리를 쫓아 문마다 뛰어든다. 까치의 등짐에는 어스름이 앉았다.' },
  7:  { go: '두 머리의 싸움을 말리자', who: '사당을 지키는 흙인형들이다. 재판이 안 끝났다고 아무도 안 내보낸다.' },
  8:  { go: '선장의 손을 배 키에서 풀자', who: '고리를 싣고 달아나던 하얀 기사 몇이 돌아왔다. 그새 어스름은 배 키를 홱홱 꺾는다.' },
  9:  { go: '장승을 말려 섬을 살리자', who: '섬을 지키던 것들이다. 맏이 장승처럼 우리를 파도로 안다.' },
  10: { go: '달못 아씨의 어스름을 걷자', who: '못에서 일어선 젖은 것들이다. 아씨처럼 아무도 밀어 올려 주지 않았다.' },
  11: { go: '전갈의 눈에서 어스름을 떼자', who: '여왕의 새끼 전갈들이다. 우리가 등의 아이를 뺏으려는 줄 안다.' },
  12: { go: '사자가 댐을 도로 물게 하자', who: '갈라진 댐에서 새어 나온 어스름이다. 둑 밑에서 기어 올라와 사자를 가린다.' },
  13: { go: '임금님을 하룻밤 재우자', who: '모래에서 눈 감고 일어난 병사들이다. 재우려는 자는 다 내쫓으라고 들었다.' },
  14: { go: '진흙이에게서 어스름을 떼자', who: '진흙 속에서 따라 일어선 어스름이다. 보리가 하필 맡아 둔 빈자리를 짚었다.' },
  15: { go: '꿈돌이가 막은 문까지 가자', who: '탑 벽에서 쏟아진 어스름이다. 꿈돌이는 그 문을 보면 슬퍼진다고 한다.' },
  16: { go: '보라매를 지나 다리로 가자', who: '저쪽 전민동의 다리지기들이다. 어스름 묻은 사람은 아무도 못 건너게 한다.' },
  17: { go: '집에 가는 문이 열릴 때까지 막자', who: '까만 눈의 이웃들은 묻기만 한다. 어스름이 새 떼처럼 날아와 그 등을 떠민다.' },
  18: { go: '씨름을 이기고 뒷문을 지나자', who: '씨름판이 섰다는 소리에 골목의 어스름들이 몰려나왔다.' },
  19: { go: '막차를 시계탑으로 출발시키자', who: '금실이 보낸 기사들이다. 고리만 두고 가면 표값은 돌려준단다.' },
  20: { go: '열두 번째 종을 막자', who: '종지기의 어깨에 앉은 어스름과, 금실의 마지막 말기사들이다.' },
  21: { go: '잠 못 잔 아씨를 재우자', who: '아씨가 붙든 천 명의 꿈이다. 깨우러 온 사람을 웃으며 막는다.' },
  22: { go: '기관차에서 대장장이의 손을 떼자', who: '불씨를 보고 기관차 화덕에서 뛰어내린 석탄들이다. 다시 달리고 싶어 한다.' },
  23: { go: '등잔을 덮은 왕파리를 쫓자', who: '왕파리네 식구들이다. 시장에 하나 남은 따뜻한 데라 안 비킨다.' },
  24: { go: '맏형을 세우고 등불을 나눠 들자', who: '왕의 어스름이다. 백 층 하늘길을 뒤에서부터 삼키며 쫓아온다.' },
  25: { go: '소리 가방이 터지기 전에 받자', say: '소리를 빼앗긴 사람들이 가방으로 몰려든다', who: '소리를 빼앗긴 사람들이다. 노래도 박수도 가방에 있어서 찾으러 왔다.' },
  26: { go: '뼈용의 눈에서 어스름을 걷자', who: '모래에 묻혔던 이웃들이다. 어스름을 얹고 일어나 용과 함께 마을을 지킨다.' },
  27: { go: '길을 태우는 화덕을 끄자', who: '제 이름을 태우고 못 돌아온 기사들과, 길을 먹는 불개들이다.' },
  28: { go: '용이 얼음을 놓게 하자', who: '얼음 속에 얼어 있던 어스름이다. 해병의 고함에 얼음이 갈라져 용과 함께 깼다.' },
  29: { go: '용의 입을 벌려 해를 꺼내자', who: '해를 핥으러 모인 불개들이 도둑을 쫓는다. 해에서는 부스러기가 떨어진다.' },
  30: { go: '수문지기의 문짝을 맞추자', who: '강물에 떠내려온 어스름들이다. 첫날의 까만 방울이 이만큼 자랐다.' },
  31: { go: '종을 칠 수 있게 길을 열자', who: '왕이 보낸 까만 날개들이다. 종을 치면 다 올까 봐 창으로 들이친다.' },
  32: { go: '묶인 김철수를 풀어 주자', who: '왕이 남겨 둔 마지막 어스름이다. 이번에는 우리도 다 왔다.' }
};
function named(t, sv) { return t && DS.founderText ? DS.founderText(t, sv) : t || ''; }
function goOf(s) { return s && !s.pit && !s.stand && !(s.gen && s.boss === 'herald') && own(GO, s.id) && DS.SCENARIOS && s.id <= DS.SCENARIOS.length ? GO[s.id] : null; }
DS.stemGo = function (s, sv) { var g = goOf(s); return g ? named(g.go, sv) : ''; };
DS.stemSay = function (s, sv) { var g = goOf(s); return g ? named(g.say || g.go, sv) : ''; };
DS.stemWho = function (s, sv) { var g = goOf(s); return g ? named(g.who, sv) : ''; };
DS.STEM.go = GO;

// ───────── ③ 무리 · 들판 ─────────
function at(list, sv) {      // [[이 화까지 깼으면, 글], …] 가운데 맨 뒤의 것
  var c = (sv && sv.cleared) || {}, t = ''; if (!list) return '';
  list.forEach(function (q) { if (!q[0] || c[q[0]]) t = q[1]; }); return named(t, sv);
}
var KIN = {
  dusk:   [[0, '혼자 오래 버티는 어깨에 앉았다가 떨어져 나온 어스름 조각이다.'], [20, '왕을 따라다니는 어스름이다. 꺼진 별을 다시 켜지 못하게 막는다.'], [32, '한 뼘 열린 문으로 밤마다 조금씩 나온다. 당번이 돌려보낸다.']],
  echo:   [[0, '별이 꺼져 멈춘 사람의 떨어져 나온 모습이다. 하던 일을 자꾸 되풀이한다.'], [26, '별을 켜자 주인은 깨어났다. 아직 저를 못 찾은 모습만 남아 떠돈다.']],
  knight: [[0, '고리를 모으는 성심기사단이다. 누가 시켰는지는 저희도 모른다.'], [12, '금실이 보낸 성심기사단이다. 고리로 열 세계를 하나로 뭉치려 한다.'], [20, '시계탑이 무너진 날 흩어진 성심기사단이다. 돌아갈 길을 잃었다.'], [27, '금실이 이름을 부르며 찾아다닌다. 하나씩 집에 돌아오는 중이다.']],
  lost:   [[0, '다른 대전에서 조각나 떨어졌다. 제 동네를 지키던 버릇으로 낯선 이를 막는다.'], [30, '제 별은 켜졌는데 아직 못 돌아간 것들이다. 길을 물어도 덤비기부터 한다.']],
  star:   [[0, '꿈돌이네가 떨어진 사람을 세라고 띄웠다. 세는 것을 막으면 덤빈다.'], [31, '꿈돌이가 셋을 센 줄 아직 모르는 별들이다. 여전히 둘까지만 센다.']]
};
DS.stemKin = function (type, sv) { var E = EN[type], m = E && /^(dusk|echo|knight|lost|star)_/.exec(E.sprite || ''); if (!E) return ''; return at(KIN[m ? m[1] : /^그늘|^이름 없는/.test(E.name) ? 'dusk' : /^끊긴/.test(E.name) ? 'echo' : /^별|별똥/.test(E.name) ? 'star' : /기사$|사제$|쇠뇌병|반죽|화덕|빵/.test(E.name) ? 'knight' : 'lost'], sv); };
// 도감의 한 줄: 본편과 가 본 들판에서 만난 다른 모습 (아직 안 깬 화의 것은 말하지 않는다)
DS.stemOther = function (type, sv) {
  var out = [], seen = {}, base = (EN[type] || {}).name; seen[base] = 1;
  function add(w) { if (w && !seen[w[0]]) { seen[w[0]] = 1; out.push(w[0]); } }
  for (var k in SCN) if (sv && sv.cleared && sv.cleared[k] && own(SCN[k], type)) add(SCN[k][type]);
  for (var z in ZONE) if (sv && sv.visited && sv.visited[z] && own(ZONE[z], type)) add(ZONE[z][type]);
  return out;
};
var FIELD = {
  dawn: [[0, '강이 하늘로 솟는다. 까만 방울이 떨어져 일어선다.'], [1, '강은 내려왔다. 떨어진 방울들이 아직 돌아다닌다.'], [2, '늑대골에 등불이 켜졌다. 까만 늑대는 그 불을 피한다.'], [20, '별이 다 꺼졌다. 강가의 그늘이 짙어졌다.'], [30, '만석네 별이 켜졌다. 강 건너에서 쿵덕 소리가 난다.'], [32, '문에서 나온 어스름이 밤마다 여기까지 걸어온다.']],
  windy: [[0, '쿵. 산을 진 거인이 걸어온다. 기사들이 그 뒤를 쫓는다.'], [3, '발자국마다 물이 고였다. 빨간 눈이 하늘에서 센다.'], [4, '다리 끝에서 삿갓이 손님을 부른다.'], [20, '별이 다 꺼졌다. 삿갓도 억쇠도 쓸려 갔다.'], [24, '하늘길이 켜졌다. 삿갓이 이름을 하나씩 찾는다.'], [32, '의자 두 개에 사람이 앉아 있다. 하나는 발이 안 닿는다.']],
  stone: [[0, '산이 한쪽 발을 들었다. 흙인형들이 놀라 뛰어나왔다.'], [5, '산은 도로 앉았다. 고리를 쫓는 흰 갑옷이 보인다.'], [7, '까만 문 안에 누가 서 있다. 갱도에서도 찬바람이 온다.'], [27, '삐뚠 볏의 산이 도로 잠들었다. 아직이란다.'], [32, '산이 한 번 울었다. 그 뒤로 해가 제때 뜬다.']],
  coast: [[0, '호수가 하늘에 떴다. 하얀 돛이 고리를 싣고 달아난다.'], [8, '통통배가 떠난 자리에 물길이 났다. 기사들이 아직 찾는다.'], [10, '달이 도로 떴다. 젖은 것들이 달빛 밑에 모인다.'], [28, '언 바다가 풀렸다. 물길이 섬까지 이어진다.'], [32, '밥그릇 열 개가 다 찼다. 대답 소리가 호수를 건넌다.']],
  isle: [[0, '섬이 가라앉는다. 지키던 것들이 다 파도로 안다.'], [9, '장승 천 개가 허리를 폈다. 맏이가 옆을 보며 웃는다.'], [28, '화분에 꽃이 피었다. 장승들이 번호를 센다.']],
  desert: [[0, '터지다 만 불이 꽃잎처럼 서 있다. 소리도 멈췄다.'], [11, '할아버지가 남아서 이웃을 업는다. 전갈이 길을 튼다.'], [13, '밤이 왔다. 온 나라가 박자를 맞춰 코를 곤다.'], [26, '할아버지네 별이 켜졌다. 모래에 꽃잎 같은 불티가 있다.'], [32, '국자를 든 불침번이 지나간다.']],
  mire: [[0, '시계가 모두 열두 시 십 분이다. 다들 하늘을 본다.'], [15, '까만 눈들이 돌아다니며 묻는다. 온다고 한 사람?'], [17, '보라매가 이름을 하나씩 부른다. 까만 눈이 깜빡인다.'], [28, '맹주의 동네다. 불은 아직 꺼져 있다.'], [32, '벽시계가 다시 간다. 그래도 어스름은 밤마다 온다.']],
  spire: [[0, '역 위에 역이 열 층이다. 하얀 빵 냄새가 난다.'], [19, '막차가 떠났다. 시계탑이 하나씩 세고 있다.'], [20, '시계는 열두 시다. 부서진 고리가 밟힌다.'], [24, '꼭대기에 닦아 놓은 자리가 하나 있다.'], [32, '수저 세 벌이 딱 맞는 상이 길가에 있다.']],
  ash: [[0, '꺼진 별마다 사람들이 멈춰 있다. 왕의 어스름이 지킨다.'], [21, '별 하나가 켜졌다. 어디선가 김이 오른다.'], [23, '켠 별이 셋이다. 시래기 냄새가 여기까지 온다.'], [26, '켠 별이 여섯이다. 어스름이 길가로 밀려났다.'], [32, '열 별이 다 켜졌다. 못 돌아간 것들만 남았다.']],
  end: [[0, '산들이 도망쳐 온다. 길이 타고 있다.'], [27, '길가에 화덕 불이 하나 켜졌다. 온이가 지킨다.'], [29, '해가 도로 떴다. 한빛탑이 조금 기울었다.'], [30, '켠 별이 열이다. 종만 치면 된다.'], [32, '문은 한 뼘 열려 있다. 오늘 당번이 손을 흔든다.']],
  beyond: [[0, '한빛탑에서 밀려난 어스름이 눈 속에 모였다.'], [32, '문에서 돌려보낸 어스름이 이 고개를 넘어간다.']],
  starfall: [[0, '별을 지켜보던 곳이다. 꺼진 별의 부스러기가 떨어진다.'], [32, '켜진 별을 도로 삼키려는 것들이 모였다.']]
};
DS.stemZone = function (id, sv) { return at(own(FIELD, id) ? FIELD[id] : null, sv); };
DS.STEM.field = FIELD; DS.STEM.kin = KIN;
if (DS.spriteFlush) DS.spriteFlush();

// ───────── ④ 15화: 저쪽 탑 안에서 위아래가 뒤집힌다 ─────────
//   그 줄에서 배경 그림만 천천히 반 바퀴 돈다 (글과 얼굴은 그대로). 맨 위 문 앞에 서면 나머지 반을 돌아 바로 선다. 움직임 줄이기에서는 바로 바뀐다
var TURN = [/위아래가 뒤집혔다/, /^맨 위 문 앞에/], ds0 = DS.dramaStage;
if (ds0) DS.dramaStage = function (lines) {
  var st = ds0.apply(this, arguments), txt, a, b; if (!st || !st.onLine || !st.bg || !lines) return st;
  txt = lines.map(function (l) { return String(l && typeof l === 'object' ? l.t || '' : l || ''); });
  a = txt.findIndex(function (t) { return TURN[0].test(t); }); if (a < 0) return st;
  b = txt.findIndex(function (t, i) { return i > a && TURN[1].test(t); }); if (b < 0) b = a + 6;
  var line0 = st.onLine, v = st.bg.querySelector('.dr-view'), was = 0;
  st.onLine = function (i, l, k, o, back) {
    var r = line0.apply(this, arguments), now = i < a ? 0 : i < b ? 180 : 360, still = back || (DS.G && DS.G.quiet) || (DS.ui && DS.ui.calm && DS.ui.calm());
    if (v && now !== was) { v.style.transition = still || now < was ? 'none' : ''; v.classList.add('dr-turn'); v.style.setProperty('--turn', now + 'deg'); was = now; }
    return r;
  };
  return st;
};
})();
