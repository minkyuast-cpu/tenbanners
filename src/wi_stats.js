// 「위인의 특색」: 위인마다 능력치의 결이 다르다 (병과는 그대로 열 가지)
//   표 하나(DS.WI_STAT)에 위인 id 로 적는다. 위인 줄(wi_data*.js 등)에는 칸을 더하지 않는다. 표에 없는 위인은 그 병과의 기본 그대로다.
//   칸: [체력, 공격(공격·마공 함께), 방어, 마방, 행동 회복] · 100 = 병과 기본, 118 = 18% 높다.
//   곱하는 곳은 DS.wiStatApply 하나뿐이다. 부르는 곳:
//     · 이 파일의 cmdSpec · mercSpec 겹 (든 사람·가문원이 위인이면): 들판, 시나리오, 갱도, 다섯 고개(부대의 사본), 연무장, 마지막 물결, 전당 기록(굳힐 때의 사양)과 실시간 결투가 모두 이 길로 온다
//     · 사람 없이 병과 표로 몸을 짓는 세 곳: 기술 구경·연습 결투(skillhall.js), 갱도의 위인(pitcave.js), 주간 도전의 맞춘 몸(weekly.js)
//   지키는 셈 (tools/t_herostats.js 가 잰다 · 난이도를 그대로 두려는 것):
//     1) 한 사람의 체력 × 공격 × 방어 × 마방 × 행동 회복 = 1.00 (±1%). 행동 회복이 100 이면 앞의 넷만 곱해 1.00 이다.
//        행동 회복 1% 는 공격 1% 와 같은 값으로 친다: 엔진에서 행동 게이지는 spd 에 곧게 비례해 차고(engine.js 의 TK.regen * u.spd / 10), DS.power 도 공격 × 행동 회복을 그대로 곱한다.
//     2) 한 병과 스무 명의 칸마다 평균 = 1.00 (±1.5%)
//     3) 어느 칸도 80~125 밖으로 나가지 않는다. 행동 회복은 92~108.
//     4) 덤으로: 게임의 전투력 셈(DS.power)으로 누구도 병과 기본에서 6% 넘게 벗어나지 않는다 (지금 표는 Lv55 · Lv95 에서 0.962~1.039).
//        방어·마방은 체력·공격만큼 값지지 않다(피해 = 공격 − 방어 × 0.5). 곱만 맞추면 방어로 값을 치른 사람이 9% 까지 세졌다. 그래서 방어와 마방은 되도록 서로 주고받게 했다.
//   5.21.0: 새 얼굴로 바뀐 스물여덟 명(고죠, 키르아, 흰 수염 …)은 이제 그 사람에 맞춰 다시 적었고, 새로 온 서른 명(wi_opn.js)의 줄을 더했다.
//     먼저 있던 백마흔두 명의 줄은 그대로 두었다. 그래서 병과 평균은 새 줄들이 맞춘다 (지금 가장 먼 칸이 1.3%).
//   한 병과 안에서는 「특색」 글이 겹치지 않게 했다.
//   잰 값 (tools/bot.js · 보병 법사 비병 해병 × 씨앗 1~5, 같은 씨앗으로 앞 → 뒤, 스무 판의 합):
//     깬 시나리오 600 → 600 · 전멸 33 → 24 · 쓰러진 사람 69 → 71 (맹주 5 → 4 · 가주 39 → 41) · 시간 192.8 → 196.1.
//     위인이 싸우는 자리에 서지 않은 판은 숫자가 글자 그대로 같고, 선 판은 판마다 위아래로 흔들린다. 숫자를 고치면 다시 잰다.
//   5.21.0 의 새 줄 쉰여덟 (기병 사교 × 씨앗 1~4, 여덟 판의 합): 깬 시나리오 240 → 240 · 전멸 5 → 5 · 쓰러진 사람 4 → 4 · 시간 78.37 → 78.38.
//     여덟 판이 거의 글자 그대로 같다. 봇의 부대에 새 줄의 위인이 거의 서지 않아서다. 나빠지지 않았다는 것만 알 수 있다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.WI_STAT = {
  // 보병
  kimyusin: [97, 107, 106, 90, 101], jeanne: [108, 91, 88, 118, 98], musashi: [87, 114, 92, 103, 106], gyebaek: [112, 96, 106, 92, 95],
  liubei: [110, 84, 96, 112, 101], caesar: [98, 106, 89, 103, 105], tanjiro: [86, 106, 100, 102, 108], jonsnow: [102, 89, 113, 101, 97],
  arthur: [89, 109, 98, 110, 96], cheokjungyeong: [95, 117, 89, 100, 101], seongdol: [106, 87, 117, 99, 94], soro: [92, 116, 106, 89, 99],
  stibu: [105, 86, 112, 98, 101], gandal: [94, 98, 91, 113, 106], bucky: [97, 107, 108, 88, 101], redg: [114, 99, 99, 95, 94],
  wolvie: [118, 92, 87, 102, 104], mihawk: [86, 120, 96, 99, 102], trunks: [95, 108, 91, 100, 107], himmel: [108, 88, 96, 110, 100],
  // 기병
  gwanggaeto: [99, 111, 96, 96, 99], napoleon: [87, 113, 105, 95, 102], alexander: [95, 107, 90, 103, 106], gwakjaeu: [92, 96, 99, 109, 105],
  lubu: [89, 119, 108, 88, 99], hannibal: [86, 106, 99, 102, 108], gangkamchan: [105, 98, 90, 116, 93], ondal: [118, 94, 104, 90, 96],
  donquixote: [100, 113, 82, 108, 100], mulan: [90, 95, 110, 101, 105], dalma: [98, 98, 89, 114, 103], taku: [91, 104, 100, 99, 107],
  skat: [87, 98, 116, 98, 103], jjangi: [109, 83, 92, 114, 105], cassie: [115, 102, 90, 101, 94], dpool: [124, 92, 85, 104, 99],
  walker: [96, 110, 109, 88, 99], minato: [104, 93, 92, 105, 107], maitogai: [86, 110, 119, 92, 97], buggy: [120, 82, 109, 96, 97],
  // 비병
  davinci: [92, 103, 96, 112, 98], icarus: [93, 113, 91, 100, 104], honggildong: [97, 100, 94, 105, 105], daenerys: [91, 117, 95, 103, 96],
  peterpan: [98, 94, 101, 101, 106], thor: [117, 98, 109, 87, 92], jeongpyeonggu: [109, 89, 118, 94, 93], seonnyeo: [107, 87, 90, 118, 101],
  aladdin: [100, 106, 89, 108, 98], earhart: [107, 87, 102, 97, 108], narae: [88, 108, 104, 97, 104], ribawi: [87, 111, 98, 100, 106],
  toni: [88, 106, 120, 91, 98], sera: [99, 102, 89, 114, 98], sam: [111, 85, 116, 93, 98], joaquin: [105, 88, 110, 94, 105],
  johnny: [94, 119, 87, 103, 100], vegeta: [95, 116, 95, 99, 97], frieza: [97, 107, 86, 112, 100], ochako: [111, 84, 110, 97, 100],
  // 해병
  yisunsin: [90, 103, 114, 100, 95], nelson: [97, 112, 87, 111, 95], jangbogo: [109, 96, 100, 93, 103], wanggeon: [108, 88, 91, 115, 100],
  blackbeard: [96, 118, 86, 103, 100], zhenghe: [89, 101, 94, 113, 105], hook: [92, 102, 103, 101, 102], sindbad: [102, 95, 108, 103, 93],
  popeye: [98, 106, 113, 89, 96], anyongbok: [107, 87, 98, 110, 100], haesol: [104, 92, 89, 117, 100], nupi: [95, 119, 105, 90, 94],
  hunk: [119, 97, 105, 90, 92], ppopa: [113, 85, 102, 98, 104], namor: [90, 112, 101, 93, 106], namora: [87, 98, 110, 102, 105],
  thing: [103, 96, 122, 90, 92], jinbe: [112, 96, 108, 92, 94], akainu: [94, 120, 96, 95, 97], koby: [106, 94, 88, 107, 106],
  // 창병
  guanyu: [102, 111, 103, 91, 94], zhaoyun: [90, 96, 110, 98, 107], leonidas: [109, 89, 120, 89, 96], zhangfei: [97, 115, 91, 99, 100],
  xiangyu: [98, 111, 108, 89, 96], achilles: [84, 99, 118, 97, 105], gwonyul: [114, 86, 97, 111, 95], hector: [104, 117, 88, 102, 92],
  lancelot: [91, 109, 108, 88, 106], spartacus: [113, 86, 95, 108, 100], baram: [94, 98, 93, 108, 108], tanjiru: [98, 109, 84, 105, 106],
  rokki: [92, 103, 83, 123, 103], akua: [115, 92, 107, 92, 96], mbaku: [109, 105, 101, 92, 94], shuri: [86, 110, 92, 115, 100],
  gambit: [98, 98, 91, 108, 106], kaido: [122, 92, 109, 89, 92], sabo: [94, 103, 89, 116, 100], stark: [98, 94, 124, 93, 94],
  // 궁병
  genghis: [97, 107, 93, 98, 106], robinhood: [93, 98, 99, 104, 107], jangyeongsil: [102, 91, 116, 97, 96], jumong: [92, 114, 96, 99, 100],
  williamtell: [92, 112, 91, 107, 100], choemuseon: [97, 118, 102, 93, 92], link: [112, 86, 113, 92, 100], yangmanchun: [115, 84, 111, 99, 94],
  legolas: [89, 99, 96, 111, 106], odysseus: [89, 101, 97, 111, 103], nol: [90, 109, 97, 105, 100], youngi: [119, 100, 93, 98, 92],
  klintu: [95, 111, 104, 89, 102], gonan: [86, 105, 93, 114, 104], kate: [112, 85, 100, 101, 104], cyclops: [102, 112, 86, 105, 97],
  yelena: [99, 98, 111, 88, 106], usopp: [104, 89, 95, 108, 105], krillin: [110, 90, 107, 94, 100], fern: [86, 114, 94, 103, 105],
  // 승려
  sunwukong: [102, 99, 92, 102, 105], seosan: [108, 91, 92, 116, 95], wusong: [94, 108, 108, 91, 100], samyeong: [107, 89, 111, 101, 94],
  luffy: [116, 92, 111, 85, 99], naruto: [118, 92, 89, 101, 102], brucelee: [87, 109, 98, 101, 107], choibaedal: [92, 113, 95, 100, 101],
  ali: [86, 98, 100, 109, 108], kenshiro: [113, 90, 101, 92, 105], bitna: [100, 89, 97, 113, 103], sanji: [95, 113, 89, 102, 103],
  pito: [89, 97, 108, 101, 106], saita: [97, 120, 104, 90, 92], shangchi: [96, 109, 110, 88, 99], beast: [112, 91, 97, 108, 94],
  kurt: [90, 101, 95, 110, 105], allmight: [98, 116, 106, 87, 95], jotaro: [99, 108, 107, 92, 95], rocklee: [94, 99, 109, 91, 108],
  // 신관
  heojun: [92, 112, 95, 105, 97], nightingale: [90, 100, 97, 107, 107], huatuo: [89, 106, 97, 103, 106], janggeum: [110, 94, 93, 99, 105],
  hippocrates: [102, 96, 90, 114, 100], seondeok: [87, 106, 94, 114, 101], leejema: [106, 96, 109, 93, 97], simcheong: [117, 93, 86, 106, 101],
  schweitzer: [103, 99, 114, 89, 97], chopper: [108, 94, 113, 86, 101], onyu: [86, 103, 100, 104, 108], dokkaebi: [99, 116, 103, 89, 95],
  grut: [121, 88, 104, 97, 93], doraeng: [102, 90, 116, 96, 98], sue: [85, 104, 117, 96, 101], profx: [84, 121, 89, 110, 101],
  peggy: [100, 97, 109, 88, 107], tsunade: [114, 97, 105, 88, 98], brook: [97, 100, 87, 111, 107], king: [106, 86, 91, 120, 100],
  // 법사
  sejong: [88, 106, 97, 113, 98], zhugeliang: [90, 113, 94, 105, 100], merlin: [88, 117, 92, 106, 100], euljimundeok: [113, 88, 112, 90, 100],
  jeongyakyong: [100, 88, 112, 99, 103], newton: [104, 108, 91, 104, 94], yoda: [88, 97, 99, 111, 107], jeonwoochi: [99, 104, 90, 102, 106],
  curie: [86, 117, 96, 103, 100], gandalf: [116, 90, 109, 93, 95], byeol: [95, 98, 93, 110, 105], youngu: [104, 105, 85, 111, 97],
  toru: [96, 99, 91, 116, 100], elssa: [94, 107, 112, 94, 94], reed: [118, 86, 106, 93, 100], magneto: [96, 102, 122, 84, 100],
  sentry: [114, 95, 112, 82, 100], frieren: [100, 101, 86, 118, 97], law: [94, 101, 99, 101, 105], shoto: [96, 101, 114, 90, 100],
  // 사교
  dracula: [121, 88, 103, 89, 102], faust: [89, 113, 97, 103, 100], nostradamus: [112, 91, 90, 113, 96], darthvader: [96, 105, 112, 96, 92],
  frankenstein: [112, 90, 99, 105, 95], wednesday: [90, 98, 97, 114, 103], gumiho: [100, 103, 89, 103, 106], medusa: [92, 101, 102, 102, 104],
  jekyll: [96, 114, 84, 109, 100], phantom: [115, 90, 104, 88, 105], muyeong: [95, 101, 97, 100, 107], narutto: [86, 117, 95, 102, 102],
  tanosu: [120, 99, 102, 90, 92], beida: [91, 113, 85, 115, 99], doom: [91, 104, 116, 96, 95], mystique: [105, 87, 106, 98, 105],
  ghost: [87, 101, 121, 92, 102], light: [87, 111, 92, 113, 100], dio: [113, 91, 104, 88, 106], madara: [97, 106, 113, 92, 94]
};
function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
var LO = [80, 80, 80, 80, 92], HI = [125, 125, 125, 125, 108];
// 그 위인의 배율 { hp, at, df, rs, sp } (표에 없거나 값이 이상하면 null = 병과 기본)
DS.wiStat = function (id) {
  if (typeof id !== 'string' || !own(DS.WI_STAT, id)) return null;
  var r = DS.WI_STAT[id]; if (!Array.isArray(r) || r.length !== 5) return null;
  for (var i = 0; i < 5; i++) if (!(r[i] >= LO[i] && r[i] <= HI[i])) return null;
  return { hp: r[0] / 100, at: r[1] / 100, df: r[2] / 100, rs: r[3] / 100, sp: r[4] / 100 };
};
// 유닛 사양에 곱한다. 한 사양에 한 번만 (u.wiSt 에 적어 둔다 · 싸움에는 쓰이지 않는 표시)
DS.wiStatApply = function (u, id) {
  var k = u && !u.wiSt ? DS.wiStat(id) : null; if (!k) return u;
  var mh = Math.max(1, Math.round((+u.mhp || +u.hp || 1) * k.hp)), full = !(u.hp < u.mhp);
  u.hp = full ? mh : Math.max(1, Math.min(mh, Math.round(u.hp * k.hp))); u.mhp = mh;
  u.atk = Math.round(u.atk * k.at); u.mag = Math.round(u.mag * k.at);
  u.def = Math.round(u.def * k.df); u.res = Math.round(u.res * k.rs);
  if (u.spd) u.spd = u.spd * k.sp;
  u.wiSt = id;
  return u;
};
function wiId(who) { return who && typeof who === 'object' && typeof who.wi === 'string' && DS.WI && own(DS.WI, who.wi) ? who.wi : ''; }
var cs0 = DS.cmdSpec;
if (cs0) DS.cmdSpec = function (ch, hero, who) { var u = cs0.apply(this, arguments), id = wiId(who); return id && u ? DS.wiStatApply(u, id) : u; };
var ms0 = DS.mercSpec;
if (ms0) DS.mercSpec = function (ch, m) { var u = ms0.apply(this, arguments), id = wiId(m); return id && u ? DS.wiStatApply(u, id) : u; };

// ── 「특색」 한 줄: 숫자에서 글을 짓는다 (가장 큰 장점 하나와 가장 큰 값 하나) ──
//   견주는 값: 체력·공격·방어·마방은 % 그대로, 행동 회복은 % × 2 (움직이는 폭이 좁아서). 14 를 넘으면 「아주」.
var KEYS = ['hp', 'at', 'df', 'rs', 'sp'];
var WORD = {
  hp: [['체력이', '높'], ['체력이', '낮']], at: [['공격이', '세'], ['공격이', '약하']], mg: [['마법 공격이', '세'], ['마법 공격이', '약하']],
  df: [['몸이', '단단하'], ['몸이', '무르']], rs: [['마법에', '강하'], ['마법에', '약하']], sp: [['손이', '빠르'], ['손이', '느리']]
};
DS.WI_TRAIT = { min: 3, big: 14, spK: 2, flat: '두루 고르다' };
// { up: 칸 이름 또는 '', upV, dn, dnV } (견주는 값)
DS.wiTraitOf = function (id) {
  var k = DS.wiStat(id), o = { up: '', upV: 0, dn: '', dnV: 0 }; if (!k) return o;
  KEYS.forEach(function (key) {
    var v = Math.round((k[key] - 1) * 100) * (key === 'sp' ? DS.WI_TRAIT.spK : 1);      // 반올림: 1.14 − 1 이 13.999… 로 떨어져 「아주」가 빠지지 않게
    if (v > o.upV + 1e-6) { o.up = key; o.upV = v; }
    if (v < o.dnV - 1e-6) { o.dn = key; o.dnV = v; }
  });
  if (o.upV < DS.WI_TRAIT.min) { o.up = ''; o.upV = 0; }
  if (o.dnV > -DS.WI_TRAIT.min) { o.dn = ''; o.dnV = 0; }
  return o;
};
function magicOf(id) { var w = DS.WI && DS.WI[id], c = w && DS.CLASSES[w.cls]; return !!(c && (c.dtype === 'magic' || c.kind === 'holy') && !c.martial); }
function say(id, key, down, v, end) {
  var w = WORD[key === 'at' && magicOf(id) ? 'mg' : key][down ? 1 : 0];
  return w[0] + (Math.abs(v) >= DS.WI_TRAIT.big ? ' 아주 ' : ' ') + w[1] + (end ? '다' : '고');
}
DS.wiTrait = function (id) {
  var t = DS.wiTraitOf(id);
  if (!t.up && !t.dn) return DS.WI_TRAIT.flat;
  if (!t.dn) return say(id, t.up, 0, t.upV, 1);
  if (!t.up) return say(id, t.dn, 1, t.dnV, 1);
  return say(id, t.up, 0, t.upV, 0) + ' ' + say(id, t.dn, 1, t.dnV, 1);
};
})();
