
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';


var PAL = {
  k: '#1b1626', s: '#f3c9a1', S: '#cf9670', w: '#ffffff', m: '#cdd5e3', M: '#8f9ab3', n: '#5b6480',
  g: '#f6cf57', G: '#c08f2c', o: '#a8754a', O: '#6f4a2c', r: '#e0525e', R: '#9c2f45',
  e: '#79c267', E: '#3f8f4c', u: '#62b0ee', U: '#3572b8', p: '#b181e6', P: '#7446ad',
  y: '#fff0a0', c: '#9fe8ec', t: '#f09a4a', T: '#b8642a', d: '#3a3350', D: '#262036',
  l: '#e9e2d0', L: '#b9ae96', a: '#62b0ee', A: '#3572b8', b: '#f6cf57', B: '#c08f2c',
  h: '#8a5a36', H: '#5e3a22', x: '#ff4d6d', z: '#2b2440'
};
DS.PAL = PAL;


var HEAD = {
  helm: [
    '................',
    '.....kkkkkk.....',
    '....kmmmmmmk....',
    '...kmwmmmmmMk...',
    '...kmmmmmmmMk...',
    '...kMssssssMk...',
    '...kMskssksMk...',
    '....kssssssk....'],
  plume: [
    '......krrk......',
    '.....kkrRkk.....',
    '....kmmmmmmk....',
    '...kmwmmmmmMk...',
    '...kmmmmmmmMk...',
    '...kMssssssMk...',
    '...kMskssksMk...',
    '....kssssssk....'],
  darkhood: [
    '................',
    '.....kkkkkk.....',
    '....kaaaaaak....',
    '...kaaaaaaaAk...',
    '...kaAzzzzAAk...',
    '...kAzzzzzzAk...',
    '...kAzxzzxzAk...',
    '....kzzzzzzk....'],
  hood: [
    '................',
    '.....kkkkkk.....',
    '....kaaaaaak....',
    '...kaaaaaaaAk...',
    '...kaAssssAAk...',
    '...kAssssssAk...',
    '...kAskssksAk...',
    '....kssssssk....'],
  wizhat: [
    '.......kk.......',
    '......kaak......',
    '.....kaaaAk.....',
    '....kaaaaaAk....',
    '..kkkbbbbbbkkk..',
    '..kaaaaaaaaaAk..',
    '....kskssksk....',
    '....kssssssk....'],
  bald: [
    '................',
    '.....kkkkkk.....',
    '....kssssssk....',
    '...kssssssssk...',
    '...kbbbbbbbbk...',
    '...kssssssssk...',
    '...ksskssksSk...',
    '....kssssssk....'],

  band: [
    '................',
    '.....kkkkkk.....',
    '....khhhhhhk....',
    '...khhhhhhhHk...',
    '.rrkrrrrrrrrk...',
    '.R.khssssssHk...',
    '...khskssksHk...',
    '....kssssssk....'],
  knot: [
    '.......kk.......',
    '......khhk......',
    '.....kkrrkk.....',
    '....kssssssk....',
    '...kssssssssk...',
    '...kSssssssSk...',
    '...ksskssksSk...',
    '....kssssssk....'],
  circlet: [
    '................',
    '.....kkkkkk.....',
    '....khhhhhhk....',
    '...khhhhhhhHk...',
    '...kiiiiciiik...',
    '...khssssssHk...',
    '...khskssksHk...',
    '....kssssssk....'],
  mitre: [
    '......kkkk......',
    '.....kwwwwk.....',
    '.....kwggwk.....',
    '....kwwggwwk....',
    '....kggggggk....',
    '...khssssssHk...',
    '...khskssksHk...',
    '....kssssssk....'],
  tricorn: [
    '................',
    '....kkkkkkkk....',
    '...kaaaaaaaak...',
    '..kaaaaggaaaAk..',
    '.kkAAAAAAAAAAkk.',
    '...khssssssHk...',
    '...khskssksHk...',
    '....kssssssk....'],
  goblin: [
    '................',
    '................',
    '.....kkkkkk.....',
    '.kk.keeeeeek.kk.',
    '.keekeeeeeekeek.',
    '..kkeeyeeyeekk..',
    '....keeeeeek....',
    '.....keEEek.....'],
  skull: [
    '................',
    '.....kkkkkk.....',
    '....kllllllk....',
    '...kllllllllk...',
    '...klkkllkklk...',
    '...klkkllkklk...',
    '....klllLllk....',
    '.....klklkk.....'],
  orc: [
    '................',
    '....kkkkkkkk....',
    '...knnnnnnnnk...',
    '...kEEEEEEEEk...',
    '..kEExEEEExEEk..',
    '..kEEEEEEEEEEk..',
    '...kwEEEEEEwk...',
    '....kkEEEEkk....']
};

var BODY = {
  armor: [
    '...kkaaaaaakk...',
    '..kaAaaaaaaAak..',
    '..kskabbbbaksk..',
    '...kkaaaaaakk...',
    '....kaAkkAak....',
    '....kMMkkMMk....',
    '....kkk..kkk....',
    '................'],
  robe: [
    '...kkaaaaaakk...',
    '..kaAaaaaaaAak..',
    '..kskaabbaaksk..',
    '...kaaaaaaaak...',
    '...kaaaaaaaak...',
    '..kaAaaaaaaAak..',
    '..kkkkkkkkkkkk..',
    '................'],
  tunic: [
    '...kkaaaaaakk...',
    '..kaAaaaaaaAak..',
    '..kskabbbbaksk..',
    '...kkaaaaaakk...',
    '....kBBkkBBk....',
    '....kOOkkOOk....',
    '....kkk..kkk....',
    '................'],
  gi: [      // 2.2.6 무투가의 도복: 엇갈린 깃 · 띠 · 넓은 바지 · 맨발
    '...kkaalsaakk...',
    '..kaAaalsaaAak..',
    '..kskaaalaaksk..',
    '...kbbbbbbbbk...',
    '....kaBkkAak....',
    '....kAAkkAAk....',
    '....kssk.kssk...',
    '................'],
  bones: [
    '...kkllllllkk...',
    '..klkLlLLlLklk..',
    '..klklLllLlklk..',
    '...kkkLllLkkk...',
    '....klkkkklk....',
    '....klk..klk....',
    '....kkk..kkk....',
    '................']
};

var ITEM = {
  sword:  [12, 1, ['.w.', '.w.', '.w.', '.w.', '.w.', '.w.', '.w.', '.M.', 'ggg', '.o.']],
  shield: [0, 8, ['.kkk.', 'kuuuk', 'kuwuk', 'kuuuk', '.kkk.']],
  bow:    [12, 4, ['wo.', 'w.o', 'w.o', 'w.o', 'w.o', 'w.o', 'w.o', 'wo.']],
  staff:  [12, 0, ['.k.', 'kck', 'kck', '.k.', '.o.', '.o.', '.o.', '.o.', '.o.', '.o.', '.o.', '.o.', '.o.', '.o.']],
  cross:  [12, 0, ['.g.', 'ggg', '.g.', '.g.', '.o.', '.o.', '.o.', '.o.', '.o.', '.o.', '.o.', '.o.', '.o.', '.o.']],
  trident:[11, 0, ['m.m.m', 'm.m.m', 'mmmmm', '..M..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..']],
  club:   [12, 3, ['.oo', 'ooo', 'ooO', '.oO', '.o.', '.o.', '.o.', '.o.']],
  axe:    [12, 2, ['.omm', '.ommm'.slice(0, 4), '.omM', '.om.', '.o..', '.o..', '.o..', '.o..', '.o..']],
  beads:  [5, 8, ['.l..l.', 'l....l', '.l..l.', '..ll..']],
  fists:  [1, 9, ['.kk.........kk.', 'kssk.......kssk', '.kk.........kk.']],
  wraps:  [2, 10, ['l..........l']],      // 2.2.6 무투가: 손에 감은 천
  gaunt:  [2, 9, ['M..........M', 'm..........m']],      // 권갑
  scarf:  [0, 8, ['.qq', 'qqk', 'qk.']]
};

function compose(head, body, items) {
  var rows = HEAD[head].concat(BODY[body]).map(function (r) { return r.split(''); });
  (items || []).forEach(function (name) {
    var it = ITEM[name], x0 = it[0], y0 = it[1];
    it[2].forEach(function (r, dy) {
      for (var dx = 0; dx < r.length; dx++) {
        var ch = r[dx], y = y0 + dy, x = x0 + dx;
        if (ch !== '.' && y >= 0 && y < 16 && x >= 0 && x < 16) rows[y][x] = ch;
      }
    });
  });
  return rows.map(function (r) { return r.join(''); });
}


var RAW = {
  knight: [   // 기마 (오른쪽을 본다)
    '................',
    '.....kkkk.......',
    '....kmmmmk......',
    '....kmwmMk..kk..',
    '....kMsksk.kHhk.',
    '.....kssk.khhhk.',
    '....kaaaakkhhkhk',
    '...kaaAaammmmmmw',
    '.kkkaaaakhhhhkk.',
    'kHkhhhhhhhhhhk..',
    'kHkhhHhhhhhHhk..',
    '.kkhhhhhhhhhhk..',
    '..khkkhkkkhkhk..',
    '..khkkhk.khkhk..',
    '..kkkkkk.kkkkk..',
    '................'],
  hawk: [     // 비병: 큰 매 + 기수
    '................',
    '......kkkk......',
    '.....kaaaak.....',
    '.....kskskk.....',
    '.k...kssssk...k.',
    'khk..kaaaak..khk',
    'khhkkkabbakkkhhk',
    'khhhhkaaaakhhhhk',
    '.khhHhhkkhhHhhk.',
    '..kHhhhhhhhhHk..',
    '...kkhhyyhhkk...',
    '.....khyyhk.....',
    '.....khhhhk.....',
    '......kTTk......',
    '......k..k......',
    '................'],
  wolf: [
    '................',
    '................',
    '................',
    '..........k..k..',
    '.........kmkkmk.',
    '.........kmmmmk.',
    '.kk.....kmmxmmk.',
    'kmk.kkkkkmmmmwk.',
    'kmmkmmmmmmmmkk..',
    '.kmmmmmmmmMmk...',
    '..kmmMmmmmMmk...',
    '..kmmkkkkkmmk...',
    '..kMk....kMk....',
    '..kMk....kMk....',
    '..kkk....kkk....',
    '................'],
  harpy: [
    '................',
    '......kkkk......',
    '.....kppppk.....',
    '.....kskskk.....',
    '.kk..kssssk..kk.',
    'kcck..kssk..kcck',
    'kcccckkaakkcccck',
    'kcCcccaaaacccCck',
    '.kcCccaaaaccCck.',
    '..kkCckaakcCkk..',
    '....kkkaakkk....',
    '......kssk......',
    '.....ktkktk.....',
    '.....kt..tk.....',
    '................',
    '................'],
  lizard: [
    '................',
    '..............m.',
    '.....kkkk.....m.',
    '....keeeek....m.',
    '...keyeeyek...m.',
    '...keeeeeeek..M.',
    '....kkeEEwwk..o.',
    '...kkaaaakk..ko.',
    '..keEaaaaEekkso.',
    '..kekaggakeek.o.',
    '.kkkkaaaakkk..o.',
    'kEek.keekek...o.',
    'keEkkeEkkEek....',
    '.kkEkkkk.kkk....',
    '...kk...........',
    '................'],
  golem: [
    '................',
    '....kkkkkkkk....',
    '...kMMMMMMMMk...',
    '...kMxMMMMxMk...',
    '...kMMMMMMMMk...',
    '.kkkknnnnnnkkkk.',
    'kMMMkmmmmmmkMMMk',
    'kMMmkmMmmMmkmMMk',
    'kMMmkmmmmmmkmMMk',
    'kMMkkmmMMmmkkMMk',
    'kMnk.kmmmmk.knMk',
    'kkkk.kMkkMk.kkkk',
    '.....kMkkMk.....',
    '....kMMkkMMk....',
    '....kkkkkkkk....',
    '................'],
  imp: [
    '................',
    '................',
    '....k......k....',
    '....kk....kk....',
    '.kk.krkkkkrk.kk.',
    'kRRkkrrrrrrkkRRk',
    'kRrRkryrryrkRrRk',
    '.kRRkrrrrrrkRRk.',
    '..kk.krwwrk.kk..',
    '.....krrrrk.....',
    '....kkrRRrkk....',
    '....krk..krk..k.',
    '....kk....kkkrk.',
    '............kk..',
    '................',
    '................'],
  ghost: [
    '................',
    '.....kkkkkk.....',
    '....kccccccck...',
    '...kcwwcccwwck..',
    '...kcwkcccwkck..',
    '...kccccccccck..',
    '...kcccckkcccck.',
    '..kccccckkccccck',
    '..kcccccccccccck',
    '..kcCccccccccCck',
    '...kcCcccccCcck.',
    '...kccCcccCcck..',
    '....kccckcckk...',
    '.....kck.kk.....',
    '......k.........',
    '................'],
  demon: [
    '.k............k.',
    '.kk..........kk.',
    '.krk.kkkkkk.krk.',
    '..krkrrrrrrkrk..',
    '...krryrryrrk...',
    '...krrrrrrrrk...',
    '....krwkkwrk....',
    '..kkkkrrrrkkkk..',
    '.krrRkrrrrkRrrk.',
    '.krkkrRggRrkkrk.',
    '.kyk.krrrrk.kyk.',
    '.....krRRrk.....',
    '....krrkkrrk....',
    '....kRRk.kRRk...',
    '....kkk..kkk....',
    '................'],
  gargoyle: [
    '.k............k.',
    'kMk..kkkkkk..kMk',
    'kMMk.kMMMMMk.kMMk'.slice(0, 16),
    'kMmMkMxMMxMkMmMk',
    'kMmmkMMMMMMkmmMk',
    '.kMmmkMwwMkmmMk.',
    '..kMmkkMMkkmMk..',
    '...kkkMMMMkkk...',
    '....kMMmmMMk....',
    '....kMkmmkMk....',
    '....kyk..kyk....',
    '.....kMMMMk.....',
    '....kMMkkMMk....',
    '....kyyk.kyyk...',
    '................',
    '................'],
  salamander: [
    '................',
    '................',
    '................',
    '......y.........',
    '.....yty..y.....',
    '....ktttkyty....',
    '...ktrrtttttk...',
    '..krrrrrrrrrkkk.',
    '.krRrrrrrrrrryrk',
    'krk.krrRrrrrrrrk',
    'kk..krrrrrkkrwk.',
    '....krkkkrk.kk..',
    '...krk..krk.....',
    '...kkk..kkk.....',
    '................',
    '................']
};


var BIG = {
  b_beast: [  // 거대한 짐승 (늑대/만티코어)
    '........................',
    '........................',
    '...............k....k...',
    '..............kak..kak..',
    '..............kaakkaak..',
    '.............kaaaaaaak..',
    '............kaaaxaaxaak.',
    '............kaaaaaaaaak.',
    '.kk.........kaaaaaawwak.',
    'kaak.......kaaaakkwkwk..',
    'kaAk..kkkkkaaaaaakkkk...',
    'kaaakkaaaaaaaaaaaak.....',
    '.kaaaaaaaaaaaaaaaak.....',
    '..kaaaaaaaaaaaaAaak.....',
    '..kaaAaaaaaaaaaAaak.....',
    '..kaaAaaaabbbbaaaak.....',
    '..kaaaakkkbbbbkaaak.....',
    '..kaAak..kkkk.kaAak.....',
    '..kaAak.......kaAak.....',
    '..kaAak.......kaAak.....',
    '.kwawak......kwawak.....',
    '.kkkkkk......kkkkkk.....',
    '........................',
    '........................'],
  b_brute: [  // 거인 (오크 장군/불거인/석상)
    '........................',
    '....k..............k....',
    '....kk....kkkk....kk....',
    '....kbk.kkaaaakk.kbk....',
    '.....kbkaaaaaaaakbk.....',
    '......kaaaaaaaaaak......',
    '......kaxxaaaaxxak......',
    '......kaaaaaaaaaak......',
    '......kawkaaaakwak......',
    '...kkkkkaakkkkaakkkkk...',
    '..kaaaakkaaaaaakkaaaak..',
    '.kaaAaakbbbbbbbbkaaAaak.',
    '.kaaAakbbbBBBBbbbkaAaak.',
    '.kaaakkbbbbbbbbbbkkaaak.',
    '.kaaak.kbbBbbBbbk.kaaak.',
    '.kaaak.kaaaaaaaak.kaaak.',
    '.kaaak.kaaAaaAaak.kaaak.',
    '..kwwk.kaaakkaaak.kwwk..',
    '..kkkk.kaaak.kaaak.kkk..',
    '.......kaAak.kaAak......',
    '......kaaaak.kaaaak.....',
    '......kkkkkk.kkkkkk.....',
    '........................',
    '........................'],
  b_serpent: [ // 쌍두사
    '........................',
    '...kkkk..........kkkk...',
    '..kaaaak........kaaaak..',
    '.kaxaaxak......kaxaaxak.',
    '.kaaaaaak......kaaaaaak.',
    '.kawkkwak......kawkkwak.',
    '..kkaakk........kkaakk..',
    '...kaak..........kaak...',
    '...kaAk..........kAak...',
    '...kaaak........kaaak...',
    '....kaaak......kaaak....',
    '....kaAaakkkkkkaaAak....',
    '.....kaaaaaaaaaaaak.....',
    '.....kaabbaaaabbaak.....',
    '....kaaaaaaaaaaaaaak....',
    '...kaaAaaabbbbaaaAaak...',
    '...kaaaaaaaaaaaaaaaak...',
    '...kaabbaaaaaaaabbaak...',
    '....kaaaaaAAAAaaaaak....',
    '.....kkaaaaaaaaaakk.....',
    '.......kkkkkkkkkk.......',
    '........................',
    '........................',
    '........................'],
  b_caster: [ // 로브의 술사
    '........................',
    '.........kkkkkk.........',
    '........kaaaaaak...kkk..',
    '.......kaaaaaaaak.kbybk.',
    '......kaaAAAAAAaak.kbk..',
    '......kaAzzzzzzAak..k...',
    '......kaAzxzzxzAak.kok..',
    '......kaAzzzzzzAak.kok..',
    '.......kaAzzzzAak..kok..',
    '.....kkkaaAAAAaakkkkok..',
    '....kaaaaaaaaaaaaaakok..',
    '...kaaAaaaabbaaaaAaskk..',
    '...kaAkaaaabbaaaakAakk..',
    '...kak.kaaabbaaak.kok...',
    '...ksk.kaaabbaaak.kok...',
    '....k..kaaaaaaaak.kok...',
    '.......kaaAaaAaak.kok...',
    '......kaaaAaaAaaak.k....',
    '......kaaAaaaaAaak......',
    '.....kaaaAaaaaAaaak.....',
    '.....kaAaaaaaaaaAak.....',
    '.....kkkkkkkkkkkkkk.....',
    '........................',
    '........................'],
  b_demon: [  // 날개 달린 마왕
    '...k................k...',
    '..kbk..............kbk..',
    '..kbbk....kkkk....kbbk..',
    '...kbbk.kkaaaakk.kbbk...',
    '....kbkkaaaaaaaakkbk....',
    'k....kkaaaaaaaaaakk....k',
    'kk....kaxxaaaaxxak....kk',
    'kAk...kaaaaaaaaaak...kAk',
    'kAAk..kaawkkkkwaak..kAAk',
    'kAAAk..kkaaaaaakk..kAAAk',
    'kAAAAkkkaaaaaaaakkkAAAAk',
    'kAAAAkaaaabbbbaaaakAAAAk',
    'kAAAkaaAaabggbaaAaakAAAk',
    '.kAkkaaAkabbbbakAaakkAk.',
    '..k.kaak.kaaaak.kaak.k..',
    '....kaak.kaAAak.kaak....',
    '....kyyk.kaaaak.kyyk....',
    '.........kaAAak.........',
    '........kaaakaaak.......',
    '........kaAk.kAak.......',
    '.......kaaak.kaaak......',
    '.......kyyyk.kyyyk......',
    '........................',
    '........................']
};


function def(rows, pal) { return { rows: rows, pal: pal || {} }; }
var SPR = {
  fighter:  def(compose('plume', 'armor', ['sword', 'shield']), { a: '#5b8fd6', A: '#3a62a8', b: '#f6cf57' }),
  knight:   def(RAW.knight, { a: '#d9a441', A: '#a8742a', h: '#f1ead9', H: '#cfc4a8' }),
  hawk:     def(RAW.hawk, { a: '#e86a9a', A: '#b8436f', b: '#fff0a0', h: '#b5814f', H: '#7f5632' }),
  captain:  def(compose('tricorn', 'tunic', ['trident']), { a: '#2f86a6', A: '#1f5d78', b: '#f6cf57', B: '#e9e2d0', h: '#5e3a22', H: '#3d2616' }),
  sniper:   def(compose('hood', 'tunic', ['bow']), { a: '#5fae5a', A: '#3a7d42', b: '#8a5a36', B: '#6f4a2c' }),
  magician: def(compose('wizhat', 'robe', ['staff']), { a: '#8d6be0', A: '#5f41ad', b: '#f6cf57', c: '#ff9de1' }),
  monk:     def(compose('bald', 'tunic', ['beads']), { a: '#f09a4a', A: '#b8642a', b: '#e0525e', B: '#f7e3bd', O: '#cf9670' }),
  lord:     def(compose('mitre', 'robe', ['cross']), { a: '#f4efe2', A: '#cfc6ae', b: '#f6cf57', h: '#d8b46a', H: '#a8843f' }),

  goblin:   def(compose('goblin', 'tunic', ['club']), { a: '#8a5a36', A: '#5e3a22', b: '#3a3350', B: '#5e4a36', s: '#79c267', S: '#3f8f4c' }),
  gobArcher:def(compose('goblin', 'tunic', ['bow']), { a: '#7d4f8a', A: '#55335f', b: '#3a3350', B: '#5e4a36', s: '#79c267', S: '#3f8f4c' }),
  wolf:     def(RAW.wolf, { m: '#9aa3b8', M: '#666f88', x: '#ffd24a' }),
  orc:      def(compose('orc', 'armor', ['axe']), { a: '#7a5a3c', A: '#523a25', b: '#3a3350', s: '#3f8f4c', M: '#4a4258' }),
  skeleton: def(compose('skull', 'bones', ['sword']), {}),
  skelArcher:def(compose('skull', 'bones', ['bow']), {}),
  darkMage: def(compose('darkhood', 'robe', ['staff']), { a: '#6a4f9e', A: '#45316f', b: '#e0525e', s: '#cdb7c6', z: '#1b1626', x: '#ff4d6d', c: '#ff4d6d' }),
  harpy:    def(RAW.harpy, { a: '#e9e2d0', p: '#e0525e', c: '#58c7b0', C: '#2f8f84' }),
  lizard:   def(RAW.lizard, { a: '#7a5a3c', e: '#4fb59a', E: '#2c7d74', g: '#f6cf57' }),
  golem:    def(RAW.golem, { m: '#a9a294', M: '#7d766a', n: '#57524a', x: '#ffd24a' }),
  imp:      def(RAW.imp, {}),
  ghost:    def(RAW.ghost, { c: '#c9f1f5', C: '#8fc9d6' }),
  darkKnight:def(RAW.knight, { a: '#7a5fc0', A: '#513c8a', h: '#565070', H: '#3a3350', m: '#a9a3c4', M: '#6f688c', w: '#ff4d6d', s: '#1b1626', S: '#ff4d6d' }),
  darkPriest:def(compose('mitre', 'robe', ['cross']), { a: '#5b2740', A: '#3a182a', b: '#e0525e', w: '#3a3350', g: '#e0525e', G: '#9c2f45', h: '#2b2440', H: '#2b2440', s: '#cdb7c6', S: '#a8909f' }),
  demon:    def(RAW.demon, { r: '#c0445e', R: '#7e2940', g: '#f6cf57' }),
  gargoyle: def(RAW.gargoyle, { M: '#7f8598', m: '#a9afc2', x: '#ff4d6d', y: '#57524a' }),
  salamander:def(RAW.salamander, {}),
  soldier:  def(compose('helm', 'armor', ['sword', 'shield']), { a: '#b84a55', A: '#7e2c3a', b: '#3a3350', u: '#9c2f45', M: '#6b6377', m: '#a39cae' }),
  archer:   def(compose('helm', 'tunic', ['bow']), { a: '#b84a55', A: '#7e2c3a', b: '#3a3350', B: '#5a4a52', M: '#6b6377', m: '#a39cae' }),
  elder:    def(compose('bald', 'robe', ['staff']), { a: '#8b7355', A: '#5e4c36', b: '#e9e2d0', c: '#e9e2d0' }),
  saber:    def([
    '.......kk.......',
    '......kxwk......',
    '......kxdk......',
    '......kxdk......',
    '......kxdk......',
    '......kxdk......',
    '......kxdk......',
    '......kxdk......',
    '......kxdk......',
    '....kkkxdkkk....',
    '...kgGggggGgk...',
    '....kkkRRkkk....',
    '......kRRk......',
    '......kRRk......',
    '.....kgGGgk.....',
    '......kkkk......'], { d: '#4a2a4a', x: '#ff4d6d' })
};

var BPAL = {
  wolf:     { a: '#8d95ad', A: '#5c647e', b: '#c9cfe0', x: '#ffd24a' },
  manti:    { a: '#c76b3a', A: '#8a4322', b: '#7e2940', x: '#b6ff5a' },
  specter:  { a: '#7fd6d0', A: '#3f8f95', b: '#d6fbff', x: '#ffffff', k: '#12323a', z: '#0d2329' },
  orc:      { a: '#4c9a52', A: '#2f6b3a', b: '#8a5a36', B: '#5e3a22', x: '#ff4d6d' },
  lava:     { a: '#d9543a', A: '#8f2f24', b: '#ffb347', B: '#f6cf57', x: '#fff0a0' },
  stone:    { a: '#9b97a6', A: '#6a6677', b: '#7c8fb0', B: '#52607c', x: '#7fe3ff' },
  obsidian: { a: '#4b4560', A: '#2c2740', b: '#8d2f4a', B: '#5e1d31', x: '#ff4d6d' },
  venom:    { a: '#6aa84f', A: '#3e7033', b: '#d9d46a', x: '#ff4d6d' },
  trick:    { a: '#4fb07a', A: '#2f7a52', b: '#e0525e', z: '#2b2440', x: '#fff0a0', y: '#ffd24a' },      // r8: 피핀 — 초록 광대옷·붉은 띠·금방울 (잠 못 드는 왕과 같은 노란 두건이었다)
  aqua:     { a: '#4fb6d9', A: '#2a7fa3', b: '#d6fbff', z: '#bfeaf5', x: '#1a4a66', y: '#d6fbff' },
  bone:     { a: '#d8d0bc', A: '#a39a84', b: '#7446ad', z: '#2b2440', x: '#b6ff5a', y: '#b6ff5a' },
  reaper:   { a: '#3a3350', A: '#231d33', b: '#7fd6d0', z: '#0f0c18', x: '#7fe3ff', y: '#7fe3ff' },
  illusion: { a: '#a05cc7', A: '#6b3a8f', b: '#f6cf57', z: '#2b2440', x: '#ffd24a', y: '#ff9de1' },
  mephisto: { a: '#b02a3c', A: '#701627', b: '#1b1626', z: '#1b1626', x: '#ffd24a', y: '#ff4d6d' },
  jade:     { a: '#1f6b5a', A: '#0f3f36', b: '#7dffb0', z: '#0b1a17', x: '#7dffb0', y: '#7dffb0' },
  hunter:   { a: '#6a7f3a', A: '#44541f', b: '#c9a227', x: '#ffd24a', y: '#2b2440' },
  fly:      { a: '#5d7a2c', A: '#3a4f18', b: '#b6ff5a', x: '#ff4d6d', y: '#2b2440' },
  duke:     { a: '#6b3fa0', A: '#432469', b: '#f6cf57', x: '#ffd24a', y: '#2b2440' },
  plague:   { a: '#57524a', A: '#36322c', b: '#9ccc3c', x: '#b6ff5a', y: '#2b2440' },
  avatar:   { a: '#e9e2d0', A: '#a39a84', b: '#1b1626', x: '#ff4d6d', y: '#1b1626', k: '#0f0c18' },
  jade2:    { a: '#14463c', A: '#0a2a24', b: '#7dffb0', x: '#ff4d6d', y: '#7dffb0' }
};
DS.SPR = SPR; DS.BIG = BIG; DS.BPAL = BPAL;
DS.SPRP = { HEAD: HEAD, BODY: BODY, ITEM: ITEM, RAW: RAW, compose: compose, def: def };


DS.TIER_TRIM = ['#f6cf57', '#f6cf57', '#cdd5e3', '#cdd5e3', '#ffe680', '#ffe680', '#ffffff'];


DS.spriteDef = function (name, palKey) {
  if (BIG[name]) return { rows: BIG[name], pal: BPAL[palKey] || {}, size: 24 };
  var d = SPR[name] || SPR.goblin;
  return { rows: d.rows, pal: d.pal, size: 16 };
};

var cache = {};
DS.spriteFlush = function () { cache = {}; };
DS.spriteCanvas = function (name, palKey, opt) {
  opt = opt || {};
  if (opt.hd) return hdCanvas(name, palKey, opt);
  var key = name + '|' + (palKey || '') + '|' + (opt.flip ? 1 : 0) + '|' + (opt.tint || '') + '|' + (opt.trim || '');
  if (cache[key]) return cache[key];
  var d = DS.spriteDef(name, palKey), n = d.size;
  var cv = document.createElement('canvas'); cv.width = n; cv.height = n;
  var g = cv.getContext('2d');
  for (var y = 0; y < n; y++) {
    var row = d.rows[y] || '';
    for (var x = 0; x < n; x++) {
      var ch = row[x];
      if (!ch || ch === '.') continue;
      var col = opt.tint || (ch === 'b' && opt.trim) || d.pal[ch] || PAL[ch] || '#f0f';
      g.fillStyle = col;
      g.fillRect(opt.flip ? n - 1 - x : x, y, 1, 1);
    }
  }
  cache[key] = cv;
  return cv;
};







var hdCache = {}, rgbC = {};
function rgb(hex) {
  var c = rgbC[hex]; if (c) return c;
  var h = hex.charAt(0) === '#' ? hex.slice(1) : hex; if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  var v = parseInt(h, 16); c = rgbC[hex] = [(v >> 16) & 255, (v >> 8) & 255, v & 255]; return c;
}
function tone(c, f) {      // f>0 밝게(흰빛 쪽, 살짝 따뜻하게), f<0 어둡게(보랏빛 그늘 쪽 — 외곽선 색 #1b1626 으로)
  if (f > 0) return [c[0] + (255 - c[0]) * f, c[1] + (250 - c[1]) * f, c[2] + (235 - c[2]) * f * 0.9];
  f = -f; return [c[0] + (27 - c[0]) * f, c[1] + (22 - c[1]) * f, c[2] + (38 - c[2]) * f];
}
function scale2x(rows, n) {      // 문자 격자 n×n → 2n×2n (EPX)
  var N = n * 2, o = new Array(N * N), x, y;
  function at(x, y) { return x < 0 || y < 0 || x >= n || y >= n ? '.' : (rows[y][x] || '.'); }
  for (y = 0; y < n; y++) for (x = 0; x < n; x++) {
    var P = at(x, y), A = at(x, y - 1), B = at(x + 1, y), C = at(x - 1, y), D = at(x, y + 1);
    var e0 = P, e1 = P, e2 = P, e3 = P;
    if (C === A && C !== D && A !== B) e0 = A;
    if (A === B && A !== C && B !== D) e1 = B;
    if (D === C && D !== B && C !== A) e2 = C;
    if (B === D && B !== A && D !== C) e3 = D;

    if (P === '.') { e0 = e1 = e2 = e3 = '.'; }
    var i = y * 2 * N + x * 2; o[i] = e0; o[i + 1] = e1; o[i + N] = e2; o[i + N + 1] = e3;
  }
  return o;
}
function hdCanvas(name, palKey, opt) {
  var key = name + '|' + (palKey || '') + '|' + (opt.flip ? 1 : 0) + '|' + (opt.tint || '') + '|' + (opt.trim || '') + '|' + (opt.rim == null ? '~' : opt.rim) + '|' + (opt.step || 0) + (opt.mask ? '|M' : '') + (DS.TOON !== false && opt.toon !== 0 ? '|T' : '') + (opt.pose ? '|p' + opt.pose : '') + (DS.ART === 'new' && opt.toon !== 0 ? '|N' : '');
  if (key in hdCache) return hdCache[key];
  var hs = name.indexOf('#'); if (hs > 0) { opt = mixo(opt, { dress: name.slice(hs + 1) }); name = name.slice(0, hs); }      // r11: '병과_단#옷차림' — 장비·나이를 입힌 모습 (DS.dressName)
  var d = DS.spriteDef(name, palKey), n = d.size, y;
  var rows = []; for (y = 0; y < n; y++) { var r = d.rows[y] || ''; while (r.length < n) r += '.'; rows.push(opt.flip ? r.slice(0, n).split('').reverse().join('') : r.slice(0, n)); }
  if (opt.rim == null && !opt.tint && opt.dress) { var rd = /(?:^|,)r=([sg])/.exec(opt.dress); if (rd) opt = mixo(opt, { rim: rd[1] }); }      // r27: 옷차림의 r= (가주가 된 부대원의 단)
  if (opt.rim == null && !opt.tint) { var lm = /^([a-z]+)_(\d+)$/.exec(name); if (lm && DS.CLASSES && DS.CLASSES[lm[1]]) opt = mixo(opt, { rim: DS.rimOf(+lm[2]) }); }      // 지휘관 모습(병과_단)은 단으로 테두리 빛을 정한다 — 칩·승급 창 초상도 같은 그림
  if (DS.ART === 'new' && opt.toon !== 0 && DS.artCanvas) {      // r14 새 그림: 코드로 그린 카툰이 있는 이름이면 그것을 쓴다 (없으면 아래의 자동 카툰)
    var acv = DS.artCanvas(hs > 0 ? name + '#' + opt.dress : name, palKey, opt);
    if (hs > 0 && opt.dress.indexOf(',act=') >= 0) return acv;      // 전투 동작은 art3의 한정된 캐시에만 둔다
    if (acv) return (hdCache[key] = acv);
    if (opt.mask && DS.artSpecOf && DS.artSpecOf(name, palKey, opt.dress)) return (hdCache[key] = null);      // 새 그림인데 무기가 없는 모습
  }

  if (DS.TOON !== false && opt.toon !== 0) {      // r13 toon: 한 모습(이름·옷차림·테)마다 한 번만 굽고, 뒤집기·걸음·단색은 구운 그림에서 싸게 만든다
    if (opt.mask) return (hdCache[key] = toonBake(name, d, opt));
    var nm0 = hs > 0 ? name + '#' + opt.dress : name, bo;
    if (opt.tint) { bo = hdCanvas(nm0, palKey, { hd: 1, flip: opt.flip, step: opt.step }); return (hdCache[key] = toonTint(bo, opt.tint)); }
    if (opt.flip) { bo = hdCanvas(nm0, palKey, { hd: 1, step: opt.step, rim: opt.rim, trim: opt.trim }); return (hdCache[key] = toonFlip(bo)); }
    if (opt.step) { bo = hdCanvas(nm0, palKey, { hd: 1, rim: opt.rim, trim: opt.trim }); return (hdCache[key] = toonStep(bo, opt.step)); }
    return (hdCache[key] = toonBake(name, d, opt));
  }
  if (DS.HD2 !== false || opt.dress) return (hdCache[key] = bake2(name, d, opt));      // r11 gfx: 32px 원화 격자 (1px 외곽선 + 덧그림)
  return (hdCache[key] = hdBake(rows, n, function (ch) { return opt.tint || (ch === 'b' && opt.trim) || d.pal[ch] || PAL[ch] || '#f0f'; }, !!opt.tint, { rim: RIM[opt.rim] || null, step: opt.step || 0 }));
}

var RIM = { s: [200, 226, 255, 0.62, 150, 170, 210, 1], g: [255, 206, 74, 0.7, 230, 180, 70, 1], e: [255, 236, 222, 0.5, 176, 152, 156, 0] };      // [빛 r,g,b, 세기, 윗 외곽선 r,g,b, 왼쪽 변]
function mixo(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }

DS.rimOf = function (tier) { return tier >= 8 ? 'g' : tier >= 4 ? 's' : ''; };

DS.hdBake = hdBake;
function hdBake(rows, n, colFn, flat, ex) {
  var N = n * 2, x, y, i, opt = { tint: flat }, d = { pal: {} }; ex = ex || {};
  var q = scale2x(rows, n);
  var cv = document.createElement('canvas'); cv.width = N; cv.height = N;
  var g = cv.getContext('2d'), img = g.createImageData(N, N), D = img.data;
  function colOf(ch) { return rgb(colFn(ch)); }
  function cq(x, y) { return x < 0 || y < 0 || x >= N || y >= N ? '.' : q[y * N + x]; }
  function sp(x, y) { return x < 0 || y < 0 || x >= n || y >= n ? '.' : rows[y][x]; }

  var outer = {}; for (y = 0; y < n; y++) for (x = 0; x < n; x++) if (rows[y][x] === 'k') for (var oy = -1; oy <= 1; oy++) for (var ox = -1; ox <= 1; ox++) if (sp(x + ox, y + oy) === '.') outer[y * n + x] = 1;
  function edgeAt(xx, yy) { var c = cq(xx, yy); return c === '.' || (c === 'k' && outer[(yy >> 1) * n + (xx >> 1)] === 1); }
  var hasPair = {}; for (var ch in PAL) hasPair[ch] = true; for (ch in d.pal) hasPair[ch] = true;
  for (y = 0; y < N; y++) for (x = 0; x < N; x++) {
    var c = q[y * N + x]; if (c === '.') continue;
    var col = colOf(c), f = 0;
    if (!opt.tint && c !== 'k') {
      var sx = x >> 1, sy = y >> 1, sc = rows[sy][sx];
      var lone = sp(sx - 1, sy) !== sc && sp(sx + 1, sy) !== sc && sp(sx, sy - 1) !== sc && sp(sx, sy + 1) !== sc;
      if (!lone) {
        var eu = edgeAt(x, y - 1) || edgeAt(x - 1, y), ed = edgeAt(x, y + 1) || edgeAt(x + 1, y);
        if (eu) f = ed ? 0 : 0.2;
        else if (ed) f = -0.18;

        if (!f && (y & 1) && ((x ^ (y >> 1)) & 1)) {
          var below = sp(sx, sy + 1);
          if (below !== sc && below.toLowerCase() === sc.toLowerCase() && hasPair[below] && sc === sc.toLowerCase()) col = colOf(below);
        }
      }

    }
    if (f > 0 && ex.rim) { var rm = ex.rim; col = [col[0] + (rm[0] - col[0]) * rm[3], col[1] + (rm[1] - col[1]) * rm[3], col[2] + (rm[2] - col[2]) * rm[3]]; f = 0; }      // r7: 높은 단은 테두리 빛이 은빛·금빛
    else if (ex.rim && c === 'k' && (cq(x, y - 1) === '.' || (ex.rim[7] && cq(x - 1, y) === '.' && cq(x, y + 1) !== '.')) && outer[(y >> 1) * n + (x >> 1)] === 1) col = [ex.rim[4], ex.rim[5], ex.rim[6]];      // 윗 외곽선은 은테·금테
    if (f) col = tone(col, f);
    i = (y * N + x) * 4; D[i] = col[0]; D[i + 1] = col[1]; D[i + 2] = col[2]; D[i + 3] = 255;
  }
  if (!opt.tint) {      // 눈: 좌우가 피부(s/S)인 외곽선 한 점 → 반 픽셀 폭 눈동자 + 눈 위 그늘
    var skin = colOf('s'), skinD = colOf('S');
    for (y = 1; y < n; y++) for (x = 1; x < n - 1; x++) {
      if (rows[y][x] !== 'k') continue;
      var L0 = rows[y][x - 1], R0 = rows[y][x + 1];
      if (!((L0 === 's' || L0 === 'S') && (R0 === 's' || R0 === 'S'))) continue;
      var face = rows[y - 1][x] === 's' || rows[y - 1][x] === 'S';
      if (!face) continue;
      var inner = (x < n / 2) ? 1 : 0;      // 얼굴 가운데 쪽 반 칸을 남기고 바깥 반 칸을 피부로
      var X = x * 2 + (inner ? 0 : 1), Y = y * 2;
      var sc2 = tone(skin, 0);
      [[X, Y], [X, Y + 1]].forEach(function (p) { var j = (p[1] * N + p[0]) * 4; D[j] = sc2[0]; D[j + 1] = sc2[1]; D[j + 2] = sc2[2]; D[j + 3] = 255; });
      var bw = tone(skinD, 0), j2;
      for (var dx = 0; dx < 2; dx++) { j2 = ((Y - 1) * N + x * 2 + dx) * 4; if (D[j2 + 3]) { D[j2] = bw[0]; D[j2 + 1] = bw[1]; D[j2 + 2] = bw[2]; } }
    }
  }
  if (ex.step) stepFeet(D, N, ex.step);
  g.putImageData(img, 0, 0);
  return cv;
}


function stepFeet(D, N, step) {
  var bot = -1, x, y, x0 = N, x1 = -1;
  for (y = N - 1; y >= 0 && bot < 0; y--) for (x = 0; x < N; x++) if (D[(y * N + x) * 4 + 3]) { bot = y; break; }
  if (bot < 8) return;
  for (x = 0; x < N; x++) if (D[(bot * N + x) * 4 + 3]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
  var mid = (x0 + x1 + 1) >> 1, top = bot - 5, lo = step === 1 ? 0 : mid, hi = step === 1 ? mid : N;
  for (y = top; y <= bot; y++) for (x = lo; x < hi; x++) {
    var j = (y * N + x) * 4, k = ((y - 2) * N + x) * 4;
    if (D[j + 3] || y - 2 >= top) { D[k] = D[j]; D[k + 1] = D[j + 1]; D[k + 2] = D[j + 2]; D[k + 3] = D[j + 3]; }
  }
  for (y = bot - 1; y <= bot; y++) for (x = lo; x < hi; x++) D[(y * N + x) * 4 + 3] = 0;
}







DS.HD2 = true;
function bake2(name, d, opt) {
  var n = d.size, N = n * 2, x, y, i, r, rows = [];
  for (y = 0; y < n; y++) { r = d.rows[y] || ''; while (r.length < n) r += '.'; rows.push(r.slice(0, n)); }
  var dr = opt.dress && DS.dressPrep ? DS.dressPrep(name, opt.dress, d) : null;
  if (dr && dr.rows) rows = dr.rows;
  function sp(x, y) { return x < 0 || y < 0 || x >= n || y >= n ? '.' : rows[y][x]; }
  var q = scale2x(rows, n), outer = new Uint8Array(n * n), ox, oy;
  for (y = 0; y < n; y++) for (x = 0; x < n; x++) if (rows[y][x] === 'k') for (oy = -1; oy <= 1; oy++) for (ox = -1; ox <= 1; ox++) if (sp(x + ox, y + oy) === '.') outer[y * n + x] = 1;
  function at(a, x, y) { return x < 0 || y < 0 || x >= N || y >= N ? '.' : a[y * N + x]; }

  var Q = q.slice(), c, nb, j;
  for (y = 0; y < N; y++) for (x = 0; x < N; x++) {
    i = y * N + x; if (q[i] !== 'k' || !outer[(y >> 1) * n + (x >> 1)]) continue;
    if (at(q, x - 1, y) === '.' || at(q, x + 1, y) === '.' || at(q, x, y - 1) === '.' || at(q, x, y + 1) === '.') continue;
    nb = [at(q, x, y + 1), at(q, x, y - 1), at(q, x + 1, y), at(q, x - 1, y)];
    for (j = 0; j < 4; j++) if (nb[j] !== 'k' && nb[j] !== '.') { Q[i] = nb[j]; break; }
  }
  q = Q;

  if (!opt.tint) for (y = 1; y < n; y++) for (x = 1; x < n - 1; x++) {
    if (rows[y][x] !== 'k') continue;
    var L0 = rows[y][x - 1], R0 = rows[y][x + 1];
    if (!((L0 === 's' || L0 === 'S') && (R0 === 's' || R0 === 'S')) || !(rows[y - 1][x] === 's' || rows[y - 1][x] === 'S')) continue;
    var X = x * 2 + (x < n / 2 ? 0 : 1);
    q[y * 2 * N + X] = 's'; q[(y * 2 + 1) * N + X] = 's';
    for (j = 0; j < 2; j++) if (q[(y * 2 - 1) * N + x * 2 + j] === 's') q[(y * 2 - 1) * N + x * 2 + j] = 'S';
  }

  if (dr && dr.paint) dr.paint(q, N, d);

  if (opt.flip) { Q = q.slice(); for (y = 0; y < N; y++) for (x = 0; x < N; x++) q[y * N + x] = Q[y * N + N - 1 - x]; }
  var cv = document.createElement('canvas'); cv.width = N; cv.height = N;
  var g = cv.getContext('2d'), img = g.createImageData(N, N), D = img.data;
  if (opt.mask) {      // 무기 자리만 흰색 (강화 빛·전설의 반짝임을 무기에 얹는다)
    var wch = dr && dr.wch; if (!wch) return null;
    var any = 0;
    for (i = 0; i < N * N; i++) if (wch[q[i]]) { D[i * 4] = D[i * 4 + 1] = D[i * 4 + 2] = 255; D[i * 4 + 3] = 255; any = 1; }
    if (!any) return null;
    if (opt.step) stepFeet(D, N, opt.step);
    g.putImageData(img, 0, 0); return cv;
  }
  var xp = dr && dr.pal || {}, flat = dr && dr.flat || {};
  function colOf(ch) { return rgb(opt.tint || (opt.colFn && opt.colFn(ch)) || xp[ch] || (ch === 'b' && opt.trim) || d.pal[ch] || PAL[ch] || '#f0f'); }
  var E = new Uint8Array(N * N);
  for (y = 0; y < N; y++) for (x = 0; x < N; x++) { c = q[y * N + x]; E[y * N + x] = c === '.' || (c === 'k' && (at(q, x - 1, y) === '.' || at(q, x + 1, y) === '.' || at(q, x, y - 1) === '.' || at(q, x, y + 1) === '.')) ? 1 : 0; }
  function ed(x, y) { return x < 0 || y < 0 || x >= N || y >= N ? 1 : E[y * N + x]; }
  var rim = RIM[opt.rim] || null;
  for (y = 0; y < N; y++) for (x = 0; x < N; x++) {
    c = q[y * N + x]; if (c === '.') continue;
    var col = colOf(c), f = 0;
    if (!opt.tint && c !== 'k' && !flat[c]) {
      var lone = at(q, x - 1, y) !== c && at(q, x + 1, y) !== c && at(q, x, y - 1) !== c && at(q, x, y + 1) !== c;
      if (!lone) {
        var eu = ed(x, y - 1) || ed(x - 1, y), ee = ed(x, y + 1) || ed(x + 1, y);
        if (eu) f = ee ? 0 : 0.2; else if (ee) f = -0.18;
        if (!f && ((x + y) & 1)) { var bl = at(q, x, y + 1); if (bl !== c && c === c.toLowerCase() && bl === c.toUpperCase() && bl !== c && (PAL[bl] || d.pal[bl] || xp[bl])) col = colOf(bl); }
      }
    }
    if (f > 0 && rim) { col = [col[0] + (rim[0] - col[0]) * rim[3], col[1] + (rim[1] - col[1]) * rim[3], col[2] + (rim[2] - col[2]) * rim[3]]; f = 0; }
    else if (rim && c === 'k' && E[y * N + x] && (at(q, x, y - 1) === '.' || (rim[7] && at(q, x - 1, y) === '.' && at(q, x, y + 1) !== '.'))) col = [rim[4], rim[5], rim[6]];
    if (f) col = tone(col, f);
    i = (y * N + x) * 4; D[i] = col[0]; D[i + 1] = col[1]; D[i + 2] = col[2]; D[i + 3] = 255;
  }
  if (opt.step) stepFeet(D, N, opt.step);
  g.putImageData(img, 0, 0);
  return cv;
}









DS.TOON = true; DS.TOON_X = 4;
var toonStat = { n: 0, px: 0, ms: 0 };
DS.toonStat = function () { return { canvases: toonStat.n, bytes: toonStat.px * 4, ms: Math.round(toonStat.ms) }; };
function epxA(a, n) {      // 평면 문자 배열 n×n → 2n×2n (EPX). 투명이 색을 먹는 쪽만 허용 (실루엣이 부풀지 않게)
  var N = n * 2, o = new Array(N * N), x, y;
  function at(x, y) { return x < 0 || y < 0 || x >= n || y >= n ? '.' : a[y * n + x]; }
  for (y = 0; y < n; y++) for (x = 0; x < n; x++) {
    var P = at(x, y), A = at(x, y - 1), B = at(x + 1, y), C = at(x - 1, y), D = at(x, y + 1), e0 = P, e1 = P, e2 = P, e3 = P;
    if (P !== '.') {
      if (C === A && C !== D && A !== B) e0 = A;
      if (A === B && A !== C && B !== D) e1 = B;
      if (D === C && D !== B && C !== A) e2 = C;
      if (B === D && B !== A && D !== C) e3 = D;
    } else e0 = e1 = e2 = e3 = '.';
    var i = y * 2 * N + x * 2; o[i] = e0; o[i + 1] = e1; o[i + N] = e2; o[i + N + 1] = e3;
  }
  return o;
}
function stepGrid(q, N, step) {      // stepFeet 와 같은 걷기 프레임을 문자 격자에서 (든 발은 2칸 = 원화 1px)
  var bot = -1, x, y, x0 = N, x1 = -1;
  for (y = N - 1; y >= 0 && bot < 0; y--) for (x = 0; x < N; x++) if (q[y * N + x] !== '.') { bot = y; break; }
  if (bot < 8) return;
  for (x = 0; x < N; x++) if (q[bot * N + x] !== '.') { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
  var mid = (x0 + x1 + 1) >> 1, top = bot - 5, lo = step === 1 ? 0 : mid, hi = step === 1 ? mid : N;
  for (y = top; y <= bot; y++) for (x = lo; x < hi; x++) { var j = y * N + x; if (q[j] !== '.' || y - 2 >= top) q[j - 2 * N] = q[j]; }
  for (y = bot - 1; y <= bot; y++) for (x = lo; x < hi; x++) q[y * N + x] = '.';
}

function chamfer(on, W, H) {
  var INF = 1e6, din = new Float32Array(W * H), dout = new Float32Array(W * H), near = new Int32Array(W * H), x, y, i;
  for (i = 0; i < W * H; i++) { din[i] = on[i] ? INF : 0; dout[i] = on[i] ? 0 : INF; near[i] = on[i] ? i : -1; }
  function pass(d, nr, fw) {
    var ys = fw ? 0 : H - 1, ye = fw ? H : -1, st = fw ? 1 : -1, nb = fw ? [[-1, 0, 1], [0, -1, 1], [-1, -1, 1.414], [1, -1, 1.414]] : [[1, 0, 1], [0, 1, 1], [1, 1, 1.414], [-1, 1, 1.414]];
    for (y = ys; y !== ye; y += st) for (x = fw ? 0 : W - 1; fw ? x < W : x >= 0; x += st) {
      i = y * W + x; if (d[i] === 0) continue;
      for (var k = 0; k < 4; k++) { var xx = x + nb[k][0], yy = y + nb[k][1]; if (xx < 0 || yy < 0 || xx >= W || yy >= H) { if (d === din && d[i] > nb[k][2] * 0.5) d[i] = nb[k][2] * 0.5; continue; } var j = yy * W + xx, v = d[j] + nb[k][2]; if (v < d[i]) { d[i] = v; if (nr) nr[i] = nr[j]; } }
    }
  }
  pass(din, null, 1); pass(din, null, 0); pass(dout, near, 1); pass(dout, near, 0);
  return { din: din, dout: dout, near: near };
}
function blur3(a, W, H, times) {      // 3×3 상자 흐림 (가장자리는 같은 값으로)
  var b = new Float32Array(W * H), x, y, t;
  for (t = 0; t < times; t++) {
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      var s = 0, c = 0;
      for (var dy = -1; dy <= 1; dy++) { var yy = y + dy; if (yy < 0 || yy >= H) continue; for (var dx = -1; dx <= 1; dx++) { var xx = x + dx; if (xx < 0 || xx >= W) continue; s += a[yy * W + xx]; c++; } }
      b[y * W + x] = s / c;
    }
    var tmp = a; a = b; b = tmp;
  }
  return a;
}
var MWS = { 2: [1, 2, 3, 2, 1], 3: [1, 2, 3, 4, 3, 2, 1] };
function modeF(a, M, R) {
  var o = a.slice(), x, y, dx, dy, cnt = new Int32Array(128), seen = [], k, c, MW = MWS[R];
  for (y = 0; y < M; y++) for (x = 0; x < M; x++) {
    c = a[y * M + x]; if (c === '.') continue;
    var best = c, bv = 0, ns = 0;
    for (dy = -R; dy <= R; dy++) { var yy = y + dy; if (yy < 0 || yy >= M) continue; var wy = MW[dy + R], row = yy * M; for (dx = -R; dx <= R; dx++) { var xx = x + dx; if (xx < 0 || xx >= M) continue; k = a[row + xx]; if (k === '.') continue; var cc = k.charCodeAt(0) & 127; if (!cnt[cc]) seen[ns++] = cc; cnt[cc] += MW[dx + R] * wy; } }
    cnt[c.charCodeAt(0) & 127] += R * 2;
    for (k = 0; k < ns; k++) { if (cnt[seen[k]] > bv) { bv = cnt[seen[k]]; best = String.fromCharCode(seen[k]); } cnt[seen[k]] = 0; }
    cnt[c.charCodeAt(0) & 127] = 0;
    o[y * M + x] = best;
  }
  return o;
}
function mixc(a, b, f) { return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }
function lumi(c) { return (c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11) / 255; }

function shade(c, f) { var t = [c[0] * 0.62 + 18, c[1] * 0.6 + 14, c[2] * 0.72 + 40]; return mixc(c, t, f); }
function lite(c, f) { return mixc(c, [255, 251, 236], f); }
function lineOf(c) { var d = [c[0] * 0.3 + 10, c[1] * 0.26 + 8, c[2] * 0.34 + 22]; return lumi(c) > 0.85 ? [70, 62, 92] : d; }      // 색 있는 어두운 윤곽선
function toonBake(name, d, opt) {
  var t0 = (typeof performance !== 'undefined' ? performance.now() : 0);
  var n = d.size, N = n * 2, XO = DS.TOON_X || 4, X = XO <= 4 ? 4 : 8, M = n * X, x, y, i, j, r, rows = [];      // X = 속 격자 배율(4·8), XO = 내보내는 배율
  for (y = 0; y < n; y++) { r = d.rows[y] || ''; while (r.length < n) r += '.'; rows.push(r.slice(0, n)); }
  var dr = opt.dress && DS.dressPrep ? DS.dressPrep(name, opt.dress, d) : null;
  if (dr && dr.rows) rows = dr.rows;
  function sp(x, y) { return x < 0 || y < 0 || x >= n || y >= n ? '.' : rows[y][x]; }

  var eyes = [];
  if (!opt.tint && !opt.mask && name) for (y = 1; y < n; y++) for (x = 1; x < n - 1; x++) {
    if (rows[y][x] !== 'k') continue;
    var L0 = rows[y][x - 1], R0 = rows[y][x + 1], U0 = rows[y - 1][x];
    if ((L0 === 's' || L0 === 'S') && (R0 === 's' || R0 === 'S') && (U0 === 's' || U0 === 'S')) eyes.push([x, y, rows[y + 1] && (rows[y + 1][x] === 's' || rows[y + 1][x] === 'S')]);
  }
  var q = scale2x(rows, n), outer = new Uint8Array(n * n), ox, oy, Q, nb;
  for (y = 0; y < n; y++) for (x = 0; x < n; x++) if (rows[y][x] === 'k') for (oy = -1; oy <= 1; oy++) for (ox = -1; ox <= 1; ox++) if (sp(x + ox, y + oy) === '.') outer[y * n + x] = 1;
  function at(a, x, y) { return x < 0 || y < 0 || x >= N || y >= N ? '.' : a[y * N + x]; }
  Q = q.slice();
  for (y = 0; y < N; y++) for (x = 0; x < N; x++) {
    i = y * N + x; if (q[i] !== 'k' || !outer[(y >> 1) * n + (x >> 1)]) continue;
    if (at(q, x - 1, y) === '.' || at(q, x + 1, y) === '.' || at(q, x, y - 1) === '.' || at(q, x, y + 1) === '.') continue;
    nb = [at(q, x, y + 1), at(q, x, y - 1), at(q, x + 1, y), at(q, x - 1, y)];
    for (j = 0; j < 4; j++) if (nb[j] !== 'k' && nb[j] !== '.') { Q[i] = nb[j]; break; }
  }
  q = Q;
  for (i = 0; i < eyes.length; i++) { var e = eyes[i], b0 = e[1] * 2 * N + e[0] * 2; q[b0] = q[b0 + 1] = q[b0 + N] = q[b0 + N + 1] = 's'; }
  if (dr && dr.paint) dr.paint(q, N, d);
  if (opt.step) stepGrid(q, N, opt.step);
  if (opt.flip) { Q = q.slice(); for (y = 0; y < N; y++) for (x = 0; x < N; x++) q[y * N + x] = Q[y * N + N - 1 - x]; for (i = 0; i < eyes.length; i++) eyes[i][0] = n - 1 - eyes[i][0]; }

  var oK = new Uint8Array(N * N);
  for (y = 0; y < N; y++) for (x = 0; x < N; x++) if (q[y * N + x] === 'k' && (at(q, x - 1, y) === '.' || at(q, x + 1, y) === '.' || at(q, x, y - 1) === '.' || at(q, x, y + 1) === '.')) oK[y * N + x] = 1;

  var s = M / N, q4 = epxA(q, N);
  if (s > 2) q4 = epxA(q4, N * 2);

  if (!opt.mask) q4 = modeF(q4, M, X > 4 ? 3 : 2);
  var A = M * M, on = new Uint8Array(A), isK = new Uint8Array(A);
  var mk = opt.mask ? (dr && dr.wch) : null; if (opt.mask && !mk) return null;
  for (i = 0; i < A; i++) { var c = q4[i]; on[i] = mk ? (mk[c] ? 1 : 0) : (c !== '.' ? 1 : 0); }
  if (mk) { var anyM = 0; for (i = 0; i < A; i++) if (on[i]) { anyM = 1; break; } if (!anyM) return null; }
  var ch = chamfer(on, M, M), sd = new Float32Array(A);
  for (i = 0; i < A; i++) sd[i] = on[i] ? ch.din[i] - 0.5 : -(ch.dout[i] - 0.5);
  sd = blur3(sd, M, M, 1);
  var cv = document.createElement('canvas'); cv.width = M; cv.height = M; cv.lw = n; cv.toon = 1;
  var g = cv.getContext('2d'), img = g.createImageData(M, M), D = img.data;
  if (opt.tint || mk) {      // 단색 실루엣 (피격 번쩍임·등급 윤곽·강화 빛·무기 자리 마스크)
    var tc = mk ? [255, 255, 255] : rgb(opt.tint);
    for (i = 0; i < A; i++) { var al = Math.max(0, Math.min(1, sd[i] + 0.5)); if (!al) continue; j = i * 4; D[j] = tc[0]; D[j + 1] = tc[1]; D[j + 2] = tc[2]; D[j + 3] = al * 255; }
    g.putImageData(img, 0, 0); return toonOut(cv, n, XO);
  }
  var xp = dr && dr.pal || {}, flat = dr && dr.flat || {};
  function colOf(ch) { return rgb((opt.colFn && opt.colFn(ch)) || xp[ch] || (ch === 'b' && opt.trim) || d.pal[ch] || PAL[ch] || '#f0f'); }

  var bC = {};
  function hasC(ch) { return !!((opt.colFn && opt.colFn(ch)) || xp[ch] || d.pal[ch] || PAL[ch]); }
  function baseOf(c) { if (bC[c]) return bC[c]; var lo = c.toLowerCase(), v = colOf(c); if (lo !== c && hasC(lo) && !flat[c]) v = mixc(v, colOf(lo), 0.6); return (bC[c] = v); }

  var fillC = new Array(A), mat = new Int16Array(A), matId = {}, nm = 0, lineK = new Uint8Array(A);
  for (y = 0; y < M; y++) for (x = 0; x < M; x++) {
    i = y * M + x; c = q4[i]; if (c === '.') { mat[i] = -1; continue; }
    var y2 = Math.floor(y * N / M), x2 = Math.floor(x * N / M);
    if (c === 'k') { isK[i] = 1; if (!oK[y2 * N + x2]) lineK[i] = 1; }
    else { var key = c.toLowerCase(); if (!(key in matId)) matId[key] = nm++; mat[i] = matId[key]; fillC[i] = baseOf(c); }
  }

  var qu = [], hd = 0, src = new Int32Array(A).fill(-1);
  for (i = 0; i < A; i++) if (on[i] && !isK[i]) { src[i] = i; qu.push(i); }
  while (hd < qu.length) { var p = qu[hd++], px = p % M, py = (p / M) | 0; var NB = [p - 1, p + 1, p - M, p + M], ok = [px > 0, px < M - 1, py > 0, py < M - 1];
    for (j = 0; j < 4; j++) { if (!ok[j]) continue; var w = NB[j]; if (src[w] >= 0 || !on[w]) continue; src[w] = src[p]; qu.push(w); } }
  var KC = colOf('k');

  var F = new Uint8Array(A); for (i = 0; i < A; i++) F[i] = on[i] && !(isK[i] && !lineK[i]) ? 1 : 0;
  var chF = chamfer(F, M, M), sdF = new Float32Array(A), LWm = X * 0.4;
  for (i = 0; i < A; i++) sdF[i] = F[i] ? chF.din[i] - 0.5 : -(chF.dout[i] - 0.5);
  sdF = blur3(sdF, M, M, 1);
  for (i = 0; i < A; i++) if (sdF[i] + LWm > sd[i]) sd[i] = sdF[i] + LWm;

  var R1 = Math.max(2, Math.round(X * 0.8)), R2 = Math.round(X * 1.8);


  var tv = new Float32Array(A), th = new Float32Array(A), TV = new Float32Array(A), TH = new Float32Array(A), lv = new Uint16Array(A), lh = new Uint16Array(A);
  function mOf(k2) { return isK[k2] ? -1 : mat[k2]; }
  function runs(len, idx, key, pos, rl) {
    for (var l = 0; l < M; l++) { var a0 = 0; for (var t2 = 1; t2 <= M; t2++) { if (t2 < M && key(idx(l, t2)) === key(idx(l, a0))) continue; var L2 = t2 - a0; for (var u2 = a0; u2 < t2; u2++) { pos[idx(l, u2)] = L2 > 1 ? (u2 - a0) / (L2 - 1) : 0.5; if (rl) rl[idx(l, u2)] = L2; } a0 = t2; } }
  }
  function iV(l, t2) { return t2 * M + l; } function iH(l, t2) { return l * M + t2; } function kS(k2) { return on[k2]; }
  runs(M, iV, mOf, tv, lv); runs(M, iH, mOf, th, lh); runs(M, iV, kS, TV, null); runs(M, iH, kS, TH, null);
  var rim = RIM[opt.rim] || null, LIT = new Float32Array(A);
  for (i = 0; i < A; i++) if (F[i] && !isK[i]) LIT[i] = (0.5 - tv[i]) * (lv[i] >= X * 1.5 ? 1 : lv[i] / (X * 1.5)) + (0.5 - th[i]) * 0.42 * (lh[i] >= X * 1.5 ? 1 : lh[i] / (X * 1.5)) + (0.5 - TV[i]) * 0.55 + (0.5 - TH[i]) * 0.3;
  LIT = blur3(LIT, M, M, 2);      // 명암 경계를 매끈하게 (단은 아래에서 딱 끊는다)
  for (y = 0; y < M; y++) for (x = 0; x < M; x++) {
    i = y * M + x; var cov = Math.max(0, Math.min(1, sd[i] + 0.5)); if (!cov) continue;
    var si = F[i] ? i : chF.near[i]; if (si < 0) continue;
    var base, m0, sx2 = si % M, sy2 = (si / M) | 0;
    if (isK[si]) { var sr = src[si]; if (sr < 0) { base = KC; m0 = -2; } else { base = fillC[sr]; m0 = mat[sr]; } }
    else { base = fillC[si]; m0 = mat[si]; }
    var col = base, lit = 0;
    var flatC = q4[si] !== 'k' && flat[q4[si]];
    if (m0 >= 0 && !flatC) {
      lit = LIT[si];
      if (lit > 0.5) col = rim ? mixc(base, [rim[0], rim[1], rim[2]], rim[3]) : lite(base, 0.36);
      else if (lit > 0.26) col = lite(base, 0.13);
      else if (lit < -0.62) col = shade(base, 0.6);
      else if (lit < -0.22) col = shade(base, 0.3);
    }
    if (lineK[si]) {      // 안쪽 선 (띠·틈): 가운데만 짙게, 가장자리는 반쯤
      var edgeN = !lineK[si - 1] || !lineK[si + 1] || !lineK[si - M] || !lineK[si + M];
      col = src[si] >= 0 ? mixc(base, lineOf(base), edgeN ? 0.55 : 0.9) : KC;
    }

    var lm = Math.max(0, Math.min(1, 0.5 - sdF[i]));
    if (lm > 0) { var lc = lineOf(base); if (rim && lit > 0.3) lc = [rim[4] * 0.75, rim[5] * 0.75, rim[6] * 0.75]; col = mixc(col, lc, lm); }
    j = i * 4; D[j] = col[0]; D[j + 1] = col[1]; D[j + 2] = col[2]; D[j + 3] = cov * 255;
  }
  g.putImageData(img, 0, 0);

  if (eyes.length) {
    var u = X, skin = colOf('s');
    for (i = 0; i < eyes.length; i++) {
      var ex = (eyes[i][0] + 0.5) * u, ey = (eyes[i][1] + 0.45) * u;
      if (eyes[i][2]) { g.fillStyle = 'rgba(255,120,130,.32)'; g.beginPath(); g.ellipse(ex + (eyes[i][0] < n / 2 ? -0.35 : 0.35) * u, ey + 0.95 * u, 0.42 * u, 0.22 * u, 0, 0, 6.2832); g.fill(); }
      g.fillStyle = 'rgb(' + lineOf(skin).map(Math.round).join(',') + ')'; g.beginPath(); g.ellipse(ex, ey, 0.5 * u, 0.7 * u, 0, 0, 6.2832); g.fill();
      g.fillStyle = '#3a2c58'; g.beginPath(); g.ellipse(ex, ey + 0.25 * u, 0.34 * u, 0.36 * u, 0, 0, 6.2832); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(ex - 0.16 * u, ey - 0.26 * u, 0.2 * u, 0, 6.2832); g.fill();
      g.globalAlpha = 0.8; g.beginPath(); g.arc(ex + 0.2 * u, ey + 0.3 * u, 0.09 * u, 0, 6.2832); g.fill(); g.globalAlpha = 1;
    }
  }
  if (t0) toonStat.ms += performance.now() - t0;
  return toonOut(cv, n, XO);
}
function toonOut(cv, n, XO) {      // 속 격자(8배)에서 내보내는 크기(예: 6배)로 줄인다 — 줄일 때 생기는 고른 안티에일리어싱
  if (cv.width !== n * XO) { var o = document.createElement('canvas'); o.width = o.height = n * XO; var g = o.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(cv, 0, 0, o.width, o.height); o.lw = n; o.toon = 1; cv = o; }
  toonStat.n++; toonStat.px += cv.width * cv.height; return cv;
}
function toonNew(src) { var cv = document.createElement('canvas'); cv.width = src.width; cv.height = src.height; cv.lw = src.lw; cv.toon = 1; toonStat.n++; toonStat.px += cv.width * cv.height; return cv; }
function toonTint(src, col) { var cv = toonNew(src), g = cv.getContext('2d'); g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, cv.width, cv.height); return cv; }
function toonFlip(src) { var cv = toonNew(src), g = cv.getContext('2d'); g.translate(cv.width, 0); g.scale(-1, 1); g.drawImage(src, 0, 0); return cv; }
function toonStep(src, step) {      // 걷기: 발 줄을 반쪽만 든다 (stepFeet 를 4배 그림에서)
  var cv = toonNew(src), g = cv.getContext('2d'), W = cv.width, f = W / (src.lw * 2); g.drawImage(src, 0, 0);
  var img = g.getImageData(0, 0, W, W), D = img.data, bot = -1, x, y, x0 = W, x1 = -1;
  for (y = W - 1; y >= 0 && bot < 0; y--) for (x = 0; x < W; x++) if (D[(y * W + x) * 4 + 3] > 40) { bot = y; break; }
  if (bot < 8 * f) return cv;
  for (x = 0; x < W; x++) if (D[(bot * W + x) * 4 + 3] > 40) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
  var lift = 2 * f, mid = (x0 + x1 + 1) >> 1, top = bot - 6 * f + 1, lo = step === 1 ? 0 : mid, hi = step === 1 ? mid : W, bt = Math.min(W - 1, bot + 2);
  for (y = top; y <= bt; y++) for (x = lo; x < hi; x++) { var j = (y * W + x) * 4, k = ((y - lift) * W + x) * 4; if (D[j + 3] || y - lift >= top) { D[k] = D[j]; D[k + 1] = D[j + 1]; D[k + 2] = D[j + 2]; D[k + 3] = D[j + 3]; } }
  for (y = bt - lift + 1; y <= bt; y++) for (x = lo; x < hi; x++) D[(y * W + x) * 4 + 3] = 0;
  g.putImageData(img, 0, 0); return cv;
}
DS.toonBake = toonBake;
DS.sprTools = { scale2x: scale2x, rgb: rgb, tone: tone };
DS.bakeRows = function (rows, n, colFn) { if (DS.TOON !== false) return toonBake('', { size: n, rows: rows, pal: {} }, { colFn: colFn }); return bake2('', { size: n, rows: rows, pal: {} }, { colFn: colFn }); };      // 아이콘(창 그림)도 같은 32px 손질 (1px 외곽선)
var flush0 = DS.spriteFlush; DS.spriteFlush = function () { flush0(); hdCache = {}; if (DS.artFlush) DS.artFlush(); };
})();

// 열 개의 깃발 — 병과별·단별 외형, 용병, 새 몬스터
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var P = DS.SPRP, HEAD = P.HEAD, BODY = P.BODY, ITEM = P.ITEM, RAW = P.RAW, compose = P.compose, def = P.def, SPR = DS.SPR, BIG = DS.BIG, BPAL = DS.BPAL;
DS.PAL.q = '#e0525e'; DS.PAL.Q = '#9c2f45'; DS.PAL.i = '#f6cf57'; DS.PAL.I = '#c08f2c';

// ── 새 머리 ──
HEAD.crown = [
  '....k.k..k.k....',
  '...kikikkikik...',
  '...kiiiiiiiIk...',
  '...kiriiiriIk...',
  '...kkkkkkkkkk...',
  '...khssssssHk...',
  '...khskssksHk...',
  '....kssssssk....'];
HEAD.tiara = [
  '................',
  '.....kkkkkk.....',
  '....khhhhhhk....',
  '...khhiiiihhk...',
  '...khhhhhhhHk...',
  '...khssssssHk...',
  '...khskssksHk...',
  '...khssssssHk...'];
HEAD.veil = [
  '................',
  '.....kkkkkk.....',
  '....kwwwwwwk....',
  '...kwwwiiwwlk...',
  '...kwwwwwwwlk...',
  '...kwssssssLk...',
  '...kwskssksLk...',
  '....kssssssk....'];
HEAD.horned = [
  '..k..........k..',
  '.kwk.kkkkkk.kwk.',
  '.kwkkmmmmmmkkwk.',
  '..kwmwmmmmmMwk..',
  '...kmmmmmmmMk...',
  '...kMssssssMk...',
  '...kMskssksMk...',
  '....kssssssk....'];
HEAD.mask = [
  '................',
  '.....kkkkkk.....',
  '....kaaaaaak....',
  '...kaaaaaaaAk...',
  '...kaqqqqqqAk...',
  '...kassssssAk...',
  '...kaskssksAk...',
  '....kaaaaaak....'];
HEAD.bandage = [
  '................',
  '.....kkkkkk.....',
  '....kllllllk....',
  '...klLlllLllk...',
  '...kllLllllLk...',
  '...klkxllxklk...',
  '...kLlllLlllk...',
  '....klLllLlk....'];
// ── 새 장비 ──
ITEM.cape   = [1, 11, ['kq..........qk', 'kqq........qqk', 'kqQ........Qqk', '.kq........qk.', '..kk......kk..']];
ITEM.gsword = [11, 0, ['..w..', '.www.', '.www.', '.www.', '.www.', '.www.', '.www.', '.wMw.', 'iiiii', '..o..', '..o..']];
ITEM.spear  = [12, 0, ['.w.', '.w.', 'www', '.o.', '.o.', '.o.', '.o.', '.o.', '.o.', '.o.', '.o.', '.o.', '.o.', '.o.']];
ITEM.halberd = [11, 0, ['..w..', '.mw..', 'mmw..', 'mmw..', '.mo..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..']];
ITEM.lbow   = [11, 2, ['.wo.', 'w..o', 'w..o', 'w..o', 'w..o', 'w..o', 'w..o', 'w..o', 'w..o', '.wo.']];
ITEM.orb    = [11, 0, ['.kkk.', 'kcwck', 'kcccC', '.kkk.', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..']];
ITEM.mace   = [12, 2, ['mmm', 'mMm', 'mmm', '.o.', '.o.', '.o.', '.o.', '.o.', '.o.']];
ITEM.wand   = [12, 3, ['.y.', 'yiy', '.y.', '.o.', '.o.', '.o.', '.o.', '.o.']];
ITEM.sstaff = [11, 0, ['.lll.', 'lklkl', '.lll.', '..l..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..', '..o..']];
ITEM.kunai  = [12, 6, ['.w.', '.w.', '.M.', '.k.']];

// ── 새 통짜 스프라이트 ──
RAW.slime = [
  '................', '................', '................', '................', '................',
  '.....kkkkkk.....',
  '....keeeeeek....',
  '...keewweeeek...',
  '..keeeweeeeeek..',
  '..keekeeeekeEk..',
  '.keeekeeeekeeEk.',
  '.keeeeeeeeeeeEk.',
  '.keeeeekkeeeeEk.',
  '.kEeeeeeeeeeEEk.',
  '..kkEEEEEEEEkk..',
  '....kkkkkkkk....'];
RAW.scorpion = [
  '................',
  '..........kkk...',
  '.........ktttk..',
  '.........kkktk..',
  '...........ktk..',
  '..kk......kttk..',
  '.kttk....kttk...',
  'kttkk...kttk....',
  'ktk.kkkkkttk....',
  '.kkktttttttk....',
  '..ktxttttttkk...',
  '.kkttttttttttk..',
  'kTktTkTkkTkTkk..',
  'kk.kk.kk.kk.k...',
  '................', '................'];
BIG.b_dragon = [
  '........................',
  '..............kk....kk..',
  '.............kyk...kyk..',
  '............kaakkkkaak..',
  '...kk......kaaaaaaaaak..',
  '..kbbk.....kaxaaaaxaak..',
  '.kbbbbk....kaaaaaaaaak..',
  '.kbbbbbk....kaakkkaak...',
  'kbbAbbbbk...kaywywak....',
  'kbbAbbbbbk..kaaaaak.....',
  'kbAbbAbbbbkkkaaaak......',
  'kbAbbAbbbbbkaaaaak...kk.',
  'kbAbbAbbbkaaaaaaak..kbbk',
  '.kbbAbbbkaaaaaaaaakkbbbk',
  '..kkbbbkaaaabbbaaaakbbbk',
  '....kkkaaaabbbbbaaakbAbk',
  '......kaaabbbbbbaaakbAbk',
  '......kaaabbbbbbaaak.kk.',
  '.....kaaaabbbbbaaaak....',
  '....kaakaaaabbaakaak....',
  '...kaak.kaaaaak.kaak....',
  '..kyyk..kyyyyk..kyyk....',
  '..kkk...kkkkk...kkk.....',
  '........................'];
var more = {
  mino:     { a: '#8a5a36', A: '#5e3a22', b: '#d8cfb6', B: '#a39a84', x: '#ff4d6d' },
  pirate:   { a: '#2f86a6', A: '#1f5d78', b: '#f6cf57', B: '#c08f2c', x: '#ffffff' },
  cobra:    { a: '#c9a227', A: '#8a6c14', b: '#2b2440', x: '#ff4d6d' },
  pharaoh:  { a: '#e0b33c', A: '#a8782a', b: '#3572b8', z: '#2b2440', x: '#7fe3ff', y: '#7fe3ff' },
  succubus: { a: '#c0447e', A: '#7e2952', b: '#2b2440', x: '#ffd24a', y: '#ff9de1' },
  moon:     { a: '#b9b9c9', A: '#77778a', b: '#7fe3ff', B: '#4a8fb0', x: '#7fe3ff' },
  ice:      { a: '#8fc3dc', A: '#4a86a8', b: '#e9f7fd', x: '#ff4d6d', y: '#ffffff' },
  janus:    { a: '#e9e2d0', A: '#8a2f45', b: '#2b2440', x: '#ffd24a', y: '#ff4d6d' },
  bone:     { a: '#d8d0bc', A: '#a39a84', b: '#8a7fa8', z: '#2b2440', x: '#b6ff5a', y: '#d8d0bc' }
};
for (var k in more) BPAL[k] = more[k];

// 몬스터
SPR.slime = def(RAW.slime, {});
SPR.scorpion = def(RAW.scorpion, { t: '#96402e', T: '#571f19', x: '#ffd24a' });      // r8: 붉은 황토 사막(전갈이 사는 유일한 땅) 위에서 뜨게 주황 → 검붉은 갑각
SPR.mummy = def(compose('bandage', 'bones', ['fists']), { l: '#d6caa2', L: '#a3966c', s: '#d6caa2', x: '#b6ff5a' });
SPR.iceGolem = def(RAW.golem, { m: '#bfe3f2', M: '#8fc3dc', n: '#5a90ac', x: '#ff4d6d' });

// ── 병과별 단 외형 ──  [머리, 몸, 장비, 팔레트]
function L(head, body, items, pal) { return [head, body, items, pal]; }
var LOOKS = {
  inf: [
    L('helm', 'armor', ['sword', 'shield'], { a: '#6f8fc0', A: '#4a6494', b: '#cdd5e3' }),
    L('plume', 'armor', ['sword', 'shield'], { a: '#5b8fd6', A: '#3a62a8', b: '#f6cf57' }),
    L('plume', 'armor', ['cape', 'sword', 'shield'], { a: '#3f6fc8', A: '#27488c', b: '#f6cf57', q: '#e0525e', Q: '#9c2f45', r: '#ffd24a', R: '#c08f2c' }),
    L('crown', 'armor', ['cape', 'sword', 'shield'], { a: '#c0525e', A: '#8a3040', b: '#f6cf57', q: '#3f6fc8', Q: '#27488c', h: '#8a5a36', H: '#5e3a22', u: '#f6cf57', U: '#c08f2c' }),
    L('crown', 'armor', ['cape', 'gsword'], { a: '#7d55c0', A: '#4f3288', b: '#f6cf57', q: '#c0525e', Q: '#8a3040', h: '#3a3350', H: '#262036' }),
    L('crown', 'armor', ['cape', 'gsword'], { a: '#e8bb45', A: '#b07f2a', b: '#ffffff', q: '#c0525e', Q: '#8a3040', h: '#f1ead9', H: '#cfc4a8', M: '#b07f2a', r: '#62b0ee' }),
    L('crown', 'armor', ['cape', 'gsword'], { a: '#f7f2e6', A: '#cfc6ae', b: '#f6cf57', q: '#62b0ee', Q: '#3572b8', h: '#f6cf57', H: '#c08f2c', M: '#c08f2c', w: '#c9f1ff', r: '#ff4d6d' })
  ],
  pike: [
    L('helm', 'armor', ['spear'], { a: '#5fae5a', A: '#3a7d42', b: '#cdd5e3' }),
    L('plume', 'armor', ['spear'], { a: '#4c9a8a', A: '#2f6b62', b: '#f6cf57', r: '#f6cf57', R: '#c08f2c' }),
    L('plume', 'armor', ['cape', 'halberd'], { a: '#3f8fa8', A: '#27607a', b: '#f6cf57', q: '#5fae5a', Q: '#3a7d42' }),
    L('horned', 'armor', ['cape', 'halberd'], { a: '#3a7d42', A: '#24552d', b: '#f6cf57', q: '#8a5a36', Q: '#5e3a22' }),
    L('horned', 'armor', ['cape', 'halberd'], { a: '#cdd5e3', A: '#8f9ab3', b: '#62b0ee', q: '#3572b8', Q: '#24508a', M: '#5b6480' }),
    L('crown', 'armor', ['cape', 'halberd'], { a: '#e8bb45', A: '#b07f2a', b: '#ffffff', q: '#3a7d42', Q: '#24552d', h: '#f1ead9', H: '#cfc4a8' })
  ],
  arc: [
    L('hood', 'tunic', ['bow'], { a: '#5fae5a', A: '#3a7d42', b: '#8a5a36', B: '#6f4a2c' }),
    L('hood', 'tunic', ['bow'], { a: '#3f8f6a', A: '#27604a', b: '#c9a227', B: '#6f4a2c' }),
    L('hood', 'tunic', ['cape', 'lbow'], { a: '#8a6a3a', A: '#5e4522', b: '#5fae5a', B: '#3a7d42', q: '#3a7d42', Q: '#24552d' }),
    L('hood', 'tunic', ['cape', 'lbow'], { a: '#c9a227', A: '#8a6c14', b: '#f1ead9', B: '#6f4a2c', q: '#3f8f6a', Q: '#27604a', w: '#f6cf57' }),
    L('hood', 'tunic', ['cape', 'lbow'], { a: '#e9e2d0', A: '#b9ae96', b: '#f6cf57', B: '#8f9ab3', q: '#62b0ee', Q: '#3572b8', w: '#ffffff' }),
    L('mask', 'tunic', ['cape', 'kunai', 'lbow'], { a: '#2b2440', A: '#1b1626', b: '#e0525e', B: '#3a3350', q: '#3a3350', Q: '#262036', O: '#262036', w: '#cdd5e3' })
  ],
  mar: [
    L('tricorn', 'tunic', ['trident'], { a: '#2f86a6', A: '#1f5d78', b: '#f6cf57', B: '#e9e2d0', h: '#5e3a22', H: '#3d2616' }),
    L('tricorn', 'tunic', ['trident'], { a: '#3fa88a', A: '#27705c', b: '#f6cf57', B: '#e9e2d0', h: '#27705c', H: '#1a4c3e' }),
    L('tricorn', 'armor', ['cape', 'trident'], { a: '#3fa88a', A: '#27705c', b: '#f6cf57', h: '#27705c', H: '#1a4c3e', q: '#2f86a6', Q: '#1f5d78' }),
    L('horned', 'armor', ['cape', 'trident'], { a: '#2f9a6a', A: '#1c6644', b: '#f6cf57', q: '#f6cf57', Q: '#c08f2c', m: '#4fd0a0', M: '#2f9a6a' }),
    L('horned', 'armor', ['cape', 'trident'], { a: '#7d55c0', A: '#4f3288', b: '#9fe8ec', q: '#2f86a6', Q: '#1f5d78', m: '#b181e6', M: '#7446ad' }),
    L('crown', 'armor', ['cape', 'trident'], { a: '#4b3a8a', A: '#2c2160', b: '#f6cf57', q: '#b181e6', Q: '#7446ad', h: '#2b2440', H: '#1b1626', m: '#f6cf57', M: '#c08f2c' })
  ],
  cle: [      // 2.2.6 무투가: 수련생 → 권사 → 무승 → 철권 → 권호 → 권성 → 무신 (도복 · 감은 천 → 권갑 · 목도리 → 금 테 머리띠)
    L('knot', 'gi', ['wraps'], { a: '#d8c8a8', A: '#a89878', b: '#7a5a3a', B: '#5e4228', h: '#2b2440', r: '#8a5a36', l: '#efe6d0', p: '#8a7a5e' }),
    L('band', 'gi', ['wraps'], { a: '#f4efe2', A: '#cfc6ae', b: '#3a3350', B: '#262036', r: '#e0525e', R: '#9c2f45', h: '#3a2a20', l: '#efe6d0', p: '#cfc6ae' }),
    L('knot', 'gi', ['wraps', 'scarf'], { a: '#c0525e', A: '#8a3040', b: '#2b2440', B: '#1b1626', h: '#2b2440', r: '#f6cf57', l: '#efe6d0', q: '#f6cf57', Q: '#c08f2c', p: '#5e2a34' }),
    L('band', 'gi', ['gaunt'], { a: '#3a3350', A: '#262036', b: '#e0525e', B: '#9c2f45', r: '#f6cf57', R: '#c08f2c', h: '#1b1626', l: '#d8d0bc', m: '#aab2c2', M: '#6a7488', p: '#2b2440' }),
    L('band', 'gi', ['scarf', 'gaunt'], { a: '#e8bb45', A: '#b07f2a', b: '#3a3350', B: '#262036', r: '#3a3350', R: '#1b1626', h: '#3a2a20', l: '#f1ead9', q: '#e0525e', Q: '#9c2f45', m: '#cdd5e3', M: '#8f9ab3', p: '#7a5a2a' }),
    L('knot', 'gi', ['cape', 'gaunt'], { a: '#f7f2e6', A: '#cfc6ae', b: '#f6cf57', B: '#c08f2c', h: '#2b2440', r: '#62b0ee', l: '#ffffff', q: '#3572b8', Q: '#24508a', m: '#f6cf57', M: '#c08f2c', p: '#3a4a6a' }),
    L('circlet', 'gi', ['cape', 'scarf', 'gaunt'], { a: '#f7f2e6', A: '#cfc6ae', b: '#e0525e', B: '#9c2f45', h: '#1b1626', i: '#f6cf57', I: '#c08f2c', c: '#ff4d6d', l: '#ffffff', q: '#e0525e', Q: '#9c2f45', m: '#ffe27a', M: '#c08f2c', p: '#7a2a34' })
  ],
  mon: [
    L('bald', 'tunic', ['beads'], { a: '#f09a4a', A: '#b8642a', b: '#e0525e', B: '#f7e3bd', O: '#cf9670' }),
    L('mitre', 'robe', ['cross'], { a: '#f09a4a', A: '#b8642a', b: '#f6cf57', h: '#f4efe2', H: '#cfc6ae' }),
    L('mitre', 'robe', ['orb'], { a: '#3fa88a', A: '#27705c', b: '#f6cf57', h: '#3fa88a', H: '#27705c', c: '#fff0a0', C: '#f6cf57' }),
    L('helm', 'armor', ['mace', 'shield'], { a: '#f4efe2', A: '#cfc6ae', b: '#f6cf57', u: '#f6cf57', U: '#c08f2c' }),
    L('mitre', 'robe', ['cape', 'cross'], { a: '#f4efe2', A: '#cfc6ae', b: '#f6cf57', h: '#f6cf57', H: '#c08f2c', q: '#f09a4a', Q: '#b8642a' }),
    L('crown', 'robe', ['cape', 'orb'], { a: '#f09a4a', A: '#b8642a', b: '#fff6d8', h: '#f4efe2', H: '#cfc6ae', q: '#fff6d8', Q: '#e0c888', c: '#ffffff', C: '#fff0a0' })      // r8: 수도승은 끝까지 주황 옷
  ],
  mag: [
    L('wizhat', 'robe', ['staff'], { a: '#8d6be0', A: '#5f41ad', b: '#f6cf57', c: '#ff9de1' }),
    L('wizhat', 'robe', ['staff'], { a: '#5b8fd6', A: '#3a62a8', b: '#f6cf57', c: '#9fe8ec' }),
    L('wizhat', 'robe', ['cape', 'staff'], { a: '#3f6fc8', A: '#27488c', b: '#f6cf57', c: '#ff9a3c', q: '#8d6be0', Q: '#5f41ad' }),
    L('wizhat', 'robe', ['cape', 'orb'], { a: '#c0525e', A: '#8a3040', b: '#f6cf57', c: '#ff9a3c', C: '#d9442b', q: '#3a3350', Q: '#262036' }),
    L('wizhat', 'robe', ['cape', 'orb'], { a: '#3a3350', A: '#262036', b: '#b181e6', c: '#b181e6', C: '#7446ad', q: '#7446ad', Q: '#4b2c7a' }),
    L('wizhat', 'robe', ['cape', 'orb'], { a: '#1f6b5a', A: '#0f3f36', b: '#f6cf57', c: '#7dffb0', C: '#3fae8c', q: '#c9a227', Q: '#8a6c14' }),
    L('crown', 'robe', ['cape', 'orb'], { a: '#8d6be0', A: '#5f41ad', b: '#f6cf57', c: '#ffffff', C: '#62b0ee', q: '#f7f2e6', Q: '#cfc6ae', h: '#cdd5e3', H: '#8f9ab3' })      // r8: 법사는 끝까지 보라 옷 (흰 망토)
  ],
  sha: [
    L('darkhood', 'robe', ['sstaff'], { a: '#5a7a4a', A: '#3a5230', b: '#d8d0bc', z: '#1b1626', x: '#b6ff5a' }),
    L('darkhood', 'robe', ['sstaff'], { a: '#6a4f9e', A: '#45316f', b: '#b6ff5a', z: '#1b1626', x: '#b6ff5a' }),
    L('darkhood', 'robe', ['cape', 'sstaff'], { a: '#3a3350', A: '#262036', b: '#e0525e', z: '#0f0c18', x: '#ff4d6d', q: '#6a4f9e', Q: '#45316f' }),
    L('darkhood', 'robe', ['cape', 'orb'], { a: '#2b2440', A: '#1b1626', b: '#b6ff5a', z: '#0f0c18', x: '#b6ff5a', q: '#3a5230', Q: '#24361e', c: '#b6ff5a', C: '#5a9a2a' }),
    L('darkhood', 'robe', ['cape', 'orb'], { a: '#7446ad', A: '#4b2c7a', b: '#ff9de1', z: '#1b1626', x: '#ff9de1', q: '#c0447e', Q: '#7e2952', c: '#ff9de1', C: '#c0447e' }),
    L('crown', 'robe', ['cape', 'orb'], { a: '#1b1626', A: '#0f0c18', b: '#e0525e', h: '#cdd5e3', H: '#8f9ab3', i: '#8f9ab3', I: '#5b6480', s: '#cdb7c6', S: '#a8909f', q: '#8a2f45', Q: '#5e1d31', c: '#ff4d6d', C: '#9c2f45' })
  ]
};
// 기병·비병은 탈것째로 색을 바꾼다
var CAV = [
  { a: '#b5814f', A: '#7f5632', h: '#a8754a', H: '#6f4a2c' }, { a: '#5b8fd6', A: '#3a62a8', h: '#a8754a', H: '#6f4a2c' },
  { a: '#cdd5e3', A: '#8f9ab3', h: '#f1ead9', H: '#cfc4a8', m: '#ffffff', M: '#cdd5e3' }, { a: '#c0525e', A: '#8a3040', h: '#3a3350', H: '#262036' },
  { a: '#e8bb45', A: '#b07f2a', h: '#f1ead9', H: '#cfc4a8', m: '#f6cf57', M: '#c08f2c' }, { a: '#7d55c0', A: '#4f3288', h: '#f1ead9', H: '#cfc4a8', m: '#f6cf57', M: '#c08f2c' },
  { a: '#f7f2e6', A: '#cfc6ae', h: '#e8bb45', H: '#b07f2a', m: '#f6cf57', M: '#c08f2c', w: '#c9f1ff' }
];
var FLY = [
  { a: '#e86a9a', A: '#b8436f', b: '#fff0a0', h: '#b5814f', H: '#7f5632', y: '#f1ead9' }, { a: '#62b0ee', A: '#3572b8', b: '#f6cf57', h: '#f7f2e6', H: '#cfc6ae', y: '#ffffff', T: '#cfc6ae' },
  { a: '#ffb3d1', A: '#d6789e', b: '#f6cf57', h: '#ffffff', H: '#dfeaf6', y: '#f6cf57', T: '#f6cf57' }, { a: '#cdd5e3', A: '#8f9ab3', b: '#e0525e', h: '#4fb59a', H: '#2c7d74', y: '#d9d46a', T: '#2c7d74' },
  { a: '#3a3350', A: '#262036', b: '#f6cf57', h: '#d9543a', H: '#8f2f24', y: '#ffb347', T: '#8f2f24' }, { a: '#f6cf57', A: '#c08f2c', b: '#ffffff', h: '#3a3350', H: '#1b1626', y: '#e0525e', T: '#1b1626' }
];
var cls, i;
for (cls in LOOKS) LOOKS[cls].forEach(function (l, n) { SPR[cls + '_' + (n + DS.CLASSES[cls].start)] = def(compose(l[0], l[1], l[2]), l[3]); });
// 통짜 격자 위에 조각을 덧그린다: [x, y, rows] — '.' 은 그대로 둔다. 단이 오를 때마다 색만이 아니라 실루엣이 달라지게.
function over(rows, pats) {
  var g = rows.map(function (r) { return r.split(''); });
  pats.forEach(function (p) { p[2].forEach(function (r, dy) { for (var dx = 0; dx < r.length; dx++) { var y = p[1] + dy, x = p[0] + dx; if (r[dx] !== '.' && g[y] && x >= 0 && x < g[y].length) g[y][x] = r[dx] === '_' ? '.' : r[dx]; } }); });      // r8: '_' 는 지운다(투명)
  return g.map(function (r) { return r.join(''); });
}
// 기병: 깃 장식 → 말옷 → 말 투구 → 망토 → 금창 → 왕관과 뿔
var K_PLUME = [5, 0, ['.rr.', 'krRk']], K_CLOTH = [3, 9, ['hqqqqqqh', 'hqQqqQqh', 'hbbbbbbh']], K_HEAD = [10, 4, ['.kmMk', 'kmmhk']],
    K_CAPE = [0, 6, ['..kq', '.kqq', 'kqQk']], K_LANCE = [9, 7, ['iiiiiiw']], K_CROWN = [5, 0, ['i..i', 'irii']], K_HORN = [14, 1, ['.w', 'w.']],
    K_WING = [0, 2, ['kk', 'kwk', 'kwwk', 'kwmwk', '.kwmk', '..kw']], K_WING2 = [0, 0, ['k', 'wk', 'wwk', 'wwwk', 'kwmwk', 'kwmmk', '.kwmk', '..kw']];
var CAVP = [[], [K_PLUME], [K_PLUME, K_CLOTH], [K_PLUME, K_CLOTH, K_HEAD], [K_PLUME, K_CAPE, K_CLOTH, K_HEAD], [K_PLUME, K_CAPE, K_CLOTH, K_HEAD, K_LANCE], [K_CROWN, K_CAPE, K_CLOTH, K_HEAD, K_LANCE, K_HORN]];
var CAVQ = [null, null, { q: '#5b8fd6', Q: '#3a62a8' }, { q: '#8a3040', Q: '#5e1d31', r: '#f6cf57', R: '#c08f2c' }, { q: '#c0525e', Q: '#8a3040' }, { q: '#f6cf57', Q: '#c08f2c', r: '#ffffff', R: '#cdd5e3' }, { q: '#62b0ee', Q: '#3572b8' }];
CAV.forEach(function (p, n) { SPR['cav_' + (n + 1)] = def(over(RAW.knight, CAVP[n]), CAVQ[n] ? mix(p, CAVQ[n]) : p); });
// 비병: 깃 장식 → 큰 날개 → 금빛 날개 띠 → 창 → 왕관과 긴 꼬리깃
var H_CREST = [6, 0, ['.rr.', 'krRk']], H_WING = [0, 3, ['kk..........kk', 'khk........khk', 'khhk......khhk']], H_BAND = [1, 6, ['b............b', '.b..........b.']],
    H_SPEAR = [11, 0, ['w', 'w', 'o', 'o', 'o']], H_TAIL = [5, 13, ['kTTTTk', 'kTkkTk', '.k..k.']], H_CROWN = [6, 0, ['i..i', 'iiii']];
var FLYP = [[], [H_CREST], [H_CREST, H_WING], [H_CREST, H_WING, H_BAND], [H_CREST, H_WING, H_BAND, H_SPEAR], [H_CROWN, H_WING, H_BAND, H_SPEAR, H_TAIL]];
FLY.forEach(function (p, n) { SPR['fly_' + (n + 2)] = def(over(RAW.hawk, FLYP[n]), p); });
// 합일 8~10단
[{ a: '#e8bb45', A: '#b07f2a', h: '#3a3350', H: '#262036', m: '#f6cf57', M: '#c08f2c', w: '#ff4d6d' },
 { a: '#f7f2e6', A: '#cfc6ae', h: '#c0525e', H: '#8a3040', m: '#f6cf57', M: '#c08f2c', w: '#c9f1ff' },
 { a: '#1b1626', A: '#0f0c18', h: '#f7f2e6', H: '#cfc6ae', m: '#ff4d6d', M: '#9c2f45', w: '#ffd24a', s: '#f3c9a1' }].forEach(function (p, n) { SPR['bm_' + (n + 8)] = def(over(RAW.knight, [K_CROWN, K_CAPE, K_CLOTH, K_HEAD, K_LANCE, n > 1 ? K_WING2 : K_WING].concat(n > 0 ? [K_HORN] : [])), mix(p, [{ q: '#c0525e', Q: '#8a3040' }, { q: '#f6cf57', Q: '#c08f2c' }, { q: '#ff4d6d', Q: '#9c2f45', i: '#ffd24a' }][n])); });      // 배틀마스터: 날개 돋은 군마
// 마스터(8~10단)는 등 뒤에 날개가 돋는다 — 10단은 더 크게
ITEM.mwing = [0, 4, ['wk............kw', 'wwk..........kww', 'wwk..........kww', 'kwk..........kwk', '.k............k.']];
ITEM.mwing2 = [0, 2, ['w..............w', 'wk............kw', 'wwk..........kww', 'wwk..........kww', 'wwk..........kww', 'kwk..........kwk', '.k............k.']];
[L('hood', 'armor', ['mwing', 'cape', 'trident', 'lbow'], { a: '#3fa88a', A: '#27705c', b: '#f6cf57', q: '#2f86a6', Q: '#1f5d78', w: '#f6cf57' }),
 L('horned', 'armor', ['mwing', 'cape', 'lbow'], { a: '#e8bb45', A: '#b07f2a', b: '#ffffff', q: '#3fa88a', Q: '#27705c', w: '#ffffff' }),
 L('crown', 'armor', ['mwing2', 'cape', 'lbow'], { a: '#f7f2e6', A: '#cfc6ae', b: '#62b0ee', q: '#e8bb45', Q: '#b07f2a', h: '#3fa88a', H: '#27705c', w: '#9fe8ec' })
].forEach(function (l, n) { SPR['tm_' + (n + 8)] = def(compose(l[0], l[1], l[2]), l[3]); });
[L('wizhat', 'robe', ['mwing', 'cape', 'orb'], { a: '#e8bb45', A: '#b07f2a', b: '#8d6be0', q: '#8d6be0', Q: '#5f41ad', c: '#ffffff', C: '#b181e6' }),
 L('crown', 'robe', ['mwing', 'cape', 'orb'], { a: '#8d6be0', A: '#5f41ad', b: '#f6cf57', q: '#f7f2e6', Q: '#cfc6ae', c: '#fff0a0', C: '#f6cf57', h: '#f7f2e6', H: '#cfc6ae' }),
 L('crown', 'robe', ['mwing2', 'cape', 'orb'], { a: '#f7f2e6', A: '#cfc6ae', b: '#f6cf57', q: '#f6cf57', Q: '#c08f2c', c: '#ffffff', C: '#9fe8ec', h: '#b181e6', H: '#7446ad' })
].forEach(function (l, n) { SPR['mm_' + (n + 8)] = def(compose(l[0], l[1], l[2]), l[3]); });

// ── 용병: 종류마다 네 가지 생김새, 등급은 장식색으로 ──
var GR = [''].concat([1, 2, 3, 4, 5].map(function (g) { return DS.gradeCol ? DS.gradeCol(g) : ['', '#b5814f', '#7fcf6a', '#62b0ee', '#b181e6', '#f6cf57'][g]; }));   // 등급색: 일반·고급·희귀·영웅·전설 (2.6.0: DS.GRADES 의 색 하나로 — 등급 테와 같은 빛)
function merc(name, vars) {
  for (var g = 1; g <= 5; g++) vars.forEach(function (va, v) {
    var p = {}; for (var k in va[1]) p[k] = va[1][k]; p.b = GR[g];
    var rows = va[0], horse = rows === RAW.knight, human = !horse && rows !== RAW.harpy && rows !== RAW.lizard && rows !== RAW.golem;
    if (g >= 4 && (human || horse)) rows = over(rows, [[horse ? 5 : 6, 0, ['.bb.', 'kbbk']]]);      // 영웅 이상: 머리에 등급색 깃 장식
    if (g >= 5 && human) rows = over(rows, [[2, 8, ['kii......iik']]]);      // 전설: 금빛 견갑
    if (g >= 5 && horse) { rows = over(rows, [K_CLOTH]); p.q = '#f6cf57'; p.Q = '#c08f2c'; }      // 전설의 기병: 금빛 말옷
    SPR[name + '_' + g + '_' + v] = def(rows, p);
    if (v === 0) SPR[name + '_' + g] = SPR[name + '_' + g + '_0'];
  });
}
var SK1 = { s: '#f3c9a1', S: '#cf9670' }, SK2 = { s: '#d9a877', S: '#a8754a' }, SK3 = { s: '#8a5a36', S: '#5e3a22' };
function mix(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
merc('m_sword', [
  [compose('helm', 'armor', ['sword', 'shield']), { a: '#8a94a8', A: '#5b6480', u: '#8a94a8', U: '#5b6480' }],
  [compose('plume', 'armor', ['sword', 'shield']), mix(SK2, { a: '#7a6a58', A: '#52463a', u: '#b84a55', U: '#7e2c3a', r: '#e0525e', R: '#9c2f45' })],
  [compose('hood', 'tunic', ['sword']), mix(SK1, { a: '#5a6a8a', A: '#3a4660', B: '#6f4a2c' })],
  [compose('horned', 'armor', ['axe']), mix(SK3, { a: '#6a5a4a', A: '#463a2e', m: '#a8a294', M: '#7d766a' })]]);
merc('m_lancer', [
  [RAW.knight, { a: '#8a94a8', A: '#5b6480', h: '#8a6a4a', H: '#5e4530' }],
  [RAW.knight, { a: '#7a5a4a', A: '#523a2e', h: '#d8cfb6', H: '#a39a84' }],
  [RAW.knight, mix(SK2, { a: '#4a6a5a', A: '#2e463a', h: '#3a3350', H: '#262036' })],
  [RAW.knight, mix(SK3, { a: '#8a6a3a', A: '#5e4522', h: '#b5814f', H: '#7f5632' })]]);
merc('m_griffin', [
  [RAW.harpy, { a: '#d8b46a', p: '#a8843f', c: '#f1ead9', C: '#cfc4a8' }],
  [RAW.harpy, { a: '#b0a08a', p: '#7d6a50', c: '#8a94a8', C: '#5b6480' }],
  [RAW.harpy, { a: '#e9e2d0', p: '#62b0ee', c: '#ffffff', C: '#cdd5e3' }],
  [RAW.harpy, { a: '#8a5a36', p: '#e0525e', c: '#d8b46a', C: '#a8843f' }]]);
merc('m_merman', [
  [RAW.lizard, { a: '#3a6a8a', e: '#62b0ee', E: '#3572b8', g: '#cdd5e3' }],
  [RAW.lizard, { a: '#2f6b5a', e: '#4fd0a0', E: '#2f9a6a', g: '#f6cf57' }],
  [RAW.lizard, { a: '#5a4a8a', e: '#9fe8ec', E: '#58a0b0', g: '#e9e2d0' }],
  [RAW.lizard, { a: '#3a4a6a', e: '#8fa0d0', E: '#5b6aa0', g: '#b5814f' }]]);
merc('m_pike', [
  [compose('helm', 'armor', ['spear']), { a: '#7a9a6a', A: '#4f6b42' }],
  [compose('plume', 'armor', ['halberd']), mix(SK2, { a: '#6a8a9a', A: '#42606b', r: '#f6cf57', R: '#c08f2c' })],
  [compose('hood', 'tunic', ['spear']), mix(SK3, { a: '#8a7a4a', A: '#5e522e', B: '#6f4a2c' })],
  [compose('horned', 'armor', ['halberd']), { a: '#5a6a5a', A: '#3a463a' }]]);
merc('m_archer', [
  [compose('hood', 'tunic', ['bow']), { a: '#8a9a6a', A: '#5e6b42', B: '#6f4a2c' }],
  [compose('hood', 'tunic', ['lbow']), mix(SK2, { a: '#8a6a4a', A: '#5e452e', B: '#3a3350', w: '#e9e2d0' })],
  [compose('helm', 'tunic', ['bow']), { a: '#6a7a9a', A: '#424e6b', B: '#6f4a2c' }],
  [compose('mask', 'tunic', ['bow']), mix(SK3, { a: '#4a4a5a', A: '#2e2e3a', q: '#b84a55', B: '#3a3350' })]]);
merc('m_sister', [
  [compose('veil', 'robe', ['wand']), { a: '#dfeaf6', A: '#a9bcd6' }],
  [compose('veil', 'robe', ['cross']), mix(SK2, { a: '#f4e6c8', A: '#cfb98a', l: '#a8843f', L: '#7d5f2a' })],
  [compose('tiara', 'robe', ['wand']), { a: '#cfe6d6', A: '#8fbba0', h: '#8a5a36', H: '#5e3a22', i: '#f6cf57' }],
  [compose('veil', 'robe', ['orb']), mix(SK3, { a: '#e6d6ea', A: '#b99ac0', w: '#f4efe2', c: '#fff0a0', C: '#f6cf57' })]]);
merc('m_templar', [
  [compose('helm', 'armor', ['mace', 'shield']), { a: '#e9e2d0', A: '#b9ae96', u: '#e9e2d0', U: '#b9ae96' }],
  [compose('plume', 'armor', ['mace', 'shield']), mix(SK2, { a: '#d8dce6', A: '#9aa2b6', u: '#62b0ee', U: '#3572b8', r: '#62b0ee', R: '#3572b8' })],
  [compose('horned', 'armor', ['cross', 'shield']), { a: '#f1e6c0', A: '#c4b07a', u: '#f6cf57', U: '#c08f2c' }],
  [compose('mitre', 'armor', ['mace']), mix(SK3, { a: '#e9e2d0', A: '#b9ae96', h: '#e9e2d0', H: '#b9ae96' })]]);
merc('m_spirit', [
  [RAW.golem, { m: '#b9a58a', M: '#8a765c', n: '#5e4c36', x: '#62e0ff' }],
  [RAW.golem, { m: '#9aa8a0', M: '#6b7a72', n: '#44524a', x: '#b6ff5a' }],
  [RAW.golem, { m: '#b08a7a', M: '#7d5a4c', n: '#523830', x: '#ffd24a' }],
  [RAW.golem, { m: '#8a8aa8', M: '#5c5c7a', n: '#3a3a52', x: '#ff9de1' }]]);
merc('m_skeleton', [
  [compose('skull', 'bones', ['sword']), { l: '#cfd6c0', L: '#8fa08a' }],
  [compose('skull', 'bones', ['axe']), { l: '#d8cfb6', L: '#a39a84' }],
  [compose('skull', 'bones', ['spear']), { l: '#c0cfd6', L: '#8a9aa0' }],
  [compose('skull', 'bones', ['sword', 'shield']), { l: '#d6c0c0', L: '#a08a8a', u: '#5b6480', U: '#3a4660' }]]);
// ── 보스 몸 변형 (후반 보스가 같은 몸에 색만 달랐다): 마녀 · 벌레 왕 · 갑주의 성주 · 어스름의 왕 ──
BIG.b_witch = [
  '...........kk...........',
  '..........kaak..........',
  '.........kaaAk..........',
  '.kk.....kaaaAAk.........',
  'kyyk...kaaaaaAAk........',
  'kyyk.kkkbbbbbbbbkkk.....',
  '.kk.kaaaaaaaaaaaaaak....',
  '.ko..kkkaaAAAAaakkk.....',
  '.ko....kaAxzzxAak.......',
  '.ko....kaAzzzzAak.......',
  '.ko...kkkaAzzAakkk......',
  '.kokkkaaAkaaaakAaak.kk..',
  '.koaaaaAkaabbaakAakkAAk.',
  '.kokkkkkaaabbaaakkkAAAk.',
  '.ko...kaaaabbaaaak.kAAk.',
  '.ko...kaaaAaaAaaak..kk..',
  '.ko..kaaaaAaaAaaaak.....',
  '.k...kaaaAaaaaAaaak.....',
  '....kaaaaAaaaaAaaaak....',
  '....kaAaaaaaaaaaaAak....',
  '.....kkaaAaaaaAaakk.....',
  '.......kkaaAAaakk.......',
  '.........kkkkkk.........',
  '........................'];
BIG.b_swarm = [
  '........................',
  '.....k............k.....',
  '......k..kkkkkk..k......',
  '.......kkaaaaaakk.......',
  '......kxxkaaaakxxk......',
  '......kxxkaaaakxxk......',
  '.kkkk..kkaayyaakk..kkkk.',
  'kbbbbkk.kkkkkkkk.kkbbbbk',
  'kbwbbbbkkaaaaaakkbbbbwbk',
  'kbbwbbbkaaAAAAaakbbbwbbk',
  '.kbbbbbkaAaaaaAakbbbbbk.',
  '.kkbbbkkaaaaaaaakkbbbkk.',
  'kbbkkk.kaAAAAAAak.kkkbbk',
  'kbwbbbkkaaaaaaaakkbbbwbk',
  '.kbbbbbkaAAAAAAakbbbbbk.',
  '..kkbbkkaaaaaaaakkbbkk..',
  '....kk.kaaAAAAaak.kk....',
  '......kykaaaaaakyk......',
  '.....kyk.kaAAak.kyk.....',
  '....kyk..kaaaak..kyk....',
  '....kk....kaak....kk....',
  '...........kk...........',
  '........................',
  '........................'];
BIG.b_lord = [
  '......k..........k......',
  '.....kbk........kbk.....',
  '.....kbbk.kkkk.kbbk.....',
  '......kbkkaaaakkbk......',
  '......kkaaaaaaaakk..k...',
  '......kaaAAAAAAaak.kwk..',
  '......kaAxxAAxxAak.kwk..',
  '......kaaAAAAAAaak.kwk..',
  '.......kaAkkkkAak..kwk..',
  '...kkkkkkaaaaaakkkkkwk..',
  '..kbbbbkkaabbaakkbbkwk..',
  '.kbaaabkaabggbaakabkwk..',
  '.kaaAaakaaabbaaakayywk..',
  '.kaAAakkaaaaaaaakkyykk..',
  '.kaAak.kaaAaaAaak.kgk...',
  '.kyyk.kkaaAaaAaakk.k....',
  '..kk.kbbkaakkaakbbk.....',
  '....kbbbkaak.kaakbbk....',
  '....kbbkkaAk.kAakkbk....',
  '....kbk.kaak.kaak.kbk...',
  '.....k.kaaak.kaaak.k....',
  '.......kyyyk.kyyyk......',
  '.......kkkkk.kkkkk......',
  '........................'];
// 어스름의 왕: 날개 달린 마왕에 가운데 뿔, 아래 날개 한 쌍, 가슴의 눈을 더한다
BIG.b_dusk = over(BIG.b_demon, [[10, 0, ['.kk.', 'kbbk']], [0, 14, ['k...', 'kk..', 'kAk.', 'kAAk', '.kAk', '..k.']], [20, 14, ['...k', '..kk', '.kAk', 'kAAk', 'kAk.', '.k..']], [10, 11, ['bxxb', 'xwkx', 'bxxb']]]);
BPAL.frost = { a: '#7fb6d6', A: '#3f6f9a', b: '#e9f7fd', x: '#ffd24a', y: '#c9f1ff', z: '#12233a' };
// 큰 용병 (인구수 2)
BIG.b_ballista = [
  '........................',
  '........................',
  '..........kk............',
  '.........kwwk...........',
  '........kwwwwk..........',
  '..kkk....kwwk....kkk....',
  '.kaaak...kwwk...kaaak...',
  '.kaAaakkkkwwkkkkaaAak...',
  '..kaaaaaaawwaaaaaaak....',
  '...kkAaaaawwaaaaAkk.....',
  '.....kkkaawwaakkk.......',
  '........kawwak..........',
  '.......kaabbaak.........',
  '......kaabbbbaak........',
  '.....kaAbbbbbbAak.......',
  '....kaAAbbbbbbAAak......',
  '...kkkkkkkkkkkkkkkk.....',
  '..kyyk..kAAAAk..kyyk....',
  '.kyAAyk.kkkkkk.kyAAyk...',
  '.kyAAyk........kyAAyk...',
  '..kyyk..........kyyk....',
  '...kk............kk.....',
  '........................',
  '........................'];
BPAL.wood = { a: '#a8754a', A: '#6f4a2c', b: '#8a5a36', w: '#cdd5e3', y: '#5e3a22' };
BPAL.ogre = { a: '#c9a56a', A: '#96753f', b: '#7a5a3c', B: '#523a25', x: '#fff0a0' };
BPAL.wyv = { a: '#4fa88a', A: '#2c7d64', b: '#d9d46a', x: '#ff4d6d', y: '#f1ead9' };
BPAL.abbess = { a: '#f4efe2', A: '#cfc6ae', b: '#62b0ee', z: '#f3c9a1', x: '#3a2a1a', y: '#fff0a0' };

// 마을 사람
SPR.npc_0 = SPR.elder;
SPR.npc_1 = def(compose('hood', 'tunic', []), { a: '#a8754a', A: '#6f4a2c', b: '#e9e2d0', B: '#6f4a2c' });
SPR.npc_2 = def(compose('tiara', 'robe', []), { a: '#5fae5a', A: '#3a7d42', b: '#f7e3bd', h: '#8a5a36', H: '#5e3a22', i: '#8a5a36' });
SPR.npc_3 = def(compose('bald', 'tunic', []), { a: '#62b0ee', A: '#3572b8', b: '#e9e2d0', B: '#6f4a2c' });

// r7: 옛 대장 김철수 — 30번 문 안에 남았던 시조, 맺음 뒤 「돌아온 자」. 바랜 백발과 수염, 낡은 망토, 바랜 깃발 끈을 감은 손으로 짚은 깃대 (이야기 화자 초상용)
SPR.elder_mundong = def([
  '.............k..',
  '.....kkkkkk.kqk.',
  '....kllllllkkqqk',
  '...klLllllLlkqQk',
  '...kLssssssLkok.',
  '...kSsSssSsSkok.',
  '...ksskssksSkok.',
  '...klsSSSsslkok.',
  '..kAkllllllkkok.',
  '.kaAkLllllllkok.',
  '.kaAAkLlllLkqqk.',
  '.kaAaAkkkkkssqk.',
  '.kaAaaaAaAkSqok.',
  '.kAaaAaaAaaAkok.',
  '..kAAkAAkAAkkok.',
  '...kk.kk.kk..k..'], { l: '#d8d2c4', L: '#9e9686', s: '#e2b894', S: '#b0866a', a: '#6b7088', A: '#474b60', q: '#b8706a', Q: '#7e4a48', o: '#8a6a4a' });
// 서막의 맹주 (prologue.js · 새 그림은 art3.js 의 warlord_mundong): 한창때의 싸움꾼. 짙은 머리 · 금빛 이마 띠 · 풀빛 도는 잿빛 갑옷 · 칼. 픽셀 그림 모드에서도 제 모습이 나오게 같은 이름으로 올린다
SPR.warlord_mundong = def(compose('band', 'armor', ['sword']), { a: '#6a7a5a', A: '#46523a', b: '#d8b450', r: '#d8b450', R: '#9c7a3a', h: '#3a2e26', H: '#231b16', m: '#a9b29a', M: '#737c66' });
SPR.warlord_bare = def(compose('band', 'armor', []), { a: '#6a7a5a', A: '#46523a', b: '#d8b450', r: '#d8b450', R: '#9c7a3a', h: '#3a2e26', H: '#231b16', m: '#a9b29a', M: '#737c66' });

// ── r8 gfx: 보스마다 얼굴 — 몸통 9종 돌려쓰기 위에 보스별 덧그림 몇 픽셀 + 겹치던 색 벌리기 ──
// 몸통 격자는 그대로 두고 over() 로 모자·뿔·무늬만 얹는다. 전갈 여왕만 새 격자(졸개 전갈을 24px 정면으로).
var HORN_OFF = [[4, 1, ['_']], [19, 1, ['_']], [4, 2, ['__']], [18, 2, ['__']], [4, 3, ['___']], [17, 3, ['___']], [5, 4, ['__']], [17, 4, ['__']]];      // 거인 몸의 뿔을 지운다
BIG.b_grok = over(BIG.b_brute, [[13, 1, ['kk.', 'SSk']]]);      // 혹부리: 이마의 혹
BIG.b_bargan = over(BIG.b_brute, [[9, 0, ['.k..k.', 'kxkkxk', '.bxxb.']]]);      // 불목 거인: 머리 위 불꽃
BIG.b_tormak = over(BIG.b_brute, [[1, 0, ['.kk', 'kbbk', '.kbbk']], [3, 3, ['k']], [18, 0, ['..kk.', '.kbbk', 'kbbk.']], [20, 3, ['k']], [11, 8, ['gg']]]);      // 뿔거인: 밖으로 뻗은 큰 뿔, 코뚜레
BIG.b_volko = over(BIG.b_brute, [[3, 1, ['______kkkkkk______', '____kkzzzzzzkk____', '_kkkzzzzggzzzzkkk_', '__kzzzzzzzzzzzzk__']], [8, 6, ['kk']], [10, 5, ['k']]]);      // 선장: 삼각모와 안대
BIG.b_warden = over(BIG.b_brute, HORN_OFF.concat([[10, 12, ['xxxx']], [11, 13, ['xx']], [10, 14, ['x..x']]]));      // 돌지기: 뿔 없는 석상, 가슴의 빛나는 문양
BIG.b_mire = over(BIG.b_brute, HORN_OFF.concat([[7, 17, ['kaaaaaaaak']], [7, 18, ['_kaaaaaaak_']], [7, 19, ['__kaaAaak__']], [6, 20, ['____kaaak____']], [6, 21, ['_____kkk_____']]]));      // 수렁의 그림자: 다리 대신 흘러내리는 꼬리
BIG.b_keeper = over(BIG.b_brute, [[10, 3, ['kyyk', 'kywk', 'akka']], [3, 12, ['x']], [20, 11, ['x']], [9, 16, ['x']], [14, 15, ['x']]]);      // 갱도지기: 이마의 등불, 몸에 박힌 광석
BIG.b_pippin = over(BIG.b_caster, [[4, 0, ['..kk', '.kbbk', 'kyk.k']], [5, 3, ['k']], [15, 0, ['.kk.', 'kbbk', '..kyk']]]);      // 요술쟁이: 방울 달린 두 갈래 모자
BIG.b_king = over(BIG.b_caster, [[8, 0, ['gkgkkgkg', 'gggggggg']], [8, 13, ['l......l'], ], [9, 15, ['l....l']], [8, 17, ['.l....l.']]]);      // 잠 못 드는 왕: 왕관, 풀린 붕대
BIG.b_belmar = over(BIG.b_caster, [[6, 0, ['kk.', 'krk', '.k.']], [15, 0, ['.kk', 'krk', '.k.']]]);      // 첨탑의 주인: 두건 위 붉은 뿔
BIG.b_tomb = over(BIG.b_beast, [[16, 1, ['.kk.', 'kbbk', '.bb.']], [9, 11, ['bb']], [5, 12, ['bb']], [6, 13, ['b']], [11, 14, ['bb']]]);      // 무덤지기 석수: 외뿔, 등에 낀 이끼
BIG.b_bonewyrm = over(BIG.b_dragon, [[12, 5, ['zxzaazxz']], [12, 14, ['zzz']], [11, 15, ['aaaaa']], [10, 16, ['zzzzzz']], [10, 17, ['aaaaaa']], [10, 18, ['zzzzz']], [12, 19, ['aa']]]);      // 뼈용: 퀭한 눈, 드러난 갈비뼈
BIG.b_heron = over(BIG.b_lord, [[4, 0, ['________________', '______kkkk______', '_____khhhhk_____', '_kkkkkrrrrkkkkk_', 'kHhhhhhhhhhhhhHk']], [7, 5, ['hssssssssh', 'hsksssksSh', 'hrrrrrrrRh']], [8, 8, ['rrRRRRrr']]]);      // 말몰이꾼: 챙 넓은 모자, 얼굴을 가린 붉은 수건, 채찍
BIG.b_scorp = [      // 여왕 전갈: 물음표처럼 말린 꼬리와 독침, 치켜든 두 집게, 머리의 금관
  '...........kkkk.........',
  '..........kaaaak........',
  '..........kaAkaak.......',
  '..........kaakkwwk......',
  '..........kaAk.kwk......',
  '.kk.k.....kaak..k..k.kk.',
  'kaakak....kaAk....kakaak',
  'kaAkak....kaak....kakAak',
  'kaaakk..k.kaAk.k..kkaaak',
  '.kaAak.kgkkaakkgk.kaAak.',
  '..kaaakkgggaagggkkaaak..',
  '...kaAakaxaaaaxakaAak...',
  '....kkkaaakwwkaaakkk....',
  '.kk..kaabbbbbbbbaak..kk.',
  'kyykkaaAaaaaaaaaAaakkyyk',
  '.kk.kaabbbbbbbbbbaak.kk.',
  '.kkkkaaAaaaaaaaaAaakkkk.',
  'kyyk.kaabbbbbbbbaak.kyyk',
  '.kk...kaaAaaaaAaak...kk.',
  '...kkk.kkaaaaaakk.kkk...',
  '..kyyk...kkkkkk...kyyk..',
  '...kk..............kk...',
  '........................',
  '........................'];
// 사막 3연전(11·12·13번)의 보스는 제 판 바닥(붉은 황토 #cf9462 · 무덤 바닥 #a89060)과 명도·색상이 벌어지게 잡는다 — 바닥과 같은 모래색 계열이면 외곽선만 남는다
BPAL.king = { a: '#e8dfc4', A: '#b3a67e', b: '#2fa89a', z: '#1d2a30', x: '#7fe3ff', y: '#7fe3ff', l: '#9c8a5e' };      // 바랜 흰 수의 + 청록 띠 (금관은 덧그림)
BPAL.tomb = { a: '#5d6178', A: '#3c3f55', b: '#7fae5a', x: '#7fe3ff' };      // 검푸른 현무암 돌짐승 + 이끼 (어미늑대의 밝은 회청과도 갈린다)
BPAL.ore = { a: '#3f7f86', A: '#27555c', b: '#c98a3a', B: '#8a5a22', x: '#9dffe0', y: '#ffe27a' };      // 광석 청록 + 등불
BPAL.heron = { a: '#8a5a36', A: '#5e3a22', b: '#b8323c', x: '#ffd24a', y: '#3a2a1a', w: '#c9a56a', h: '#3a3350', H: '#262036' };      // 가죽 외투, 붉은 수건, 검은 모자
BPAL.shara = { a: '#5e3552', A: '#3a2036', b: '#eaa85c', x: '#fff0a0', y: '#9a5a80', w: '#b6ff5a' };      // 검보라 등딱지에 금빛 띠, 독빛 침 (주황이면 붉은 모래에 묻힌다)
BPAL.pirate = { a: '#2f86a6', A: '#1f5d78', b: '#b8323c', B: '#f6cf57', x: '#ffffff' };      // 선장: 붉은 외투에 금단추 (가슴이 금판이었다)
BPAL.bone = { a: '#e2dac4', A: '#a39a84', b: '#5a5072', z: '#2b2440', x: '#b6ff5a', y: '#e2dac4' };      // 뼈용: 해진 어두운 날개막, 흰 뼈
// data.js 의 보스 표(sprite·pal)를 여기서 덮어쓴다 — 보스 표를 고치지 않고 그림만 바꾼다 (입구 창·대화 초상도 같은 값을 읽는다)
var BOSS_LOOK = { grok: ['b_grok'], bargan: ['b_bargan'], tormak: ['b_tormak'], volko: ['b_volko'], warden: ['b_warden'], mire: ['b_mire'], keeper: ['b_keeper', 'ore'], pippin: ['b_pippin'], king: ['b_king', 'king'], belmar: ['b_belmar'],
  tombbeast: ['b_tomb', 'tomb'], bonewyrm: ['b_bonewyrm'], heron: ['b_heron', 'heron'], shara: ['b_scorp', 'shara'] };
if (DS.BOSSES) for (var bk in BOSS_LOOK) if (DS.BOSSES[bk]) { DS.BOSSES[bk].sprite = BOSS_LOOK[bk][0]; if (BOSS_LOOK[bk][1]) DS.BOSSES[bk].pal = BOSS_LOOK[bk][1]; }


// ════════ r11 gfx: 시나리오 보스마다 제 몸 — 같은 몸통을 돌려 쓰던 열둘에 실루엣을 덧그린다 ════════
function er(x, y, w, h) { var r = '', a = []; for (var i = 0; i < w; i++) r += '_'; for (i = 0; i < h; i++) a.push(r); return [x, y, a]; }
var STAFF_OFF = [er(17, 1, 7, 10), er(18, 11, 6, 7), er(21, 11, 3, 2)];
BIG.b_nuri = over(BIG.b_caster, STAFF_OFF.concat([[20, 11, ['k']], [9, 0, ['.kyyk.']], [14, 0, ['.k']], [15, 1, ['kyk']], [16, 2, ['k']],
  [4, 20, ['kybkaybkaybkaybk']], [5, 21, ['kk..kk..kk..kk']], [2, 7, ['.k.', 'kyk', '.k.']], [20, 4, ['.k.', 'kyk', 'kyk', '.k.']], [19, 14, ['.k.', 'kyk', '.k.']]]));      // 물의 정령: 물결 머리, 물결 치마, 떠다니는 물방울
BIG.b_orbel = over(BIG.b_caster, [er(17, 1, 7, 9), [11, 0, ['kk']], [10, 1, ['kuuk']], [9, 2, ['kuguk']], [8, 3, ['kuuuUuk.']], [5, 4, ['kkkkkkkkkkkkkk']],
  [17, 1, ['.kkkk.', 'kg..gk', 'kgyygk', 'kg..gk', '.kkkk.']], [19, 6, ['kok', 'kok', 'kok']]]);      // 점성술사: 별 박힌 뾰족모자, 지팡이 끝의 혼천의
BIG.b_herald = over(BIG.b_caster, STAFF_OFF.concat([[20, 11, ['k']], [9, 0, ['yyyyyy']], [8, 1, ['y']], [15, 1, ['y']],
  [0, 3, ['kk....', 'kzk...', 'kzzk..', 'kzzzk.', '.kzzzk', '..kzzk', '...kk.']], [18, 3, ['....kk', '...kzk', '..kzzk', '.kzzzk', 'kzzzk.', 'kzzk..', '.kk...']]]));      // 어스름의 사도: 머리 위 빛고리, 어둠의 날개
var DEMON_OFF = [er(0, 0, 7, 5), er(17, 0, 7, 5), er(0, 5, 5, 9), er(19, 5, 5, 9)];
BIG.b_hagen = over(BIG.b_demon, DEMON_OFF.concat([[9, 1, ['kkkkkk']], [8, 2, ['kyyyyyyk']], [5, 3, ['kkkkkkkkkkkkkk']], [16, 0, ['.rk', 'rRk']],
  [2, 9, ['.kk', 'kak', 'kak', 'kak', '.k.']], [17, 10, ['kkkkkkk', 'koooooo', 'kkkmkkk']], [22, 7, ['k', 'm', 'm', 'm', 'm', 'm', 'm', 'k']]]));      // 사냥꾼 대장: 챙 넓은 모자·깃털, 날개 대신 쇠뇌
BIG.b_apostle = over(BIG.b_demon, [er(0, 0, 7, 5), er(17, 0, 7, 5), [9, 0, ['t..t..t']], [8, 1, ['ktTktTktk']], [12, 12, ['tt']], [11, 11, ['.tt.']],
  [1, 4, ['t']], [22, 4, ['t']], [0, 3, ['.']]]);      // 잿불의 사도: 불꽃 관, 가슴의 잿불
BIG.b_ilva = over(BIG.b_witch, [er(7, 0, 10, 5), [7, 1, ['.k..k..k.']], [7, 2, ['kck.kck.k']], [7, 3, ['kckkkckkck']], [6, 4, ['kccccccccck']],
  er(0, 3, 4, 3), [0, 2, ['.k.k.', 'kwkwk', '.www.', 'kwkwk', '.k.k.']]]);      // 서리 마녀: 고드름 관, 눈송이 지팡이
BIG.b_morga = over(BIG.b_witch, [[14, 8, ['llllk', 'lLLk.']], [14, 10, ['k']], er(0, 3, 4, 4), [0, 0, ['.e.', 'e.e', '.e.']], [0, 3, ['kkkk', 'kmMk', 'kMMk', '.kk.']]]);      // 역병의 주인: 부리 가면, 연기 피우는 향로
BIG.b_kardan = over(BIG.b_lord, [[10, 0, ['r.tr']], [9, 1, ['ktttTk']], [20, 4, ['t', 't', 'y', 't', 'y', 't', 't', 'y']], [19, 3, ['.r.']], [12, 11, ['tt']]]);      // 화염 성주: 불꽃 투구, 불타는 대검
BIG.b_roen = over(BIG.b_lord, [er(5, 0, 4, 4), er(15, 0, 4, 4), [9, 1, ['g.gg.g']], [9, 2, ['kggggk']], er(19, 4, 5, 9),
  [20, 2, ['k', 'o', 'o', 'o', 'o', 'o', 'o', 'o', 'o', 'o', 'k']], [21, 2, ['kkk', 'bgk', 'ggk', 'bgk', 'bbk', 'kk.']]]);      // 협곡 대공: 대공관, 칼 대신 문장 깃발
BIG.b_glacia = over(BIG.b_dragon, [[1, 2, ['..k..k', '.kck.kck', '.kck.kck']], [5, 1, ['.k', 'kck']], [9, 15, ['c']], [12, 17, ['c']], [3, 9, ['c']], [6, 12, ['c']], [13, 0, ['.k', 'kc']], [19, 0, ['.k', 'kc']]]);      // 서리용: 등의 얼음 결정, 얼음 뿔
BIG.b_ignar = over(BIG.b_dragon, [[13, 0, ['k.', 'kyk']], [20, 0, ['.k', 'kyk']], [3, 8, ['y']], [4, 10, ['y']], [6, 12, ['y']], [5, 13, ['y']], [11, 15, ['tt']], [12, 16, ['ytt']], [13, 18, ['t']], [21, 14, ['y']]]);      // 용암용: 큰 뿔, 날개와 배의 용암 틈
BIG.b_basil = over(BIG.b_serpent, [er(15, 1, 9, 11), [15, 11, ['k']], [0, 1, ['kk.......k']], [0, 2, ['kak.....kak']], [0, 3, ['kaak']], [8, 3, ['kaak']], [0, 4, ['kaak']], [8, 4, ['kaak']], [0, 5, ['kak']], [9, 5, ['kak']], [0, 6, ['k']], [10, 6, ['k']]]);      // 독니 바실: 머리 하나에 넓은 목깃
var BOSS_LOOK2 = { nuri: 'b_nuri', orbel: 'b_orbel', herald: 'b_herald', hagen: 'b_hagen', apostle: 'b_apostle', ilva: 'b_ilva', morga: 'b_morga', kardan: 'b_kardan', roen: 'b_roen', glacia: 'b_glacia', ignar: 'b_ignar', basil: 'b_basil' };
if (DS.BOSSES) for (var bk2 in BOSS_LOOK2) if (DS.BOSSES[bk2]) DS.BOSSES[bk2].sprite = BOSS_LOOK2[bk2];

// 유닛 → [스프라이트 이름, 보스 팔레트]
DS.lookName = function (cls, tier) {
  var c = DS.CLASSES[cls]; if (!c) return cls + '_' + tier;
  if (!c.master && tier >= 8 && DS.RISE_OF && DS.RISE_OF[cls] && DS.CLASSES[DS.RISE_OF[cls]]) { cls = DS.RISE_OF[cls]; c = DS.CLASSES[cls]; }      // 2.2.9: 8단부터 제 윗길의 모습
  var t = Math.max(c.start, Math.min(c.start + c.tiers.length - 1, tier));
  return cls + '_' + t;
};
DS.unitSprite = function (u) {
  if (u.look && u.look.length === 3) return [u.look[0] + '_' + u.look[1] + '_' + u.look[2], null];      // 용병: 종류_등급_생김새
  if (u.look) return [DS.lookName(u.look[0], u.look[1]), null];
  if (!u.pal && u.side === 'enemy' && DS.ART === 'new' && DS.ART_ZV && DS.ART_ZV[u.sprite]) { var zt = DS.G && DS.G.view && DS.G.view.theme; if (zt && DS.ART_ZV[u.sprite][zt]) return [u.sprite, 'z:' + zt]; }      // 2.15.0: 늦은 땅에서 다시 나오는 괴물은 그 땅의 빛깔로 (art3 · art4 · art5 의 지역 빛깔 표)
  return [u.sprite, u.pal];
};

// ════════ r11 gfx: 옷차림 — 장비가 몸에 보이고, 나이가 몸에 보인다 (32px 원화 격자에 덧그린다) ════════
// 이름 꼴: '병과_단#w=무기id,a=방어구id,g=나이,x=성별,f=1' (DS.dressName). 칸이 없으면 지금 모습 그대로다.
//   g: child(아이·작은 몸) · teen(열다섯~열일곱) · youth(청년) · prime(장년) · elder(노년: 흰머리·굽은 자세) / f=1: 돌아온 이의 빛바랜 빛깔 한 점
var WEAP_IT = { wraps: 0, sword: 1, gsword: 1, spear: 1, halberd: 1, bow: 1, lbow: 1, staff: 1, sstaff: 1, wand: 1, cross: 1, orb: 1, trident: 1, mace: 1, kunai: 1, axe: 1, club: 1 };
DS.LOOKP = DS.LOOKP || {};
for (cls in LOOKS) LOOKS[cls].forEach(function (l, n) { DS.LOOKP[cls + '_' + (n + DS.CLASSES[cls].start)] = l; });
// 단(재질)마다 날의 빛깔 [밝음, 가운데, 그늘] — 청동·철·강철·은·미스릴·황금·용린·성은·창천·여명
var MAT = [null, ['#e6ad6c', '#b8743a', '#7a4a26'], ['#bcc4d2', '#848da2', '#565e74'], ['#e2e9f2', '#a7b2c6', '#6b7590'], ['#f6f8fc', '#c6cedd', '#8a94ab'],
  ['#dcfcff', '#8fd8e6', '#4f97ad'], ['#fff2b4', '#f0c24e', '#b0802a'], ['#ffb894', '#d0503a', '#7e2a2a'], ['#ffffff', '#dde6ff', '#9aa8d8'], ['#dcf2ff', '#74baff', '#3a6fc8'], ['#fff6ea', '#ffb7a6', '#c06a8a']];
var ACC = [null, '#c08f2c', '#c08f2c', '#c08f2c', '#dfe6f0', '#dfe6f0', '#f6cf57', '#f6cf57', '#f6cf57', '#f6cf57', '#ffe7a8'];
// 전설(고유 장비)의 모습: 모양 + 빛깔 [날 밝음, 가운데, 그늘, 장식, 보석]
var LEG = {
  grok: ['club', '#f4ead8', '#c8a878', '#8a6a44', '#8a5a36', '#ffffff'], mire: ['flail', '#9ab8a8', '#5e7f72', '#34504a', '#7a8a6a', '#b6ff5a'],
  kardan: ['great', '#ffe08a', '#ff7a2a', '#a8301e', '#3a2a2a', '#ffd24a'], ignar: ['fang', '#fff4dc', '#e8c89a', '#8a5a3a', '#d9442b', '#ff9a3c'],
  heron: ['tassel', '#e2e9f2', '#a7b2c6', '#6b7590', '#c0303a', '#e0525e'], twin: ['twin', '#f0ffd8', '#b6d27a', '#5a7a3a', '#3a5a2a', '#b6ff5a'],
  volko: ['harpoon', '#d8e8f0', '#8fb0c0', '#4a6a80', '#2f86a6', '#f6cf57'], keeper: ['pick', '#d8d0c0', '#9a8e78', '#5e5444', '#7a5a36', '#7fe3ff'],
  dawn: ['banner', '#fff6ea', '#ffb7a6', '#c06a8a', '#f6cf57', '#ff9a7a'],
  shara: ['sting', '#ffd0a0', '#c8642a', '#7a2a1a', '#f6cf57', '#ff4d6d'], hagen: ['xbow', '#c8ccd6', '#6a7084', '#3a3e50', '#5e3a22', '#e0525e'], harpy: ['feather', '#ffffff', '#cfe6f6', '#8aa8c8', '#8a5a36', '#9fe8ec'],
  tormak: ['horn', '#f4ead8', '#c8b080', '#7a6040', '#6f4a2c', '#ff4d6d'], king: ['scepter', '#f8e8b0', '#d8b060', '#8a6a2a', '#9a8a60', '#7fe3ff'], morga: ['censer', '#c8d0a0', '#8a9a5a', '#4a5a2a', '#5a4a3a', '#b6ff5a'],
  pippin: ['twisty', '#ffe0f4', '#ff9de1', '#c0447e', '#7fcf6a', '#fff0a0'], orbel: ['armil', '#f0f4ff', '#a8b8e8', '#5a6aa8', '#c9a227', '#9fe8ec'], apostle: ['ember', '#ffe8b0', '#ff9a3c', '#a8301e', '#3a3350', '#ffd24a'],
  bargan: ['hot', '#ffb070', '#d9542a', '#7a2a1a', '#ffd24a', '#ffd24a'], warden: ['stone', '#c8c4b8', '#8e8a7e', '#5a564c', '#7a9a6a', '#b6ff5a'], gate: ['bar', '#9aa0b0', '#5e6474', '#353a48', '#c9a227', '#c9a227'],
  roen: ['crest', '#e2e9f2', '#a7b2c6', '#6b7590', '#3572b8', '#f6cf57'], wyrm: ['bone', '#f0e8d4', '#c0b49a', '#7e7460', '#5a5072', '#b6ff5a'],
  shewolf: ['fur', '#d0ccc4', '#9a948a', '#5e5a54', '#5e3a22', '#ffffff'], tomb: ['mane', '#e8d0a0', '#b8955e', '#7a5e34', '#5e8a5a', '#9fe8ec'], basil: ['scale', '#a8e070', '#5a9a3a', '#2f5a24', '#c9a227', '#ffd24a'],
  swarm: ['wings', '#c8f0d8', '#7ab89a', '#3a6a5a', '#5a4a3a', '#7fe3ff'],
  nuri: ['water', '#d8f6ff', '#7fd0ee', '#3a8ab8', '#ffffff', '#ffffff'], belmar: ['dusk', '#b8a0e0', '#6a4a9a', '#3a2a5a', '#ff4d6d', '#ff4d6d'], ilva: ['frost', '#f0fbff', '#a8dcf0', '#5a9ac0', '#ffffff', '#c9f1ff'],
  glacia: ['frost', '#e8f8ff', '#8fc8e8', '#4a7ab0', '#c9f1ff', '#ffffff'], ghost: ['shroud', '#e8e8f0', '#b0b0c4', '#6a6a84', '#9fb8c8', '#ffffff'],
  // 2.1.0 새 전설 (모양은 있는 것을 빌리고 빛깔만 새로 — 빈 모양 '' 은 그 계열의 기본 모양)
  oath: ['great', '#f4f8ff', '#c6d2e6', '#7a88a6', '#f6cf57', '#9fe8ec'], thirst: ['fang', '#ffd8d8', '#d0505a', '#7a1a2a', '#3a2a2a', '#ff4d6d'], blood: ['great', '#ffb0b0', '#b0202a', '#5a0a14', '#2a1a1a', '#ff3040'],
  first: ['', '#e6ad6c', '#b8743a', '#7a4a26', '#f6cf57', '#ffffff'], sun: ['', '#fff6c0', '#f6c84a', '#b07a20', '#ff9a3c', '#ffffff'], moon: ['tassel', '#eef4ff', '#b8c8e8', '#6a7ab0', '#c9f1ff', '#ffffff'],
  finish: ['', '#e2e9f2', '#a7b2c6', '#6b7590', '#c0303a', '#e0525e'], pierce: ['xbow', '#f0e0c0', '#c0a070', '#7a5a34', '#5e3a22', '#ffd24a'], gale: ['feather', '#e8fbff', '#9fd8f0', '#4a8ab0', '#8a5a36', '#ffffff'],
  final: ['', '#ffd0a0', '#c8642a', '#7a2a1a', '#f6cf57', '#ff4d6d'], scale: ['club', '#fff2b4', '#f0c24e', '#b0802a', '#7a5a36', '#ffd24a'], mercy: ['scepter', '#ffffff', '#e6eef8', '#9aa8c8', '#f6cf57', '#9fe8ec'],
  bell: ['censer', '#fff6ea', '#ffd78a', '#b08a3a', '#f6cf57', '#ffffff'], echo: ['armil', '#e8e0ff', '#a890e8', '#5a4aa8', '#c9a227', '#c9f1ff'], lamp: ['ember', '#fff0c0', '#ffc860', '#b07a2a', '#5a4a3a', '#ffd24a'],
  spark: ['ember', '#ffd8a0', '#ff7a2a', '#a8301e', '#3a2a2a', '#ffd24a'], mirror: ['stone', '#f0f4ff', '#c0c8e0', '#7080a8', '#9fe8ec', '#ffffff'], wall: ['bar', '#c8c4b8', '#8e8a7e', '#5a564c', '#c9a227', '#ffd24a'],
  elder: ['crest', '#e2e9f2', '#a7b2c6', '#6b7590', '#b83535', '#f6cf57'], heal: ['scale', '#ffb894', '#d0503a', '#7e2a2a', '#ffd24a', '#ff9a3c'], young: ['fur', '#e8d8c0', '#b0946a', '#6a5034', '#b83535', '#f6cf57'],
  trick: ['', '#e0c8ff', '#9a72c8', '#5a3a8a', '#f6cf57', '#ffffff'], rage: ['fur', '#d8b0a0', '#9a5a4a', '#5a2a24', '#c0303a', '#ff4d6d'], post: ['', '#e6c8a0', '#b08a5a', '#6a4a2a', '#3572b8', '#ffffff'],
  star: ['dusk', '#e8e0ff', '#7a6ad8', '#3a2a8a', '#f6cf57', '#ffffff'], clear: ['water', '#e8fbff', '#9fe0f0', '#4a9ab8', '#ffffff', '#ffffff'], well: ['water', '#d8f0ff', '#6fb8e8', '#2a6aa8', '#c9a227', '#9fe8ec']
};
var UQ = ['#b181e6', '#ecdcff'];      // 유니크 표식 (장비 이름의 유니크 보라와 같은 빛)
function gearOf(id) { try { return id && DS.gear ? DS.gear(id) : null; } catch (e) { return null; } }
DS.dressParse = function (s) {
  var o = {}; String(s || '').split(',').forEach(function (kv) { var j = kv.indexOf('='); if (j > 0) o[kv.slice(0, j)] = kv.slice(j + 1); });
  return o;
};
DS.dressName = function (base, o) {
  if (!o) return base;
  var p = []; if (o.w) p.push('w=' + o.w); if (o.a) p.push('a=' + o.a); if (o.g) p.push('g=' + o.g); if (o.x) p.push('x=' + o.x); if (o.f) p.push('f=1'); if (o.r) p.push('r=' + o.r); if (+o.v > 0 && +o.v <= 3) p.push('v=' + (+o.v));      // 2.6.0 v: 그 사람의 살빛 · 머리빛 (용병 생김새 번호 1~3 — 병과 옷을 입어도 제 얼굴)      // r27 r: 테두리 빛(가주가 된 부대원의 단 — 's' 은빛 4~7단 · 'g' 금빛 8단↑)
  return p.length ? base + '#' + p.join(',') : base;
};
// 나이 단계: 다른 팀의 칸(u.ageSt · ch 의 생년)에서 읽는다. 없으면 '' (지금 모습)
function ageWord(S, e) {
  if (!S || !e || !DS.ageStage) return '';
  try {
    var st = DS.ageStage(S, e), a = DS.ageOf ? DS.ageOf(S, e) : null;
    if (st === 'young') return 'child';
    if (st === 'elder' || e.eld) return 'elder';
    if (a == null) return '';
    return a < 18 ? 'teen' : a < 26 ? 'youth' : 'prime';
  } catch (x) { return ''; }
}
function linP(S, e) { return e && e.pid && S && S.lin && S.lin.P ? S.lin.P[e.pid] : null; }
// 유닛 → 옷차림. 4.0 칸(있으면 먼저): u.gearW / u.gearA (장비 id) · u.ageSt ('child'|'teen'|'youth'|'prime'|'elder') · u.sx ('m'|'f') · u.faded (돌아온 이)
DS.unitDress = function (u) {
  var S = DS.G && DS.G.save, ch = null, m = null, o = {}, i;
  if (S && u.ch != null && S.chars) ch = S.chars[u.ch] || null;
  if (S && !ch && u.mid != null && S.mercs) for (i = 0; i < S.mercs.length; i++) if (S.mercs[i].id === u.mid) { m = S.mercs[i]; break; }
  var bm = null; if (S && u.bear && S.mercs) for (i = 0; i < S.mercs.length; i++) if (S.mercs[i].id === u.bear) { bm = S.mercs[i]; break; }      // r27 · 2.6.0: 가주 — 나이·성별·살빛은 깃발을 든 그 사람에게서 (옷은 가문 병과의 것)
  var e = bm || ch || m, p = linP(S, e), pv = bm || (ch && ch.ps) || m;
  o.w = u.gearW !== undefined ? u.gearW : ch ? ch.w : null;
  o.a = u.gearA !== undefined ? u.gearA : ch ? ch.a : null;
  o.g = u.ageSt !== undefined ? u.ageSt : ageWord(S, e);
  o.x = u.sx || (p && p.sx) || (e && e.sx) || '';
  o.f = u.faded !== undefined ? !!u.faded : !!(p && (p.rv || p.ret));
  if (u.role === 'cmd' && !u.plook && pv && pv.v) o.v = pv.v;      // 2.6.0: 병과 옷을 입은 가주 · 맹주의 제 살빛
  if (m && !ch && u.role !== 'cmd' && DS.rimOf && DS.tierOfL && DS.pL) o.r = DS.rimOf(DS.tierOfL(DS.pL(m)));      // 2.6.0: 가문원도 제 단의 테두리 빛 (4단 은 · 8단 금 — 가주 · 맹주와 같은 말)
  return o;
};
DS.unitSpriteName = function (u) {
  if (u.arLook) return u.arLook;      // 7.0.0 도전 결투: 굳힌 모습 그대로 (hall.js)
  var sp = DS.unitSprite(u);
  if (sp[1] || u.side !== 'ally' || !DS.LOOKP) return sp[0];
  var o = DS.unitDress(u);
  if (u.role !== 'cmd' || u.plook) { o.w = null; o.a = null; }      // 용병은 제 무기(격자)를 쓴다 — 나이만. r27: 가주가 된 부대원도 제 모습(무기 격자) 그대로
  if (u.plook && DS.rimOf) o.r = DS.rimOf(u.tier || 1);      // r27: 대신 단은 테두리 빛으로 (지휘관 그림과 같은 은테·금테)
  return DS.dressName(sp[0], o);
};
// r27: 가문(깃발) 한 줄의 「가주의 모습」 → [그림 이름, 빛깔, 크기 배율] 또는 null(대장 가문·빈 가문 — 병과 그림 그대로).
//   tier 를 주면 그 단의 테두리 빛으로 (승급 창의 전·후)
// 2.6.0 모습은 병과와 단을 따른다 (사용자: 「병과가 바뀌어도 외형이 그대로일 때가 있다 — 자연스럽게 바뀌게」).
//   가주 = 그 가문 병과의 그 단 모습 (DS.lookName — 8단부터 윗길) + 가문의 무기 · 방어구 + 그 사람의 나이 · 성별 · 살빛. 승급하면 테두리 빛만이 아니라 옷이 바뀐다.
//   막사에서 기다리는 이 = 받은 병과(m.nc · 아홉은 제 집)의 제 단 모습 (장비 없이). 맹주 가문원은 따르는 종류(소드맨 · 랜서 …)로 싸우니 그 종류의 모습 그대로.
//   제 몸을 지닌 종족(그리폰 · 머맨 · 돌 정령 · 해골)과 큰 용병은 옷을 갈아입지 못한다 — 제 모습 그대로, 단은 테두리 빛(은 · 금)으로만 (DS.keepsBody).
var HUMAN_KIND = { m_sword: 1, m_lancer: 1, m_pike: 1, m_archer: 1, m_sister: 1, m_templar: 1 };
DS.keepsBody = function (who) { var M = who && who.type && DS.MERCS && DS.MERCS[who.type]; return !!(M && (M.big || !HUMAN_KIND[who.type])); };
var bearerLook0 = DS.bearerLook;
DS.bearerLook = function (who) { return bearerLook0 && DS.keepsBody(who) ? bearerLook0(who) : null; };      // 전투 사양(banner.js cmdSpec)이 읽는다: 사람 꼴이면 null → 가문 병과의 모습 [병과, 단]
// 가문(깃발) 한 줄의 「가주의 모습」 → [그림 이름, 빛깔, 크기 배율] 또는 null(맹주 가문·빈 가문 — 병과 그림 그대로). tier 를 주면 그 단의 모습 (승급 창의 전·후)
DS.charLook = function (ch, save, tier, who) {      // who: 그 사람을 직접 (방금 쓰러져 깃발에서 내려진 가주)
  var S = save || (DS.G && DS.G.save); if (!S || !ch || !DS.bearer || ch.id === +S.hero) return null;
  if (!who) { try { who = DS.bearer(S, ch); } catch (x) { who = null; } }
  if (!who || !who.type || !DS.MERCS || !DS.MERCS[who.type]) return null;
  var t = tier || (DS.tierOfL ? DS.tierOfL(who.L != null && DS.pL ? DS.pL(who) : ch.L) : 1);
  var p = linP(S, who), bl = bearerLook0 && DS.keepsBody(who) ? bearerLook0(who) : null;
  if (bl && bl.big) return [bl.sprite, bl.pal, 0.75];
  if (bl && !(t >= 8 && DS.RISE_OF && DS.RISE_OF[ch.cls])) return [DS.dressName(bl.look.join('_'), { g: ageWord(S, who), x: (p && p.sx) || '', f: !!(p && (p.rv || p.ret)), r: DS.rimOf ? DS.rimOf(t) : '' }), '', 1];
  return [DS.dressName(DS.lookName(ch.cls, t, ch.tk), { w: ch.w, a: ch.a, g: ageWord(S, who), x: (p && p.sx) || who.sx || '', f: !!(p && (p.rv || p.ret)), v: who.v }), '', 1];
};
// 사람 하나(용병 기록)의 초상 → [그림 이름, 빛깔, 크기 배율]. 가주면 가문의 모습, 막사면 받은 병과의 제 단 모습, 그 밖(맹주 가문원 · 제 몸의 종족)은 종류의 모습
DS.personLook = function (m, save) {
  var S = save || (DS.G && DS.G.save), M = m && m.type && DS.MERCS && DS.MERCS[m.type];
  if (!M) return m && m.cls && DS.CLASSES[m.cls] ? [DS.lookName(m.cls, DS.tierOfL(m.L || 1)), '', 1] : ['m_sword_1_0', '', 1];
  if (M.big) return [M.sprite, M.pal, 0.75];
  var own = [m.type + '_' + (m.g || 1) + '_' + (m.v || 0), '', 1];
  if (!S || !S.chars || m.id == null) return own;
  var p0 = linP(S, m); own[0] = DS.dressName(own[0], { g: ageWord(S, m), x: (p0 && p0.sx) || m.sx || '', f: !!(p0 && (p0.rv || p0.ret)), r: DS.rimOf && DS.pL ? DS.rimOf(DS.tierOfL(DS.pL(m))) : '' });      // 싸움터의 그림과 같게: 나이 · 성별 + 제 단의 테두리 빛
  if (m.h && m.o && S.chars[m.o] && m.o !== +S.hero) { var cl = null; try { cl = DS.charLook(S.chars[m.o], S, 0, m); } catch (x) { cl = null; } return cl || own; }
  var c = m.cast || m.nc;
  if (!m.o && c && DS.CLASSES[c] && !DS.keepsBody(m)) { var p = linP(S, m); return [DS.dressName(DS.lookName(c, DS.tierOfL(DS.pL ? DS.pL(m) : m.L || 1)), { g: ageWord(S, m), x: (p && p.sx) || m.sx || '', f: !!(p && (p.rv || p.ret)), v: m.v }), '', 1]; }
  return own;
};
DS.charSprite = function (ch, save) {      // 화면(초상·가계도)용: 지휘관 한 사람의 옷 입은 모습 이름 (game.js charSpr 이 이것을 쓰면 장비·나이가 초상에도 보인다)
  var S = save || (DS.G && DS.G.save), base = DS.lookName(ch.cls, DS.tierOfL ? DS.tierOfL(ch.L) : 1, ch.tk), p = linP(S, ch);
  return DS.dressName(base, { w: ch.w, a: ch.a, g: ageWord(S, ch), x: p && p.sx || '', f: !!(p && (p.rv || p.ret)), v: ch.ps && ch.ps.v });      // 2.6.0 v: 맹주가 된 이의 제 살빛
};

// ── 32px 무기 그림: 층(layer)에 그린 뒤 1px 외곽선을 둘러 몸 위에 얹는다 ──
var HX = 26, HY = 21;      // 오른손(32px 격자)
function wDraw(L, N, cat, line, t, cls, leg) {
  function P(x, y, c) { if (x >= 0 && y >= 0 && x < N && y < N) L[y * N + x] = c; }
  function V(x, y0, y1, c) { for (var y = y0; y <= y1; y++) P(x, y, c); }
  function H(x0, x1, y, c) { for (var x = x0; x <= x1; x++) P(x, y, c); }
  var x = HX, sh = leg ? leg[0] : null, i, y;
  if (cat === 'sword') {
    if (sh === 'club') { V(x, 13, 23, '5'); for (y = 3; y <= 13; y++) { var w = y < 5 || y > 11 ? 1 : 2; H(x - w, x + w, y, '2'); P(x - w, y, '1'); P(x + w, y, '3'); } P(x - 1, 6, '1'); P(x + 1, 9, '1'); return; }
    if (sh === 'flail') { V(x, 15, 23, '5'); P(x, 14, '4'); P(x + 1, 12, '4'); P(x + 1, 10, '4'); for (y = 3; y <= 9; y++) H(x - 1 + (y < 5 ? 1 : 0), x + 3 - (y < 5 ? 1 : 0), y, y < 6 ? '1' : '2'); P(x + 1, 9, '7'); return; }
    if (sh === 'fang') { V(x, 17, 23, '5'); H(x - 2, x + 2, 17, '4'); for (y = 2; y <= 16; y++) { var cx = x + Math.round(2 * Math.sin((16 - y) / 14 * 1.4)); P(cx, y, '1'); P(cx + 1, y, y < 4 ? '1' : '2'); } P(x, 16, '7'); return; }
    if (sh === 'great' || (!sh && line === 'A' && t >= 7)) {      // 대검: 날이 넓고 가운데 홈
      for (y = 2; y <= 16; y++) { if (y < 4) { P(x, y, '1'); P(x + 1, y, '2'); continue; } P(x - 1, y, '1'); P(x, y, '1'); P(x + 1, y, '2'); P(x + 2, y, '3'); if (y > 5 && y < 15) P(x + (y & 1 ? 0 : 1), y, sh === 'great' ? '7' : '3'); }
      H(x - 4, x + 5, 17, '4'); P(x - 4, 16, '4'); P(x + 5, 16, '4'); P(x, 17, '7'); P(x + 1, 17, '7'); V(x, 18, 21, '5'); V(x + 1, 18, 21, '6'); P(x, 22, '4'); P(x + 1, 22, '4'); return;
    }
    if (line === 'B') { V(x + 1, 2, 16, '1'); P(x + 1, 1, '1'); P(x, 17, '4'); P(x + 2, 17, '4'); H(x - 1, x + 3, 18, '4'); P(x - 2, 19, '4'); P(x + 4, 19, '4'); V(x + 1, 19, 21, '5'); P(x + 1, 22, '4'); return; }
    V(x, 3, 16, '1'); V(x + 1, 3, 16, '2'); P(x, 2, '1'); if (t >= 4) V(x, 5, 14, '1'); H(x - 3, x + 4, 17, '4'); if (t >= 4) { P(x - 3, 16, '4'); P(x + 4, 16, '4'); } V(x, 18, 21, '5'); V(x + 1, 18, 21, '6'); P(x, 22, '4'); P(x + 1, 22, '4');
    if (t >= 4) P(x, 17, '7');
    return;
  }
  if (cat === 'lance') {
    if (sh === 'pick') { V(x, 3, 31, '5'); H(x - 4, x + 4, 3, '2'); H(x - 3, x + 3, 2, '1'); P(x - 5, 4, '2'); P(x + 5, 4, '3'); P(x - 6, 5, '3'); P(x + 6, 5, '3'); P(x, 3, '7'); return; }
    if (sh === 'harpoon') { V(x, 6, 31, '5'); V(x, 0, 5, '1'); P(x - 1, 2, '1'); P(x - 2, 3, '2'); P(x + 1, 2, '2'); P(x + 2, 3, '3'); P(x - 1, 6, '4'); P(x + 1, 6, '4'); P(x + 2, 8, '4'); P(x + 3, 9, '4'); P(x + 3, 10, '4'); return; }
    if (sh === 'twin') { V(x, 6, 31, '5'); for (y = 0; y <= 5; y++) { P(x - 2 + (y > 3 ? 1 : 0), y, y < 2 ? '1' : '2'); P(x + 2 - (y > 3 ? 1 : 0), y, y < 2 ? '1' : '3'); } H(x - 1, x + 1, 5, '4'); P(x, 4, '7'); return; }
    if (cls === 'mar' || cls === 'tm') {      // 수군: 창은 삼지창 꼴
      V(x, 5, 31, '5'); for (y = 0; y <= 3; y++) { P(x - 2, y, '1'); P(x, y, '1'); P(x + 2, y, '2'); } H(x - 2, x + 2, 4, '2'); P(x, 5, '4');
      if (t >= 7) { P(x - 3, 2, '2'); P(x + 3, 2, '3'); }
      return;
    }
    if (line === 'B') { V(x, 2, 31, '5'); P(x, 0, '1'); P(x, 1, '1'); var ax = [[3, 2], [4, 3], [5, 4], [6, 4], [7, 4], [8, 3], [9, 2]]; ax.forEach(function (a) { for (var k = 1; k <= a[1]; k++) P(x + k, a[0], k === a[1] ? '3' : k === 1 ? '1' : '2'); }); P(x - 1, 4, '2'); P(x - 2, 5, '2'); P(x - 1, 5, '2'); return; }
    V(x, 7, 31, '5'); P(x, 0, '1'); for (y = 1; y <= 4; y++) { P(x - 1, y, '1'); P(x, y, y < 3 ? '1' : '2'); P(x + 1, y, '2'); } P(x, 5, '2'); H(x - 1, x + 1, 6, '4');
    if (t >= 7) { P(x - 2, 4, '2'); P(x + 2, 4, '3'); P(x - 3, 5, '3'); P(x + 3, 5, '3'); }
    if (sh === 'tassel') { P(x - 1, 7, '7'); P(x - 1, 8, '7'); P(x - 2, 9, '7'); P(x - 1, 9, '4'); }
    if (sh === 'banner') { for (y = 8; y <= 13; y++) for (i = 1; i <= 6 - (y > 11 ? (y - 11) * 2 : 0); i++) P(x - i, y, y < 10 ? '8' : y < 12 ? '7' : '4'); }
    return;
  }
  if (cat === 'bow') {
    if (sh === 'xbow' || line === 'B') {      // 쇠뇌: 가로 개머리 + 세로 활대
      H(x - 7, x + 2, 19, '5'); H(x - 6, x + 1, 20, '6'); for (y = 13; y <= 25; y++) P(x + 3 + (y < 15 || y > 23 ? -1 : 0), y, y < 19 ? '1' : '2');
      for (y = 14; y <= 18; y++) P(x + 2 - Math.round((y - 14) * 0.6), y, '9'); for (y = 20; y <= 24; y++) P(x - 1 + Math.round((y - 20) * 0.6), y, '9'); H(x + 3, x + 5, 18, '1');
      if (sh === 'xbow') { P(x + 4, 13, '4'); P(x + 4, 25, '4'); P(x - 7, 18, '4'); }
      return;
    }
    for (y = 2; y <= 24; y++) { var bx = x + 1 + Math.round(3.4 * Math.sin(Math.PI * (y - 2) / 22)); P(bx, y, sh === 'sting' ? (y < 13 ? '1' : '2') : '5'); if (y > 9 && y < 17) P(bx + 1, y, '6'); }
    V(x, 3, 23, '9'); P(x + 1, 2, '4'); P(x + 1, 24, '4');
    if (t >= 7 || sh) { P(x + 4, 12, '4'); P(x + 4, 13, '7'); P(x + 4, 14, '4'); }
    if (sh === 'sting') { P(x + 2, 1, '1'); P(x + 3, 0, '1'); P(x + 4, 1, '7'); }
    if (sh === 'feather') { P(x + 2, 1, '1'); P(x + 3, 2, '2'); P(x + 2, 25, '1'); P(x + 3, 24, '2'); P(x + 3, 1, '1'); }
    return;
  }
  if (cat === 'wand') {
    if (sh === 'censer') { V(x, 10, 23, '5'); V(x + 1, 6, 10, '4'); H(x - 1, x + 3, 6, '2'); H(x - 1, x + 3, 7, '3'); H(x, x + 2, 8, '3'); P(x + 1, 3, '7'); P(x + 2, 4, '7'); P(x, 2, '8'); return; }
    if (sh === 'horn') { V(x, 9, 23, '5'); for (y = 2; y <= 8; y++) { P(x - 1 + Math.round((8 - y) * 0.4), y, '1'); P(x + Math.round((8 - y) * 0.4), y, '2'); } P(x + 3, 2, '3'); P(x + 3, 1, '3'); return; }
    if (sh === 'scepter' || line === 'B') {      // 홀·성구 지팡이: 금빛 자루, 머리에 별/십자
      V(x, 7, 23, sh === 'scepter' ? '4' : '4'); V(x, 1, 6, '1'); H(x - 2, x + 2, 3, '1'); P(x, 3, '7');
      if (sh === 'scepter') { P(x - 2, 1, '4'); P(x + 2, 1, '4'); P(x, 0, '4'); H(x - 2, x + 2, 2, '2'); }
      if (cls === 'mon') { P(x - 1, 1, '1'); P(x + 1, 1, '1'); P(x - 1, 5, '1'); P(x + 1, 5, '1'); }      // 수도승: 고리 지팡이
      return;
    }
    V(x, 9, 23, '5'); P(x, 2, '1'); for (y = 3; y <= 8; y++) { var mw = y < 4 || y > 7 ? 1 : 2; for (i = -mw; i <= mw; i++) P(x + i, y, i < 0 ? '1' : i > 0 ? '3' : '2'); } P(x - 3, 5, '2'); P(x + 3, 5, '3'); P(x - 3, 6, '2'); P(x + 3, 6, '3');
    if (t >= 7) P(x, 5, '7');
    return;
  }
  if (cat === 'staff') {
    var wood = '5';
    if (sh === 'twisty') { for (y = 5; y <= 31; y++) P(x + ((y >> 1) & 1), y, y & 2 ? '5' : '7'); H(x - 1, x + 1, 2, '8'); V(x, 0, 4, '8'); P(x, 2, '7'); return; }
    if (sh === 'armil') { V(x, 6, 31, wood); for (i = 0; i < 12; i++) { var a = i / 12 * 6.283; P(x + Math.round(Math.cos(a) * 3), 3 + Math.round(Math.sin(a) * 3), '4'); } P(x, 3, '7'); H(x - 4, x + 4, 3, '1'); return; }
    if (sh === 'ember') { V(x, 6, 31, '6'); H(x - 1, x + 1, 5, '4'); P(x, 4, '2'); P(x - 1, 3, '2'); P(x + 1, 3, '2'); P(x, 3, '1'); P(x, 2, '1'); P(x - 1, 1, '7'); P(x + 1, 0, '7'); P(x, 1, '8'); return; }
    if (cls === 'sha') {      // 주술사: 해골 지팡이
      V(x, 6, 31, wood); H(x - 2, x + 2, 1, 'l'); H(x - 2, x + 2, 2, 'l'); H(x - 2, x + 2, 3, 'l'); H(x - 1, x + 1, 4, 'L'); P(x - 1, 2, 'k'); P(x + 1, 2, 'k'); P(x, 5, '4');
      if (line === 'B') { P(x - 3, 0, '7'); P(x + 3, 0, '7'); }
      return;
    }
    if (line === 'B') {      // 룬 지팡이: 떠 있는 결정 + 자루의 룬
      V(x, 6, 31, wood); P(x - 2, 4, '4'); P(x + 2, 4, '4'); P(x - 1, 5, '4'); P(x + 1, 5, '4'); P(x, 0, '8'); H(x - 1, x + 1, 1, '7'); P(x - 1, 1, '8'); H(x - 1, x + 1, 2, '7'); P(x, 3, '7');
      for (y = 10; y <= 25; y += 5) P(x, y, '7');
      return;
    }
    V(x, 5, 31, wood); for (y = 0; y <= 4; y++) for (i = -2; i <= 2; i++) if (i * i + (y - 2) * (y - 2) <= 5) P(x + i, y, i + y < 2 ? '8' : '7');      // 구슬 지팡이
    H(x - 1, x + 1, 5, '4'); if (t >= 7) { P(x - 3, 2, '4'); P(x + 3, 2, '4'); }
    return;
  }
}
function wPal(g, cls, d) {
  var t = g.mat || g.tier || 1, m = MAT[Math.max(1, Math.min(10, t))], lg = g.grade >= 5 ? LEG[g.line] : null;
  var gem = (d && d.pal && d.pal.c) || DS.PAL.c, p = { 1: m[0], 2: m[1], 3: m[2], 4: ACC[Math.max(1, Math.min(10, t))], 5: t >= 8 ? '#6a4a5e' : '#a8754a', 6: t >= 8 ? '#3e2a3a' : '#6f4a2c', 7: gem, 8: '#ffffff', 9: '#efe6d0' };
  if (lg) { p[1] = lg[1]; p[2] = lg[2]; p[3] = lg[3]; p[4] = lg[4]; p[7] = lg[5]; p[8] = '#ffffff'; }
  else if (g.grade === 4) { p[7] = UQ[0]; p[8] = UQ[1]; }
  return p;
}
// 방어구 덧그림 (몸 칸: 32px 격자 16~31줄). 쓰는 글자: ! " # 판금 · $ 장식 · % & 가죽 · ' 보석 · ( ) 비단 결
function aDraw(q, N, g, body) {
  var lg = g.grade >= 5 ? LEG[g.line] : null, sh = lg ? lg[0] : null, x, y, i;
  function at(x, y) { return x < 0 || y < 0 || x >= N || y >= N ? '.' : q[y * N + x]; }
  function P(x, y, c) { if (x >= 0 && y >= 0 && x < N && y < N && q[y * N + x] !== '.') q[y * N + x] = c; }
  function cloth(c) { return c === 'a' || c === 'A'; }
  var rowL = {}, rowR = {};
  for (y = 16; y < 30; y++) { rowL[y] = -1; rowR[y] = -1; for (x = 0; x < N; x++) if (cloth(at(x, y))) { if (rowL[y] < 0) rowL[y] = x; rowR[y] = x; } }
  var cx = 15, cy = 22;
  if (g.cat === 'heavy') {
    var PD = ['.kkkk.', 'k!!!!k', 'k\"\"\"\"k', 'k####k', '.kkkk.'], hi = (g.mat || g.tier) >= 7;      // 견갑: 어깨 밖으로 둥글게 솟은 판금 (7단↑ 장식 테)
    [rowL[17], rowR[17]].forEach(function (ex, side) { if (ex < 0) return; var x0 = side ? ex - 3 : ex - 2, y0 = 15;
      PD.forEach(function (row, yy) { for (var xx = 0; xx < 6; xx++) { var c = row[xx], X = x0 + xx, Y = y0 + yy; if (c === '.' || X < 0 || X >= N) continue; var u = q[Y * N + X];
        if (c === 'k') { if (u === '.' || u === 'k') q[Y * N + X] = 'k'; } else if (u !== 's' && u !== 'S') q[Y * N + X] = hi && yy === 1 ? '$' : c; } }); });
    if (g.line === 'B' && sh !== 'stone') { for (y = 19; y <= 25; y++) for (x = rowL[y]; x >= 0 && x <= rowR[y]; x++) if (cloth(at(x, y)) && ((x + y) & 1)) P(x, y, (y & 1) ? '"' : '#'); }      // 사슬: 촘촘한 쇠고리 결
    else { for (x = rowL[22]; x >= 0 && x <= rowR[22]; x++) if (cloth(at(x, 22))) P(x, 22, '#'); for (y = 18; y <= 21; y++) if (cloth(at(cx, y))) P(cx, y, '!'); }      // 판금: 가슴 판 이음매와 등줄
  } else if (g.cat === 'light') {
    for (i = 0; i < 9; i++) { x = (rowL[18] >= 0 ? rowL[18] + 2 : 9) + i; y = 18 + i; if (cloth(at(x, y)) || at(x, y) === 'b' || at(x, y) === 'B') P(x, y, '%'); }      // 어깨에서 허리로 가죽 끈
    for (x = rowL[24]; x >= 0 && x <= rowR[24]; x++) if (cloth(at(x, 24))) P(x, 24, '&');
    if (g.line === 'B') { [[rowL[17] - 1, -1], [rowR[17] + 1, 1]].forEach(function (s) { if (s[0] < 1) return; for (var k = 0; k < 3; k++) { var X = s[0] + s[1] * k, Y = 17 - k; if (X >= 0 && X < N && q[Y * N + X] === '.') q[Y * N + X] = '!'; } }); }      // 깃 가드: 어깨의 작은 깃
  } else if (g.cat === 'robe') {
    var bot = -1; for (y = 29; y >= 20; y--) if (rowL[y] >= 0) { bot = y; break; }
    if (bot > 0) for (x = rowL[bot]; x <= rowR[bot]; x++) if (cloth(at(x, bot))) P(x, bot, '$');      // 단 장식
    if (g.line === 'B') { for (y = 18; y < bot; y++) for (x = rowL[y]; x >= 0 && x <= rowR[y]; x++) if (cloth(at(x, y)) && (x - y + 40) % 5 === 0) P(x, y, '('); if (bot > 1) for (x = rowL[bot - 1]; x <= rowR[bot - 1]; x++) if (cloth(at(x, bot - 1)) && (x & 1)) P(x, bot - 1, '$'); }      // 비단: 사선 결 + 두 줄 단
  }
  // 전설 방어구의 고유 무늬
  if (sh === 'fur' || sh === 'mane') { for (x = (rowL[16] >= 0 ? rowL[16] : 8) - 1; x <= (rowR[16] >= 0 ? rowR[16] : 23) + 1; x++) { P(x, 16, ((x & 1) ? '!' : '"')); if (x & 1) P(x, 17, '"'); } }
  if (sh === 'bar') { for (x = rowL[20]; x >= 0 && x <= rowR[20]; x++) { P(x, 20, '!'); P(x, 21, '#'); } }
  if (sh === 'crest') { for (y = 19; y <= 24; y++) for (x = cx - 2; x <= cx + 2; x++) if (!(y === 24 && (x === cx - 2 || x === cx + 2))) P(x, y, y === 19 ? '$' : (x === cx || y === 21) ? '$' : "'"); }
  if (sh === 'bone' || sh === 'scale') { for (y = 18; y <= 26; y++) for (x = rowL[y]; x >= 0 && x <= rowR[y]; x++) if (cloth(at(x, y)) && ((x + (y >> 1) * 2) % 4 === 0)) P(x, y, (y & 1) ? '!' : '"'); }
  if (sh === 'hot') { for (y = 19; y <= 25; y += 3) for (x = rowL[y]; x >= 0 && x <= rowR[y]; x++) if ((x + y) % 3) P(x, y, "'"); }
  if (sh === 'stone') { for (y = 18; y <= 26; y++) for (x = rowL[y]; x >= 0 && x <= rowR[y]; x++) if (cloth(at(x, y))) P(x, y, ((x * 7 + y * 3) % 9 === 0) ? '#' : (y % 4 === 0 ? '#' : '"')); }
  if (sh === 'wings') { for (y = 14; y <= 24; y++) { var wx = Math.round((y - 14) * 0.5); [3 + wx, 28 - wx].forEach(function (X) { if (q[y * N + X] === '.') q[y * N + X] = (y & 1) ? '(' : ')'; }); } }
  if (sh === 'water' || sh === 'frost' || sh === 'dusk' || sh === 'shroud') { for (y = 18; y <= 28; y++) for (x = rowL[y]; x >= 0 && x <= rowR[y]; x++) if (cloth(at(x, y)) && ((x + y * 2) % 6 === 0)) P(x, y, '('); }
  // 유니크·전설: 가슴의 보석 한 점
  if (g.grade >= 4 && sh !== 'crest') { P(cx, 19, "'"); P(cx + 1, 19, "'"); }
}
function aPal(g, d) {
  var t = g.mat || g.tier || 1, m = MAT[Math.max(1, Math.min(10, t))], lg = g.grade >= 5 ? LEG[g.line] : null;
  var p = { '!': m[0], '"': m[1], '#': m[2], '$': ACC[Math.max(1, Math.min(10, t))], '%': '#8a5a36', '&': '#5e3a22', "'": g.grade === 4 ? UQ[0] : '#62b0ee', '(': '#ffffff', ')': '#cfd6e6' };
  if (g.cat === 'light' && g.line === 'B') { p['!'] = '#ffffff'; }

  if (g.cat === 'robe' && d && d.pal && d.pal.a && DS.sprTools) { var tt = DS.sprTools.tone(DS.sprTools.rgb(d.pal.a), 0.4); p['('] = '#' + tt.map(function (v) { return ('0' + Math.round(v).toString(16)).slice(-2); }).join(''); }
  if (lg) { p['!'] = lg[1]; p['"'] = lg[2]; p['#'] = lg[3]; p['$'] = lg[4]; p["'"] = lg[5]; p['('] = lg[1]; p[')'] = lg[2]; }
  return p;
}
// 나이: 32px 격자에서 몸을 바꾼다
function agePaint(q, N, age, sx, body) {
  var x, y, Q;
  function at(x, y) { return x < 0 || y < 0 || x >= N || y >= N ? '.' : q[y * N + x]; }
  function cut(y0, n) {      // y0 줄부터 n 줄을 빼고 위쪽을 아래로 내린다 (발은 땅에 그대로)
    Q = q.slice(); for (y = N - 1; y >= 0; y--) for (x = 0; x < N; x++) { var sy = y >= y0 + n ? y : y - n; q[y * N + x] = sy >= 0 && (y >= y0 + n || sy < y0) ? Q[sy * N + x] : '.'; }
  }
  if (age === 'child') cut(21, 5);
  else if (age === 'teen') cut(20, 2);
  if (age === 'elder') {
    // 흰머리: 얼굴 옆의 피부 끝 한 칸·눈썹을 은빛으로, 남자는 턱수염
    for (y = 8; y <= 15; y++) {
      var l = -1, r = -1; for (x = 0; x < N; x++) if (at(x, y) === 's' || at(x, y) === 'S') { if (l < 0) l = x; r = x; }
      if (l >= 0 && r - l > 4 && y >= 9 && y <= 13) { q[y * N + l] = '^'; q[y * N + r] = '^'; }
    }
    for (y = 9; y <= 14; y++) for (x = 1; x < N - 1; x++) if (at(x, y) === 'S' && (at(x, y + 1) === 'k' || at(x, y + 1) === 's')) q[y * N + x] = '^';      // 눈썹
    if (sx !== 'f') for (x = 0; x < N; x++) { if (at(x, 15) === 's' || at(x, 15) === 'S') q[15 * N + x] = (x & 1) ? '^' : '~'; if (at(x, 14) === 's' && (at(x - 1, 14) === 'k' || at(x + 1, 14) === 'k') && false) q[14 * N + x] = '^'; }
    // 굽은 자세: 머리와 어깨(0~17줄)를 한 칸 앞·한 칸 아래로
    Q = q.slice(); for (y = 0; y <= 18; y++) for (x = 0; x < N; x++) q[y * N + x] = y >= 16 ? Q[y * N + x] : '.';
    for (y = 0; y <= 17; y++) for (x = 0; x < N - 1; x++) { var c = Q[y * N + x]; if (c !== '.') q[(y + 1) * N + x + 1] = c; }
  }
  if (age === 'prime' && sx !== 'f') for (x = 0; x < N; x++) if (at(x, 15) === 's' && ((x + 1) & 1)) q[15 * N + x] = 'S';      // 장년: 턱 그늘(수염 자국)
}
function fadePaint(q, N) {      // 돌아온 이: 가슴에 빛바랜 빛깔 한 점
  var best = -1; for (var y = 17; y <= 22 && best < 0; y++) for (var x = 12; x <= 18; x++) { var c = q[y * N + x]; if (c !== '.' && c !== 'k' && c !== 's' && c !== 'S') { best = y * N + x; break; } }
  if (best >= 0) { q[best] = '`'; if (q[best + 1] !== '.' && q[best + 1] !== 'k') q[best + 1] = '`'; if (q[best + N] !== '.' && q[best + N] !== 'k') q[best + N] = '|'; }
}
var WCH = { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1, 9: 1 };
DS.dressPrep = function (name, s, d) {
  var o = typeof s === 'string' ? DS.dressParse(s) : s, look = DS.LOOKP[name], cls = name.split('_')[0];
  var W = gearOf(o.w), A = gearOf(o.a), out = { pal: {}, flat: {} }, age = o.g || '';
  if (W && (W.cat === 'fist' || cls === 'cle')) W = null;      // 2.2.6 무투가: 권갑 · 옛 성구는 손에 감긴 꼴 그대로 (막대 무기를 그리지 않는다)
  var human = !!look || /_\d+_\d+$/.test(name) && d.size === 16;
  if (look && W && age !== 'child') out.rows = compose(look[0], look[1], look[2].filter(function (it) { return !WEAP_IT[it]; }));
  else if (look && age === 'child') out.rows = compose(look[0], look[1], look[2].filter(function (it) { return !WEAP_IT[it] && it !== 'shield'; }));
  if (out.rows) { var ext = {}; }
  out.paint = function (q, N) {
    if (look && A && age !== 'child') aDraw(q, N, A, look[1]);
    if (human && age) agePaint(q, N, age, o.x, look && look[1]);
    if (human && o.f) fadePaint(q, N);
    if (look && W && age !== 'child') {
      var Ly = new Array(N * N), i, x, y, lg = W.grade >= 5 ? LEG[W.line] : null;
      for (i = 0; i < N * N; i++) Ly[i] = '.';
      var dy = age === 'teen' ? 2 : age === 'elder' ? 1 : 0;
      wDraw(Ly, N, W.cat, W.line, W.mat || W.tier, cls, lg);
      if (dy) { for (y = N - 1; y >= 0; y--) for (x = 0; x < N; x++) Ly[y * N + x] = y - dy >= 0 ? Ly[(y - dy) * N + x] : '.'; }
      if (W.grade === 4) { var gx = HX + 2, gy = HY + 1 + dy; if (Ly[gy * N + gx - 2] !== '.' || true) { Ly[gy * N + gx] = '7'; Ly[(gy + 1) * N + gx] = '7'; Ly[(gy + 2) * N + gx + 1] = '8'; } }      // 유니크: 보라 술
      // 1px 외곽선: 무기 칸 둘레의 빈 칸 (피부 위에는 두르지 않는다 — 손이 무기를 쥔다)
      for (y = 0; y < N; y++) for (x = 0; x < N; x++) {
        i = y * N + x; if (Ly[i] !== '.') continue;
        if ((x > 0 && WCH[Ly[i - 1]]) || (x < N - 1 && WCH[Ly[i + 1]]) || (y > 0 && WCH[Ly[i - N]]) || (y < N - 1 && WCH[Ly[i + N]]) || Ly[i - 1] === 'l' || Ly[i + 1] === 'l' || (y > 0 && Ly[i - N] === 'l') || (y < N - 1 && Ly[i + N] === 'l')) {
          var u = q[i]; if (u !== 's' && u !== 'S') Ly[i] = 'k';
        }
      }
      for (i = 0; i < N * N; i++) if (Ly[i] !== '.') q[i] = Ly[i];
      if (W.cat !== 'bow' || W.line === 'B') { var fy = HY - 1 + dy; [[HX - 1, fy], [HX, fy], [HX - 1, fy + 1], [HX, fy + 1]].forEach(function (p) { q[p[1] * N + p[0]] = p[1] === fy + 1 && p[0] === HX ? 'S' : 's'; }); q[fy * N + HX - 2] = 'k'; q[(fy + 1) * N + HX - 2] = 'k'; q[(fy + 2) * N + HX - 1] = 'k'; q[(fy + 2) * N + HX] = 'k'; }      // 주먹
    }
  };
  var k;
  if (W && look) { var wp = wPal(W, cls, d); for (k in wp) out.pal[k] = wp[k]; out.wch = WCH; out.flat[7] = 1; out.flat[8] = 1; out.flat[9] = 1; }
  if (A && look) { var ap = aPal(A, d); for (k in ap) out.pal[k] = ap[k]; out.flat["'"] = 1; }
  out.pal['^'] = '#eeeae2'; out.pal['~'] = '#c4beb4'; out.pal['`'] = '#a9bcc4'; out.pal['|'] = '#dfe8ea'; out.flat['`'] = 1; out.flat['|'] = 1;
  if (age === 'elder' && look) { out.pal.h = '#e8e4dc'; out.pal.H = '#b8b2a8'; }
  return out;
};
})();









var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.ART) DS.ART = 'new';
var AX = 6; DS.ART_X = AX;
var stat = { n: 0, px: 0, ms: 0 };
DS.artStat = function () { return { canvases: stat.n, bytes: stat.px * 4, ms: Math.round(stat.ms) }; };
DS.setArt = function (m) { DS.ART = m; DS.TOON = m !== 'pixel'; if (DS.spriteFlush) DS.spriteFlush(); };


var cC = {};
function rgb(h) {
  if (typeof h !== 'string') return h;
  var c = cC[h]; if (c) return c;
  var s = h.charAt(0) === '#' ? h.slice(1) : h; if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
  var v = parseInt(s, 16); return (cC[h] = [(v >> 16) & 255, (v >> 8) & 255, v & 255]);
}
function mix(a, b, f) { return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }
function css(c, a) { var r = Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]); return a == null || a >= 1 ? 'rgb(' + r + ')' : 'rgba(' + r + ',' + a + ')'; }
function lum(c) { return c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11; }
var muteC = {};
function mute(h) {      // 진중한 톤: 채도 25% 덜고 살짝 따뜻하게, 아주 밝은 색은 양피지 쪽으로
  var key = typeof h === 'string' ? h : h.join(','); if (muteC[key]) return muteC[key];
  var c = rgb(h), l = lum(c), m;
  if (DS.LUX) {      // 4.1.0 고급: 채도는 조금만 덜고(예전 25% → 10%) 밝고 어두움을 또렷이. 밝은 색은 아이보리, 어두운 색은 검정 쪽으로
    m = mix(c, [l, l, l], 0.1);
    m = [(m[0] - 124) * 1.05 + 124, (m[1] - 124) * 1.05 + 124, (m[2] - 124) * 1.05 + 124];
    if (l > 205) m = mix(m, [244, 239, 228], 0.32);
    if (l < 40) m = mix(m, [14, 14, 18], 0.4);
    return (muteC[key] = [Math.max(0, Math.min(255, m[0])), Math.max(0, Math.min(255, m[1])), Math.max(0, Math.min(255, m[2]))]);
  }
  m = mix(c, [l, l, l], 0.25);
  m = mix(m, [m[0] + 8, m[1] + 3, m[2] - 8], 0.6);
  if (l > 205) m = mix(m, [232, 222, 198], 0.3);
  if (l < 40) m = mix(m, [42, 34, 46], 0.3);
  return (muteC[key] = [Math.max(0, Math.min(255, m[0])), Math.max(0, Math.min(255, m[1])), Math.max(0, Math.min(255, m[2]))]);
}
function shT(c) { return [c[0] * 0.34 + 14, c[1] * 0.32 + 12, c[2] * 0.44 + 32]; }      // 그늘은 먹빛 남보라 쪽으로
function sh1(c) { return mix(c, shT(c), 0.42); }
function sh2(c) { return mix(c, shT(c), 0.74); }
function lt(c, f) { return mix(c, [255, 244, 220], f == null ? 0.3 : f); }
function ink(c) { return DS.LUX ? mix(c, [12, 12, 16], 0.86) : mix(c, [24, 17, 28], 0.74); }      // 색 있는 어두운 선 (고급: 검정에 가깝게)
var INK = [30, 22, 32], INKP = [12, 12, 16];
DS.artLuxFlush = function () { muteC = {}; };


function E(g, x, y, rx, ry, r) { g.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), r || 0, 0, 6.2832); }
function RR(g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); }
function blob(g, p) {      // 점들을 지나는 매끈한 닫힌 곡선 (중점 사이를 2차 곡선으로)
  var n = p.length / 2, i, x0, y0, x1, y1;
  g.moveTo((p[0] + p[2]) / 2, (p[1] + p[3]) / 2);
  for (i = 1; i <= n; i++) { x0 = p[(i % n) * 2]; y0 = p[(i % n) * 2 + 1]; x1 = p[((i + 1) % n) * 2]; y1 = p[((i + 1) % n) * 2 + 1]; g.quadraticCurveTo(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2); }
  g.closePath();
}
function poly(g, p) { g.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); }


var LX = 0.5, LY = 0.86;
function part(g, f, col, o) {
  o = o || {}; var c = typeof col === 'string' ? mute(col) : col, sd = o.sd == null ? 2.4 : o.sd, hl = o.hl == null ? 0.9 : o.hl;
  g.save(); g.beginPath(); f(g); g.fillStyle = css(c); g.fill();
  if (!o.flat) {
    g.clip();
    g.beginPath(); f(g); g.save(); g.translate(-sd * LX, -sd * LY); f(g); g.restore(); g.fillStyle = css(sh1(c)); g.fill('evenodd');
    g.beginPath(); f(g); g.save(); g.translate(-sd * 0.42 * LX, -sd * 0.42 * LY); f(g); g.restore(); g.fillStyle = css(sh2(c)); g.fill('evenodd');
    if (hl > 0) { g.beginPath(); f(g); g.save(); g.translate(hl * LX, hl * LY); f(g); g.restore(); g.fillStyle = css(lt(c, o.gl ? 0.55 : 0.3), 0.9); g.fill('evenodd'); }
    if (o.gl) { g.fillStyle = css(lt(c, 0.7), 0.75); g.beginPath(); o.gl(g); g.fill(); }
  }
  g.restore();
  if (o.ln !== 0) { g.beginPath(); f(g); g.lineWidth = o.ln || 1.05; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = css(o.lc || ink(c)); g.stroke(); }
}
function line(g, pts, col, w, a) { g.beginPath(); g.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.lineWidth = w || 0.8; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = typeof col === 'string' ? col : css(col, a); g.stroke(); }
function curve(g, x0, y0, cx, cy, x1, y1, col, w, a) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.lineWidth = w || 0.8; g.lineCap = 'round'; g.strokeStyle = typeof col === 'string' ? col : css(col, a); g.stroke(); }
function dot(g, x, y, r, col, a) { g.beginPath(); E(g, x, y, r, r); g.fillStyle = typeof col === 'string' ? col : css(col, a); g.fill(); }


function mk(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h || w; return c; }
function finish(L, lw, o) {
  o = o || {}; var W = L.width, out = mk(W), g = out.getContext('2d'), r = o.r || (o.olw || 1.45) * W / lw / 4, pop = !!DS.LUX;
  if (pop) r *= 1.08;      // 4.1.0 고급: 바깥 윤곽은 또렷한 검정 한 줄 (옷의 검은 선 두름처럼)
  var T = mk(W), tg = T.getContext('2d'); tg.drawImage(L, 0, 0); tg.globalCompositeOperation = 'source-atop'; tg.fillStyle = pop ? 'rgb(' + INKP.join(',') + ')' : 'rgba(' + INK.join(',') + ',0.86)'; tg.fillRect(0, 0, W, W);
  for (var i = 0; i < 12; i++) { var a = i / 12 * 6.2832; g.drawImage(T, Math.cos(a) * r, Math.sin(a) * r); }
  g.drawImage(L, 0, 0);
  var rim = o.rim && RIMC[o.rim];
  if (rim) {      // 테 빛 (4~7단 은빛 · 8단↑ 금빛 · e 붉은 땅의 적): 왼쪽 위 가장자리에 빛 띠
    var R = mk(W), rg = R.getContext('2d'); rg.drawImage(L, 0, 0); rg.globalCompositeOperation = 'source-in'; rg.fillStyle = rim[0]; rg.fillRect(0, 0, W, W);
    rg.globalCompositeOperation = 'destination-out'; rg.drawImage(L, r * 0.8, r * 1.1);
    g.globalAlpha = rim[1]; g.drawImage(R, 0, 0); g.globalAlpha = 1;
  }
  return tag(out, lw);
}
var RIMC = { s: ['#d6e2f2', 0.75], g: ['#f0cf78', 0.85], e: ['#f4e2d6', 0.55], d: ['#dfe9f8', 0.5] };      // 2.15.0: d = 어두운 땅(망각의 늪 · 잿빛 변경 …)의 적 — 달빛 같은 찬 테
function tag(cv, lw) { cv.lw = lw; cv.toon = 1; cv.art = 1; stat.n++; stat.px += cv.width * cv.height; return cv; }
function layer(lw, scale, pad) {
  var x = scale || AX, c = mk(lw * x + 2 * (pad || 0)), g = c.getContext('2d');
  if (pad) g.translate(pad,pad);
  g.scale(x / 4, x / 4);
  return c;
}
DS.artTools = { mk: mk, tag: tag, stat: stat, part: part, mute: mute, blob: blob, E: E, RR: RR, poly: poly, line: line, curve: curve, dot: dot, finish: finish, layer: layer, mix: mix, rgb: rgb, css: css, sh1: sh1, sh2: sh2, lt: lt, ink: ink };


var MAT = [null, ['#d9a56c', '#a8703e', '#6e4628'], ['#b4bac6', '#7f8798', '#525a6c'], ['#d6dce6', '#9ea8ba', '#646d84'], ['#eceff4', '#bcc4d2', '#848ca2'],
  ['#cfeef2', '#86c4cf', '#4d8a9c'], ['#f0dea0', '#d4ac52', '#9c7630'], ['#f0b08e', '#b9533e', '#73302c'], ['#f4f4f6', '#d4dae8', '#9aa4c8'], ['#d0e6f4', '#6fa6dc', '#3e68b0'], ['#f6ece0', '#f0b2a0', '#b46a86']];
var ACC = [null, '#b08a3e', '#b08a3e', '#b08a3e', '#cfd6e0', '#cfd6e0', '#d8b450', '#d8b450', '#d8b450', '#d8b450', '#ecd8a0'];
var WOOD = '#7a5434', LEATH = '#5e4232', BOOT = '#4a3428';
function gearOf(id) { try { return id && DS.gear ? DS.gear(id) : null; } catch (e) { return null; } }
var LEGW = {};      // 전설 무기 빛깔은 sprites2 의 표를 그대로 읽지 못하므로(지역 변수) 같은 값을 둔다
[['grok', 'club', '#f4ead8', '#c8a878', '#8a6a44', '#8a5a36', '#ffffff'], ['mire', 'flail', '#9ab8a8', '#5e7f72', '#34504a', '#7a8a6a', '#b6ff5a'], ['kardan', 'great', '#ffe08a', '#ff7a2a', '#a8301e', '#3a2a2a', '#ffd24a'],
 ['ignar', 'fang', '#fff4dc', '#e8c89a', '#8a5a3a', '#d9442b', '#ff9a3c'], ['heron', 'tassel', '#e2e9f2', '#a7b2c6', '#6b7590', '#c0303a', '#e0525e'], ['twin', 'twin', '#f0ffd8', '#b6d27a', '#5a7a3a', '#3a5a2a', '#b6ff5a'],
 ['volko', 'harpoon', '#d8e8f0', '#8fb0c0', '#4a6a80', '#2f86a6', '#f6cf57'], ['keeper', 'pick', '#d8d0c0', '#9a8e78', '#5e5444', '#7a5a36', '#7fe3ff'], ['dawn', 'banner', '#fff6ea', '#ffb7a6', '#c06a8a', '#f6cf57', '#ff9a7a'],
 ['shara', 'sting', '#ffd0a0', '#c8642a', '#7a2a1a', '#f6cf57', '#ff4d6d'], ['hagen', 'xbow', '#c8ccd6', '#6a7084', '#3a3e50', '#5e3a22', '#e0525e'], ['harpy', 'feather', '#ffffff', '#cfe6f6', '#8aa8c8', '#8a5a36', '#9fe8ec'],
 ['tormak', 'horn', '#f4ead8', '#c8b080', '#7a6040', '#6f4a2c', '#ff4d6d'], ['king', 'scepter', '#f8e8b0', '#d8b060', '#8a6a2a', '#9a8a60', '#7fe3ff'], ['morga', 'censer', '#c8d0a0', '#8a9a5a', '#4a5a2a', '#5a4a3a', '#b6ff5a'],
 ['pippin', 'twisty', '#ffe0f4', '#ff9de1', '#c0447e', '#7fcf6a', '#fff0a0'], ['orbel', 'armil', '#f0f4ff', '#a8b8e8', '#5a6aa8', '#c9a227', '#9fe8ec'], ['apostle', 'ember', '#ffe8b0', '#ff9a3c', '#a8301e', '#3a3350', '#ffd24a'],
 ['bargan', 'hot', '#ffb070', '#d9542a', '#7a2a1a', '#ffd24a', '#ffd24a'], ['warden', 'stone', '#c8c4b8', '#8e8a7e', '#5a564c', '#7a9a6a', '#b6ff5a'], ['gate', 'bar', '#9aa0b0', '#5e6474', '#353a48', '#c9a227', '#c9a227'],
 ['roen', 'crest', '#e2e9f2', '#a7b2c6', '#6b7590', '#3572b8', '#f6cf57'], ['wyrm', 'bone', '#f0e8d4', '#c0b49a', '#7e7460', '#5a5072', '#b6ff5a'], ['shewolf', 'fur', '#d0ccc4', '#9a948a', '#5e5a54', '#5e3a22', '#ffffff'],
 ['tomb', 'mane', '#e8d0a0', '#b8955e', '#7a5e34', '#5e8a5a', '#9fe8ec'], ['basil', 'scale', '#a8e070', '#5a9a3a', '#2f5a24', '#c9a227', '#ffd24a'], ['swarm', 'wings', '#c8f0d8', '#7ab89a', '#3a6a5a', '#5a4a3a', '#7fe3ff'],
 ['nuri', 'water', '#d8f6ff', '#7fd0ee', '#3a8ab8', '#ffffff', '#ffffff'], ['belmar', 'dusk', '#b8a0e0', '#6a4a9a', '#3a2a5a', '#ff4d6d', '#ff4d6d'], ['ilva', 'frost', '#f0fbff', '#a8dcf0', '#5a9ac0', '#ffffff', '#c9f1ff'],
 ['glacia', 'frost', '#e8f8ff', '#8fc8e8', '#4a7ab0', '#c9f1ff', '#ffffff'], ['ghost', 'shroud', '#e8e8f0', '#b0b0c4', '#6a6a84', '#9fb8c8', '#ffffff']].forEach(function (r) { LEGW[r[0]] = { sh: r[1], m: [r[2], r[3], r[4]], acc: r[5], gem: r[6] }; });

function wDesc(id) {
  var W = gearOf(id); if (!W) return null;
  var lg = W.grade >= 5 ? LEGW[W.line] : null, t = Math.max(1, Math.min(10, W.mat || W.tier || 1));      // 2.1.0: 날 빛깔은 강화 단계(g.mat)
  return { cat: W.cat, line: W.line, t: t, grade: W.grade || 0, sh: lg ? lg.sh : null, m: lg ? lg.m : MAT[t], acc: lg ? lg.acc : ACC[t], gem: lg ? lg.gem : (W.grade === 4 ? '#b181e6' : '#62b0ee') };
}
DS.artWDesc = wDesc; DS.artLEG = LEGW;

DS.artMAT = MAT; DS.artACC = ACC;
DS.ARTP = { WOOD: WOOD, LEATH: LEATH, BOOT: BOOT, gearOf: gearOf, stat: stat, tagC: tag, mk: mk, sh1: sh1, sh2: sh2 };
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var T = DS.artTools, part = T.part, mute = T.mute, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, rgb = T.rgb, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink;
var MAT = DS.artMAT, ACC = DS.artACC, WOOD = '#7a5434', LEATH = '#5e4232', BOOT = '#4a3428';
var DEF = { s: '#f0c8a0', S: '#c99068', a: '#62b0ee', A: '#3572b8', b: '#d8b450', B: '#9c7a3a', h: '#7a5034', H: '#523422', q: '#a8404c', Q: '#6e2834', r: '#b8404c', R: '#7e2834',
  m: '#b4bccb', M: '#7f8798', u: '#5f86b8', U: '#3a5a8a', w: '#e8eef4', l: '#e2dccc', L: '#aea48c', c: '#9fd8e0', C: '#5a9aa8', i: '#d8b450', I: '#9c7a3a', x: '#e04a5a', z: '#2b2440', O: '#4a3a4a', g: '#d8b450', G: '#a07a30', o: '#8a6040' };
function circ(x, y, r) { return function (g) { E(g, x, y, r, r); }; }
function el(x, y, rx, ry, a) { return function (g) { E(g, x, y, rx, ry, a); }; }
function cap(x0, y0, x1, y1, r) {      // 둥근 막대 (팔·다리·자루)
  return function (g) { var a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * r, ny = Math.cos(a) * r; g.moveTo(x0 + nx, y0 + ny); g.lineTo(x1 + nx, y1 + ny); g.arc(x1, y1, r, a + Math.PI / 2, a - Math.PI / 2, true); g.lineTo(x0 - nx, y0 - ny); g.arc(x0, y0, r, a - Math.PI / 2, a + Math.PI / 2, true); g.closePath(); };
}
function pth(fn) { return fn; }
DS.artHumanTools = { circ: circ, el: el, cap: cap, DEF: DEF };



function wSword(g, d) {
  var m = d.m, big = d.kind === 'gsword', thin = d.kind === 'rapier', L = big ? 25 : thin ? 23 : 20, w = big ? 3.2 : thin ? 1.0 : 2.0;
  if (d.sh === 'club') { part(g, cap(0, 3, 0, -6, 1.3), WOOD, { sd: 0.8 }); part(g, function (g) { blob(g, [-1.6, -6, -3.6, -14, -3, -21, 0, -24, 3, -21, 3.8, -14, 1.8, -6]); }, m[1], { sd: 1.6 }); dot(g, -1.2, -16, 0.7, css(mute(m[0]))); dot(g, 1.4, -11, 0.6, css(mute(m[0]))); return; }
  if (d.sh === 'flail') { part(g, cap(0, 3, 0, -9, 1.2), WOOD, { sd: 0.8 }); line(g, [0, -9, 1.5, -12, 0.5, -15, 2, -17], css(mute('#8a8a94')), 0.9); part(g, circ(2.5, -20.5, 4), m[1], { sd: 1.6 }); for (var k = 0; k < 6; k++) { var a = k / 6 * 6.28; part(g, circ(2.5 + Math.cos(a) * 4.6, -20.5 + Math.sin(a) * 4.6, 0.9), m[2], { sd: 0, hl: 0, ln: 0.6 }); } return; }
  if (d.sh === 'fang') { part(g, cap(0, 4, 0, 0, 1.2), LEATH, { sd: 0.6 }); part(g, function (g) { g.moveTo(-2, -1); g.quadraticCurveTo(-3.5, -12, 2.5, -22); g.quadraticCurveTo(1, -12, 2.4, -1); g.closePath(); }, m[1], { sd: 1.2, gl: function (g) { E(g, -1.2, -9, 0.5, 4, 0.2); } }); part(g, function (g) { RR(g, -3.5, -1.6, 7, 2.2, 1); }, d.acc, { sd: 0.6 }); return; }
  if (d.sh === 'great') { big = true; L = 25; w = 3.4; }
  part(g, cap(0, 4.5, 0, 0, thin ? 0.9 : 1.15), LEATH, { sd: 0.6, hl: 0.3 });
  dot(g, 0, 5.4, big ? 1.6 : 1.2, css(mute(d.acc)));
  part(g, function (g) { g.moveTo(-w, -1.5); g.lineTo(-w, -L + w * 1.6); g.lineTo(0, -L - 1); g.lineTo(w, -L + w * 1.6); g.lineTo(w, -1.5); g.closePath(); }, m[1], { sd: w * 0.9, hl: 0.5, gl: function (g) { RR(g, -w * 0.75, -L + 4, w * 0.5, L - 7, 0.3); } });
  if (!thin && (d.t >= 4 || big)) line(g, [0, -2.5, 0, -L + w * 2.2], css(sh1(mute(m[1]))), big ? 1 : 0.6);
  if (d.sh === 'great') { line(g, [-1.5, -6, 1.2, -10, -1, -14, 1.5, -18], css(mute(d.gem)), 0.9); }
  if (thin) { curve(g, -0.5, -0.5, -4.5, 1, -1, 4.5, css(mute(d.acc)), 1.1); part(g, function (g) { RR(g, -3.2, -2.2, 6.4, 1.6, 0.8); }, d.acc, { sd: 0.5 }); }
  else part(g, function (g) { RR(g, big ? -6.5 : -5, -2.6, big ? 13 : 10, big ? 2.8 : 2.2, 1.1); }, d.acc, { sd: 0.8 });
  if (d.t >= 4 || big) dot(g, 0, -1.4, 0.9, css(mute(d.gem)));
}
function wLance(g, d) {
  var m = d.m, top = -40, bot = 12;
  if (d.kind === 'trident' || d.sh === 'twin') {
    part(g, cap(0, bot, 0, top + 8, 1.05), d.sh === 'twin' ? m[2] : WOOD, { sd: 0.7, hl: 0.3 });
    part(g, function (g) { g.moveTo(-5, top + 7); g.quadraticCurveTo(-5.2, top + 11, 0, top + 11); g.quadraticCurveTo(5.2, top + 11, 5, top + 7); g.lineTo(3.6, top + 7); g.quadraticCurveTo(3.4, top + 9.4, 0, top + 9.4); g.quadraticCurveTo(-3.4, top + 9.4, -3.6, top + 7); g.closePath(); }, m[1], { sd: 0.6, hl: 0 });
    [-4.3, 0, 4.3].forEach(function (x, i) { part(g, function (g) { g.moveTo(x - 0.8, top + 8); g.lineTo(x - 0.8, top + (i === 1 ? 0 : 2.5)); g.lineTo(x, top - (i === 1 ? 3 : 0.5)); g.lineTo(x + 0.8, top + (i === 1 ? 0 : 2.5)); g.lineTo(x + 0.8, top + 8); g.closePath(); }, m[1], { sd: 0.5, hl: 0.3 }); });
    if (d.sh === 'twin') { [-4.3, 0, 4.3].forEach(function (x) { line(g, [x, bot - 1, x, bot + 4], css(mute(m[0])), 1.4); }); }
    return;
  }
  part(g, cap(0, bot, 0, top + 8, 1.05), d.sh === 'harpoon' ? '#6a7c88' : WOOD, { sd: 0.7, hl: 0.3 });
  part(g, function (g) { RR(g, -1.6, top + 7, 3.2, 2.2, 0.8); }, d.acc, { sd: 0.5 });
  if (d.sh === 'pick') { part(g, function (g) { g.moveTo(-10, top + 13); g.quadraticCurveTo(-4, top + 4, 0, top + 5); g.quadraticCurveTo(4, top + 4, 10, top + 13); g.quadraticCurveTo(4, top + 7.5, 0, top + 8.5); g.quadraticCurveTo(-4, top + 7.5, -10, top + 13); g.closePath(); }, m[1], { sd: 1 }); dot(g, 0, top + 6.6, 0.9, css(mute(d.gem))); return; }
  if (d.kind === 'halberd') {
    part(g, function (g) { g.moveTo(0.8, top + 9); g.quadraticCurveTo(10, top + 8, 10.5, top + 15); g.quadraticCurveTo(8, top + 21, 0.8, top + 18.5); g.closePath(); }, m[1], { sd: 1.2, gl: function (g) { E(g, 6, top + 11.5, 2, 0.8, 0.2); } });
    part(g, function (g) { g.moveTo(-0.8, top + 12); g.lineTo(-5, top + 14); g.lineTo(-0.8, top + 15.5); g.closePath(); }, m[2], { sd: 0.3, hl: 0 });
  }
  part(g, function (g) { g.moveTo(0, top - 4); g.quadraticCurveTo(3.4, top + 1, 2, top + 7); g.lineTo(-2, top + 7); g.quadraticCurveTo(-3.4, top + 1, 0, top - 4); g.closePath(); }, m[1], { sd: 1, gl: function (g) { E(g, -0.9, top + 1.5, 0.5, 2.6); } });
  if (d.sh === 'harpoon') { part(g, function (g) { g.moveTo(-2, top + 5); g.lineTo(-4.5, top + 9.5); g.lineTo(-1, top + 7.5); g.closePath(); g.moveTo(2, top + 5); g.lineTo(4.5, top + 9.5); g.lineTo(1, top + 7.5); g.closePath(); }, m[1], { sd: 0.3, hl: 0 }); }
  if (d.t >= 7 && !d.sh) part(g, function (g) { g.moveTo(-1.5, top + 7); g.quadraticCurveTo(-6, top + 6, -6.5, top + 3); g.quadraticCurveTo(-4, top + 9, -1.5, top + 9.5); g.closePath(); g.moveTo(1.5, top + 7); g.quadraticCurveTo(6, top + 6, 6.5, top + 3); g.quadraticCurveTo(4, top + 9, 1.5, top + 9.5); g.closePath(); }, d.acc, { sd: 0.6 });
  if (d.sh === 'tassel') { part(g, function (g) { g.moveTo(0, top + 9.5); g.quadraticCurveTo(-4, top + 13, -2.5, top + 19); g.lineTo(-0.5, top + 18); g.quadraticCurveTo(-1.5, top + 13, 0.8, top + 10); g.closePath(); }, d.acc, { sd: 0.8 }); }
  if (d.sh === 'banner') { part(g, function (g) { g.moveTo(-1, top + 10); g.lineTo(-11, top + 11); g.lineTo(-8.5, top + 14); g.lineTo(-11, top + 17); g.lineTo(-1, top + 17.5); g.closePath(); }, m[1], { sd: 1.4 }); dot(g, -5, top + 13.8, 1.2, css(mute(d.acc))); }
}
function wBow(g, d) {
  var m = d.m, xb = d.kind === 'xbow' || d.sh === 'xbow', big = d.kind === 'lbow', H = big ? 21 : 17, wood = d.grade >= 5 ? m[1] : (d.t >= 6 ? '#8a6440' : WOOD);
  if (xb) {
    part(g, function (g) { RR(g, -12, -2, 16, 3.6, 1.2); }, WOOD, { sd: 1 });
    part(g, function (g) { g.moveTo(3, -13); g.quadraticCurveTo(7.5, 0, 3, 13); g.lineTo(4.6, 13); g.quadraticCurveTo(9.4, 0, 4.6, -13); g.closePath(); }, m[1], { sd: 0.7, hl: 0.4 });
    line(g, [3.4, -12, -3, 0, 3.4, 12], 'rgba(235,228,210,.9)', 0.55); part(g, function (g) { RR(g, -6, -2.8, 12, 1.5, 0.6); }, m[0], { sd: 0.3, hl: 0 }); return;
  }
  line(g, [-0.5, -H + 1.5, -0.5, H - 1.5], 'rgba(235,228,210,.95)', 0.55);
  part(g, function (g) { g.moveTo(-0.6, -H); g.bezierCurveTo(9.5, -H * 0.55, 9.5, H * 0.55, -0.6, H); g.lineTo(0.9, H - 0.3); g.bezierCurveTo(7, H * 0.5, 7, -H * 0.5, 0.9, -H + 0.3); g.closePath(); }, wood, { sd: 1.0, hl: 0.4 });
  part(g, function (g) { RR(g, 4.3, -3, 2.6, 6, 1); }, LEATH, { sd: 0.6, hl: 0 });
  if (d.t >= 7 || d.sh) { dot(g, 6.4, -H * 0.42, 0.9, css(mute(d.gem))); dot(g, 6.4, H * 0.42, 0.9, css(mute(d.gem))); }
  if (d.sh === 'sting') part(g, function (g) { g.moveTo(-0.6, -H); g.quadraticCurveTo(-2, -H - 5, 3.5, -H - 6); g.quadraticCurveTo(0, -H - 3, 1, -H + 1); g.closePath(); }, m[1], { sd: 0.6 });
  if (d.sh === 'feather') { [-1, 1].forEach(function (s) { part(g, function (g) { E(g, 1, s * (H + 1.5), 1.6, 3.2, s * 0.4); }, m[0], { sd: 0.6 }); }); }
}
function wWand(g, d) {
  var m = d.m, k = d.kind;
  if (d.sh === 'censer') { part(g, cap(0, 6, 0, -12, 1), m[2], { sd: 0.5 }); line(g, [0, -12, 3, -14, 4, -9], css(mute('#9a9080')), 0.6); part(g, el(4, -6.5, 3, 2.6), m[1], { sd: 1 }); dot(g, 4, -11.5, 1.2, css(mute(d.gem), 0.5)); dot(g, 5.5, -14.5, 1.6, css(mute(d.gem), 0.35)); return; }
  if (d.sh === 'horn') { part(g, cap(0, 6, 0, -9, 1.1), WOOD, { sd: 0.6 }); part(g, function (g) { g.moveTo(-2, -8); g.quadraticCurveTo(-3, -18, 5, -22); g.quadraticCurveTo(1.5, -16, 2, -8); g.closePath(); }, m[1], { sd: 1 }); return; }
  if (k === 'mace') {
    part(g, cap(0, 6, 0, -9, 1.05), WOOD, { sd: 0.6, hl: 0.3 });
    for (var i = 0; i < 4; i++) { var a = i / 4 * 6.28 + 0.4; part(g, el(Math.cos(a) * 2.8, -12.5 + Math.sin(a) * 1.0, 1.3, 3.3), m[2], { sd: 0.4, hl: 0, ln: 0.7 }); }
    part(g, circ(0, -12.5, 3.2), m[1], { sd: 1.2, gl: function (g) { E(g, -1, -13.6, 0.9, 0.7); } }); dot(g, 0, -16.6, 0.9, css(mute(d.acc))); return;
  }
  if (k === 'wand') { part(g, cap(0, 4, 0, -11, 0.9), d.t >= 4 ? d.acc : WOOD, { sd: 0.5 }); part(g, function (g) { var R = 3.4, r = 1.4; g.moveTo(0, -11 - R * 1.3); for (var j = 1; j < 10; j++) { var q = j / 10 * 6.2832, rr = j & 1 ? r : R * 1.3; g.lineTo(Math.sin(q) * rr, -14 - Math.cos(q) * rr + (j & 1 ? 0 : 0)); } g.closePath(); }, d.gem, { sd: 0.8 }); return; }

  var sc = d.sh === 'scepter';
  part(g, cap(0, 10, 0, -14, 1.0), sc ? d.m[1] : d.acc, { sd: 0.6, hl: 0.4 });
  part(g, function (g) { RR(g, -1.4, -24, 2.8, 11, 0.9); RR(g, -5, -20.5, 10, 2.8, 0.9); }, sc ? d.m[0] : d.acc, { sd: 0.9 });
  dot(g, 0, -19.1, 1.1, css(mute(d.gem)));
  if (sc) part(g, function (g) { g.moveTo(-4, -24); g.lineTo(-2.5, -28); g.lineTo(0, -25); g.lineTo(2.5, -28); g.lineTo(4, -24); g.closePath(); }, d.acc, { sd: 0.5 });
}
function wStaff(g, d) {
  var m = d.m, k = d.kind, top = -30;
  if (d.sh === 'twisty') { part(g, cap(0, 12, 0, top + 4, 1.2), m[1], { sd: 0.6 }); for (var y = 10; y > top + 4; y -= 4) line(g, [-1.1, y, 1.1, y - 2], css(mute(m[0])), 0.9); part(g, function (g) { g.arc(3, top + 3, 4, Math.PI, 0); g.arc(3, top + 3, 2, 0, Math.PI, true); g.closePath(); }, m[1], { sd: 0.7 }); dot(g, 0, top + 9, 1.2, css(mute(d.gem))); return; }
  var wood = k === 'sstaff' ? '#4a3a44' : (d.grade >= 5 ? m[2] : WOOD);
  part(g, function (g) { g.moveTo(-1.1, 12); g.quadraticCurveTo(-0.4, -8, -1.3, top + 5); g.lineTo(1.3, top + 5); g.quadraticCurveTo(1.6, -8, 1.1, 12); g.closePath(); }, wood, { sd: 0.8, hl: 0.4 });
  if (k === 'sstaff') {      // 사교: 비틀린 검은 지팡이 끝에 짐승 뼈와 빛나는 눈
    part(g, function (g) { blob(g, [-4, top + 5, -5, top - 1, -1.5, top - 5, 2.5, top - 4.5, 5, top, 3.8, top + 5]); }, '#d8d0bc', { sd: 1.2 });
    dot(g, -1.4, top + 0.5, 1.1, '#2a2030'); dot(g, 1.9, top + 0.3, 1.1, '#2a2030'); dot(g, -1.4, top + 0.5, 0.6, css(mute(d.gem))); dot(g, 1.9, top + 0.3, 0.6, css(mute(d.gem)));
    curve(g, -4, top + 4, -7, top + 8, -5, top + 12, css(mute('#5a4a3a')), 0.8); return;
  }
  if (d.sh === 'armil') { [0, 1.1, 2.2].forEach(function (r) { g.beginPath(); E(g, 0, top - 1, 6, 2.2, r); g.lineWidth = 0.9; g.strokeStyle = css(mute(d.acc)); g.stroke(); }); part(g, circ(0, top - 1, 2.6), d.gem, { sd: 0.8 }); return; }
  if (k === 'rune' || (d.line === 'B' && !d.sh)) {      // 룬 스태프: 끝에 고리, 자루에 새긴 룬
    g.beginPath(); E(g, 0, top - 1, 4.6, 5.2); g.lineWidth = 1.8; g.strokeStyle = css(ink(mute(d.acc))); g.stroke(); g.lineWidth = 1.0; g.strokeStyle = css(mute(d.acc)); g.stroke();
    part(g, function (g) { poly(g, [0, top - 4.5, 2.4, top - 1, 0, top + 2.5, -2.4, top - 1]); }, d.gem, { sd: 0.6 });
    for (var r = 0; r < 3; r++) line(g, [-0.6, top + 10 + r * 6, 0.6, top + 12 + r * 6], css(mute(d.gem), 0.9), 0.6);
    return;
  }
  var orb = k === 'orb' || d.sh === 'ember';
  part(g, function (g) { g.moveTo(-1.3, top + 6); g.quadraticCurveTo(-6, top + 2, -4.5, top - 3); g.quadraticCurveTo(-2.6, top + 1, 0, top + 2); g.quadraticCurveTo(2.6, top + 1, 4.5, top - 3); g.quadraticCurveTo(6, top + 2, 1.3, top + 6); g.closePath(); }, orb ? d.acc : wood, { sd: 0.7 });
  var oc = orb ? (d.orb || d.gem) : (d.orb || d.gem);
  if (orb) { dot(g, 0, top - 2.5, 6.6, css(lt(mute(oc), 0.2), 0.22)); part(g, circ(0, top - 2.5, 4.4), oc, { sd: 1.6, hl: 0.7, gl: function (g) { E(g, -1.5, top - 4.2, 1.2, 0.9, -0.5); } }); }
  else part(g, function (g) { poly(g, [0, top - 6, 2.6, top - 2, 0, top + 2, -2.6, top - 2]); }, oc, { sd: 1, gl: function (g) { E(g, -0.8, top - 3, 0.6, 1.2); } });
  if (d.sh === 'ember') { [[-2, -9], [1.5, -11], [0, -13.5]].forEach(function (p, i) { dot(g, p[0], top + p[1], 1.4 - i * 0.3, css(mute(i ? '#ff9a3c' : '#ffd24a'), 0.85)); }); }
}
function weapon(g, d) {
  if (!d) return;
  if (d.cat === 'sword') wSword(g, d); else if (d.cat === 'lance') wLance(g, d); else if (d.cat === 'bow') wBow(g, d); else if (d.cat === 'wand') wWand(g, d); else if (d.cat === 'staff') wStaff(g, d);
  else if (d.cat === 'axe') { part(g, cap(0, 6, 0, -14, 1.1), WOOD, { sd: 0.6 }); part(g, function (g) { g.moveTo(0.8, -9); g.quadraticCurveTo(8, -11, 8.5, -16); g.quadraticCurveTo(8, -21, 0.8, -19); g.closePath(); }, d.m[1], { sd: 1.1 }); }
  else if (d.cat === 'club') part(g, function (g) { blob(g, [-1.2, 5, -1.2, -4, -3.4, -12, -2, -17, 2, -17.5, 3.6, -12, 1.4, -4, 1.2, 5]); }, WOOD, { sd: 1.4 });
  if (d.grade === 4) { part(g, function (g) { g.moveTo(-0.5, 5.5); g.quadraticCurveTo(-3, 8, -2, 12.5); g.lineTo(-0.2, 12); g.quadraticCurveTo(-1, 9, 0.8, 6); g.closePath(); }, '#9a6ad0', { sd: 0.7 }); dot(g, 0, 5.8, 1.0, css(mute('#ecdcff'))); }
}

var ITEMW = { sword: ['sword', 'sword'], gsword: ['sword', 'gsword'], spear: ['lance', 'spear'], halberd: ['lance', 'halberd'], trident: ['lance', 'trident'], bow: ['bow', 'bow'], lbow: ['bow', 'lbow'],
  staff: ['staff', 'staff'], sstaff: ['staff', 'sstaff'], orb: ['staff', 'orb'], wand: ['wand', 'wand'], cross: ['wand', 'cross'], mace: ['wand', 'mace'], axe: ['axe', 'axe'], club: ['club', 'club'] };
function itemW(items, t, pal) {
  for (var i = 0; i < items.length; i++) { var w = ITEMW[items[i]]; if (w) { var tt = Math.max(1, Math.min(10, t)); return { cat: w[0], kind: w[1], t: tt, m: MAT[Math.min(10, Math.max(2, tt))], acc: ACC[tt], gem: (pal && pal.c) || '#62b0ee', orb: pal && pal.c, grade: 0 }; } }
  return null;
}
function gearW(wd, cls) {      // 장비 묘사 → 모양
  if (!wd) return null;
  var d = {}; for (var k in wd) d[k] = wd[k];
  if (d.cat === 'sword') d.kind = d.line === 'B' ? 'rapier' : (d.sh === 'great' || (!d.sh && d.t >= 7)) ? 'gsword' : 'sword';
  else if (d.cat === 'lance') d.kind = (cls === 'mar' || cls === 'tm') && !d.sh ? 'trident' : d.line === 'B' ? 'halberd' : 'spear';
  else if (d.cat === 'bow') d.kind = d.line === 'B' ? 'xbow' : d.t >= 4 ? 'lbow' : 'bow';
  else if (d.cat === 'wand') d.kind = d.line === 'B' ? 'cross' : 'mace';
  else if (d.cat === 'staff') d.kind = cls === 'sha' && !d.sh ? 'sstaff' : d.line === 'B' ? 'rune' : d.t >= 4 ? 'orb' : 'staff';
  if (d.kind === 'orb' && !d.orb) d.orb = d.gem;
  return d;
}
DS.artWeapon = weapon;



function human(g, S) {
  var pal = S.pal || {}, pose = S.pose || '', age = S.age || '', child = age === 'child';
  function C(k) { var v = pal[k] || DEF[k], c = mute(v); if (S.faded) c = mix(c, [176, 182, 192], 0.32); return c; }
  S.C = C;
  var items = S.items || [], has = function (n) { return items.indexOf(n) >= 0; };
  var w = child ? null : S.w ? gearW(S.w, S.cls) : itemW(items, S.tier || 1, pal);

  S._fist = null;
  if (!child && (S.body === 'gi' || (w && w.cat === 'fist'))) {
    if (w && (w.cat === 'fist' || (S.body === 'gi' && w.cat === 'wand'))) { S._fist = { metal: w.line === 'A' || w.cat === 'wand' || w.t >= 4 || w.grade >= 4, m: w.m, acc: w.acc, gem: w.gem, grade: w.grade, spike: w.cat === 'wand' && w.kind === 'mace' }; w = null; }
    else if (!w || S.body === 'gi') { w = null; S._fist = has('gaunt') ? { metal: true, m: [mute(pal.m || '#cdd5e3'), mute(pal.m || '#cdd5e3'), mute(pal.M || '#8f9ab3')], acc: pal.i || '#d8b450', gem: pal.c || '#62b0ee', grade: 0 } : { metal: false }; }
  }
  var shield = !child && has('shield') && !(S.w && S.w.cat !== 'sword' && S.w.cat !== 'wand');
  var bs = child ? 0.74 : age === 'teen' ? 0.9 : 1, hs = child ? 0.92 : age === 'teen' ? 0.96 : 1, bend = S.bend != null ? S.bend : age === 'elder' ? 0.15 : 0;      // S.bend: 윗몸을 이만큼 숙인다 (서막의 다친 선대 · prologue.js)
  var lean = pose === 'atk' ? 0.12 : pose === 'hit' ? -0.17 : pose === 'cast' ? -0.05 : 0, dx = pose === 'hit' ? -1.6 : pose === 'atk' ? 1.2 : 0;
  var act = S.act;
  if (act) lean += act.lean;
  var robe = !S.ride && S.body !== 'gi' && (S.body === 'robe' || (S.a && S.a.cat === 'robe'));      // 2.2.6: 도복을 입은 무투가는 로브를 걸쳐도 도복 꼴
  var step = S.step || 0;
  g.save(); g.translate(32 + dx, 61.5); g.scale(bs, bs); g.translate(-32, -61.5);
  function upper(fn) { g.save(); g.translate(31, 51); g.rotate(lean + bend); g.translate(-31, -51); fn(); g.restore(); }
  function headT(fn) { upper(function () { g.save(); g.translate(31, 37); if (bend) g.translate(1.2, 1.4); g.rotate((pose === 'hit' ? -0.12 : pose === 'atk' ? 0.06 : bend * 0.4) + (act ? act.nod : 0)); g.scale(hs / bs, hs / bs); g.translate(-31, -37); fn(); g.restore(); }); }

  var hand = pose === 'atk' ? [48.5, 42] : pose === 'cast' ? [43.5, 33] : pose === 'hit' ? [42, 45.5] : [44.5, 47.5];
  var ang = 0;
  if (w) {
    var long = w.cat === 'lance' || w.cat === 'staff';
    if (pose === 'atk') ang = w.cat === 'bow' ? 0 : long ? 1.25 : 1.15;
    else if (pose === 'cast') ang = -0.12;
    else if (pose === 'hit') ang = -0.55;
    else ang = w.cat === 'sword' || w.cat === 'axe' || w.cat === 'club' ? 0.32 : w.cat === 'wand' && w.kind === 'mace' ? 0.25 : 0;
    if (w.cat === 'bow' && pose === 'atk') hand = [50, 40];
  }
  if (act) { hand = act.hand || hand; ang += act.turn; }
  S._hand = hand; S._ang = ang; S._wd = w;
  if (S.maskOnly) { upper(function () { if (w) { g.save(); g.translate(hand[0], hand[1]); g.rotate(ang); weapon(g, w); g.restore(); } else if (S._fist) fistP(g, S, hand, true); }); g.restore(); return; }

  upper(function () {
    if (has('mwing') || has('mwing2')) wings(g, C('w'), has('mwing2'), pose);
    if (S.a && S.a.sh === 'wings') wings(g, mute(S.a.m[1]), false, pose);
    if (act) { g.save(); DS.heroDrape(g, S); }
    if (has('cape')) cape(g, C('q'), C('b'), pose, step);
    if (has('scarf')) scarf(g, C('q'), pose, step);      // 2.2.6 무투가: 뒤로 날리는 긴 목도리
    if (act) g.restore();
    if (S.a && S.a.cat === 'light' && S.a.line === 'B') smallWings(g, mute(S.a.m[0]));
  });
  headT(function () { if (act) DS.heroLocks(g, S); headBack(g, S); });

  if (S.bust) {}
  else if (S.ride) rideLeg(g, S);
  else if (S.body === 'gi') giLegs(g, S, step);      // 2.2.6 도복 바지 · 맨발
  else if (!robe) legs(g, S, step);
  else robeFeet(g, S, step);
  upper(function () {
    if (!S.noBackArm && !(act && act.free)) backArm(g, S, shield, pose);      // S.noBackArm: 뒤쪽 팔을 그리지 않는다 (서막: 팔을 잃은 킹기태 · 팔걸이를 한 김썬규)
    torso(g, S, robe);
    if (act) DS.heroCollar(g, S);
    if (shield) shieldP(g, S, pose);
  });
  headT(function () { headFront(g, S); });
  upper(function () {
    if (w) { g.save(); g.translate(hand[0], hand[1]); g.rotate(ang); weapon(g, w); g.restore(); }
    frontArm(g, S, hand, w);
    if (S._fist) fistP(g, S, hand);      // 2.2.6 무투가의 주먹 (감은 천 · 권갑)
    if (has('beads')) for (var bi = 0; bi < 9; bi++) { var ba = 0.2 + bi / 8 * 2.7; part(g, circ(31 + Math.cos(ba) * 7, 37.6 + Math.sin(ba) * 4.6, bi === 4 ? 1.6 : 1.15), bi === 4 ? '#c0404c' : '#7a5034', { sd: 0.4, hl: 0.4, ln: 0.6 }); }
    if (has('kunai')) { part(g, function (g) { g.moveTo(22, 49); g.lineTo(18, 54.5); g.lineTo(19.5, 55); g.closePath(); }, '#c4ccd8', { sd: 0.3 }); }
  });
  if (S.post) S.post(g, S, upper, headT);      // 몸을 다 그린 뒤의 덧그림 (서막의 붕대 · prologue.js). upper · headT 는 윗몸 · 머리의 자세를 그대로 따르게 해 준다
  g.restore();
}
DS.artHuman = human;


function giLegs(g, S, step) {
  var C = S.C, pant = S.pal.p ? C('p') : sh1(C('a')), skin = C('s'), wrap = C('l');
  [[27.2, step === 1 ? 2.4 : 0, -0.8], [35.2, step === 2 ? 2.4 : 0, 0.8]].forEach(function (L, i) {
    var x = L[0], up = L[1], k = L[2];
    part(g, function (g) { g.moveTo(x - 3, 48.4); g.lineTo(x + 3, 48.4); g.quadraticCurveTo(x + 4.6 + k, 52.6, x + 4 + k, 57 - up); g.lineTo(x - 4 + k, 57 - up); g.quadraticCurveTo(x - 4.4 + k, 52.6, x - 3, 48.4); g.closePath(); }, i ? pant : sh1(pant), { sd: 1.2 });
    curve(g, x - 0.6 + k * 0.5, 50.5, x + 0.4 + k, 53.5, x - 0.2 + k, 56.4 - up, css(sh2(pant)), 0.5);
    part(g, function (g) { RR(g, x - 2.7 + k, 56.4 - up, 5.4, 1.9, 0.8); }, wrap, { sd: 0.4, hl: 0.2 });
    part(g, function (g) { g.moveTo(x - 2.4 + k, 58.1 - up); g.lineTo(x + 2.2 + k, 58.1 - up); g.quadraticCurveTo(x + 5.2 + k, 59.3 - up, x + 4.8 + k, 61.5 - up); g.lineTo(x - 2.6 + k, 61.5 - up); g.closePath(); }, i ? skin : sh1(skin), { sd: 0.7 });
  });
}
function scarf(g, c, pose, step) {      // 목에서 뒤로 날리는 긴 천 두 가닥
  var sw = pose === 'atk' ? -4 : pose === 'hit' ? 2 : step ? -1.5 : 0;
  part(g, function (g) { g.moveTo(25, 37.5); g.quadraticCurveTo(17 + sw, 39, 10 + sw * 1.6, 44.5); g.quadraticCurveTo(13 + sw, 45.2, 15.5 + sw, 43.6); g.quadraticCurveTo(20 + sw * 0.6, 41.6, 27, 40.4); g.closePath(); }, c, { sd: 1.4 });
  part(g, function (g) { g.moveTo(25.5, 39); g.quadraticCurveTo(19 + sw, 43, 14.5 + sw * 1.4, 50.5); g.quadraticCurveTo(17 + sw, 50.2, 18.6 + sw, 48.4); g.quadraticCurveTo(22, 44, 27.4, 41.4); g.closePath(); }, sh1(c), { sd: 1.2 });
}
function fistP(g, S, hand, maskOnly, back) {      // 감은 천(맨손) 또는 권갑 (쇠 · 장식 · 보석) — hand = 주먹 자리
  var F = S._fist || {}, x = hand[0], y = hand[1], r = back ? 2.5 : 3.1;
  if (maskOnly) { part(g, circ(x, y, r + 0.4), '#ffffff', { sd: 0, hl: 0 }); return; }
  if (!F.metal) {
    part(g, circ(x, y, r), S.C('l'), { sd: 0.9, hl: 0.5 });
    line(g, [x - r * 0.8, y - 0.8, x + r * 0.8, y + 0.4], css(sh1(S.C('l'))), 0.5); line(g, [x - r * 0.7, y + 0.9, x + r * 0.7, y + 1.8], css(sh1(S.C('l'))), 0.5);
    if (!back) part(g, function (g) { RR(g, x - 2.6, y + 1.6, 4.2, 2.6, 1); }, S.C('l'), { sd: 0.5, hl: 0 });      // 손목에 감은 끝
    return;
  }
  var m = F.m || ['#d6dce6', '#9ea8ba', '#646d84'], mc = typeof m[1] === 'string' ? mute(m[1]) : m[1];
  if (!back) part(g, function (g) { RR(g, x - 3.6, y + 0.8, 5.2, 4.6, 1.4); }, sh1(mc), { sd: 0.8, gl: function (g) { E(g, x - 2.2, y + 1.8, 0.7, 1.4); } });      // 팔목 가리개
  part(g, function (g) { E(g, x, y, r + 0.3, r); }, mc, { sd: 1.1, hl: 0.8, gl: function (g) { E(g, x - 1, y - 1, 0.9, 0.6, -0.4); } });
  if (!back) {
    for (var i = 0; i < 3; i++) dot(g, x + 1.9, y - 1.6 + i * 1.6, 0.62, css(lt(mc, 0.45)));      // 주먹마디 돌기
    if (F.spike) for (var j = 0; j < 3; j++) part(g, function (g) { var yy = y - 1.6 + j * 1.6; g.moveTo(x + 2.4, yy - 0.6); g.lineTo(x + 4.4, yy); g.lineTo(x + 2.4, yy + 0.6); g.closePath(); }, mc, { sd: 0.2, hl: 0, ln: 0.5 });
    if (F.grade >= 4 || F.acc) line(g, [x - 3.4, y + 2.6, x + 1.4, y + 2.6], css(mute(F.acc || '#d8b450')), 0.7);
    if (F.grade >= 4) dot(g, x - 1.2, y + 3.4, 0.8, css(mute(F.grade >= 5 ? (F.gem || '#62b0ee') : '#9a6ad0')));
  }
}
function legs(g, S, step) {
  var C = S.C, armor = S.body === 'armor' || (S.a && S.a.cat === 'heavy'), bones = S.body === 'bones';
  var pant = bones ? C('l') : armor ? sh1(C('a')) : S.body === 'tunic' ? mute('#5a4a3e') : sh1(C('a')), boot = bones ? C('L') : armor ? (S.a ? mute(S.a.m[1]) : C('m')) : mute(BOOT);
  [[27.4, step === 1 ? 2.6 : 0, -0.6], [35, step === 2 ? 2.6 : 0, 0.6]].forEach(function (L, i) {
    var x = L[0], up = L[1], k = L[2];
    if (bones) { part(g, cap(x, 50, x + k, 58 - up, 1.2), pant, { sd: 0.5 }); part(g, el(x + k + 0.8, 59.8 - up, 2.8, 1.8), boot, { sd: 0.6 }); return; }
    if (S.stump === i) { part(g, function (g) { RR(g, x - 2.8, 49, 5.6, 5.4, 2); }, i ? pant : sh1(pant), { sd: 1.0 }); return; }      // S.stump: 이 다리는 무릎 아래가 없다 (서막의 쥬신형 · 붕대는 S.post 가 그린다)
    part(g, function (g) { RR(g, x - 2.8, 49, 5.6, 8 - up, 2); }, i ? pant : sh1(pant), { sd: 1.0 });
    part(g, function (g) { g.moveTo(x - 3, 55 - up); g.lineTo(x + 2.6, 55 - up); g.quadraticCurveTo(x + 5.6, 57 - up, x + 5, 61.6 - up); g.lineTo(x - 3.2, 61.6 - up); g.closePath(); }, i ? boot : sh1(boot), { sd: 1.0, gl: armor ? function (g) { E(g, x - 0.8, 56.6 - up, 1, 0.6); } : null });
  });
}
function rideLeg(g, S) {
  var C = S.C, armor = S.body === 'armor' || (S.a && S.a.cat === 'heavy'), pant = armor ? sh1(C('a')) : mute('#5a4a3e'), boot = armor ? (S.a ? mute(S.a.m[1]) : C('m')) : mute(BOOT);
  part(g, cap(31, 49.5, 33.6, 56, 2.8), pant, { sd: 1 });
  part(g, function (g) { g.moveTo(31, 55); g.lineTo(36, 55); g.quadraticCurveTo(39.6, 57, 39, 60.6); g.lineTo(31.2, 60.6); g.closePath(); }, boot, { sd: 0.9 });
}
function robeFeet(g, S, step) {
  var b = mute(BOOT);
  [[27.6, step === 1 ? 1.5 : 0], [35.4, step === 2 ? 1.5 : 0]].forEach(function (L) { part(g, function (g) { E(g, L[0] + 1, 60.4 - L[1], 3.3, 1.8); }, b, { sd: 0.5 }); });
}
function cape(g, c, trim, pose, step) {
  var sw = pose === 'atk' ? -3 : pose === 'hit' ? 2 : step ? -1 : 0;
  part(g, function (g) { g.moveTo(24, 37); g.quadraticCurveTo(15 + sw, 46, 12 + sw * 1.4, 58.5); g.quadraticCurveTo(17, 57, 19 + sw * 0.6, 60); g.quadraticCurveTo(24, 57.5, 30, 59); g.lineTo(37, 38); g.closePath(); }, c, { sd: 3.2 });
  curve(g, 22, 42, 18 + sw * 0.5, 50, 16 + sw, 57, css(sh2(c)), 0.7);
  curve(g, 26.5, 43, 24, 52, 23.5 + sw * 0.4, 58.5, css(sh1(c)), 0.6);
}
function wings(g, c, big, pose) {
  var s = big ? 1.25 : 1, f = pose === 'atk' ? -0.15 : 0;
  [[-1, 0], [1, 1]].forEach(function (W) {
    g.save(); g.translate(W[1] ? 28 : 24, 40); g.rotate((W[1] ? 0.35 : -0.25) + f); g.scale(s * (W[1] ? 0.85 : 1), s);
    part(g, function (g) { g.moveTo(0, 0); g.quadraticCurveTo(-6, -14, -14, -16); g.quadraticCurveTo(-19, -15, -21, -11); g.quadraticCurveTo(-17, -10, -18, -6); g.quadraticCurveTo(-14, -6, -14, -2); g.quadraticCurveTo(-10, -2, -9, 2); g.quadraticCurveTo(-5, 1, 0, 4); g.closePath(); }, W[1] ? sh1(c) : c, { sd: 2 });
    curve(g, -3, 1, -9, -6, -15, -12, css(sh1(c)), 0.6); g.restore();
  });
}
function smallWings(g, c) { [20.5, 41.5].forEach(function (x, i) { part(g, function (g) { var d = i ? 1 : -1; g.moveTo(x, 39); g.quadraticCurveTo(x + d * 5, 33, x + d * 7, 31.5); g.quadraticCurveTo(x + d * 6, 36, x + d * 2.4, 40.5); g.closePath(); }, c, { sd: 0.8 }); }); }
function torso(g, S, robe) {
  var C = S.C, a = C('a'), b = C('b'), A = S.a, body = S.body, bones = body === 'bones';
  var main = a, trim = b;
  var plate = A && A.cat === 'heavy' ? mute(A.m[1]) : null;      // 중갑: 겉옷(병과 색) 위에 재질 빛깔의 가슴판·어깨받이
  if (A) trim = mute(A.acc);
  if (A && A.grade >= 5 && A.cat !== 'heavy') main = mix(main, mute(A.m[1]), 0.6);
  if (bones) {
    part(g, function (g) { RR(g, 24, 37, 14, 13, 4); }, sh2(C('l')), { sd: 0.8, hl: 0 });
    for (var r = 0; r < 4; r++) part(g, function (g) { g.moveTo(25, 39.5 + r * 3); g.quadraticCurveTo(31, 37.8 + r * 3, 37, 39.5 + r * 3); g.lineTo(37, 41 + r * 3); g.quadraticCurveTo(31, 39.3 + r * 3, 25, 41 + r * 3); g.closePath(); }, C('l'), { sd: 0.4, hl: 0, ln: 0.6 });
    part(g, function (g) { RR(g, 30, 37, 2.2, 14, 1); }, C('l'), { sd: 0.4, hl: 0, ln: 0.6 });
    part(g, el(31, 51, 6, 2.6), C('L'), { sd: 0.6 }); return;
  }
  if (body === 'gi') {      // 2.2.6 무투가의 도복: 넓은 어깨 · 엇갈린 깃 · 띠와 늘어진 띠 끝
    var gm = main, inner = C('l'), sash = A && A.cat === 'gi' ? mute(A.acc) : C('b');
    if (A && A.grade >= 5) gm = mix(gm, mute(A.m[1]), 0.5);
    part(g, function (g) { g.moveTo(22.4, 37); g.lineTo(39.6, 37); g.quadraticCurveTo(42.8, 37.6, 42.4, 42); g.lineTo(41.2, 47); g.quadraticCurveTo(42.6, 50.6, 42.6, 53.6); g.quadraticCurveTo(31, 56, 19.6, 53.6); g.quadraticCurveTo(19.6, 50.6, 21, 47); g.lineTo(19.8, 42); g.quadraticCurveTo(19.4, 37.6, 22.4, 37); g.closePath(); }, gm, { sd: 3.2 });
    part(g, function (g) { g.moveTo(27.4, 37); g.lineTo(34.8, 37); g.lineTo(31.2, 41.6); g.closePath(); }, S.tier >= 3 ? C('s') : inner, { sd: 0.6, hl: 0.3 });      // 목 아래 (높은 단은 가슴이 드러난다)
    part(g, function (g) { g.moveTo(24.6, 37); g.lineTo(27.4, 37); g.lineTo(34.6, 46.6); g.lineTo(32, 46.6); g.closePath(); }, sh1(lt(gm, 0.2)), { sd: 0.5, hl: 0 });      // 안쪽 깃
    part(g, function (g) { g.moveTo(34.8, 37); g.lineTo(37.8, 37.2); g.lineTo(29.8, 46.6); g.lineTo(26.8, 46.6); g.closePath(); }, lt(gm, 0.24), { sd: 0.6, hl: 0.3 });      // 겉 깃 (흰 테)
    if (A && A.line === 'B') for (var gi = 0; gi < 3; gi++) curve(g, 22.5 + gi * 6.5, 40 + gi, 24 + gi * 6.5, 44 + gi, 23 + gi * 6.5, 46, css(lt(gm, 0.3), 0.6), 0.5);      // 띠 도복: 누빈 결
    part(g, function (g) { RR(g, 20.6, 46, 21.2, 3.4, 1.4); }, sash, { sd: 0.8, hl: 0.4 });
    part(g, el(25, 47.8, 1.9, 1.5), sh1(sash), { sd: 0.5 });      // 매듭
    part(g, function (g) { g.moveTo(24.2, 48.6); g.quadraticCurveTo(22.6, 52, 22.8, 55.8); g.lineTo(24.4, 55.6); g.quadraticCurveTo(24.4, 52.4, 25.6, 49); g.closePath(); g.moveTo(25.4, 49); g.quadraticCurveTo(26.4, 52.4, 26.2, 55.2); g.lineTo(27.6, 55); g.quadraticCurveTo(27.6, 52, 26.4, 48.6); g.closePath(); }, sash, { sd: 0.6 });      // 늘어진 띠 끝
    curve(g, 36, 50, 37.6, 52, 38.6, 54, css(sh1(gm)), 0.6); curve(g, 29.6, 50, 30.4, 52.4, 30.8, 54.6, css(sh1(gm)), 0.5);
    if (S.tier >= 5 && !S.cls.indexOf('cle')) { dot(g, 38.6, 41.6, 0.85, css(mute(S.pal.i || '#d8b450'))); }
  } else if (robe) {
    part(g, function (g) { g.moveTo(23.5, 37); g.lineTo(38.5, 37); g.quadraticCurveTo(42, 38, 42, 43); g.quadraticCurveTo(43.5, 53, 45, 60.3); g.quadraticCurveTo(31, 62.4, 17.5, 60.3); g.quadraticCurveTo(19.5, 52, 20, 43); g.quadraticCurveTo(20, 38, 23.5, 37); g.closePath(); }, main, { sd: 3.6 });
    curve(g, 27, 46, 25, 53, 23.5, 60, css(sh1(main)), 0.7); curve(g, 36, 47, 37.5, 54, 38.5, 60.5, css(sh1(main)), 0.7);
    part(g, function (g) { g.moveTo(17.6, 59); g.quadraticCurveTo(31, 61.2, 44.8, 59); g.lineTo(45.2, 61); g.quadraticCurveTo(31, 63.2, 17.3, 61); g.closePath(); }, trim, { sd: 0.5, hl: 0.3 });
    part(g, function (g) { RR(g, 29.6, 38, 3.4, 22.5, 1.4); }, trim, { sd: 0.7 });
    if (A && A.line === 'B') { for (var i = 0; i < 4; i++) curve(g, 22 + i * 5, 44 + i, 25 + i * 5, 50 + i, 23 + i * 5, 56, css(lt(main, 0.25), 0.7), 0.5); part(g, function (g) { g.moveTo(18.2, 56.4); g.quadraticCurveTo(31, 58.6, 44.2, 56.4); g.lineTo(44.4, 57.6); g.quadraticCurveTo(31, 59.8, 18, 57.6); g.closePath(); }, trim, { sd: 0.3, hl: 0 }); }
    part(g, function (g) { RR(g, 21.5, 46, 19, 2.6, 1.2); }, S.cls === 'mon' ? mute('#7a4a2a') : sh1(trim), { sd: 0.6 });
    part(g, function (g) { g.moveTo(26, 37); g.lineTo(31, 42.5); g.lineTo(36, 37); g.closePath(); }, lt(main, 0.15), { sd: 0.5 });
  } else {
    part(g, function (g) { g.moveTo(23, 37); g.lineTo(39, 37); g.quadraticCurveTo(42, 37.5, 41.6, 42); g.lineTo(40.6, 52.6); g.quadraticCurveTo(31, 55.2, 21.4, 52.6); g.lineTo(20.4, 42); g.quadraticCurveTo(20, 37.5, 23, 37); g.closePath(); }, main, { sd: 3.2, gl: (A && A.cat === 'heavy') || body === 'armor' ? function (g) { E(g, 26, 41, 1.6, 1.0, -0.4); } : null });
    if (plate) part(g, function (g) { g.moveTo(23.4, 37.6); g.lineTo(38.6, 37.6); g.quadraticCurveTo(40.4, 38.4, 40, 42); g.lineTo(38.4, 47.4); g.quadraticCurveTo(31, 49.6, 23.6, 47.4); g.lineTo(22, 42); g.quadraticCurveTo(21.6, 38.4, 23.4, 37.6); g.closePath(); }, plate, { sd: 2.4, hl: 0.8, gl: function (g) { E(g, 26.6, 40.6, 1.7, 1.0, -0.4); } });
    if (body === 'armor' || (A && A.cat === 'heavy')) {
      if (plate) main = plate;
      part(g, function (g) { g.moveTo(25, 37.5); g.quadraticCurveTo(31, 41.5, 37, 37.5); g.lineTo(37, 39.4); g.quadraticCurveTo(31, 43.4, 25, 39.4); g.closePath(); }, trim, { sd: 0.5 });
      if (A && A.line === 'B') { g.save(); g.beginPath(); RR(g, 21, 41, 20, 9, 2); g.clip(); for (var y = 41.5; y < 50; y += 1.6) for (var x = 21 + (y * 0.625 % 1.6); x < 41; x += 1.6) dot(g, x, y, 0.45, css(lt(main, 0.3), 0.8)); g.restore(); }
      else line(g, [31, 41.5, 31, 49], css(sh1(main)), 0.6);
      [[22, 50.5, 5.8], [27.6, 51.4, 6.6], [34, 51.4, 6.6]].forEach(function (t) { part(g, function (g) { RR(g, t[0], t[1], t[2], 4.6, 1.4); }, plate ? a : sh1(main), { sd: 0.8, hl: 0.4 }); });

      var big = A && A.cat === 'heavy' && A.line !== 'B' ? 1.25 : 1, pc = S.grade >= 5 ? mute('#d8b450') : main;
      part(g, el(22.2, 39.2, 4.8 * big, 3.6 * big, -0.2), pc, { sd: 1.4, gl: function (g) { E(g, 20.8, 37.8, 1.2, 0.7); } });
    } else {
      part(g, function (g) { g.moveTo(26.4, 37); g.lineTo(31, 41.5); g.lineTo(35.6, 37); g.closePath(); }, trim, { sd: 0.4 });
      if (body === 'tunic') { part(g, function (g) { g.moveTo(21.6, 49); g.lineTo(40.4, 49); g.lineTo(41, 54); g.quadraticCurveTo(31, 56.3, 21, 54); g.closePath(); }, sh1(main), { sd: 1.0 }); curve(g, 26, 50, 25.5, 52.5, 25, 55, css(sh2(main)), 0.5); curve(g, 35, 50, 35.5, 52.5, 36, 55, css(sh2(main)), 0.5); }
      if (A && A.cat === 'light') { part(g, function (g) { g.moveTo(23, 38.4); g.lineTo(27.6, 38.4); g.lineTo(31, 44); g.lineTo(34.4, 38.4); g.lineTo(39, 38.4); g.quadraticCurveTo(40.4, 43, 39.4, 48); g.lineTo(22.6, 48); g.quadraticCurveTo(21.6, 43, 23, 38.4); g.closePath(); }, A.grade >= 5 ? mute(A.m[1]) : mute(A.line === 'B' ? '#6a5040' : '#7a5636'), { sd: 1.6 }); line(g, [24, 38.5, 37.5, 48], css(mute('#4a3428')), 1.0); dot(g, 30.8, 43.2, 0.9, css(mute(A.acc))); }
    }
    part(g, function (g) { RR(g, 21, 47, 20, 2.8, 1.2); }, mute(body === 'armor' ? '#5a4436' : (S.pal && S.pal.B) || '#6f4a2c'), { sd: 0.6 });
    part(g, function (g) { RR(g, 29.4, 46.6, 3.6, 3.6, 0.8); }, trim, { sd: 0.6 });
  }
  if (A && A.grade >= 4 && A.sh !== 'crest') part(g, el(31, 44, 1.5, 1.3), A.grade === 4 ? '#9a6ad0' : A.gem || '#62b0ee', { sd: 0.5, gl: function (g) { E(g, 30.5, 43.4, 0.5, 0.4); } });
  if (A && A.sh === 'crest') part(g, function (g) { g.moveTo(27.5, 40); g.lineTo(34.5, 40); g.lineTo(34.5, 44); g.quadraticCurveTo(31, 48, 27.5, 44); g.closePath(); }, A.acc, { sd: 0.8 });
  if (A && (A.sh === 'fur' || A.sh === 'mane')) part(g, function (g) { blob(g, [20, 38, 24, 35.5, 31, 37, 38, 35.5, 42, 38, 38, 40.5, 31, 39.8, 24, 40.5]); }, A.m[1], { sd: 0.8 });
  if (has2(S, 'cape') && (S.tier >= 6 || S.head === 'crown')) part(g, function (g) { blob(g, [19.6, 39, 22, 35.4, 31, 37.4, 40, 35.4, 42.4, 39, 38, 41.4, 31, 40.2, 24, 41.4]); }, mute('#ece4d4'), { sd: 1, hl: 0.4 });      // 왕관 단: 흰 털 깃
  if (S.tier >= 4 && !bones && S.cls && S.cls.indexOf('m_') !== 0) { line(g, [26.4, 44.6, 31, 46, 35.6, 44.6], css(lt(trim, 0.2), 0.9), 0.6); if (S.tier >= 7) { dot(g, 31, 45.4, 0.9, css(mute(S.tier >= 8 ? '#e04a5a' : '#5a8ac0'))); } }
  if (S.faded) { g.save(); g.translate(27, 43); g.beginPath(); for (var k = 0; k < 8; k++) { var q = k / 8 * 6.2832, rr = k & 1 ? 0.6 : 1.8; g.lineTo(Math.cos(q) * rr, Math.sin(q) * rr); } g.closePath(); g.fillStyle = 'rgba(214,226,232,.95)'; g.fill(); g.restore(); }      // 돌아온 이: 가슴에 빛바랜 별빛 한 점
}
function has2(S, n) { return (S.items || []).indexOf(n) >= 0; }
function backArm(g, S, shield, pose) {
  var C = S.C, sl = C('a'), hd = pose === 'atk' ? [21.5, 45] : pose === 'hit' ? [17.5, 42] : [19.5, 47];
  if (S.body === 'bones') { part(g, cap(24, 39, hd[0], hd[1], 1.1), C('l'), { sd: 0.4 }); return; }
  if (S.body === 'gi') {      // 2.2.6: 짧은 소매 · 맨 팔뚝 · 뒷주먹
    var bm = [(23.4 + hd[0]) / 2, (39.5 + hd[1]) / 2];
    part(g, cap(bm[0], bm[1], hd[0], hd[1], 2.1), sh1(C('s')), { sd: 0.8 });
    part(g, cap(23.4, 39.5, bm[0], bm[1], 2.7), sh1(sl), { sd: 1 });
    if (S._fist) fistP(g, S, [hd[0], hd[1] + 0.4], false, true); else part(g, circ(hd[0], hd[1] + 0.6, 2.1), sh1(C('s')), { sd: 0.6 });
    return;
  }
  part(g, cap(23.4, 39.5, hd[0], hd[1], 2.4), sh1(sl), { sd: 1 });
  if (!shield) part(g, circ(hd[0], hd[1] + 0.6, 2.1), sh1(C('s')), { sd: 0.6 });
}
function frontArm(g, S, hand, w) {
  var C = S.C, sl = C('a'), pl = S.a && S.a.cat === 'heavy' ? mute(S.a.m[1]) : sl, sx = 39.2, sy = 39.6;
  if (S.body === 'bones') { part(g, cap(sx, sy, hand[0], hand[1], 1.1), C('l'), { sd: 0.4 }); part(g, circ(hand[0], hand[1], 1.6), C('l'), { sd: 0.4 }); return; }
  var mx = (sx + hand[0]) / 2 + 1, my = (sy + hand[1]) / 2;
  if (S.body === 'gi') {      // 2.2.6: 짧은 소매 (소매 끝 테) · 맨 팔뚝 — 주먹은 fistP
    part(g, cap(mx, my, hand[0], hand[1], 2.3), C('s'), { sd: 1 });
    part(g, cap(sx, sy, mx, my, 2.8), sl, { sd: 1.1 });
    part(g, circ(mx, my, 2.5), lt(sl, 0.22), { sd: 0.6, hl: 0.2 });
    return;
  }
  part(g, cap(sx, sy, mx, my, 2.5), sl, { sd: 1.1 });
  part(g, cap(mx, my, hand[0], hand[1], 2.2), sl, { sd: 1 });
  if (S.body === 'armor' || (S.a && S.a.cat === 'heavy')) { var big = S.a && S.a.cat === 'heavy' && S.a.line !== 'B' ? 1.25 : 1; part(g, el(40.2, 39.2, 4.8 * big, 3.6 * big, 0.2), S.grade >= 5 ? mute('#d8b450') : pl, { sd: 1.4, gl: function (g) { E(g, 38.8, 37.8, 1.2, 0.7); } }); }
  part(g, circ(hand[0], hand[1], 2.15), (S.body === 'armor' || (S.a && S.a.cat === 'heavy')) ? mute('#6a5444') : C('s'), { sd: 0.8 });
}
function shieldP(g, S, pose) {
  var C = S.C, u = C('u'), x = pose === 'atk' ? 20.5 : pose === 'hit' ? 17 : 18.6, y = pose === 'hit' ? 42 : 46;
  part(g, function (g) { g.moveTo(x - 6, y - 7); g.quadraticCurveTo(x, y - 8.6, x + 6, y - 7); g.quadraticCurveTo(x + 6.4, y + 3, x, y + 8.4); g.quadraticCurveTo(x - 6.4, y + 3, x - 6, y - 7); g.closePath(); }, u, { sd: 2.6, gl: function (g) { E(g, x - 3, y - 4.5, 1.6, 0.9, -0.3); } });
  part(g, function (g) { g.moveTo(x - 4.4, y - 5.6); g.quadraticCurveTo(x, y - 6.8, x + 4.4, y - 5.6); g.quadraticCurveTo(x + 4.6, y + 2.2, x, y + 6.4); g.quadraticCurveTo(x - 4.6, y + 2.2, x - 4.4, y - 5.6); g.closePath(); }, sh1(u), { sd: 0, hl: 0, ln: 0.5 });
  part(g, function (g) { RR(g, x - 0.9, y - 5.4, 1.8, 10.6, 0.8); RR(g, x - 4, y - 2.2, 8, 1.8, 0.8); }, C('b'), { sd: 0.5 });
  dot(g, x, y - 1.3, 0.9, css(lt(C('b'), 0.3)));
}


var HAIRLESS = { helm: 1, plume: 1, horned: 1, hood: 1, mask: 1, veil: 1, darkhood: 1, skull: 1, bald: 1, knot: 1 };
function hairCol(S) { var h = S.head; if (S.age === 'elder') return mute('#e6e2da'); if (S.pal._ph) return mute(S.pal._ph);      /* 2.6.0: 그 사람의 머리빛 (옷차림의 v=) */ if (h === 'tricorn' || h === 'mitre' || h === 'wizhat') return mute(S.pal.hair || '#6b4a32'); return S.C('h'); }
function isF(S) { return S.sx === 'f' || (!S.sx && (S.head === 'tiara' || S.head === 'veil')); }
function headBack(g, S) {
  var C = S.C, h = S.head, hc = hairCol(S);
  if (h === 'band') {      // 2.2.6 무투가의 이마 띠: 뒤로 날리는 띠 끝 둘
    var bt = C('r'), sw = S.pose === 'atk' ? -2.5 : S.pose === 'hit' ? 1.5 : 0;
    part(g, function (g) { g.moveTo(18.4, 19.6); g.quadraticCurveTo(12 + sw, 20.4, 7.6 + sw * 1.4, 25.6); g.lineTo(9.6 + sw, 26.4); g.quadraticCurveTo(13.4 + sw, 22.8, 18.6, 21.8); g.closePath(); g.moveTo(18.4, 20.8); g.quadraticCurveTo(13.6 + sw, 24.4, 11.6 + sw, 30.6); g.lineTo(13.6 + sw, 30.4); g.quadraticCurveTo(15.4 + sw, 25.4, 19, 22.4); g.closePath(); }, bt, { sd: 0.9 });
  }
  if (h === 'veil') { part(g, function (g) { g.moveTo(17, 22); g.quadraticCurveTo(15, 34, 17.5, 42); g.quadraticCurveTo(24, 44, 29, 41); g.lineTo(40, 33); g.lineTo(44, 22); g.quadraticCurveTo(31, 6, 17, 22); g.closePath(); }, C('a'), { sd: 2.6 }); return; }
  if (h === 'hood' || h === 'mask' || h === 'darkhood') { var hcC = h === 'darkhood' ? C('a') : C('a'); part(g, function (g) { g.moveTo(15.5, 26); g.quadraticCurveTo(14, 14, 25, 10); g.quadraticCurveTo(38, 7, 45, 17); g.quadraticCurveTo(47.5, 28, 44, 36); g.quadraticCurveTo(32, 41, 18.5, 38); g.quadraticCurveTo(15, 34, 15.5, 26); g.closePath(); }, sh1(hcC), { sd: 2 }); return; }
  if (isF(S) && (h === 'helm' || h === 'plume' || h === 'horned')) { part(g, function (g) { g.moveTo(19, 22); g.quadraticCurveTo(9, 24, 10.6, 37); g.quadraticCurveTo(12.6, 42, 16.4, 41); g.quadraticCurveTo(13.6, 33, 21, 28); g.closePath(); }, hc, { sd: 1.4 }); return; }
  if (HAIRLESS[h]) return;
  if (isF(S)) part(g, function (g) { g.moveTo(17, 22); g.quadraticCurveTo(13.5, 34, 16, 43); g.quadraticCurveTo(20, 45.5, 25, 43); g.lineTo(30, 30); g.lineTo(30, 14); g.quadraticCurveTo(20, 13, 17, 22); g.closePath(); }, sh1(hc), { sd: 1.6 });
}

function specialEye(g, style, x, y, w, ry, sc) {
  var r = style.round || 2.05, h = style.round || (style.height || 3);
  var c = style.color || style;
  g.save(); g.translate(x, y); g.scale(w * sc, ry / 3);
  g.beginPath(); E(g, 0, 0, r, h); g.fillStyle = '#2a2030'; g.fill();
  g.clip();
  if (style.round) {
    dot(g, 0, 0, r - .41, c);
    if (style.pupil) dot(g, .23, 0, r * .4, style.pupil);
  } else {
    var size = style.size || 1.52, py = style.pupil ? 0 : h * .13;
    dot(g, 0, py, size, c);
    if (!style.pupil && h > 2) {
      dot(g, 0, -.28, size * .55, 'rgba(24,14,36,.57)');
      curve(g, -.77, 1.28, 0, 1.86, .89, 1.1, 'rgba(255,243,210,.7)', .36);
    }
    if (style.pupil) dot(g, 0, style.drop || 0, size * (style.ring ? .66 : .43), style.pupil);
    if (style.ring) dot(g, 0, 0, size * .31, c);
  }
  if ((!style.round || !style.pupil) && h > 1) dot(g, -.61, -h * .46, Math.min(h * .27, .72), '#fffaf0');
  g.restore();
}
function face(g, S, cx, cy, sc) {      // 오른쪽 3/4 얼굴: 눈 둘 · 눈썹 · 입 · 볼
  var pose = S.pose || '', el = S.age === 'elder', f = isF(S), skin = S.C('s');
  if (S.act && !el) pose = S.act.mood || pose;
  var ex = [cx + 1.8, cy + 1.6], ex2 = [cx + 9.2, cy + 1.4], ry = (f ? 3.3 : 3.0) * sc, rx = 2.05 * sc, iris = mute(S.pal.eye || (S.cls === 'sha' ? '#7a3a5a' : S.cls === 'mar' ? '#2f6a7a' : '#4a3424'));
  var linec = css(ink(skin));
  if (S.act && !el) {
    ry *= S.act.eye;
    ex[0] += S.act.look; ex2[0] += S.act.look;
  }
  var style = S.eyeStyle, shut = pose === 'cast' || el && pose !== 'atk';
  [ex, ex2].forEach(function (e, i) {
    var eye = Array.isArray(style) ? style[i] : style, w = i ? .8 : 1;
    if (eye === 'mask') return;
    if (pose === 'hit') {
      line(g, [e[0] - 1.7, e[1] - 1.6, e[0] + 1.2, e[1], e[0] - 1.7, e[1] + 1.6], linec, 1.0);
      return;
    }
    if (shut || eye === 'closed' || eye === 'smile') {
      var down = el || eye === 'closed', edge = e[1] + (down ? .2 : .6), span = 1.9 * (i ? .82 : 1);
      curve(g, e[0] - span, edge, e[0], e[1] + (down ? 1.4 : -1), e[0] + span, edge, linec, 1);
      return;
    }
    if (eye) specialEye(g, eye, e[0], e[1], w, ry, sc);
    else {
      g.beginPath(); E(g, e[0], e[1], rx * w, ry); g.fillStyle = '#2a2030'; g.fill();
      g.save(); g.beginPath(); E(g, e[0], e[1], rx * w, ry); g.clip(); g.beginPath(); E(g, e[0], e[1] + ry * 0.75, rx * 1.1, ry * 0.7); g.fillStyle = css(iris); g.fill(); g.restore();
      if (S.wi) {

        var px = e[0], py = e[1];
        curve(g, px - 1.1*w, py + ry*.55, px, py + ry*.98, px + 1.2*w, py + ry*.47,
          S.wa ? '#ffe78d' : css(lt(iris, .54)), .6*sc);
        dot(g, px + .8*w, py + .66*sc, .33*sc, '#fff2cb');
      }
      dot(g, e[0] - 0.55 * w, e[1] - ry * 0.42, (S.wi ? .9 : .75) * sc, S.wi ? '#fffaf0' : 'rgba(255,250,240,.92)');
    }
    if (f && !(eye && (eye.round || eye.height))) line(g, [e[0] + rx * w * 0.7, e[1] - ry * 0.75, e[0] + rx * w + 0.9, e[1] - ry - 0.2], '#2a2030', 0.6);
    var by = e[1] - ry - 1.4, tilt = pose === 'atk' ? 0.9 : 0;
    line(g, [e[0] - 1.8 * w, by - (i ? 0 : tilt * .4), e[0] + 1.8 * w, by + (i ? -tilt : tilt)], el ? css(mute('#e6e2da')) : css(ink(hairCol(S))), .9);
  });
  if (pose === 'hit') { curve(g, cx + 4, cy + 7.6, cx + 5.5, cy + 6.2, cx + 7, cy + 7.6, linec, .8); return; }
  if (shut && el && style !== 'mask') {
    curve(g, ex[0] - 2.4, ex[1] - 2.8, ex[0], ex[1] - 3.8, ex[0] + 2.4, ex[1] - 2.8, css(mute('#e6e2da')), 1.1);
    curve(g, ex2[0] - 2, ex2[1] - 2.8, ex2[0], ex2[1] - 3.6, ex2[0] + 2, ex2[1] - 2.8, css(mute('#e6e2da')), 1.0);
    line(g, [cx - 1.5, cy + 4.8, cx + .4, cy + 5.4], css(sh1(skin)), .5);
  }
  if (style && style.ray && !shut) S.eyeOrigins = [ex, ex2];
  if (pose === 'atk') { part(g, function (g) { g.moveTo(cx + 4, cy + 6.8); g.quadraticCurveTo(cx + 6, cy + 6.2, cx + 7.6, cy + 6.6); g.quadraticCurveTo(cx + 6.6, cy + 9.4, cx + 4.6, cy + 8.6); g.closePath(); }, '#7a3a3a', { sd: 0, hl: 0, ln: 0.6 }); }
  else curve(g, cx + 4.6, cy + 7.2, cx + 6, cy + 7.9, cx + 7.4, cy + 7.0, linec, 0.75);
  if (S.age !== 'elder') { g.fillStyle = 'rgba(214,110,110,.2)'; g.beginPath(); E(g, ex[0] - 1.2, ex[1] + 4.2, 1.9, 1.0); g.fill(); }
}
function headFront(g, S) {
  var C = S.C, h = S.head, hc = hairCol(S), skin = C('s'), f = isF(S), el = S.age === 'elder', male = !f;
  var cx = 31, cy = 24.5;
  if (DS.artHeadX && DS.artHeadX(g, S)) return;
  if (h === 'skull') {
    part(g, function (g) { blob(g, [18, 24, 20, 13, 31, 10, 42, 13, 45, 23, 43, 30, 39, 31, 38, 36, 30, 36, 28, 31, 20, 30]); }, C('l'), { sd: 2.6 });
    dot(g, 33.5, 25, 2.8, '#1e1824'); dot(g, 40.5, 24.6, 2.4, '#1e1824'); dot(g, 33.5, 25.3, 1.0, css(mute(S.pal.x || '#9fe0b0'))); dot(g, 40.5, 24.9, 0.9, css(mute(S.pal.x || '#9fe0b0')));
    for (var t = 0; t < 4; t++) line(g, [31 + t * 2.2, 33, 31 + t * 2.2, 35.4], '#4a4038', 0.5);
    line(g, [37, 29, 36, 30.6, 38, 30.6], '#3a3038', 0.6); headGear(g, S, C); return;
  }
  if (h === 'darkhood') {
    part(g, function (g) { blob(g, [21, 26, 25, 17, 35, 15.5, 43.5, 20, 44.5, 30, 38, 36.5, 26, 35.5]); }, mute(S.pal.z || '#1f1a2a'), { sd: 1.4, hl: 0 });
    var gx = mute(S.pal.x || '#b6ff5a'); dot(g, 34.5, 27, 2.3, css(gx, 0.25)); dot(g, 41.2, 26.8, 2, css(gx, 0.25)); part(g, el2(34.5, 27, 1.2, 1.6), gx, { sd: 0, hl: 0, ln: 0 }); part(g, el2(41.2, 26.8, 1.0, 1.4), gx, { sd: 0, hl: 0, ln: 0 });
    headGear(g, S, C); return;
  }

  part(g, function (g) { g.moveTo(17.6, 24); g.quadraticCurveTo(17.6, 10.8, 31, 10.8); g.quadraticCurveTo(44.6, 10.8, 44.6, 23.4); g.quadraticCurveTo(44.8, 33, 38.6, 36.4); g.quadraticCurveTo(33, 38.6, 26.4, 36.6); g.quadraticCurveTo(17.6, 33.4, 17.6, 24); g.closePath(); }, skin, { sd: 2.6, hl: 0.6 });
  if (!{ hood: 1, mask: 1, veil: 1, helm: 1, plume: 1, horned: 1 }[h]) part(g, el2(23.2, 27.2, 2.2, 2.8), skin, { sd: 0.8 });
  if (S.age === 'prime' && male && h !== 'mask') { g.fillStyle = css(sh1(skin), 0.45); g.beginPath(); g.moveTo(26, 34); g.quadraticCurveTo(33, 38.6, 41, 33.4); g.quadraticCurveTo(39, 37.4, 33, 37.8); g.quadraticCurveTo(28, 37.6, 26, 34); g.fill(); }
  face(g, S, cx, cy, 1);
  if (el && male && h !== 'mask') part(g, function (g) { g.moveTo(27, 32.5); g.quadraticCurveTo(33.5, 35, 41.5, 31); g.quadraticCurveTo(41, 38, 35, 40.5); g.quadraticCurveTo(29, 39.5, 27, 32.5); g.closePath(); }, mute('#e6e2da'), { sd: 1.4 });
  if (el) line(g, [37, 18.5, 40.5, 18.2], css(sh1(skin)), 0.5);

  if (!HAIRLESS[h] && !(h === 'wizhat' && false)) {
    part(g, function (g) {
      g.moveTo(16.8, 31); g.quadraticCurveTo(15.6, 9.6, 31, 9.4); g.quadraticCurveTo(45.6, 9.6, 45.4, 22);
      g.lineTo(43.6, 20.4); g.lineTo(42.6, 23); g.lineTo(39.8, 19.2); g.lineTo(37.4, 22.2); g.lineTo(34.6, 18.6); g.lineTo(31.6, 21.6); g.lineTo(28.8, 18.8); g.quadraticCurveTo(25.6, 22, 25.6, 26);
      if (f) { g.quadraticCurveTo(26.4, 33, 25, 39.5); g.quadraticCurveTo(22, 40, 20.5, 38); }
      else { g.lineTo(23.5, 29.5); g.lineTo(21.4, 33.2); }
      g.closePath();
    }, hc, { sd: 2.2, hl: 0.7, gl: function (g) { E(g, 26, 13.6, 4.2, 1.1, -0.35); } });
    curve(g, 33, 11.5, 30, 15, 29.2, 18.4, css(sh1(hc)), 0.6); curve(g, 38.5, 12, 37.6, 16, 37.6, 20, css(sh1(hc)), 0.55);
    if (f && S.head !== 'tiara' && S.head !== 'crown') part(g, function (g) { g.moveTo(18, 17); g.quadraticCurveTo(10, 18, 9.8, 26); g.quadraticCurveTo(12.6, 23, 16.6, 23.6); g.closePath(); }, hc, { sd: 1 });
  }
  if (h === 'bald') { g.fillStyle = css(lt(skin, 0.5), 0.8); g.beginPath(); E(g, 26, 14.6, 3.6, 1.6, -0.4); g.fill(); if (S.pal.b) dot(g, 33.5, 16.5, 0.95, css(mute(S.pal.b))); }
  if (h === 'knot') {      // 2.2.6 무투가: 민머리 위 상투와 붉은 끈
    g.fillStyle = css(lt(skin, 0.5), 0.8); g.beginPath(); E(g, 26, 14.8, 3.4, 1.5, -0.4); g.fill();
    g.fillStyle = css(sh1(skin), 0.35); g.beginPath(); E(g, 31, 13.2, 11, 3.2); g.fill();
    part(g, el2(30.6, 8.4, 4.2, 3.6), hc, { sd: 1.6, hl: 0.25 }); curve(g, 28, 7.2, 30.4, 5.8, 33, 7.4, css(lt(hc, 0.25)), 0.6); part(g, function (g) { RR(g, 27.2, 10.8, 6.6, 2, 0.9); }, C('r'), { sd: 0.4 });
  }
  headGear(g, S, C);
}
function el2(x, y, rx, ry, a) { return function (g) { E(g, x, y, rx, ry, a); }; }
function helmDome(g, metal, trim) {
  part(g, function (g) { g.moveTo(16, 33); g.lineTo(16, 23.5); g.ellipse(31, 23.5, 15, 13.6, 0, Math.PI, 2 * Math.PI); g.lineTo(46, 21.8); g.lineTo(30.5, 21.8); g.quadraticCurveTo(26.4, 22.4, 26, 27.5); g.lineTo(25.2, 34); g.closePath(); }, metal, { sd: 3, hl: 0.8, gl: function (g) { E(g, 24, 14.4, 3.4, 1.4, -0.5); } });
  part(g, function (g) { g.moveTo(30.2, 19.4); g.lineTo(46.2, 19.4); g.lineTo(46.2, 22.4); g.lineTo(30.2, 22.4); g.quadraticCurveTo(28.2, 22.6, 27.2, 24.6); g.lineTo(26.4, 21.6); g.quadraticCurveTo(27.6, 19.5, 30.2, 19.4); g.closePath(); }, trim, { sd: 0.8 });
  dot(g, 21, 26, 0.8, css(lt(trim, 0.3))); dot(g, 21, 30, 0.8, css(lt(trim, 0.3)));
}
function headGear(g, S, C) {
  var h = S.head, gc = S.gc ? mute(S.gc) : null;
  var metal = mute(S.pal.m || '#aab2c2'), trim = C('b');
  if (S.a && S.a.cat === 'heavy' && (h === 'helm' || h === 'plume' || h === 'horned')) { metal = mute(S.a.m[1]); trim = mute(S.a.acc); }
  if (h === 'helm' || h === 'plume' || h === 'horned') {
    if (h === 'horned') [[19, -1], [43, 1]].forEach(function (p) { part(g, function (g) { var x = p[0], d = p[1]; g.moveTo(x - 2.6 * d, 15); g.quadraticCurveTo(x + 4 * d, 9, x + 4.6 * d, 1.5); g.quadraticCurveTo(x + 6.4 * d, 10, x + 2.6 * d, 18); g.closePath(); }, mute(S.pal.w && S.cls !== 'mar' ? '#e2d6bc' : '#e2d6bc'), { sd: 1.3 }); });
    helmDome(g, metal, trim);
    if (h === 'plume' || gc) { var pc = gc || C('r'); part(g, function (g) { g.moveTo(30, 11); g.quadraticCurveTo(29, 3, 36, 1.6); g.quadraticCurveTo(31.6, 4.6, 33.4, 7.6); g.quadraticCurveTo(24, 3.4, 15.4, 10.6); g.quadraticCurveTo(20, 13, 21.6, 16.6); g.quadraticCurveTo(26, 10.6, 30, 11); g.closePath(); }, pc, { sd: 1.8 }); curve(g, 31, 5.5, 25, 7.4, 19, 11.8, css(sh1(pc)), 0.6); }
  } else if (h === 'crown') {
    var gold = mute(S.pal.i || '#d8b450');
    part(g, function (g) { g.moveTo(20.6, 15.6); g.lineTo(20, 7.6); g.lineTo(24.6, 11.2); g.lineTo(28.2, 4.6); g.lineTo(31.6, 10.4); g.lineTo(35.6, 4.8); g.lineTo(38.4, 11.2); g.lineTo(42.6, 7.4); g.lineTo(42.2, 15.8); g.quadraticCurveTo(31.4, 13.4, 20.6, 15.6); g.closePath(); }, gold, { sd: 1.4, hl: 0.7 });
    [[28.2, 6.4], [35.6, 6.6]].forEach(function (p) { dot(g, p[0], p[1], 0.85, css(lt(gold, 0.5))); });
    part(g, el2(31.6, 13.2, 1.5, 1.3), C('r'), { sd: 0.5, gl: function (g) { E(g, 31.1, 12.7, 0.45, 0.35); } }); part(g, el2(25, 13.6, 1.0, 1.0), '#5a8ac0', { sd: 0.3 });
    if (gc) part(g, el2(38.6, 13.6, 1.0, 1.0), gc, { sd: 0.3 });
  } else if (h === 'band' || h === 'circlet') {      // 2.2.6 무투가: 이마 띠 (뒤로 매듭) · 높은 단은 금 테 머리띠와 보석
    var bc = h === 'circlet' ? mute(S.pal.i || '#d8b450') : C('r');
    part(g, function (g) { g.moveTo(17.2, 18.6); g.quadraticCurveTo(31, 12.6, 45.6, 16.6); g.lineTo(45.4, 19.4); g.quadraticCurveTo(31, 15.6, 17.4, 21.6); g.closePath(); }, bc, { sd: 0.8, hl: h === 'circlet' ? 0.8 : 0.3 });
    if (h === 'circlet') { part(g, function (g) { g.moveTo(36.4, 13.4); g.lineTo(38.4, 16.2); g.lineTo(36.4, 19); g.lineTo(34.4, 16.2); g.closePath(); }, S.pal.c || '#e0525e', { sd: 0.6, gl: function (g) { E(g, 35.9, 15.4, 0.5, 0.7); } }); }
    else part(g, el2(18.2, 20.2, 1.8, 1.5), sh1(bc), { sd: 0.4 });
  } else if (h === 'tiara') {
    var tg = mute(S.pal.i || '#d8b450');
    part(g, function (g) { g.moveTo(22, 14.8); g.quadraticCurveTo(31, 9.6, 41.8, 14.4); g.lineTo(41.4, 16.2); g.quadraticCurveTo(31, 12, 22.4, 16.6); g.closePath(); }, tg, { sd: 0.5 });
    part(g, function (g) { g.moveTo(31.4, 7.6); g.lineTo(33.6, 11.6); g.lineTo(31.4, 14.2); g.lineTo(29.2, 11.6); g.closePath(); }, S.pal.b || '#62b0ee', { sd: 0.7 });
  } else if (h === 'hood' || h === 'mask') {
    var hcC = C('a');
    part(g, function (g) { g.moveTo(15.5, 26); g.quadraticCurveTo(14, 14, 25, 9.8); g.quadraticCurveTo(38, 7, 45.4, 17.4); g.quadraticCurveTo(47.6, 25, 45.6, 28.2); g.quadraticCurveTo(45, 18.6, 34, 17.4); g.quadraticCurveTo(26.6, 17.6, 25.6, 26); g.quadraticCurveTo(25.2, 33, 27, 37.8); g.quadraticCurveTo(19, 38, 16.6, 33.8); g.closePath(); }, hcC, { sd: 2.6, gl: function (g) { E(g, 22, 13.4, 3.2, 1.3, -0.5); } });
    curve(g, 18.6, 30, 19.6, 20, 27, 13.6, css(sh1(hcC)), 0.6);
    if (h === 'mask') part(g, function (g) { g.moveTo(26, 28.4); g.quadraticCurveTo(36, 30.6, 45.4, 27.2); g.quadraticCurveTo(45, 34.8, 38.6, 37.2); g.quadraticCurveTo(31, 39.2, 26.6, 36.6); g.closePath(); }, mute(S.pal.O || '#3a3048'), { sd: 1.2 });
  } else if (h === 'veil') {
    var vc = C('a');
    part(g, function (g) { g.moveTo(16, 30); g.quadraticCurveTo(14.6, 11, 31, 9.4); g.quadraticCurveTo(46.6, 9.6, 46, 25); g.quadraticCurveTo(43.6, 18.4, 36, 17.6); g.quadraticCurveTo(27.4, 17.2, 25.6, 25.6); g.quadraticCurveTo(25, 34, 27.6, 40); g.quadraticCurveTo(19, 41, 16, 30); g.closePath(); }, vc, { sd: 2.6 });
    part(g, function (g) { g.moveTo(25.4, 21.5); g.quadraticCurveTo(33, 15.4, 45.8, 19.6); g.lineTo(46, 22.4); g.quadraticCurveTo(34, 18.6, 25.8, 24.6); g.closePath(); }, C('b'), { sd: 0.5 });
  } else if (h === 'tricorn') {
    var tc = C('h');
    part(g, function (g) { blob(g, [21, 13, 26, 4.6, 36, 4.6, 41.6, 13]); }, tc, { sd: 1.6 });
    part(g, function (g) { g.moveTo(11.6, 14.2); g.quadraticCurveTo(14, 9.2, 19, 12.4); g.quadraticCurveTo(31, 7.6, 43, 12.4); g.quadraticCurveTo(48.6, 9.6, 50.4, 14.4); g.quadraticCurveTo(31, 20.6, 11.6, 14.2); g.closePath(); }, tc, { sd: 1.2, hl: 0.6 });
    curve(g, 14, 13.8, 31, 18.2, 48, 13.8, css(C('b')), 0.9); part(g, el2(33, 13.6, 1.5, 1.4), C('B') || C('b'), { sd: 0.4 });
  } else if (h === 'mitre') {
    var mc = C('h');
    part(g, function (g) { g.moveTo(21.4, 15.6); g.quadraticCurveTo(21, 6, 31.2, -0.4); g.quadraticCurveTo(41.6, 6, 41.2, 15.6); g.quadraticCurveTo(31.2, 13.4, 21.4, 15.6); g.closePath(); }, mc, { sd: 2 });
    part(g, function (g) { RR(g, 30, 2.4, 2.6, 11, 1); RR(g, 27, 5.8, 8.6, 2.4, 1); }, C('b'), { sd: 0.6 });
    part(g, function (g) { g.moveTo(21.2, 14.2); g.quadraticCurveTo(31.2, 12, 41.4, 14.2); g.lineTo(41.4, 16.6); g.quadraticCurveTo(31.2, 14.4, 21.2, 16.6); g.closePath(); }, C('b'), { sd: 0.4 });
  } else if (h === 'wizhat') {
    var wc = C('a'), pose = S.pose;
    part(g, function (g) { g.moveTo(20, 15); g.quadraticCurveTo(22, 6, 26.4, 3); g.quadraticCurveTo(21 - (pose === 'hit' ? 3 : 0), 3.6, 12.6 - (pose === 'atk' ? 1.6 : 0), 4.4); g.quadraticCurveTo(26, -1.4, 33.6, 3.4); g.quadraticCurveTo(39, 7, 42, 15); g.closePath(); }, wc, { sd: 2.6, gl: function (g) { E(g, 25, 6.5, 1.2, 3.2, 0.4); } });
    part(g, function (g) { g.moveTo(8.6, 16.4); g.quadraticCurveTo(15, 11.6, 31, 12.4); g.quadraticCurveTo(47, 11.8, 52.6, 16.2); g.quadraticCurveTo(31, 22, 8.6, 16.4); g.closePath(); }, wc, { sd: 1.4, hl: 0.6 });
    part(g, function (g) { g.moveTo(19.6, 12.6); g.quadraticCurveTo(31, 10, 42.4, 12.6); g.lineTo(42.8, 15.2); g.quadraticCurveTo(31, 12.8, 19.4, 15.2); g.closePath(); }, C('b'), { sd: 0.5 });
    part(g, function (g) { poly(g, [30.6, 9.6, 31.6, 11.6, 33.6, 12, 32, 13.2, 32.4, 15.2, 30.6, 14.1, 28.8, 15.2, 29.2, 13.2, 27.6, 12, 29.6, 11.6]); }, S.pal.c || '#d8b450', { sd: 0.4, hl: 0, ln: 0.5 });
  } else if (h === 'darkhood') {
    var dc = C('a');
    part(g, function (g) { g.moveTo(14.6, 30); g.quadraticCurveTo(12, 10, 28, 6.2); g.quadraticCurveTo(36, 4.8, 41, 9); g.quadraticCurveTo(44, 7, 47, 3.6); g.quadraticCurveTo(48, 10, 46.6, 15); g.quadraticCurveTo(49, 24, 46, 33); g.quadraticCurveTo(44.6, 22, 36, 18.4); g.quadraticCurveTo(26, 17, 23.6, 27); g.quadraticCurveTo(23, 34, 25, 40); g.quadraticCurveTo(17, 39, 14.6, 30); g.closePath(); }, dc, { sd: 2.8 });
    curve(g, 18, 32, 17.6, 18, 27, 10, css(sh1(dc)), 0.6);
    if (S.pal.b) curve(g, 23.4, 33, 25, 19, 38, 17.6, css(mute(S.pal.b)), 0.8);
  }
}
DS.artFace = face;
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var T = DS.artTools, part = T.part, mute = T.mute, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink;
var HT = DS.artHumanTools, circ = HT.circ, el = HT.el, cap = HT.cap;
var MAT = DS.artMAT, ACC = DS.artACC;



function horse(g, H, back) {
  var c = mute(H.c), mn = mute(H.mane || H.c), st = H.step || 0, at = H.pose === 'atk', ht = H.pose === 'hit';
  if (back) {      // 뒤 날개·꼬리 (탄 사람보다 먼저)
    part(g, function (g) { g.moveTo(15.5, 40); g.quadraticCurveTo(7, 41, 6.6, 50); g.quadraticCurveTo(8, 56, 5.4, 59); g.quadraticCurveTo(12, 57.6, 12.4, 50.6); g.quadraticCurveTo(13.6, 46, 17, 45); g.closePath(); }, mn, { sd: 1.8 });
    if (H.wings) bigWing(g, mute(H.wings), 26, 38, 1, H.pose, true);
    return;
  }
  var legs = H.fly ? [[19, 0, 1], [23.5, 0, 0], [39.5, 0, 1], [44, 0, 0]] : [[19.5, st === 1 ? 2.2 : 0, 1], [24, st === 2 ? 2.2 : 0, 0], [39.5, st === 2 ? 2.2 : 0, 1], [44, st === 1 ? 2.2 : 0, 0]];
  legs.forEach(function (L) { if (!L[2]) return; leg(L[0], L[1], sh1(c)); });

  part(g, function (g) { blob(g, [15, 44, 17, 37.4, 28, 36, 40, 36.6, 46.6, 40.4, 46, 48, 38, 51.4, 26, 51.6, 17, 50]); }, c, { sd: 3.4, gl: function (g) { E(g, 24, 39, 4, 1.1, -0.08); } });
  if (H.cloth) {
    part(g, function (g) { g.moveTo(17, 40); g.quadraticCurveTo(28, 37, 41, 38.4); g.lineTo(42.4, 50); g.quadraticCurveTo(38, 54, 36, 51.8); g.quadraticCurveTo(32, 55.6, 29, 52); g.quadraticCurveTo(25, 55.6, 22, 52); g.quadraticCurveTo(18, 54, 16, 50); g.closePath(); }, mute(H.cloth), { sd: 2.6 });
    curve(g, 16.6, 49.6, 29, 52.6, 42.2, 49.2, css(mute(H.trim || '#d8b450')), 1.0);
    for (var i = 0; i < 3; i++) dot(g, 22 + i * 7, 46, 1.0, css(mute(H.trim || '#d8b450')));
  }
  legs.forEach(function (L) { if (L[2]) return; leg(L[0], L[1], c); });

  var hy = at ? 1.6 : ht ? -2 : 0, hx = at ? 1.4 : ht ? -1 : 0;
  part(g, function (g) { g.moveTo(37.4, 40); g.quadraticCurveTo(40, 30 + hy, 45 + hx, 24 + hy); g.lineTo(51 + hx, 27 + hy); g.quadraticCurveTo(48, 35, 46, 43); g.closePath(); }, c, { sd: 2.2 });
  part(g, function (g) { blob(g, [43 + hx, 24.6 + hy, 47 + hx, 20.6 + hy, 52 + hx, 22.4 + hy, 58.6 + hx, 29.4 + hy, 58 + hx, 33 + hy, 54.6 + hx, 33.4 + hy, 47.6 + hx, 29.6 + hy]); }, c, { sd: 2, hl: 0.7 });
  part(g, el(57 + hx, 31.6 + hy, 2.2, 1.8), lt(c, 0.12), { sd: 0.6, hl: 0 });
  dot(g, 57.4 + hx, 31 + hy, 0.5, css(ink(c)));
  part(g, function (g) { g.moveTo(46.6 + hx, 22 + hy); g.lineTo(46.2 + hx, 16.4 + hy); g.lineTo(49.4 + hx, 21 + hy); g.closePath(); }, c, { sd: 0.8 });
  dot(g, 51.2 + hx, 25.4 + hy, 1.25, '#2a2030'); dot(g, 50.8 + hx, 24.9 + hy, 0.45, 'rgba(255,250,240,.9)');

  part(g, function (g) { g.moveTo(45.4 + hx, 21 + hy); g.quadraticCurveTo(41, 22, 38.6, 30); g.quadraticCurveTo(37, 35, 35.6, 39); g.quadraticCurveTo(39, 36, 40, 34); g.quadraticCurveTo(41, 30, 43, 28.6); g.quadraticCurveTo(43, 25, 46.6 + hx, 24 + hy); g.closePath(); }, mn, { sd: 1.4 });
  if (H.helm) { part(g, function (g) { blob(g, [45.4 + hx, 21.8 + hy, 49 + hx, 20.4 + hy, 54 + hx, 23.6 + hy, 56.4 + hx, 28.6 + hy, 52 + hx, 27.6 + hy, 47 + hx, 26.8 + hy]); }, mute(H.helm), { sd: 1, gl: function (g) { E(g, 49 + hx, 22 + hy, 1.4, 0.6); } }); }
  if (H.horn) part(g, function (g) { g.moveTo(48.6 + hx, 21.6 + hy); g.lineTo(55 + hx, 12 + hy); g.lineTo(50.8 + hx, 22.6 + hy); g.closePath(); }, mute(H.horn), { sd: 0.6, hl: 0.4 });

  line(g, [52 + hx, 29.6 + hy, 44, 36.6], css(mute('#4a3428')), 0.6);
  function leg(x, up, col) {
    part(g, function (g) { g.moveTo(x - 2.4, 45); g.lineTo(x + 2.4, 45); g.lineTo(x + 1.8, 58.6 - up); g.lineTo(x - 1.8, 58.6 - up); g.closePath(); }, col, { sd: 1 });
    part(g, function (g) { RR(g, x - 2.2, 57.6 - up, 4.6, 3.6, 1.2); }, mute('#4a3a34'), { sd: 0.6, hl: 0.3 });
  }
}
function bigWing(g, c, x, y, s, pose, far) {      // 깃털 큰 날개 (천마·매·배틀마스터)
  g.save(); g.translate(x, y); g.scale(s * (far ? 0.86 : 1), s); g.rotate(far ? 0.12 : -0.05);
  var col = far ? sh1(c) : c;
  part(g, function (g) { g.moveTo(2, 2); g.quadraticCurveTo(-4, -14, -14, -24); g.quadraticCurveTo(-22, -27, -27, -22); g.quadraticCurveTo(-22, -20, -24, -15); g.quadraticCurveTo(-19, -14, -20.6, -9); g.quadraticCurveTo(-15, -8.4, -16, -3.6); g.quadraticCurveTo(-11, -3.6, -10.6, 0.6); g.quadraticCurveTo(-5, 0, 2, 6); g.closePath(); }, col, { sd: 2.6 });
  curve(g, -2, 0, -10, -12, -21, -21, css(sh1(col)), 0.6); curve(g, -5, 2, -12, -4, -18, -10, css(sh1(col)), 0.5);
  g.restore();
}
function membrane(g, c, x, y, s, far) {      // 박쥐 날개 (용)
  g.save(); g.translate(x, y); g.scale(s * (far ? 0.86 : 1), s); g.rotate(far ? 0.15 : 0);
  var col = far ? sh1(c) : c, bone = sh2(c);
  part(g, function (g) { g.moveTo(2, 2); g.lineTo(-6, -22); g.quadraticCurveTo(-12, -27, -25, -24); g.quadraticCurveTo(-21, -19, -24, -12); g.quadraticCurveTo(-19, -12, -19, -5); g.quadraticCurveTo(-14, -5.6, -12, 0); g.quadraticCurveTo(-6, -1, 2, 6); g.closePath(); }, col, { sd: 2.4 });
  line(g, [1, 3, -6, -22, -25, -24], css(bone), 1.1); line(g, [-6, -22, -24, -12], css(bone), 0.7); line(g, [-6, -22, -19, -5], css(bone), 0.7);
  g.restore();
}

function rider(g, S, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s); g.translate(-31, -51);
  S.ride = 1; DS.artHuman(g, S);
  g.restore();
}

function hawk(g, B, back) {
  var c = mute(B.c), w = mute(B.w || B.c), belly = lt(c, 0.35);
  if (back) { bigWing(g, w, 30, 40, 1.1, B.pose, true); part(g, function (g) { g.moveTo(18, 44); g.lineTo(5, 47); g.lineTo(6.4, 51); g.lineTo(4.6, 54); g.lineTo(18, 50.6); g.closePath(); }, sh1(c), { sd: 1.4 }); return; }
  part(g, function (g) { blob(g, [16, 46, 22, 38.4, 34, 37.6, 44, 40, 47, 46, 42, 52, 30, 54, 20, 51.4]); }, c, { sd: 3 });
  part(g, function (g) { blob(g, [28, 48.6, 36, 44.6, 44, 45.6, 42, 51, 34, 53]); }, belly, { sd: 1.2, hl: 0 });
  [[30, 53], [37, 52.6]].forEach(function (p) { line(g, [p[0], p[1], p[0] + 1, p[1] + 4.6], css(mute('#c8a040')), 1.2); line(g, [p[0] - 1, p[1] + 4.6, p[0] + 3, p[1] + 4.6], css(mute('#c8a040')), 1.0); });
  part(g, function (g) { blob(g, [40, 40, 42, 32, 48, 28.6, 54, 31, 54.6, 37, 49, 42]); }, c, { sd: 1.8 });
  part(g, function (g) { g.moveTo(53, 31.4); g.quadraticCurveTo(59.6, 31.6, 59, 37); g.quadraticCurveTo(57.6, 35, 54.6, 35.6); g.closePath(); }, mute('#d8b048'), { sd: 0.8 });
  dot(g, 50.6, 32.2, 1.3, '#2a2030'); dot(g, 50.2, 31.7, 0.45, 'rgba(255,250,240,.9)'); line(g, [48, 30.4, 52.6, 30.6], css(sh2(c)), 0.7);
  if (B.crest) part(g, function (g) { g.moveTo(46, 29.6); g.quadraticCurveTo(42, 23, 38, 24.6); g.quadraticCurveTo(42, 26, 43.6, 31); g.closePath(); }, mute(B.crest), { sd: 0.8 });
  bigWing(g, w, 32, 41, 1.15, B.pose, false);
}

function dragon(g, D, back) {
  var c = mute(D.c), belly = mute(D.belly || '#e0cc9a'), wc = mute(D.wing || D.c), st = D.step || 0;
  if (back) {
    membrane(g, wc, 28, 40, 1.12, true);
    part(g, function (g) { g.moveTo(17, 44); g.quadraticCurveTo(6, 44, 4.4, 52); g.quadraticCurveTo(3.6, 57, 8.6, 58.6); g.quadraticCurveTo(6.6, 54, 9, 51.6); g.quadraticCurveTo(12, 49.6, 18, 50.4); g.closePath(); }, sh1(c), { sd: 1.6 });
    part(g, function (g) { poly(g, [8.6, 58.6, 4, 61, 6.6, 56]); }, sh2(c), { sd: 0, hl: 0 });
    return;
  }
  [[22, 1], [40, 1]].forEach(function (L) { part(g, cap(L[0], 48, L[0] - 1, 57, 2.2), sh1(c), { sd: 0.8 }); });
  part(g, function (g) { blob(g, [15, 46, 19, 39, 30, 37, 41, 38.4, 46, 43, 44, 50, 33, 53, 22, 52.4]); }, c, { sd: 3.2 });
  part(g, function (g) { blob(g, [24, 50.4, 33, 47.4, 42, 46.6, 43, 50, 33, 53]); }, belly, { sd: 1, hl: 0 });
  for (var i = 0; i < 3; i++) line(g, [28 + i * 4.6, 48.6 - i * 0.6, 28.6 + i * 4.6, 52.4 - i * 0.4], css(sh1(belly)), 0.5);
  for (i = 0; i < 4; i++) part(g, function (g) { var x = 20 + i * 5; poly(g, [x, 38.4 - i * 0.3, x + 2, 34.4 - i * 0.3, x + 4, 38 - i * 0.3]); }, sh1(c), { sd: 0, hl: 0, ln: 0.6 });
  [[25, 1], [43, 1]].forEach(function (L) { part(g, cap(L[0], 48, L[0] + 0.6, 57.4, 2.4), c, { sd: 1 }); part(g, el(L[0] + 1.6, 58.4, 3, 1.7), sh1(c), { sd: 0.5 }); });

  part(g, function (g) { g.moveTo(37.6, 41); g.quadraticCurveTo(42, 30, 47.6, 25); g.lineTo(52.6, 28.6); g.quadraticCurveTo(48, 34, 46, 44); g.closePath(); }, c, { sd: 2 });
  part(g, function (g) { blob(g, [44.6, 25.6, 48, 20.4, 54, 21.6, 60.6, 26, 60.6, 29.6, 55, 31.4, 49, 30.6]); }, c, { sd: 1.8, hl: 0.7 });
  line(g, [53, 29.4, 60, 28.6], css(ink(c)), 0.6); dot(g, 59, 26, 0.5, css(ink(c)));
  part(g, function (g) { g.moveTo(47.6, 21.6); g.quadraticCurveTo(44, 15, 39, 14.4); g.quadraticCurveTo(43, 18, 45.6, 23.6); g.closePath(); }, mute(D.horn || '#e2d6bc'), { sd: 0.6 });
  part(g, function (g) { g.moveTo(50.4, 20.8); g.quadraticCurveTo(48.6, 14, 44.6, 11.6); g.quadraticCurveTo(47.6, 16, 48.6, 21.4); g.closePath(); }, mute(D.horn || '#e2d6bc'), { sd: 0.6 });
  dot(g, 52.4, 24.4, 1.3, css(mute(D.eye || '#e0b040'))); line(g, [52.4, 23.2, 52.4, 25.6], '#2a2030', 0.6); line(g, [50.4, 22.6, 54.6, 22.8], css(sh2(c)), 0.7);
  membrane(g, wc, 30, 41, 1.12, false);
}

function griffin(g, P, step, pose) {
  var c = mute(P.a), f = mute(P.c), w = mute(P.p);
  bigWing(g, w, 28, 40, 1.0, pose, true);
  part(g, function (g) { g.moveTo(16, 44); g.quadraticCurveTo(7, 42, 6, 50); g.quadraticCurveTo(9, 48, 11.4, 50.4); g.quadraticCurveTo(13, 47, 17, 48); g.closePath(); }, c, { sd: 1 });
  part(g, function (g) { blob(g, [5.4, 49.6, 7.6, 47.4, 9.6, 49.6, 7.6, 52.6]); }, sh1(c), { sd: 0.5 });
  [[20, step === 1 ? 2 : 0], [36, step === 2 ? 2 : 0]].forEach(function (L) { part(g, cap(L[0], 47, L[0], 58 - L[1], 2.1), sh1(c), { sd: 0.6 }); });
  part(g, function (g) { blob(g, [15, 46, 19, 39.4, 30, 38.6, 41, 40, 44, 46, 40, 51.6, 28, 52.6, 18, 51]); }, c, { sd: 3 });
  [[23.6, step === 2 ? 2 : 0], [40, step === 1 ? 2 : 0]].forEach(function (L, i) { part(g, cap(L[0], 48, L[0] + 0.4, 58.4 - L[1], 2.3), c, { sd: 0.9 }); if (i) { line(g, [L[0] - 1, 60.4 - L[1], L[0] + 3.6, 60.4 - L[1]], css(mute('#c8a040')), 1.4); } else part(g, el(L[0] + 1.2, 59.6 - L[1], 2.8, 1.6), sh1(c), { sd: 0.5 }); });
  part(g, function (g) { blob(g, [37, 44, 39, 34, 45, 27.6, 52, 28.4, 54, 35, 50, 42, 43, 46]); }, f, { sd: 2.2 });
  part(g, function (g) { g.moveTo(52, 30); g.quadraticCurveTo(59.6, 30, 59, 36.4); g.quadraticCurveTo(57, 34, 53.6, 35); g.closePath(); }, mute('#d8b048'), { sd: 0.8 });
  part(g, function (g) { g.moveTo(44, 29); g.lineTo(42.6, 22.6); g.lineTo(46.6, 27.6); g.closePath(); }, f, { sd: 0.5 });
  dot(g, 49.6, 31.4, 1.35, '#2a2030'); dot(g, 49.2, 30.9, 0.45, 'rgba(255,250,240,.9)'); line(g, [47, 29.6, 52, 29.8], css(sh2(f)), 0.7);
  bigWing(g, w, 31, 42, 1.0, pose, false);
  if (P.gc) part(g, function (g) { g.moveTo(45, 28.6); g.quadraticCurveTo(41, 21, 36.4, 22.6); g.quadraticCurveTo(41, 24.6, 42.6, 30); g.closePath(); }, mute(P.gc), { sd: 0.8 });
}

function merman(g, P, step, pose, grade, gc) {
  var c = mute(P.a), fin = mute(P.e), finD = mute(P.E), bel = lt(c, 0.35), at = pose === 'atk', ht = pose === 'hit';
  var lean = at ? 0.1 : ht ? -0.14 : 0, sw = step ? (step === 1 ? -1.2 : 1.2) : 0;
  part(g, function (g) { g.moveTo(25, 48); g.quadraticCurveTo(22, 57, 28, 59.6); g.quadraticCurveTo(36, 61.6, 44, 58 + sw); g.lineTo(49.6, 54 + sw); g.lineTo(48.4, 61.4 + sw); g.lineTo(42, 61.6); g.quadraticCurveTo(30, 63.4, 22.4, 59.8); g.quadraticCurveTo(17, 55, 21, 47); g.closePath(); }, c, { sd: 2.4 });
  part(g, function (g) { g.moveTo(44, 58 + sw); g.lineTo(52, 51.6 + sw); g.lineTo(50.6, 58 + sw); g.lineTo(53.4, 63 + sw); g.lineTo(44.6, 61); g.closePath(); }, fin, { sd: 1 });
  g.save(); g.translate(31, 52); g.rotate(lean); g.translate(-31, -52);
  part(g, cap(23.4, 40, 20, 47, 2.3), sh1(c), { sd: 0.8 });
  part(g, function (g) { blob(g, [21, 41, 24, 36.6, 38, 36.4, 41.6, 41, 40, 50, 31, 52.6, 22.4, 50]); }, c, { sd: 3 });
  part(g, function (g) { blob(g, [26, 42, 31, 39.6, 36.6, 42, 36, 49, 31, 51, 26.4, 49]); }, bel, { sd: 1, hl: 0 });
  for (var i = 0; i < 3; i++) line(g, [27, 43 + i * 2.6, 35.6, 43 + i * 2.6], css(sh1(bel)), 0.5);
  part(g, function (g) { RR(g, 21.4, 47.4, 19.4, 2.6, 1.2); }, mute(P.g || '#cdd5e3'), { sd: 0.6 });

  part(g, function (g) { g.moveTo(22, 22); g.quadraticCurveTo(20, 10.4, 30.6, 9.8); g.quadraticCurveTo(29, 6, 35, 4.6); g.quadraticCurveTo(33.6, 8, 36.4, 10.6); g.quadraticCurveTo(42, 13, 42.6, 18); g.closePath(); }, fin, { sd: 1.6 });
  part(g, function (g) { blob(g, [18.6, 25, 20.6, 14.6, 31, 11.6, 42, 14.6, 46.6, 23, 47, 30, 42, 35.6, 31, 37.4, 22, 34]); }, c, { sd: 2.8, hl: 0.6 });
  part(g, function (g) { blob(g, [33, 30, 40, 28.6, 46.6, 29.6, 45, 34.4, 38, 36.4]); }, bel, { sd: 0.8, hl: 0 });
  part(g, function (g) { g.moveTo(21, 22); g.lineTo(13.6, 18.4); g.lineTo(15.6, 23.6); g.lineTo(13, 27.4); g.lineTo(21, 28); g.closePath(); }, finD, { sd: 0.8 });
  dot(g, 37.6, 22.6, 2.2, '#2a2030'); dot(g, 43.4, 22.4, 1.8, '#2a2030'); dot(g, 37, 21.8, 0.7, 'rgba(255,250,240,.9)'); dot(g, 43, 21.7, 0.55, 'rgba(255,250,240,.9)');
  curve(g, 40, 31.6, 42.6, 32.6, 45, 31.4, css(ink(bel)), 0.7);
  for (i = 0; i < 3; i++) curve(g, 23 + i * 2.6, 28, 24 + i * 2.6, 26.4, 25 + i * 2.6, 28, css(sh1(c)), 0.5);
  if (gc) part(g, function (g) { g.moveTo(31, 10.4); g.quadraticCurveTo(30, 3, 37, 1.6); g.quadraticCurveTo(33, 5, 34.4, 10); g.closePath(); }, mute(gc), { sd: 0.6 });
  var hand = at ? [48, 42] : ht ? [42, 45] : [44.6, 47.4];
  var wd = { cat: 'lance', kind: 'trident', t: 3 + grade, m: MAT[Math.min(10, 2 + grade)], acc: ACC[Math.min(10, 2 + grade)], gem: '#62b0ee', grade: 0 };
  g.save(); g.translate(hand[0], hand[1]); g.rotate(at ? 1.25 : ht ? -0.5 : 0); DS.artWeapon(g, wd); g.restore();
  part(g, cap(39.4, 39.6, hand[0], hand[1], 2.3), c, { sd: 1 });
  part(g, circ(hand[0], hand[1], 2.2), c, { sd: 0.7 });
  g.restore();
  return wd;
}

function golem(g, P, step, pose, gc) {
  var c = mute(P.m), d = mute(P.M), x = mute(P.x), at = pose === 'atk', ht = pose === 'hit', sx = at ? 1.6 : ht ? -1.6 : 0;
  [[24, step === 1 ? 2 : 0], [37, step === 2 ? 2 : 0]].forEach(function (L) { part(g, function (g) { blob(g, [L[0] - 4.6, 52 - L[1], L[0] + 4.6, 51 - L[1], L[0] + 5.6, 61.6 - L[1], L[0] - 5, 61.6 - L[1]]); }, d, { sd: 1.4 }); });
  g.save(); g.translate(sx, ht ? 1 : 0);
  part(g, function (g) { blob(g, [13, 40, 14, 30, 22, 25, 33, 23.6, 44, 26, 50, 33, 50, 44, 44, 53, 31, 55.6, 18, 53]); }, c, { sd: 4, gl: function (g) { E(g, 21, 30, 3.4, 1.4, -0.6); } });
  [[19, 38, 24, 46], [33, 30, 41, 35], [36, 44, 44, 41], [26, 49, 30, 53]].forEach(function (l) { line(g, l, css(sh2(c)), 0.8); });
  part(g, function (g) { blob(g, [5.6, 37, 8, 31, 15, 30, 18, 36, 16, 46, 10, 48, 6, 44]); }, d, { sd: 2 });
  part(g, function (g) { blob(g, [28, 17, 31, 10, 40, 8.6, 47, 13, 47.4, 21, 41, 26, 32, 25.4]); }, c, { sd: 2.4 });
  dot(g, 37.6, 17.4, 2.6, css(x, 0.3)); dot(g, 44, 17, 2.2, css(x, 0.3)); dot(g, 37.6, 17.4, 1.3, css(x)); dot(g, 44, 17, 1.1, css(x));
  part(g, function (g) { poly(g, [28, 37, 31.6, 33.4, 35, 37, 31.6, 41]); }, x, { sd: 0, hl: 0, ln: 0.6 });
  dot(g, 31.6, 37.2, 3.4, css(x, 0.18));
  var hx = at ? 54 : 49, hy = at ? 38 : 45;
  part(g, function (g) { blob(g, [hx - 6, hy - 6, hx + 1, hy - 8, hx + 6, hy - 2, hx + 4, hy + 6, hx - 4, hy + 6]); }, d, { sd: 2 });
  if (gc) part(g, function (g) { poly(g, [30, 10.6, 33, 3.6, 34.6, 10]); }, mute(gc), { sd: 0.5 });
  g.restore();
}
DS.artBeasts = { horse: horse, hawk: hawk, dragon: dragon, griffin: griffin, merman: merman, golem: golem, bigWing: bigWing, membrane: membrane, rider: rider };


function L(head, body, items, pal) { return [head, body, items, pal]; }
var CAVP = [{ a: '#b5814f', A: '#7f5632', h: '#a8754a', H: '#6f4a2c' }, { a: '#5b8fd6', A: '#3a62a8', h: '#a8754a', H: '#6f4a2c' },
  { a: '#cdd5e3', A: '#8f9ab3', h: '#f1ead9', H: '#cfc4a8', m: '#ffffff', M: '#cdd5e3' }, { a: '#c0525e', A: '#8a3040', h: '#3a3350', H: '#262036' },
  { a: '#e8bb45', A: '#b07f2a', h: '#f1ead9', H: '#cfc4a8', m: '#f6cf57', M: '#c08f2c' }, { a: '#7d55c0', A: '#4f3288', h: '#f1ead9', H: '#cfc4a8', m: '#f6cf57', M: '#c08f2c' },
  { a: '#f7f2e6', A: '#cfc6ae', h: '#e8bb45', H: '#b07f2a', m: '#f6cf57', M: '#c08f2c', w: '#c9f1ff' }];
var CAVQ = [null, null, { q: '#5b8fd6' }, { q: '#8a3040', r: '#f6cf57' }, { q: '#c0525e' }, { q: '#f6cf57', r: '#ffffff' }, { q: '#62b0ee' }];
var HORSE = ['#8a5a36', '#a8754a', '#e9e2d6', '#3a3350', '#e9e2d6', '#d8d0c4', '#efe8dc'], MANE = ['#4a3020', '#5e3a22', '#c8bca8', '#1e1a26', '#d8b450', '#7d55c0', '#d8b450'];
var FLYP = [{ a: '#c86a8a', A: '#8f4462', b: '#f0e0a0', mount: 'hawk', c: '#a8784a', w: '#8a6040', cr: '#c86a8a' },
  { a: '#5b8fd6', A: '#3a62a8', b: '#d8b450', mount: 'peg', c: '#efe8dc', w: '#f4efe6', mane: '#c8d4e4' },
  { a: '#d890a8', A: '#a86880', b: '#d8b450', mount: 'peg', c: '#f4f0ea', w: '#f6f2ea', mane: '#e8c870', horn: '#e8c870' },
  { a: '#cdd5e3', A: '#8f9ab3', b: '#b8404c', mount: 'dragon', c: '#4f9a86', wing: '#3d7a6e', belly: '#d9d08a' },
  { a: '#3a3350', A: '#262036', b: '#d8b450', mount: 'dragon', c: '#b84a36', wing: '#8a3428', belly: '#e0b070' },
  { a: '#d8b450', A: '#a07a30', b: '#ffffff', mount: 'dragon', c: '#36304a', wing: '#4a2f3e', belly: '#c08a54', eye: '#e04a5a', horn: '#d8b450' }];
var BMP = [{ a: '#e8bb45', A: '#b07f2a', h: '#3a3350', m: '#f6cf57', q: '#c0525e', w: '#d8d0c8' }, { a: '#f7f2e6', A: '#cfc6ae', h: '#c0525e', m: '#f6cf57', q: '#f6cf57', w: '#f4efe6' },
  { a: '#2b2440', A: '#1b1626', h: '#f7f2e6', m: '#ff4d6d', q: '#b8404c', w: '#3a3048', s: '#f3c9a1' }];
var HUM = {      // LOOKP 에 없는 사람 모습 (합일 8~10단)
  tm_8: L('hood', 'armor', ['mwing', 'cape', 'trident'], { a: '#3fa88a', A: '#27705c', b: '#f6cf57', q: '#2f86a6', Q: '#1f5d78', w: '#f6cf57' }),
  tm_9: L('horned', 'armor', ['mwing', 'cape', 'lbow'], { a: '#e8bb45', A: '#b07f2a', b: '#ffffff', q: '#3fa88a', Q: '#27705c', w: '#ffffff' }),
  tm_10: L('crown', 'armor', ['mwing2', 'cape', 'lbow'], { a: '#f7f2e6', A: '#cfc6ae', b: '#62b0ee', q: '#e8bb45', Q: '#b07f2a', h: '#3fa88a', H: '#27705c', w: '#9fe8ec' }),
  mm_8: L('wizhat', 'robe', ['mwing', 'cape', 'orb'], { a: '#e8bb45', A: '#b07f2a', b: '#8d6be0', q: '#8d6be0', Q: '#5f41ad', c: '#ffffff', C: '#b181e6' }),
  mm_9: L('crown', 'robe', ['mwing', 'cape', 'orb'], { a: '#8d6be0', A: '#5f41ad', b: '#f6cf57', q: '#f7f2e6', Q: '#cfc6ae', c: '#fff0a0', C: '#f6cf57', h: '#f7f2e6', H: '#cfc6ae' }),
  mm_10: L('crown', 'robe', ['mwing2', 'cape', 'orb'], { a: '#f7f2e6', A: '#cfc6ae', b: '#f6cf57', q: '#f6cf57', Q: '#c08f2c', c: '#ffffff', C: '#9fe8ec', h: '#b181e6', H: '#7446ad' }),

  fighter: L('helm', 'armor', ['sword', 'shield'], { a: '#6f8fc0', A: '#4a6494' }), knight: null, hawk: null,
  captain: L('tricorn', 'tunic', ['trident'], { a: '#2f86a6', A: '#1f5d78', h: '#5e3a22' }), sniper: L('hood', 'tunic', ['bow'], { a: '#5fae5a', A: '#3a7d42' }),
  magician: L('wizhat', 'robe', ['staff'], { a: '#8d6be0', A: '#5f41ad', c: '#ff9de1' }), monk: L('bald', 'tunic', ['beads'], { a: '#f09a4a', A: '#b8642a', b: '#e0525e' }),
  lord: L('plume', 'armor', ['spear'], { a: '#5fae5a', A: '#3a7d42' }),
  soldier: L('helm', 'armor', ['spear'], { a: '#8a5a4a', A: '#5e3a2e', b: '#a0a0a8', m: '#8a8a94' }), archer: L('hood', 'tunic', ['bow'], { a: '#7a5a48', A: '#523a2e' }),
  darkKnight: L('horned', 'armor', ['gsword'], { a: '#3a3350', A: '#262036', b: '#b8404c', m: '#4a4458', w: '#ff9a9a' }), darkMage: L('darkhood', 'robe', ['sstaff'], { a: '#4a3a6a', A: '#2e2448', x: '#e04a8a', z: '#1b1626' }),
  darkPriest: L('darkhood', 'robe', ['cross'], { a: '#5a2a3a', A: '#3a1a26', x: '#ffd24a', b: '#c0303a' }), skeleton: L('skull', 'bones', ['sword'], { l: '#d8d0bc', L: '#a09a88' }),
  skelArcher: L('skull', 'bones', ['bow'], { l: '#d8d0bc', L: '#a09a88' }),
  elder: L('bald', 'robe', ['staff'], { a: '#8a7a5a', A: '#5e5236', c: '#9fe8ec' }), elder_mundong: L('bald', 'robe', ['staff'], { a: '#6a7a5a', A: '#46523a', c: '#d8b450' }),

  warlord_mundong: L('band', 'armor', ['cape', 'gsword'], { a: '#6a7a5a', A: '#46523a', b: '#d8b450', B: '#9c7a3a', c: '#d8b450', r: '#d8b450', R: '#9c7a3a', q: '#c9a548', Q: '#8f7430', h: '#3a2e26', H: '#231b16', m: '#a9b29a', M: '#737c66' }),
  warlord_bare: L('band', 'armor', ['cape'], { a: '#6a7a5a', A: '#46523a', b: '#d8b450', B: '#9c7a3a', c: '#d8b450', r: '#d8b450', R: '#9c7a3a', q: '#c9a548', Q: '#8f7430', h: '#3a2e26', H: '#231b16', m: '#a9b29a', M: '#737c66' }),      // 같은 사람, 칼 없이 (32화 다섯째 막: 두 팔을 못 내린다. final.js 가 빛으로 두 팔을 그린다)
  npc_0: L('', 'tunic', [], { a: '#b86a48', A: '#7e4630', h: '#6a4228' }), npc_1: L('', 'robe', [], { a: '#6a8a5a', A: '#46603a', h: '#3a2a20', b: '#e9e2d0' }),
  npc_2: L('', 'tunic', [], { a: '#5a6a9a', A: '#3a4670', h: '#a87848' }), npc_3: L('', 'robe', [], { a: '#a85a6a', A: '#783a48', h: '#d8b46a', b: '#f0e6d0' })
};
var NPC_SX = { npc_1: 'f', npc_3: 'f', elder: 'm', warlord_mundong: 'm', warlord_bare: 'm' }, NPC_AGE = { elder: 'elder', elder_mundong: 'elder', warlord_mundong: 'prime', warlord_bare: 'prime', npc_2: 'teen' };

var SK2 = { s: '#d9a877', S: '#a8754a' }, SK3 = { s: '#9a6a46', S: '#6e4a30' }, SK1 = { s: '#f3c9a1', S: '#cf9670' };
function mx(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
var MERC = {
  m_sword: [L('helm', 'armor', ['sword', 'shield'], { a: '#8a94a8', A: '#5b6480', u: '#8a94a8', U: '#5b6480' }), L('plume', 'armor', ['sword', 'shield'], mx(SK2, { a: '#7a6a58', A: '#52463a', u: '#b84a55', U: '#7e2c3a', r: '#e0525e' })),
    L('hood', 'tunic', ['sword'], mx(SK1, { a: '#5a6a8a', A: '#3a4660', B: '#6f4a2c' })), L('horned', 'armor', ['axe'], mx(SK3, { a: '#6a5a4a', A: '#463a2e', m: '#a8a294', M: '#7d766a' }))],
  m_pike: [L('helm', 'armor', ['spear'], { a: '#7a9a6a', A: '#4f6b42' }), L('plume', 'armor', ['halberd'], mx(SK2, { a: '#6a8a9a', A: '#42606b', r: '#f6cf57' })),
    L('hood', 'tunic', ['spear'], mx(SK3, { a: '#8a7a4a', A: '#5e522e', B: '#6f4a2c' })), L('horned', 'armor', ['halberd'], { a: '#5a6a5a', A: '#3a463a' })],
  m_archer: [L('hood', 'tunic', ['bow'], { a: '#8a9a6a', A: '#5e6b42', B: '#6f4a2c' }), L('hood', 'tunic', ['lbow'], mx(SK2, { a: '#8a6a4a', A: '#5e452e', B: '#3a3350' })),
    L('helm', 'tunic', ['bow'], { a: '#6a7a9a', A: '#424e6b', B: '#6f4a2c' }), L('mask', 'tunic', ['bow'], mx(SK3, { a: '#4a4a5a', A: '#2e2e3a', B: '#3a3350' }))],
  m_sister: [L('veil', 'robe', ['wand'], { a: '#dfeaf6', A: '#a9bcd6' }), L('veil', 'robe', ['cross'], mx(SK2, { a: '#f4e6c8', A: '#cfb98a' })),
    L('tiara', 'robe', ['wand'], { a: '#cfe6d6', A: '#8fbba0', h: '#8a5a36', H: '#5e3a22', i: '#f6cf57' }), L('veil', 'robe', ['orb'], mx(SK3, { a: '#e6d6ea', A: '#b99ac0', c: '#fff0a0' }))],
  m_templar: [L('helm', 'armor', ['mace', 'shield'], { a: '#e9e2d0', A: '#b9ae96', u: '#e9e2d0', U: '#b9ae96' }), L('plume', 'armor', ['mace', 'shield'], mx(SK2, { a: '#d8dce6', A: '#9aa2b6', u: '#62b0ee', r: '#62b0ee' })),
    L('horned', 'armor', ['cross', 'shield'], { a: '#f1e6c0', A: '#c4b07a', u: '#f6cf57' }), L('mitre', 'armor', ['mace'], mx(SK3, { a: '#e9e2d0', A: '#b9ae96', h: '#e9e2d0' }))],
  m_skeleton: [L('skull', 'bones', ['sword'], { l: '#cfd6c0', L: '#8fa08a' }), L('skull', 'bones', ['axe'], { l: '#d8cfb6', L: '#a39a84' }), L('skull', 'bones', ['spear'], { l: '#c0cfd6', L: '#8a9aa0' }), L('skull', 'bones', ['sword', 'shield'], { l: '#d6c0c0', L: '#a08a8a', u: '#5b6480' })]
};
var M_LANCER = [{ a: '#8a94a8', A: '#5b6480', h: '#8a6a4a' }, { a: '#7a5a4a', A: '#523a2e', h: '#d8cfb6' }, mx(SK2, { a: '#4a6a5a', A: '#2e463a', h: '#3a3350' }), mx(SK3, { a: '#8a6a3a', A: '#5e4522', h: '#b5814f' })];
var M_GRIF = [{ a: '#d8b46a', p: '#a8843f', c: '#f1ead9' }, { a: '#b0a08a', p: '#7d6a50', c: '#8a94a8' }, { a: '#e9e2d0', p: '#62b0ee', c: '#ffffff' }, { a: '#8a5a36', p: '#e0525e', c: '#d8b46a' }];
var M_MER = [{ a: '#3a6a8a', e: '#62b0ee', E: '#3572b8', g: '#cdd5e3' }, { a: '#2f6b5a', e: '#4fd0a0', E: '#2f9a6a', g: '#f6cf57' }, { a: '#5a4a8a', e: '#9fe8ec', E: '#58a0b0', g: '#e9e2d0' }, { a: '#3a4a6a', e: '#8fa0d0', E: '#5b6aa0', g: '#b5814f' }];
var M_GOL = [{ m: '#b9a58a', M: '#8a765c', x: '#62e0ff' }, { m: '#9aa8a0', M: '#6b7a72', x: '#b6ff5a' }, { m: '#b08a7a', M: '#7d5a4c', x: '#ffd24a' }, { m: '#8a8aa8', M: '#5c5c7a', x: '#ff9de1' }];
var PCUE = [null, { s: '#d9a877', S: '#a8754a', _ph: '#4a3020' }, { s: '#f3c9a1', S: '#cf9670', _ph: '#b8863c' }, { s: '#9a6a46', S: '#6e4a30', _ph: '#2a2420' }];      // 2.6.0: 생김새 번호 1~3 의 살빛 · 머리빛 (0 = 병과 그림 그대로)
var WIC = '#e8503f';      // 2.24.0: 위인의 빨강 (그림 안 · 화면의 테는 DS.WI_COL)
var GR = [''].concat([1, 2, 3, 4, 5].map(function (g) { return DS.gradeCol ? DS.gradeCol(g) : ['', '#9a7048', '#6aa85a', '#5a92c8', '#9a72c8', '#d8b450'][g]; }));      // 2.6.0: 용병 그림의 등급 장식색도 DS.GRADES 의 색 (등급 테와 같은 빛)
DS.ART_TABLE = { HUM: HUM, MERC: MERC };


function aDesc(id) {
  var A = DS.ARTP.gearOf(id); if (!A) return null;
  var lg = A.grade >= 5 && DS.artWDesc ? DS.artWDesc(id) : null, t = Math.max(1, Math.min(10, A.mat || A.tier || 1));      // 2.1.0: 강화 단계(g.mat)
  return { cat: A.cat, line: A.line, t: t, grade: A.grade || 0, sh: lg ? lg.sh : null, m: lg ? lg.m : MAT[t], acc: lg ? lg.acc : ACC[t], gem: lg ? lg.gem : (A.grade === 4 ? '#b181e6' : '#62b0ee') };
}

function specOf(name, palKey, dress) {      // 2.6.0: 병과 모습(병과_단)에 옷차림의 v= 가 있으면 그 사람의 살빛 · 머리빛을 얹는다 (병과 옷을 입어도 제 얼굴)
  var sp = specOf0(name, palKey, dress), mv = dress && /(?:^|,)v=([1-3])/.exec(dress);
  if (sp && sp.S && sp.S.pal && mv && /^[a-z]+_\d+$/.test(name)) sp.S.pal = mx(sp.S.pal, PCUE[+mv[1]]);
  return sp;
}

var DKZ = {
  styx: [{ a: '#5e7a86', A: '#3c5460', m: '#7e98a4', b: '#c8404c' }, { c: '#3a4650', mane: '#c8404c', cloth: '#4a606c', trim: '#c8404c', helm: '#6a8490' }],      // 녹슨 청강
  nether: [{ a: '#6a4a9c', A: '#46306c', m: '#8a6cc0', b: '#f0c860' }, { c: '#3a2c50', mane: '#f0c860', cloth: '#5a3e88', trim: '#f0c860', helm: '#7a5cb0' }],      // 보랏빛에 금테
  blood: [{ a: '#9a9296', A: '#6a6266', m: '#bcb4b8', b: '#d0483a' }, { c: '#5a5256', mane: '#d0483a', cloth: '#7a7276', trim: '#d0483a', helm: '#a8a0a4' }],      // 재를 뒤집어쓴 잿빛
  lava: [{ a: '#32303e', A: '#1e1c28', m: '#4a4658', b: '#ff8a2a', w: '#ffb060' }, { c: '#26222c', mane: '#ff8a2a', cloth: '#3a3442', trim: '#ff8a2a', helm: '#4a4456' }]      // 흑요석에 용암빛 테
};
DS.ART_ZV = DS.ART_ZV || {}; DS.ART_ZV.darkKnight = { styx: 1, nether: 1, blood: 1, lava: 1 };
function specOf0(name, palKey, dress) {
  var o = dress && DS.dressParse ? DS.dressParse(dress) : {}, m, look;
  var base = { age: o.g || '', sx: o.x || '', faded: !!o.f, w: o.w ? DS.artWDesc(o.w) : null, a: o.a ? aDesc(o.a) : null, wi: o.wi || '', wa: o.wa ? 1 : 0 };
  if (o.act && base.wi && DS.heroActSpec) base.act = DS.heroActSpec(base, o.act);
  if ((m = /^([a-z]+)_(\d+)$/.exec(name))) {
    var cls = m[1], t = +m[2];
    look = (DS.LOOKP && DS.LOOKP[name]) || HUM[name];
    if (DS.ASC_ART && DS.ASC_ART[name] && DS.LOOKP && DS.LOOKP[name]) {      // 2.28.2 11단: 말 · 날개 말 · 용 · 큰 새를 탄 모습
      var Z = DS.ASC_ART[name], zl = DS.LOOKP[name], za = DS.auraOf ? DS.auraOf(zl[2], zl[3]) : null, zi = zl[2].filter(function (n) { return !/^mwing/.test(n); });
      if (Z.kind === 'cav') return { kind: 'cav', S: mx(base, { head: zl[0], body: 'armor', items: zi, pal: zl[3], cls: 'cav', tier: t }), H: Z.H, aura: za };
      return { kind: 'fly', S: mx(base, { head: zl[0], body: 'armor', items: zi, pal: mx(zl[3], { r: zl[3].b }), cls: 'fly', tier: t }), F: Z.F, aura: za };
    }
    if (look) return { kind: 'human', S: mx(base, { head: look[0], body: look[1], items: look[2], pal: look[3], cls: cls, tier: t }), aura: DS.auraOf ? DS.auraOf(look[2], look[3]) : null };      // 2.2.9: 윗길의 오라
    if ((cls === 'xcav' || cls === 'xfly') && DS.RISE_ART) {      // 2.2.9 윗길: 뇌전기사(말) · 폭풍기수(용)
      var X = DS.RISE_ART[cls === 'xcav' ? 'cav' : 'fly'][Math.max(0, Math.min(2, t - 8))], au = DS.auraOf(X.items, X.pal);
      if (cls === 'xcav') return { kind: 'cav', S: mx(base, { head: X.head, body: 'armor', items: X.items, pal: X.pal, cls: 'cav', tier: t }), H: X.H, aura: au };
      return { kind: 'fly', S: mx(base, { head: X.head, body: 'armor', items: X.items, pal: mx(X.pal, { r: X.pal.b }), cls: 'fly', tier: t }), F: X.F, aura: au };
    }
    if (cls === 'cav') { var cp = mx(CAVP[t - 1] || CAVP[0], CAVQ[t - 1] || {}); return { kind: 'cav', S: mx(base, { head: t >= 7 ? 'crown' : t >= 2 ? 'plume' : 'helm', body: 'armor', items: t >= 5 ? ['cape', 'spear'] : ['spear'], pal: cp, cls: 'cav', tier: t }), H: { c: HORSE[t - 1], mane: MANE[t - 1], cloth: t >= 3 ? (cp.q || '#5b8fd6') : null, trim: '#d8b450', helm: t >= 4 ? (cp.m || '#cdd5e3') : null, horn: t >= 7 ? '#e8d8a8' : null } }; }
    if (cls === 'bm') { var bp = BMP[t - 8] || BMP[0]; return { kind: 'cav', S: mx(base, { head: 'crown', body: 'armor', items: ['cape', 'spear'], pal: bp, cls: 'bm', tier: t }), H: { c: bp.h, mane: bp.m, cloth: bp.q, trim: '#d8b450', helm: bp.m, horn: t >= 9 ? '#e8d8a8' : null, wings: bp.w } }; }
    if (cls === 'fly') { var fp = FLYP[t - 2] || FLYP[0]; return { kind: 'fly', S: mx(base, { head: t >= 7 ? 'crown' : 'plume', body: 'armor', items: t >= 6 ? ['cape', 'spear'] : ['spear'], pal: mx(fp, { r: fp.b, q: fp.A }), cls: 'fly', tier: t }), F: fp }; }
    return null;
  }
  if ((m = /^(m_[a-z]+)_(\d)_(\d)$/.exec(name)) || (m = /^(m_[a-z]+)_(\d)$/.exec(name))) {
    var ty = m[1], gr = +m[2], v = +(m[3] || 0), gb = base.wi ? WIC : GR[gr], gc = base.wi ? WIC : gr >= 4 ? GR[gr] : null;      // 2.24.0: 위인은 띠 · 장식이 빨강 (전설의 금빛이 아니다)
    base.w = null; base.a = null;
    if (MERC[ty]) { var lk = MERC[ty][v] || MERC[ty][0]; return { kind: 'human', S: mx(base, { head: lk[0], body: lk[1], items: lk[2], pal: mx(lk[3], { b: gb }), cls: ty, tier: 1 + gr, grade: gr, gc: gc }) }; }
    if (ty === 'm_lancer') { var lp = M_LANCER[v] || M_LANCER[0]; return { kind: 'cav', S: mx(base, { head: 'helm', body: 'armor', items: ['spear'], pal: mx(lp, { b: gb }), cls: ty, tier: 1 + gr, grade: gr, gc: gc }), H: { c: lp.h, mane: '#3a2a20', cloth: base.wi ? WIC : gr >= 5 ? '#d8b450' : null, trim: gb } }; }
    if (ty === 'm_griffin') return { kind: 'griffin', P: mx(M_GRIF[v] || M_GRIF[0], { gc: gc }), grade: gr };
    if (ty === 'm_merman') return { kind: 'merman', P: M_MER[v] || M_MER[0], grade: gr, gc: gc };
    if (ty === 'm_spirit') return { kind: 'golem', P: M_GOL[v] || M_GOL[0], grade: gr, gc: gc };
    return null;
  }
  if (name === 'darkKnight') { var dz = palKey && palKey.slice(0, 2) === 'z:' ? DKZ[palKey.slice(2)] : null; return { kind: 'cav', S: mx(base, { head: 'horned', body: 'armor', items: ['spear'], pal: dz ? mx(HUM.darkKnight[3], dz[0]) : HUM.darkKnight[3], cls: 'cav', tier: 4 }), H: dz ? dz[1] : { c: '#2c2636', mane: '#b8404c', cloth: '#3a3350', trim: '#b8404c', helm: '#4a4458' } }; }      // 2.14.0: 암흑기사는 기병 (말을 탄다)
  if (HUM[name]) { var hl = HUM[name]; return { kind: 'human', S: mx(base, { head: hl[0], body: hl[1], items: hl[2], pal: hl[3], cls: name, tier: 3, sx: NPC_SX[name] || base.sx, age: NPC_AGE[name] || base.age }) }; }
  if (DS.artSpec2) return DS.artSpec2(name, palKey, base);
  return null;
}
DS.artSpecOf = specOf;






function mount(g, M, H, S, maskOnly, at0) {
  if (M.none) {
    S.ride = 0;
    if (!maskOnly && M.under) M.under(g, H, S);
    var lf = typeof M.lift === 'function' ? M.lift(H, S) : M.lift;
    if (lf) { g.save(); g.translate(32 + (lf[0] || 0), 61 + (lf[1] || 0)); if (lf[2]) g.rotate(lf[2]); g.translate(-32, -61); }
    DS.artHuman(g, S);
    if (lf) g.restore();
    if (!maskOnly && M.over) M.over(g, H, S);
    return;
  }
  if (!maskOnly && M.back) M.back(g, H, S);
  if (!maskOnly && M.draw) M.draw(g, H, S);
  var at = M.at || at0 || [27.6, 44.6, 0.8], tl = typeof M.tilt === 'function' ? M.tilt(H, S) : M.tilt;      // tilt: 탄 사람을 자리 둘레로 기울인다 (나는 사람이 몸을 앞으로)
  S.ride = 1;
  if (tl) { g.save(); g.translate(at[0], at[1]); g.rotate(tl); g.translate(-at[0], -at[1]); }
  rider(g, S, at[0], at[1], at[2]);
  if (tl) g.restore();
  if (!maskOnly && M.front) M.front(g, H, S);
}
DS.WI_MOUNT = DS.WI_MOUNT || {};

(function (M) {
  function use(ids, def) { ids.split(' ').forEach(function (id) { if (!M[id]) M[id] = def; }); }
  function panel(g, points, col) {
    part(g, function (g) { poly(g, points); }, col, { sd: 1.3, hl: .65, ln: .9 });
  }
  function speed(col) {
    return { none: true, under: function (g) {
      line(g, [5,49,23,49], col, 1.3);
      line(g, [1,54,15,54], '#fff6dc', .9);
      line(g, [9,60,23,60], col, 1.8);
    } };
  }
  use('donquixote jjangi dpool walker maitogai buggy denji rak kiyoung donkey', { none: true });
  use('hannibal skat cassie yoruichi', speed('#94e4ff'));
  use('minato zenitsu flash hani', speed('#ffcf63'));

  use('taku', { at: [31,42,.82], draw: function (g) {
    panel(g,[8,49,12,37,36,36,47,45,57,47,59,55,7,55],'#edf1f8');
    panel(g,[14,45,17,38,35,38,44,45],'#446182');
  }, front: function (g) {
    panel(g,[7,46,46,46,59,48,59,55,7,55],'#f3f1de');
    line(g,[7,52,59,52],'#28334b',3);
    panel(g,[48,47,58,48,57,51,48,50],'#ffe792');
    [17,46].forEach(function (x) { dot(g,x,55,6,'#151729'); dot(g,x,55,3.6,'#9296ad'); dot(g,x,55,1.6,'#414962'); });
  } });
  function air(back) { return { at: [31,43,.82], tilt: .11, back: back }; }
  use('peterpan thor seonnyeo narae sera vegeta frieza ochako hitsugaya douner superman tinker', air(function (g) {
    curve(g,5,40,10,44,24,45,'#d1ecff',1.1);
    curve(g,13,55,27,59,44,55,'#8fccec',1.2);
    dot(g,46,51,1,'#ffe7aa'); dot(g,9,46,.8,'#fff6ce');
  }));
  use('toni buzz icarus johnny mustang',air(function (g) {
    panel(g,[27,37,35,46,8,60,13,53,2,55],'#f98942');
    panel(g,[30,40,33,45,15,54,19,49,12,50],'#fff1a0');
    dot(g,8,49,1.2,'#ffad4b'); dot(g,4,60,1,'#ffd976');
  }));
  use('ribawi mikasa',air(function (g) {
    line(g,[17,43,62,12],'#e7faff',1.2); line(g,[14,44,59,5],'#739cbd',1);
    panel(g,[12,41,23,39,26,46,15,49],'#7c93a1');
    line(g,[5,53,15,47],'#e7faff',1.8);
  }));

  function wings(cloth, edge, tip) { return { at:[31,44,.84], back:function (g) {
    for (var j = 0; j < 2; j++) {
      g.save();
      if (j) { g.translate(64,0); g.scale(-1,1); }
      if (cloth) {
        panel(g,[31,30,4,14,3,32,8,31,13,39,18,37,21,44,31,42],edge);
        line(g,[4,14,13,39,29,34,8,31],tip,1.3);
        line(g,[4,14,21,44],tip,1);
      } else {
        for (var n = 2; n >= 0; n--) {
          var y = 13 + n*8, x = 2 + n*3;
          panel(g,[28,31+n*3,x,y,x+3,y+10,14,35+n*4,27,42],n === 1 ? tip : edge);
          line(g,[x+3,y+6,21,33+n*3],'#fff4cb',.85);
        }
      }
      g.restore();
    }
  } }; }
  use('davinci jeongpyeonggu pororo',wings(true,'#ebc382','#89523a'));
  use('sam joaquin',wings(false,'#8399bc','#d8ecf2'));
  use('earhart',wings(false,'#be4248','#ff8564'));
  use('beru',wings(false,'#675193','#a08ed1'));
  use('aladdin',{ at:[31,45,.84], draw:function(g) {
    panel(g,[3,49,24,47,60,47,54,55,33,59,16,57,6,54],'#6b46b5');
    curve(g,6,51,28,61,57,50,'#ffda76',1.6);
    [6,10,14,49,53].forEach(function (x) { line(g,[x,54,x-3,58],'#ffc65b',1.5); });
  } });
  use('honggildong',{ at:[31,44,.84], draw:function(g) {
    [[9,53,4],[17,51,6],[29,50,8],[44,51,6],[52,51,4]].forEach(function(a){
      dot(g,a[0],a[1],a[2]+.9,'#456997');dot(g,a[0],a[1]-1,a[2],'#dbf4fa');
    });
    curve(g,18,51,29,63,49,51,'#c1e6fa',5);
  } });
})(DS.WI_MOUNT);

function paint(sp, opt, maskOnly, scale, pad) {
  var lw = sp.lw || 16, cv = T.layer(lw, scale || (sp.S && sp.S.wi ? 8 : 0), pad), g = cv.getContext('2d'), S = sp.S, pose = opt.pose || '', step = opt.step || 0;
  if (sp.draw) { sp.draw(g, pose, step, maskOnly); return cv; }
  if (lw !== 16) { g.translate(48, 95.5); g.scale(1.42, 1.42); g.translate(-32, -61.5); }
  if (S) { S.pose = pose; S.step = step; S.maskOnly = maskOnly; }
  if (sp.kind === 'human') DS.artHuman(g, S);
  else if (sp.kind === 'cav') {
    var H = mx(sp.H, { step: step, pose: pose }), MT = S && S.wi && DS.WI_MOUNT && DS.WI_MOUNT[S.wi];
    if (MT) mount(g, MT, H, S, maskOnly);      // 위인의 제 탈것. 표에 없는 사람은 아래 공용 말 그대로
    else {
      if (!maskOnly) horse(g, H, true);
      if (!maskOnly) horse(g, H);
      S.ride = 1; rider(g, S, 27.6, 44.6, 0.8);
    }
  } else if (sp.kind === 'fly') {
    var F = sp.F, B = { c: F.c, w: F.w, crest: F.cr, pose: pose, wing: F.wing, belly: F.belly, eye: F.eye, horn: F.horn, mane: F.mane, fly: 1 }, MF = S && S.wi && DS.WI_MOUNT && DS.WI_MOUNT[S.wi];
    if (MF) { mount(g, MF, mx(B, { step: step }), S, maskOnly, [28.6, 43.4, 0.78]); return cv; }      // 위인의 제 날개 (표에 없는 사람은 아래 공용 용 그대로)
    if (!maskOnly) { if (F.mount === 'hawk') hawk(g, B, true); else if (F.mount === 'dragon') dragon(g, B, true); else horse(g, { c: F.c, mane: F.mane, wings: F.w, horn: F.horn, fly: 1, pose: pose }, true); }
    if (!maskOnly) { if (F.mount === 'hawk') hawk(g, B); else if (F.mount === 'dragon') dragon(g, B); else horse(g, { c: F.c, mane: F.mane, horn: F.horn, fly: 1, pose: pose, cloth: S.tier >= 4 ? S.pal.A : null, trim: '#d8b450' }); }
    if (!maskOnly && F.mount === 'peg') bigWing(g, mute(F.w), 28, 41, 1.05, pose, false);
    S.ride = 1; rider(g, S, 28.6, 43.4, 0.78);
  } else if (sp.kind === 'griffin') { if (!maskOnly) griffin(g, sp.P, step, pose); }
  else if (sp.kind === 'merman') { if (!maskOnly) merman(g, sp.P, step, pose, sp.grade, sp.gc); }
  else if (sp.kind === 'golem') { if (!maskOnly) golem(g, sp.P, step, pose, sp.gc); }
  return cv;
}


function enamel(c, S) {
  if (!S || !S.wi) return c;
  var w = c.width, edge = T.mk(w), g = edge.getContext('2d'), h = c.getContext('2d');
  g.drawImage(c,0,0);
  g.globalCompositeOperation = 'source-in';
  var light = g.createLinearGradient(0,0,w*.52,w);
  light.addColorStop(0,'#fffcde');
  light.addColorStop(.5,S.wa ? '#ffdf79' : '#ffedba');
  light.addColorStop(1,'#8dcaff');
  g.fillStyle=light; g.fillRect(0,0,w,w);
  g.globalCompositeOperation='destination-out';
  g.drawImage(c,w*.011,w*.016);
  h.save(); h.globalCompositeOperation='source-atop'; h.globalAlpha=S.wa ? .74 : .48;
  h.drawImage(edge,0,0); h.restore();
  return c;
}

DS.heroPlate = function (name, size) {
  if (DS.ART !== 'new') return null;
  var h = name.indexOf('#'), base = h>0 ? name.slice(0,h) : name;
  var sp = specOf(base,null,h>0 ? name.slice(h+1) : '');
  if (!sp || !sp.S || !(sp.S.wi || /^z[a-z]+_11$/.test(base))) return null;


  var lw = sp.lw || 16, pad = size/4, c = paint(sp,{},false,size/lw,pad);
  var w = c.width, l=w, r=0, t=w, b=0, data=c.getContext('2d').getImageData(0,0,w,w).data;
  for (var y=0,k=3; y<w; y++) {
    for (var x=0; x<w; x++,k+=4) {
      if (data[k]<24) continue;
      if (x<l) l=x; if (x>r) r=x;
      if (y<t) t=y; if (y>b) b=y;
    }
  }
  if (r<l) return null;
  var d = Math.max(r-l+1,b-t+1), z = size*.92/d, fit=T.mk(size), g=fit.getContext('2d');
  g.imageSmoothingQuality='high';
  g.drawImage(c,(size-(l+r+1)*z)/2,(size-(t+b+1)*z)/2,w*z,w*z);
  return withAura(T.finish(enamel(fit,sp.S),lw,{olw:sp.olw,rim:sp.S.wa?'g':'s'}),sp);
};



var AC = {}, specC = {}, acting = new Map();
DS.artFlush = function () { AC = {}; specC = {}; acting.clear(); };
function tintOf(src, col) { var cv = T.mk(src.width), g = cv.getContext('2d'); g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, cv.width, cv.height); return T.tag(cv, src.lw); }
function flipOf(src) { var cv = T.mk(src.width), g = cv.getContext('2d'); g.translate(cv.width, 0); g.scale(-1, 1); g.drawImage(src, 0, 0); return T.tag(cv, src.lw); }
DS.artCanvas = function (name, palKey, opt) {
  if (DS.ART !== 'new') return null;
  opt = opt || {};
  var hs = name.indexOf('#'), dress = hs > 0 ? name.slice(hs + 1) : '', base = hs > 0 ? name.slice(0, hs) : name;
  var sk = name + '|' + (palKey || '');
  var key = sk + '|' + (opt.flip ? 1 : 0) + '|' + (opt.tint || '') + '|' + (opt.step || 0) + '|' + (opt.pose || '') + '|' + (opt.mask ? 'M' : '') + '|' + (opt.rim || '') + '|' + (opt.bust ? 'B' : '');
  var action=dress.indexOf(',act=')>=0;
  if (action && acting.has(key)) {
    var frame=acting.get(key);
    acting.delete(key); acting.set(key,frame);
    return frame;
  }
  if (!action && key in AC) return AC[key];
  var sp=specC[sk];
  if (sp===undefined) {
    try { sp=specOf(base,palKey,dress); } catch (e) { sp=null; }
    if (!action) specC[sk]=sp;
  }
  if (!sp) return null;
  var t0 = performance.now(), out;
  if (opt.tint) out = tintOf(DS.artCanvas(name, palKey, { flip: opt.flip, step: opt.step, pose: opt.pose }), opt.tint);
  else if (opt.flip) { var o2 = {}; for (var k in opt) o2[k] = opt[k]; o2.flip = false; var b = DS.artCanvas(name, palKey, o2); out = b ? flipOf(b) : null; }
  else if (opt.mask) {
    var lay = paint(sp, opt, true), W = lay.width, mg = lay.getContext('2d'), d = mg.getImageData(0, 0, W, W).data, any = 0;
    for (var i = 3; i < d.length; i += 16) if (d[i] > 96) { any = 1; break; }
    if (any) { mg.globalCompositeOperation = 'source-in'; mg.fillStyle = '#ffffff'; mg.fillRect(0, 0, W, W); out = T.tag(lay, sp.lw || 16); } else out = null;
  } else if (opt.bust) out = DS.artBust ? DS.artBust(sp, opt) : null;
  else out = withAura(T.finish(enamel(paint(sp, opt, false), sp.S), sp.lw || 16, { rim: opt.rim, olw: sp.olw }), sp);
  if (!action && out && !opt.tint && !opt.mask && !opt.step && !opt.pose && !opt.bust) reg(out, name, palKey, sp, !!opt.flip);
  T.stat.ms += performance.now() - t0;
  if (action) {
    if (acting.size>=192) acting.delete(acting.keys().next().value);
    acting.set(key,out);
    return out;
  }
  return (AC[key] = out);
};

var AURA_AT = { human: [31, 42, 31, 20.5], cav: [33, 43, 29, 24], fly: [32, 41, 30, 22] };
function withAura(out, sp, bust) {
  if (!out || !sp || !sp.aura || !DS.artAura) return out;
  var W = out.width, c = T.mk(W), g = c.getContext('2d'), at = AURA_AT[sp.kind] || AURA_AT.human;
  if (bust) { var s = W / 50; g.scale(s, s); g.translate(-7, -3); } else { var k = W / ((sp.lw || 16) * 4); g.scale(k, k); if ((sp.lw || 16) !== 16) { g.translate(48, 95.5); g.scale(1.42, 1.42); g.translate(-32, -61.5); } }
  DS.artAura(g, sp.aura, at[0], at[1], [at[2], at[3]]);
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(out, 0, 0);
  var r = T.tag(c, out.lw); if (out.bust) r.bust = 1; return r;
}

var SIG = {};
function sigOf(cv) {
  try { var W = cv.width, d = cv.getContext('2d').getImageData(0, 0, W, cv.height).data, h = 2166136261, n = d.length >> 2; for (var i = 0; i < n; i += 37) { var j = i << 2; h ^= d[j] | (d[j + 1] << 8) | (d[j + 2] << 16) | (d[j + 3] << 24); h = Math.imul(h, 16777619) >>> 0; } return W + ':' + h; } catch (e) { return null; }
}

function reg(cv, name, pal, sp, flip) { cv.artOf = { name: name, pal: pal, sp: sp, flip: flip, lw: cv.lw }; var k = sigOf(cv); if (k) SIG[k] = { name: name, pal: pal, sp: sp, flip: flip, lw: cv.lw }; }
DS.artLookup = function (cv) { if (DS.ART !== 'new' || !cv || !cv.width) return null; var o = cv.artOf || cv.artSrc && cv.artSrc.artOf; if (o) return o; var k = sigOf(cv); return k ? SIG[k] || null : null; };
DS.artBust = function (sp, opt) {
  if (sp.kind !== 'human') return null;
  var Z = sp.S.wi ? 192 : 144, s = Z / 50, cv = T.mk(Z), g = cv.getContext('2d');
  g.scale(s, s); g.translate(-7, -3);
  var S = sp.S; S.pose = ''; S.step = 0; S.maskOnly = false; S.bust = 1;
  DS.artHuman(g, S); S.bust = 0;
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-out';      // 가슴 아래는 부드럽게 스러진다
  var gr = g.createLinearGradient(0, Z * 0.8, 0, Z); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = gr; g.fillRect(0, Z * 0.8, Z, Z * 0.2);
  var out = withAura(T.finish(enamel(cv,S), 16, { r: 1.3 * s }), sp, true);
  if (opt.flip) { var f = T.mk(Z), fg = f.getContext('2d'); fg.translate(Z, 0); fg.scale(-1, 1); fg.drawImage(out, 0, 0); out = T.tag(f, 16); }
  out.bust = 1; return out;
};
DS.artBustFor = function (c) {      // 창 속 canvas.px → { lw, bust } (새 그림이 아니면 null)
  var r = DS.artLookup(c); if (!r) return null;
  var b = null; try { b = DS.artCanvas(r.name, r.pal, { bust: 1, flip: r.flip }); } catch (e) { b = null; }
  return { lw: r.lw || 16, bust: b };
};
DS.artPaint = paint;
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function L(head, body, items, pal) { return [head, body, items, pal]; }
var LOOK = {
  xinf: [      // 성벽기사 → 철옹공 → 불괴왕: 푸른 강철 → 은빛 → 흰 금
    L('helm', 'armor', ['aura', 'cape', 'sword', 'shield'], { a: '#9fb4d8', A: '#5e72a0', b: '#f6cf57', q: '#3f6fc8', Q: '#27488c', u: '#cdd5e3', U: '#8f9ab3', m: '#e2e9f2', M: '#a7b2c6', Y: '#8fc8ff' }),
    L('horned', 'armor', ['aura2', 'mwing', 'cape', 'sword', 'shield'], { a: '#e2e9f2', A: '#a7b2c6', b: '#f6cf57', q: '#62b0ee', Q: '#3572b8', u: '#f6cf57', U: '#c08f2c', m: '#ffffff', M: '#cdd5e3', w: '#cfe6ff', Y: '#8fc8ff' }),
    L('crown', 'armor', ['aura3', 'mwing2', 'cape', 'gsword', 'shield'], { a: '#fff6dc', A: '#d8c8a0', b: '#62b0ee', q: '#f6cf57', Q: '#c08f2c', h: '#f6cf57', H: '#c08f2c', u: '#ffffff', U: '#f6cf57', w: '#ffffff', i: '#ffffff', I: '#f6cf57', M: '#c08f2c', Y: '#bfe0ff' })
  ],
  xmar: [      // 해일장군 → 파도군주 → 해신: 청록 → 물빛 → 흰 물보라
    L('horned', 'armor', ['aura', 'cape', 'trident'], { a: '#2fb0a0', A: '#1c7468', b: '#f6cf57', q: '#2f86a6', Q: '#1f5d78', m: '#9fe8ec', M: '#4fa8b8', Y: '#62d0ee' }),
    L('crown', 'armor', ['aura2', 'mwing', 'cape', 'trident'], { a: '#3fd0c0', A: '#228a80', b: '#ffffff', q: '#1f5d78', Q: '#123c4e', h: '#9fe8ec', H: '#4fa8b8', w: '#9fe8ec', Y: '#62d0ee' }),
    L('crown', 'armor', ['aura3', 'mwing2', 'cape', 'trident'], { a: '#e8fbff', A: '#9fd8e0', b: '#f6cf57', q: '#2f86a6', Q: '#1f5d78', h: '#f6cf57', H: '#c08f2c', w: '#c9f1ff', i: '#ffffff', I: '#62d0ee', Y: '#9fe8ec' })
  ],
  xpike: [      // 창벽장군 → 만창공 → 창성: 짙은 초록 → 은 → 흰 금
    L('horned', 'armor', ['aura', 'cape', 'halberd'], { a: '#4c9a8a', A: '#2f6b62', b: '#f6cf57', q: '#3a7d42', Q: '#24552d', m: '#cdd5e3', M: '#8f9ab3', Y: '#b6f0a0' }),
    L('crown', 'armor', ['aura2', 'mwing', 'cape', 'halberd'], { a: '#cdd5e3', A: '#8f9ab3', b: '#5fae5a', q: '#3a7d42', Q: '#24552d', h: '#5fae5a', H: '#3a7d42', w: '#d8ffc8', Y: '#b6f0a0' }),
    L('crown', 'armor', ['aura3', 'mwing2', 'cape', 'halberd'], { a: '#f7f2e6', A: '#cfc6ae', b: '#5fae5a', q: '#e8bb45', Q: '#b07f2a', h: '#f6cf57', H: '#c08f2c', w: '#ffffff', Y: '#d8ffb0' })
  ],
  xarc: [      // 매눈사수 → 신궁 → 천궁성: 숲빛 · 금 → 흰 가면 → 금관
    L('hood', 'tunic', ['aura', 'cape', 'lbow'], { a: '#3f8f6a', A: '#27604a', b: '#f6cf57', B: '#6f4a2c', q: '#c9a227', Q: '#8a6c14', w: '#ffffff', Y: '#d8ff9a' }),
    L('mask', 'tunic', ['aura2', 'mwing', 'cape', 'lbow'], { a: '#e9e2d0', A: '#b9ae96', b: '#5fae5a', B: '#8f9ab3', q: '#3f8f6a', Q: '#27604a', w: '#e8ffd0', Y: '#d8ff9a' }),
    L('crown', 'tunic', ['aura3', 'mwing2', 'cape', 'lbow'], { a: '#fff6dc', A: '#d8c8a0', b: '#5fae5a', B: '#c08f2c', q: '#5fae5a', Q: '#3a7d42', h: '#f6cf57', H: '#c08f2c', w: '#ffffff', Y: '#e8ffb0' })
  ],
  xcle: [      // 금강권 → 무성 → 천무신: 금빛 도복 → 흰 도복 · 금 테 → 빛 고리 (무투가는 날개 대신 큰 망토와 목도리)
    L('band', 'gi', ['aura', 'scarf', 'gaunt'], { a: '#f6cf57', A: '#c08f2c', b: '#3a3350', B: '#262036', r: '#e0525e', R: '#9c2f45', h: '#1b1626', l: '#ffffff', q: '#e0525e', Q: '#9c2f45', m: '#ffe27a', M: '#c08f2c', p: '#5e2a34', Y: '#ffd27a' }),
    L('circlet', 'gi', ['aura2', 'cape', 'scarf', 'gaunt'], { a: '#fff6dc', A: '#e8d0a0', b: '#e0525e', B: '#9c2f45', h: '#1b1626', i: '#f6cf57', I: '#c08f2c', c: '#62b0ee', l: '#ffffff', q: '#f6cf57', Q: '#c08f2c', m: '#ffffff', M: '#cdd5e3', p: '#3a3350', Y: '#ffd27a' }),
    L('circlet', 'gi', ['aura3', 'cape', 'scarf', 'gaunt'], { a: '#ffffff', A: '#e8e0cc', b: '#f6cf57', B: '#c08f2c', h: '#1b1626', i: '#ffffff', I: '#f6cf57', c: '#ff4d6d', l: '#fff6dc', q: '#e0525e', Q: '#9c2f45', m: '#ffe27a', M: '#c08f2c', p: '#7a2a34', Y: '#ffe9a0' })
  ],
  xmon: [      // 성등사 → 대성관 → 광명성자: 흰 법의 · 등불빛 → 주황 · 날개 → 해처럼 흰 금
    L('mitre', 'robe', ['aura', 'cape', 'cross'], { a: '#fff6dc', A: '#e8d0a0', b: '#f09a4a', h: '#f6cf57', H: '#c08f2c', q: '#f09a4a', Q: '#b8642a', Y: '#fff0a0' }),
    L('crown', 'robe', ['aura2', 'mwing', 'cape', 'orb'], { a: '#f09a4a', A: '#b8642a', b: '#fff6d8', h: '#fff6dc', H: '#e0c888', q: '#fff6d8', Q: '#e0c888', c: '#ffffff', C: '#fff0a0', w: '#fff6dc', Y: '#fff0a0' }),
    L('crown', 'robe', ['aura3', 'mwing2', 'cape', 'orb'], { a: '#ffffff', A: '#f0e6c8', b: '#f6cf57', h: '#f6cf57', H: '#c08f2c', q: '#f09a4a', Q: '#b8642a', c: '#ffffff', C: '#ffd24a', w: '#ffffff', Y: '#fff6c0' })
  ],
  xmag: [      // 대마도사 → 원소왕 → 천원현자: 짙은 보라 · 세 원소 구슬 → 흰 망토 → 흰 금 · 보랏빛 날개
    L('wizhat', 'robe', ['aura', 'cape', 'orb'], { a: '#6a4fc8', A: '#45318f', b: '#f6cf57', c: '#ff9a3c', C: '#62b0ee', q: '#2b2440', Q: '#1b1626', Y: '#c9a8ff' }),
    L('crown', 'robe', ['aura2', 'mwing', 'cape', 'orb'], { a: '#8d6be0', A: '#5f41ad', b: '#ffffff', c: '#9fe8ec', C: '#ff9a3c', q: '#f7f2e6', Q: '#cfc6ae', h: '#cdd5e3', H: '#8f9ab3', w: '#e0d0ff', Y: '#c9a8ff' }),
    L('crown', 'robe', ['aura3', 'mwing2', 'cape', 'orb'], { a: '#f7f2e6', A: '#cfc6ae', b: '#b181e6', c: '#ffffff', C: '#b181e6', q: '#8d6be0', Q: '#5f41ad', h: '#f6cf57', H: '#c08f2c', w: '#f0e8ff', Y: '#e0d0ff' })
  ],
  xsha: [      // 사령군주 → 명계왕 → 불사왕(리치): 검은 두건 · 독빛 → 뿔 · 뼈 날개 → 창백한 얼굴 · 해골 관
    L('darkhood', 'robe', ['aura', 'cape', 'sstaff'], { a: '#2b2440', A: '#1b1626', b: '#b6ff5a', z: '#0f0c18', x: '#b6ff5a', q: '#3a5230', Q: '#24361e', Y: '#b6ff5a' }),
    L('horned', 'robe', ['aura2', 'mwing', 'cape', 'orb'], { a: '#1b1626', A: '#0f0c18', b: '#b6ff5a', m: '#8f9ab3', M: '#5b6480', w: '#4a6a3a', q: '#5a2a6a', Q: '#3a1a4a', c: '#b6ff5a', C: '#5a9a2a', Y: '#b6ff5a' }),
    L('crown', 'robe', ['aura3', 'mwing2', 'cape', 'orb'], { a: '#1b1626', A: '#0f0c18', b: '#ff4d6d', h: '#cdd5e3', H: '#8f9ab3', i: '#b6ff5a', I: '#5a9a2a', s: '#cdb7c6', S: '#a8909f', q: '#2f6b3a', Q: '#1a4a24', c: '#b6ff5a', C: '#5a9a2a', w: '#2b3a2a', Y: '#d0ff8a' })
  ]
};

var CAVX = [      // 뇌전기사 → 천둥군주 → 뇌제: 검은 군마 · 번개빛 갈기 → 흰 천마 → 검은 천마 · 하늘빛 갈기 · 금 날개
  { head: 'horned', items: ['aura', 'cape', 'spear'], pal: { a: '#3a3350', A: '#262036', b: '#ffe27a', q: '#5f41ad', Q: '#3a2a78', m: '#ffe27a', M: '#c08f2c', Y: '#ffe27a' }, H: { c: '#2b2440', mane: '#ffe27a', cloth: '#5f41ad', trim: '#ffe27a', helm: '#cdd5e3' } },
  { head: 'crown', items: ['aura2', 'cape', 'spear'], pal: { a: '#ffe27a', A: '#c08f2c', b: '#3a3350', q: '#3a2a78', Q: '#241a50', h: '#3a3350', H: '#262036', m: '#ffffff', M: '#cdd5e3', Y: '#ffe27a' }, H: { c: '#f1ead9', mane: '#ffe27a', cloth: '#3a2a78', trim: '#ffe27a', helm: '#ffe27a', horn: '#e8d8a8', wings: '#fff3b0' } },
  { head: 'crown', items: ['aura3', 'cape', 'spear'], pal: { a: '#fff6dc', A: '#d8c8a0', b: '#62b0ee', q: '#f6cf57', Q: '#c08f2c', h: '#f6cf57', H: '#c08f2c', m: '#ffffff', M: '#9fe8ec', i: '#ffffff', I: '#f6cf57', Y: '#fff3b0' }, H: { c: '#1b1626', mane: '#9fe8ec', cloth: '#f6cf57', trim: '#ffffff', helm: '#f6cf57', horn: '#ffffff', wings: '#ffe27a' } }
];
var FLYX = [      // 폭풍기수 → 창공군주 → 용황: 푸른 용 → 흰 용 · 금 뿔 → 금빛 용 · 붉은 눈
  { head: 'horned', items: ['aura', 'cape', 'spear'], pal: { a: '#62b0ee', A: '#3572b8', b: '#ffffff', q: '#3572b8', Q: '#24508a', m: '#e8f4ff', M: '#9fc8e8', Y: '#9fe8ec' }, F: { mount: 'dragon', c: '#3a6ab0', wing: '#2a4a80', belly: '#cfe6ff', eye: '#9fe8ec', horn: '#e8f4ff' } },
  { head: 'crown', items: ['aura2', 'cape', 'spear'], pal: { a: '#e2e9f2', A: '#a7b2c6', b: '#62b0ee', q: '#62b0ee', Q: '#3572b8', h: '#62b0ee', H: '#3572b8', m: '#ffffff', M: '#cdd5e3', Y: '#9fe8ec' }, F: { mount: 'dragon', c: '#e8f0ff', wing: '#9fc8e8', belly: '#ffffff', eye: '#62b0ee', horn: '#f6cf57' } },
  { head: 'crown', items: ['aura3', 'cape', 'spear'], pal: { a: '#f6cf57', A: '#c08f2c', b: '#ffffff', q: '#e0525e', Q: '#9c2f45', h: '#ffffff', H: '#cdd5e3', m: '#ffffff', M: '#f6cf57', i: '#ffffff', I: '#f6cf57', Y: '#ffe9a0' }, F: { mount: 'dragon', c: '#f6cf57', wing: '#ffe9a0', belly: '#fff6dc', eye: '#ff4d6d', horn: '#ffffff' } }
];
DS.RISE_ART = { look: LOOK, cav: CAVX, fly: FLYX };
DS.auraOf = function (items, pal) {      // 장비 목록의 오라 칸 → { lv, c } (없으면 null)
  var lv = 0; (items || []).forEach(function (n) { var m = /^aura(\d?)$/.exec(n); if (m) lv = Math.max(lv, +(m[1] || 1)); });
  return lv ? { lv: lv, c: (pal && pal.Y) || '#f6cf57' } : null;
};

function hexA(c, a) { var h = String(c || '#f6cf57').replace('#', ''); if (h.length === 3) h = h.split('').map(function (x) { return x + x; }).join(''); var n = parseInt(h, 16); return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }
DS.artAura = function (g, A, cx, cy, head) {
  if (!A || !g || !g.createRadialGradient) return;
  var lv = A.lv || 1, R = 22 + lv * 2.6, c = A.c;
  g.save();
  var gr = g.createRadialGradient(cx, cy, 1, cx, cy, R); gr.addColorStop(0, hexA(c, 0.95)); gr.addColorStop(0.5, hexA(c, 0.62 + lv * 0.06)); gr.addColorStop(0.8, hexA(c, 0.3 + lv * 0.05)); gr.addColorStop(1, hexA(c, 0));
  g.fillStyle = gr; g.beginPath(); g.ellipse(cx, cy, R, R * 1.12, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = hexA(c, 0.55 + lv * 0.1); g.lineWidth = 0.9 + lv * 0.3; g.beginPath(); g.ellipse(cx, cy, R * 0.84, R * 0.94, 0, 0, Math.PI * 2); g.stroke();      // 오라의 테
  if (lv >= 3) {      // 빛살 여덟
    g.strokeStyle = hexA('#ffffff', 0.32); g.lineWidth = 1;
    for (var k = 0; k < 8; k++) { var a = k / 8 * Math.PI * 2 + 0.2; g.beginPath(); g.moveTo(cx + Math.cos(a) * R * 0.45, cy + Math.sin(a) * R * 0.5); g.lineTo(cx + Math.cos(a) * R * 1.02, cy + Math.sin(a) * R * 1.1); g.stroke(); }
  }
  if (lv >= 2) {      // 오라 알갱이 (마름모)
    g.fillStyle = hexA('#ffffff', 0.85);
    var n = lv >= 3 ? 8 : 5;
    for (var i = 0; i < n; i++) { var b = i / n * Math.PI * 2 + 0.5, r = R * (0.78 + 0.12 * (i % 2)), x = cx + Math.cos(b) * r, y = cy + Math.sin(b) * r * 1.1, z = i % 2 ? 1 : 1.4;
      g.beginPath(); g.moveTo(x, y - z); g.lineTo(x + z * 0.7, y); g.lineTo(x, y + z); g.lineTo(x - z * 0.7, y); g.closePath(); g.fill(); }
  }
  if (lv >= 3 && head) {      // 머리 뒤의 빛 고리
    g.strokeStyle = hexA('#fff3c0', 0.95); g.lineWidth = 1.4;
    g.beginPath(); g.ellipse(head[0], head[1], 8.4, 2.8, 0, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = hexA(c, 0.6); g.lineWidth = 0.7; g.beginPath(); g.ellipse(head[0], head[1], 10, 3.4, 0, 0, Math.PI * 2); g.stroke();
  }
  g.restore();
};

var P = DS.SPRP; if (!P || !DS.SPR) return;
var ITEM = P.ITEM, SPR = DS.SPR, RAW = P.RAW;
ITEM.aura  = [0, 0, ['................', '................', 'Y...............', '...............Y', '................', '................', '................', '................', '................', '................', '................', 'Y...............', '................', '...............Y']];
ITEM.aura2 = [0, 0, ['.Y............Y.', '................', 'Y...............', '...............Y', '................', '................', '................', '................', '................', '................', '................', 'Y...............', '................', '...............Y', '................', '.Y............Y.']];
ITEM.aura3 = [0, 0, ['Y.Y..........Y.Y', '.Y............Y.', 'Y...............', '...............Y', '................', '................', '................', 'Y..............Y', '................', '................', '................', 'Y...............', '................', '...............Y', '.Y............Y.', 'Y.Y..........Y.Y']];
for (var k in LOOK) LOOK[k].forEach(function (l, n) {
  var nm = k + '_' + (n + 8);
  DS.LOOKP[nm] = l;
  SPR[nm] = P.def(P.compose(l[0], l[1], l[2]), l[3]);
});
function over(rows, pats) {
  var g = rows.map(function (r) { return r.split(''); });
  pats.forEach(function (p) { p[2].forEach(function (r, dy) { for (var dx = 0; dx < r.length; dx++) { var y = p[1] + dy, x = p[0] + dx; if (r[dx] !== '.' && g[y] && x >= 0 && x < g[y].length) g[y][x] = r[dx] === '_' ? '.' : r[dx]; } }); });
  return g.map(function (r) { return r.join(''); });
}
function sparks(lv) { return [[0, 0, ITEM['aura' + (lv > 1 ? lv : '')][2]]]; }

var K_CLOTH = [3, 9, ['hqqqqqqh', 'hqQqqQqh', 'hbbbbbbh']], K_HEAD = [10, 4, ['.kmMk', 'kmmhk']], K_CAPE = [0, 6, ['..kq', '.kqq', 'kqQk']], K_LANCE = [9, 7, ['iiiiiiw']], K_CROWN = [5, 0, ['i..i', 'irii']], K_HORN = [14, 1, ['.w', 'w.']],
    K_WING = [0, 2, ['kk', 'kwk', 'kwwk', 'kwmwk', '.kwmk', '..kw']], K_WING2 = [0, 0, ['k', 'wk', 'wwk', 'wwwk', 'kwmwk', 'kwmmk', '.kwmk', '..kw']], K_BOLT = [13, 9, ['.Y', 'Y.', '.Y']];
var CAVPX = [
  { a: '#3a3350', A: '#262036', h: '#2b2440', H: '#1b1626', m: '#ffe27a', M: '#c08f2c', q: '#5f41ad', Q: '#3a2a78', b: '#ffe27a', i: '#ffe27a', r: '#ffe27a', w: '#ffe27a', Y: '#ffe27a' },
  { a: '#ffe27a', A: '#c08f2c', h: '#f1ead9', H: '#cfc4a8', m: '#ffe27a', M: '#c08f2c', q: '#3a2a78', Q: '#241a50', b: '#3a3350', i: '#ffffff', r: '#3a3350', w: '#fff3b0', Y: '#ffe27a' },
  { a: '#fff6dc', A: '#d8c8a0', h: '#1b1626', H: '#0f0c18', m: '#9fe8ec', M: '#62b0ee', q: '#f6cf57', Q: '#c08f2c', b: '#62b0ee', i: '#ffffff', r: '#f6cf57', w: '#ffe27a', Y: '#fff3b0' }];
CAVPX.forEach(function (p, n) { SPR['xcav_' + (n + 8)] = P.def(over(RAW.knight, [K_CROWN, K_CAPE, K_CLOTH, K_HEAD, K_LANCE, n > 0 ? (n > 1 ? K_WING2 : K_WING) : [0, 0, []], K_BOLT].concat(n > 0 ? [K_HORN] : []).concat(sparks(n + 1))), p); });

var H_WING = [0, 3, ['kk..........kk', 'khk........khk', 'khhk......khhk']], H_BAND = [1, 6, ['b............b', '.b..........b.']], H_SPEAR = [11, 0, ['w', 'w', 'o', 'o', 'o']], H_TAIL = [5, 13, ['kTTTTk', 'kTkkTk', '.k..k.']], H_CROWN = [6, 0, ['i..i', 'iiii']];
var FLYPX = [
  { a: '#62b0ee', A: '#3572b8', b: '#ffffff', h: '#3a6ab0', H: '#2a4a80', y: '#cfe6ff', T: '#2a4a80', i: '#e8f4ff', w: '#e8f4ff', Y: '#9fe8ec' },
  { a: '#e2e9f2', A: '#a7b2c6', b: '#62b0ee', h: '#e8f0ff', H: '#9fc8e8', y: '#ffffff', T: '#9fc8e8', i: '#f6cf57', w: '#ffffff', Y: '#9fe8ec' },
  { a: '#f6cf57', A: '#c08f2c', b: '#ffffff', h: '#f6cf57', H: '#c08f2c', y: '#fff6dc', T: '#e0525e', i: '#ffffff', w: '#ffffff', Y: '#ffe9a0' }];
FLYPX.forEach(function (p, n) { SPR['xfly_' + (n + 8)] = P.def(over(RAW.hawk, [H_CROWN, H_WING, H_BAND, H_SPEAR, H_TAIL].concat(sparks(n + 1))), p); });
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var T = DS.artTools; if (!T) return;
var part = T.part, mute = T.mute, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink;
var HT = DS.artHumanTools, circ = HT.circ, el = HT.el, cap = HT.cap, B3 = DS.artBeasts, MAT = DS.artMAT, ACC = DS.artACC, LEG = DS.artLEG;
function m(c) { return mute(c); }
function eye(g, x, y, r, col, glow) { if (glow) dot(g, x, y, r * 2, css(m(col), 0.28)); dot(g, x, y, r, glow ? css(m(col)) : '#2a2030'); if (!glow) dot(g, x - r * 0.35, y - r * 0.35, r * 0.38, 'rgba(255,250,240,.9)'); }
function W(leg, cat, kind) { var L = LEG[leg] || { m: MAT[7], acc: ACC[7], gem: '#62b0ee' }; return { cat: cat, kind: kind, t: 8, m: L.m, acc: L.acc, gem: L.gem, orb: L.gem, sh: LEG[leg] ? L.sh : null, grade: 5 }; }
function held(g, x, y, a, s, d) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); DS.artWeapon(g, d); g.restore(); }
function poseA(pose) { return pose === 'atk' ? 1 : pose === 'hit' ? -1 : 0; }


function brute(g, K, o, pose, step) {
  var a = m(K.a), d = m(K.A), b = m(K.b), pa = poseA(pose), lean = pa * 0.1;
  [[24, step === 1 ? 2 : 0], [37, step === 2 ? 2 : 0]].forEach(function (L, i) { part(g, function (g) { RR(g, L[0] - 4.4, 48, 8.8, 13.4 - L[1], 3.4); }, i ? a : sh1(a), { sd: 1.6 }); part(g, el(L[0] + 0.8, 60.4 - L[1], 5.4, 2.2), d, { sd: 0.7 }); });
  g.save(); g.translate(31, 52); g.rotate(lean); g.translate(-31, -52);
  part(g, cap(18, 32, 13 - pa * 1, 47, 4.4), sh1(a), { sd: 1.6 });
  part(g, function (g) { blob(g, [14, 34, 19, 25, 31, 22.6, 44, 25, 49, 34, 48, 46, 41, 53.4, 22, 53.4, 15, 46]); }, a, { sd: 4.6, gl: function (g) { E(g, 21, 30, 3.4, 1.4, -0.5); } });
  part(g, function (g) { blob(g, [21, 41, 31, 37, 41, 41, 40, 50, 31, 52.6, 22, 50]); }, lt(a, 0.18), { sd: 1.6, hl: 0 });
  part(g, function (g) { g.moveTo(17.6, 46); g.quadraticCurveTo(31, 50, 45, 46); g.lineTo(45.6, 50); g.lineTo(40, 57); g.lineTo(34, 51.6); g.lineTo(28, 57); g.lineTo(22, 51.6); g.lineTo(17, 50); g.closePath(); }, b, { sd: 1.6 });
  part(g, function (g) { RR(g, 17, 45, 28.6, 3.2, 1.4); }, m('#4a3428'), { sd: 0.6 });
  if (o.lava) { [[20, 32, 26, 38, 24, 44], [36, 30, 33, 36, 39, 42], [28, 44, 31, 48]].forEach(function (l) { line(g, l, css(m('#ffb347')), 1.4); line(g, l, css(m('#fff0a0')), 0.5); }); }
  if (o.obs) { [[22, 30, 27, 33], [37, 28, 41, 34], [33, 40, 38, 44]].forEach(function (l) { line(g, l, css(lt(a, 0.5)), 0.8); }); }
  var hx = 36 + pa * 1.4, hy = 18;
  if (o.head === 'bull') {
    [[-1, 26], [1, 46]].forEach(function (p) { part(g, function (g) { var x = p[1], s = p[0]; g.moveTo(x - s * 1, hy - 4); g.quadraticCurveTo(x + s * 7, hy - 6, x + s * 6.6, hy - 15); g.quadraticCurveTo(x + s * 10, hy - 6, x + s * 2, hy + 1); g.closePath(); }, m('#e2d6bc'), { sd: 1.2 }); });
    part(g, function (g) { blob(g, [hx - 10, hy - 2, hx - 6, hy - 9, hx + 5, hy - 9, hx + 10, hy - 2, hx + 12, hy + 6, hx + 6, hy + 10, hx - 6, hy + 9]); }, a, { sd: 2.4 });
    part(g, el(hx + 6, hy + 5, 6, 4.4), lt(a, 0.25), { sd: 1 }); dot(g, hx + 5, hy + 4.6, 0.8, '#2a2030'); dot(g, hx + 9, hy + 4.6, 0.8, '#2a2030');
    g.beginPath(); E(g, hx + 7, hy + 9, 2.4, 2); g.lineWidth = 1; g.strokeStyle = css(m('#d8b450')); g.stroke();
    eye(g, hx - 1, hy - 2, 1.5, K.x || '#ff4d6d', true); eye(g, hx + 5.6, hy - 2.4, 1.3, K.x || '#ff4d6d', true);
  } else {
    var hc = o.head === 'lava' || o.head === 'obs' ? d : a;
    part(g, function (g) { blob(g, [hx - 10, hy + 2, hx - 9, hy - 7, hx, hy - 11, hx + 9, hy - 8, hx + 11, hy + 1, hx + 8, hy + 9, hx - 6, hy + 9]); }, hc, { sd: 2.6, hl: 0.7 });
    if (o.head === 'orc') { part(g, function (g) { poly(g, [hx - 4, hy - 10, hx - 1, hy - 16, hx + 2, hy - 10.4, hx + 4, hy - 15, hx + 5.6, hy - 9]); }, m('#2b2440'), { sd: 0.6 }); }
    if (o.lump) part(g, circ(hx - 5, hy - 9, 3.4), lt(hc, 0.1), { sd: 1 });
    if (o.head === 'lava') { for (var f = 0; f < 5; f++) part(g, function (g) { var x = hx - 9 + f * 4.4; g.moveTo(x - 2, hy - 6); g.quadraticCurveTo(x - 1, hy - 13 - (f & 1) * 3, x + 1, hy - 15 - (f & 1) * 3); g.quadraticCurveTo(x + 2.4, hy - 10, x + 2, hy - 6); g.closePath(); }, m(f & 1 ? '#ffb347' : '#e0603a'), { sd: 0.8 }); part(g, function (g) { blob(g, [hx - 12, hy + 6, hx, hy + 3, hx + 12, hy + 6, hx + 9, hy + 12, hx - 9, hy + 12]); }, m('#ff8a3a'), { sd: 1 }); }
    if (o.head === 'obs') { part(g, function (g) { poly(g, [hx - 9, hy - 5, hx - 12, hy - 14, hx - 5, hy - 9]); poly(g, [hx + 8, hy - 6, hx + 12, hy - 15, hx + 4, hy - 9.6]); }, m('#2c2740'), { sd: 0.6 }); }
    eye(g, hx + 1, hy - 0.6, 1.6, o.glow ? K.x : null, !!o.glow); eye(g, hx + 7, hy - 1, 1.3, o.glow ? K.x : null, !!o.glow);
    line(g, [hx - 2, hy - 4, hx + 3, hy - 3], css(ink(hc)), 1); line(g, [hx + 5.4, hy - 3.6, hx + 9, hy - 4.2], css(ink(hc)), 1);
    part(g, function (g) { g.moveTo(hx - 1, hy + 4.6); g.quadraticCurveTo(hx + 4, hy + 7.4, hx + 9, hy + 4); g.quadraticCurveTo(hx + 4, hy + 6, hx - 1, hy + 4.6); g.closePath(); }, '#3a2a30', { sd: 0, hl: 0, ln: 0.8 });
    if (o.tusk) { part(g, function (g) { poly(g, [hx, hy + 5, hx + 1, hy + 1.4, hx + 2, hy + 5.2]); poly(g, [hx + 6.6, hy + 4.8, hx + 7.6, hy + 1.2, hx + 8.6, hy + 4.6]); }, m('#f0e6cc'), { sd: 0.3, hl: 0 }); }
  }
  var wx = 47 + pa * 4, wy = 42 - pa * 4, wa = pa > 0 ? 1.3 : pa < 0 ? -0.5 : 0.2;
  if (o.weapon) held(g, wx, wy, wa, 1.5, o.weapon);
  part(g, cap(44, 31, wx, wy, 4.4), a, { sd: 1.8 });
  part(g, circ(wx, wy, 4), lt(a, 0.08), { sd: 1.2 });
  if (o.cuff) part(g, function (g) { RR(g, 40.6, 34, 7.6, 4, 1.4); }, m(o.cuff), { sd: 0.8 });
  g.restore();
}

function quad(g, K, o, pose, step) {
  var a = m(K.a), d = m(K.A), b = m(K.b || K.a), pa = poseA(pose);
  if (o.lizard) part(g, function (g) { g.moveTo(16, 44); g.quadraticCurveTo(6, 46, 3, 56); g.quadraticCurveTo(9, 50, 17, 49); g.closePath(); }, a, { sd: 1.2 });
  else part(g, function (g) { g.moveTo(15, 40); g.quadraticCurveTo(5, 36, 3.6, 26 + (o.lion ? 6 : 0)); g.quadraticCurveTo(9, 33, 14, 33); g.quadraticCurveTo(10, 30, 12, 26); g.quadraticCurveTo(15, 34, 18, 38); g.closePath(); }, o.lion ? d : a, { sd: 1.6 });
  [[18, step === 1 ? 2 : 0], [38, step === 2 ? 2 : 0]].forEach(function (L) { part(g, cap(L[0], 45, L[0] - 0.6, (o.lizard ? 56 : 58.6) - L[1], 2.6), sh1(a), { sd: 0.8 }); });
  part(g, function (g) { blob(g, o.lizard ? [13, 46, 17, 40, 30, 39, 42, 39.4, 49, 43, 46, 50, 30, 52, 17, 51] : [13, 42, 17, 34, 30, 32, 42, 32.4, 49, 38, 46, 48, 30, 50.6, 17, 49]); }, a, { sd: 3.4, gl: function (g) { E(g, 24, 35, 4, 1, -0.1); } });
  part(g, function (g) { blob(g, [24, 47, 34, 44, 44, 45, 42, 49.6, 30, 50.6]); }, b, { sd: 1, hl: 0 });
  if (o.lion) { [[20, 38, 23, 44], [30, 36, 33, 42], [24, 41, 28, 41]].forEach(function (l) { line(g, l, css(sh1(a)), 0.8); }); dot(g, 26, 40, 1.2, css(m(K.x || '#7fe3ff'))); }
  [[22, step === 2 ? 2 : 0], [42, step === 1 ? 2 : 0]].forEach(function (L) { var by = (o.lizard ? 56 : 58.6) - L[1]; part(g, cap(L[0], 45, L[0] + 0.6, by, 2.8), a, { sd: 1 }); part(g, el(L[0] + 1.8, by + 1, 3.2, 1.8), d, { sd: 0.5 }); });
  var hx = 50 + pa * 2, hy = (o.lizard ? 36 : 30) - pa;
  if (o.lion) part(g, function (g) { blob(g, [hx - 13, hy + 2, hx - 11, hy - 8, hx - 3, hy - 13, hx + 6, hy - 11, hx + 9, hy - 3, hx + 6, hy + 8, hx - 4, hy + 12, hx - 12, hy + 10]); }, d, { sd: 2.4 });
  else if (!o.lizard) part(g, function (g) { blob(g, [hx - 12, hy + 4, hx - 10, hy - 4, hx - 4, hy - 6, hx - 2, hy + 6, hx - 6, hy + 11]); }, lt(a, 0.15), { sd: 1.4 });
  part(g, function (g) { blob(g, [hx - 8, hy - 1, hx - 4, hy - 8, hx + 3, hy - 8, hx + 7, hy - 3, hx + 13, hy + 1, hx + 12, hy + 5, hx + 4, hy + 6, hx - 5, hy + 6]); }, a, { sd: 2, hl: 0.7 });
  if (!o.lion && !o.lizard) { part(g, function (g) { poly(g, [hx - 5, hy - 6, hx - 6, hy - 14, hx - 1, hy - 8]); poly(g, [hx, hy - 7.6, hx + 1, hy - 14.6, hx + 4, hy - 7]); }, a, { sd: 0.8 }); }
  dot(g, hx + 12.4, hy + 1.6, 1.1, '#2a2030');
  eye(g, hx + 3, hy - 3, 1.4, K.x || '#ffd24a', true);
  if (pa > 0) part(g, function (g) { g.moveTo(hx + 4, hy + 4); g.lineTo(hx + 13, hy + 4.4); g.lineTo(hx + 10, hy + 8.6); g.closePath(); }, '#7a3a3a', { sd: 0, hl: 0 });
  else line(g, [hx + 5, hy + 4.6, hx + 11, hy + 4.4], css(ink(a)), 0.7);
  if (o.lion) { part(g, function (g) { RR(g, hx - 6, hy - 11.6, 10, 3, 1); }, m(K.b || '#5e8a5a'), { sd: 0.6 }); }
  if (o.mother) { part(g, function (g) { blob(g, [hx - 13, hy + 6, hx - 7, hy + 2, hx - 3, hy + 9, hx - 9, hy + 13]); }, lt(a, 0.3), { sd: 1 }); [[20, 30], [27, 29], [34, 30]].forEach(function (p) { line(g, [p[0], p[1] + 2, p[0] + 2, p[1] - 2, p[0] + 4, p[1] + 2], css(lt(a, 0.35)), 1); }); }
}

function serpent(g, K, o, pose) {
  var a = m(K.a), d = m(K.A), b = m(K.b), pa = poseA(pose);
  part(g, function (g) { blob(g, [8, 54, 16, 46, 32, 45, 50, 47, 57, 54, 50, 61, 32, 62, 14, 61]); }, d, { sd: 2.6 });
  part(g, function (g) { blob(g, [12, 50, 22, 42, 36, 41, 48, 44, 50, 50, 40, 54, 26, 54, 16, 54]); }, a, { sd: 2.6 });
  for (var i = 0; i < 6; i++) curve(g, 16 + i * 6, 47, 18 + i * 6, 44.6, 20 + i * 6, 47, css(sh1(a)), 0.6);
  var heads = o.heads || 1;
  for (var h = 0; h < heads; h++) (function (h) {
    var bx = heads > 1 ? (h ? 40 : 24) : 34, top = heads > 1 ? (h ? 16 : 20) : 14, lean = heads > 1 ? (h ? 6 : -4) : 4, hx = bx + lean + (pa > 0 ? 3 : 0), hy = top - (pa > 0 ? 2 : 0);
    part(g, function (g) { g.moveTo(bx - 5, 46); g.quadraticCurveTo(bx - 7, top + 18, hx - 3, hy + 6); g.lineTo(hx + 4, hy + 7); g.quadraticCurveTo(bx + 2, top + 18, bx + 5, 46); g.closePath(); }, h ? a : sh1(a), { sd: 2 });
    part(g, function (g) { g.moveTo(bx - 1, 45); g.quadraticCurveTo(bx - 3, top + 18, hx, hy + 8); g.lineTo(hx + 2.6, hy + 8.6); g.quadraticCurveTo(bx + 1, top + 18, bx + 2.6, 45); g.closePath(); }, b, { sd: 0.8, hl: 0 });
    if (o.hood) { part(g, function (g) { blob(g, [hx - 10, hy + 4, hx - 8, hy - 6, hx, hy - 4, hx + 8, hy - 6, hx + 10, hy + 4, hx + 4, hy + 12, hx - 4, hy + 12]); }, a, { sd: 2.4 }); part(g, el(hx, hy + 5, 4.6, 4), b, { sd: 0.8, hl: 0 }); dot(g, hx - 2, hy + 4, 1, '#2a2030'); dot(g, hx + 2, hy + 4, 1, '#2a2030'); }
    part(g, function (g) { blob(g, [hx - 6, hy + 2, hx - 4, hy - 4, hx + 4, hy - 5, hx + 10, hy - 1, hx + 12, hy + 3, hx + 6, hy + 5, hx - 3, hy + 6]); }, a, { sd: 1.8, hl: 0.7 });
    eye(g, hx + 3, hy - 1.6, 1.3, K.x || '#ff4d6d', true);
    if (pa > 0 || o.tongue) line(g, [hx + 11.6, hy + 2.6, hx + 15, hy + 3.4, hx + 16.6, hy + 2, hx + 15, hy + 3.4, hx + 16.4, hy + 5], css(m('#c0303a')), 0.7);
    part(g, function (g) { poly(g, [hx + 6, hy + 3, hx + 7, hy + 6.4, hx + 8, hy + 3]); }, m('#f0e6cc'), { sd: 0, hl: 0, ln: 0.5 });
  })(h);
}

function wyrm(g, K, o, pose, step) {
  var a = m(K.a), d = m(K.A), b = m(K.b || '#d9c88a'), pa = poseA(pose), bone = !!o.bone;
  B3.membrane(g, bone ? m('#5a5072') : d, 30, 36, 1.25, true);
  part(g, function (g) { g.moveTo(18, 46); g.quadraticCurveTo(6, 46, 4.4, 54); g.quadraticCurveTo(4, 60, 10, 60.6); g.quadraticCurveTo(8, 56, 10.6, 53.6); g.quadraticCurveTo(14, 52, 20, 52); g.closePath(); }, sh1(a), { sd: 1.6 });
  part(g, function (g) { poly(g, [10, 60.6, 4, 62, 7, 57]); }, d, { sd: 0, hl: 0 });
  [[24, step === 1 ? 2 : 0], [38, step === 2 ? 2 : 0]].forEach(function (L) { part(g, cap(L[0], 48, L[0] - 1, 58 - L[1], 3), sh1(a), { sd: 1 }); });
  if (bone) {
    part(g, function (g) { blob(g, [16, 46, 22, 38, 34, 36, 44, 39, 48, 46, 42, 52, 26, 53]); }, sh2(a), { sd: 1, hl: 0 });
    for (var r = 0; r < 5; r++) curve(g, 20 + r * 5, 39, 22 + r * 5, 47, 21 + r * 5, 52, css(a), 1.6);
    line(g, [16, 40, 46, 40], css(a), 2);
    dot(g, 31, 46, 2.6, css(m(K.x || '#b6ff5a'), 0.4)); dot(g, 31, 46, 1.2, css(m(K.x || '#b6ff5a')));
  } else {
    part(g, function (g) { blob(g, [15, 46, 20, 37, 32, 34.6, 44, 37, 49, 44, 45, 52, 30, 54, 19, 52]); }, a, { sd: 3.6, gl: function (g) { E(g, 26, 38, 4, 1.2, -0.1); } });
    part(g, function (g) { blob(g, [26, 51, 36, 47, 45, 46, 44, 51, 34, 53.6]); }, b, { sd: 1, hl: 0 });
    for (var i = 0; i < 3; i++) line(g, [31 + i * 4, 48.6, 31.4 + i * 4, 52.6], css(sh1(b)), 0.5);
  }
  if (o.ice) [[18, 36], [24, 33], [30, 32]].forEach(function (p, i) { part(g, function (g) { poly(g, [p[0] - 2, p[1] + 2, p[0], p[1] - 5 - i, p[0] + 2, p[1] + 2]); }, m('#d8f2ff'), { sd: 0.8 }); });
  if (o.lava) [[22, 42, 26, 46], [34, 40, 38, 45], [28, 48, 32, 50]].forEach(function (l) { line(g, l, css(m('#ffb347')), 1.2); line(g, l, css(m('#fff0a0')), 0.4); });
  [[28, step === 2 ? 2 : 0], [42, step === 1 ? 2 : 0]].forEach(function (L) { part(g, cap(L[0], 48, L[0] + 0.6, 58 - L[1], 3.2), a, { sd: 1.2 }); part(g, el(L[0] + 2, 59.4 - L[1], 3.6, 1.8), d, { sd: 0.5 }); });
  var hx = 50 + pa * 3, hy = 20 - pa * 2;
  part(g, function (g) { g.moveTo(39, 40); g.quadraticCurveTo(42, 28, hx - 4, hy + 4); g.lineTo(hx + 2, hy + 8); g.quadraticCurveTo(48, 32, 47, 44); g.closePath(); }, bone ? sh2(a) : a, { sd: 2.2 });
  if (bone) for (var v = 0; v < 4; v++) dot(g, 41 + v * 2.2, 37 - v * 4.6, 1.5, css(a));
  part(g, function (g) { blob(g, [hx - 6, hy + 1, hx - 3, hy - 5, hx + 4, hy - 5, hx + 12, hy, hx + 13, hy + 4, hx + 6, hy + 7, hx - 3, hy + 7]); }, a, { sd: 2, hl: 0.7 });
  if (pa > 0) { part(g, function (g) { g.moveTo(hx + 2, hy + 4.4); g.lineTo(hx + 13, hy + 4); g.lineTo(hx + 10, hy + 10); g.lineTo(hx, hy + 8); g.closePath(); }, sh1(a), { sd: 0.8 }); dot(g, hx + 15, hy + 5, 2, css(m(o.breath || '#ff9a3c'), 0.6)); }
  else line(g, [hx + 3, hy + 4.4, hx + 12.6, hy + 3.6], css(ink(a)), 0.7);
  var hornC = m(o.horn || '#e2d6bc');
  part(g, function (g) { g.moveTo(hx - 2, hy - 3); g.quadraticCurveTo(hx - 8, hy - 9, hx - 14, hy - 9); g.quadraticCurveTo(hx - 8, hy - 5, hx - 4, hy + 0.6); g.closePath(); }, hornC, { sd: 0.8 });
  part(g, function (g) { g.moveTo(hx + 1, hy - 4); g.quadraticCurveTo(hx - 2, hy - 12, hx - 7, hy - 15); g.quadraticCurveTo(hx - 3, hy - 9, hx - 2, hy - 2); g.closePath(); }, hornC, { sd: 0.8 });
  if (bone) { dot(g, hx + 3, hy - 1, 2.2, '#1e1824'); dot(g, hx + 3, hy - 1, 1, css(m(K.x || '#b6ff5a'))); }
  else eye(g, hx + 3, hy - 1.4, 1.3, o.eye || K.x || '#ffd24a', true);
  B3.membrane(g, bone ? m('#6a6080') : (o.wing ? m(o.wing) : sh1(a)), 33, 38, 1.25, false);
}

function waterSpirit(g, K, pose) {
  var a = m('#5fb0cf'), d = m('#2f78a0'), l = m('#d6f2f8'), pa = poseA(pose);
  part(g, function (g) { g.moveTo(14, 60); g.quadraticCurveTo(20, 50, 24, 46); g.quadraticCurveTo(22, 38, 26, 32); g.lineTo(38, 32); g.quadraticCurveTo(42, 40, 40, 46); g.quadraticCurveTo(46, 52, 52, 60); g.quadraticCurveTo(33, 63, 14, 60); g.closePath(); }, a, { sd: 3.4, gl: function (g) { E(g, 28, 40, 1.4, 4, 0.2); } });
  curve(g, 18, 58, 26, 54, 32, 58, css(l), 0.9); curve(g, 34, 58, 40, 53, 48, 58, css(l), 0.9); curve(g, 26, 50, 31, 46, 36, 50, css(lt(a, 0.4)), 0.7);
  part(g, function (g) { g.moveTo(22, 20); g.quadraticCurveTo(10, 26, 12, 44); g.quadraticCurveTo(14, 50, 18, 52); g.quadraticCurveTo(16, 40, 24, 30); g.closePath(); }, d, { sd: 1.6 });
  part(g, function (g) { blob(g, [21, 22, 23, 12, 32, 9, 41, 12, 43, 22, 40, 30, 32, 33, 24, 30]); }, lt(a, 0.25), { sd: 2.4 });
  part(g, function (g) { g.moveTo(20, 22); g.quadraticCurveTo(20, 7, 33, 7); g.quadraticCurveTo(45, 8, 44, 21); g.lineTo(40, 16); g.lineTo(36, 18); g.lineTo(31, 14); g.lineTo(26, 18); g.quadraticCurveTo(23, 24, 24, 31); g.lineTo(20, 30); g.closePath(); }, d, { sd: 2, gl: function (g) { E(g, 27, 10, 3, 1, -0.3); } });
  eye(g, 33.6, 22, 1.5, null, false); eye(g, 39.6, 21.8, 1.3, null, false);
  curve(g, 35, 27, 36.6, 28, 38.2, 27, css(ink(a)), 0.7);
  part(g, cap(38, 34, 47 + pa * 4, 30 - pa * 2, 2), lt(a, 0.15), { sd: 0.8 });
  part(g, circ(48 + pa * 4, 27 - pa * 2, 4), l, { sd: 1, gl: function (g) { E(g, 47 + pa * 4, 25.6 - pa * 2, 1, 0.8); } });
  for (var i = 0; i < 4; i++) dot(g, 12 + i * 12, 30 + (i & 1) * 10, 1.1, css(l, 0.8));
}
function specter(g, K, pose, o) {
  var a = m(K.a), d = m(K.A), x = m(K.x || '#ffffff'), pa = poseA(pose);
  part(g, function (g) { g.moveTo(16, 24); g.quadraticCurveTo(14, 10, 30, 7); g.quadraticCurveTo(46, 7, 46, 24); g.quadraticCurveTo(49, 40, 54, 54); g.lineTo(48, 51); g.lineTo(46, 58); g.lineTo(40, 53); g.lineTo(35, 60); g.lineTo(30, 53); g.lineTo(24, 59); g.lineTo(21, 52); g.lineTo(14, 56); g.quadraticCurveTo(15, 40, 16, 24); g.closePath(); }, a, { sd: 4, gl: function (g) { E(g, 22, 14, 3, 1.4, -0.5); } });
  curve(g, 22, 30, 21, 42, 22, 52, css(sh1(a)), 0.8); curve(g, 38, 30, 40, 42, 41, 52, css(sh1(a)), 0.8);
  part(g, function (g) { blob(g, [22, 22, 26, 15, 36, 14, 43, 19, 43, 28, 36, 32, 26, 31]); }, m(K.z || '#0d2329'), { sd: 0, hl: 0 });
  eye(g, 30, 22.6, 1.6, x, true); eye(g, 38, 22.4, 1.4, x, true);
  part(g, cap(40, 34, 50 + pa * 3, 38 - pa * 4, 2.2), a, { sd: 0.8 });
  for (var i = 0; i < 3; i++) line(g, [50 + pa * 3, 38 - pa * 4 + i * 0.4, 52 + pa * 3 + i, 42 - pa * 4 + i * 1.4], css(d), 0.7);
  if (o && o.mud) { for (i = 0; i < 4; i++) dot(g, 18 + i * 9, 55 + (i & 1) * 2, 2.4, css(m('#4a5a3a'), 0.8)); }
}

function scorp(g, K, pose, o) {
  var a = m(K.a), d = m(K.A), pa = poseA(pose);
  for (var l = 0; l < 3; l++) { line(g, [24 + l * 6, 50, 20 + l * 6, 56, 18 + l * 6, 60], css(d), 1.6); line(g, [30 + l * 6, 50, 34 + l * 6, 56, 36 + l * 6, 60], css(sh1(a)), 1.6); }
  part(g, function (g) { g.moveTo(18, 48); g.quadraticCurveTo(8, 46, 8, 34); g.quadraticCurveTo(8, 18, 22, 14); g.quadraticCurveTo(30, 13, 32, 19 + pa * 2); g.lineTo(28, 22); g.quadraticCurveTo(22, 18, 17, 24); g.quadraticCurveTo(13, 30, 15, 38); g.quadraticCurveTo(17, 43, 23, 44); g.closePath(); }, a, { sd: 2.2 });
  for (var s = 0; s < 4; s++) curve(g, 9 + s, 40 - s * 6, 12, 38 - s * 6, 14 - s * 0.4, 41 - s * 6, css(sh1(a)), 0.6);
  part(g, function (g) { g.moveTo(32, 19 + pa * 2); g.quadraticCurveTo(38, 17 + pa * 2, 36, 26 + pa * 2); g.lineTo(31, 22 + pa * 2); g.closePath(); }, m(o && o.queen ? '#e0a040' : '#2a2030'), { sd: 0.6 });
  part(g, function (g) { blob(g, [16, 50, 20, 42, 32, 40, 44, 42, 50, 48, 44, 54, 30, 55, 20, 54]); }, a, { sd: 3, gl: function (g) { E(g, 24, 44, 3, 1, -0.1); } });
  for (s = 0; s < 3; s++) curve(g, 24 + s * 7, 42, 26 + s * 7, 47, 24 + s * 7, 53, css(sh1(a)), 0.6);
  part(g, function (g) { blob(g, [44, 44, 48, 40, 54, 41, 56, 46, 52, 50, 46, 50]); }, a, { sd: 1.6 });
  eye(g, 51, 43, 1, K.x || '#ff4d6d', true); eye(g, 54, 43.6, 0.8, K.x || '#ff4d6d', true);
  [[50, 38], [54, 50]].forEach(function (c, i) { var cx = c[0] + 4 + pa * 3, cy = c[1] - (i ? 0 : 2); part(g, cap(c[0] - 2, c[1] + 2, cx, cy, 1.6), d, { sd: 0.6 }); part(g, function (g) { g.moveTo(cx - 2, cy); g.quadraticCurveTo(cx + 2, cy - 6, cx + 7, cy - 3); g.lineTo(cx + 3, cy - 1); g.lineTo(cx + 7, cy + 2); g.quadraticCurveTo(cx + 2, cy + 4, cx - 2, cy); g.closePath(); }, a, { sd: 1 }); });
  if (o && o.queen) part(g, function (g) { poly(g, [46, 40, 46, 34, 48.6, 37, 50.6, 33, 52.6, 37, 55, 34, 55, 40.4]); }, m('#d8b450'), { sd: 0.8 });
}
function flyKing(g, K, pose) {
  var a = m(K.a), d = m(K.A), w = 'rgba(214,236,224,.55)', pa = poseA(pose);
  [[-0.3], [-0.1]].forEach(function (p) { g.save(); g.translate(30, 30); g.rotate(p[0] - 0.5); g.beginPath(); E(g, -8, -10, 7, 16); g.fillStyle = w; g.fill(); g.lineWidth = 0.8; g.strokeStyle = css(m('#5a6a5a')); g.stroke(); line(g, [-4, 2, -8, -10, -10, -22], css(m('#5a6a5a'), 0.7), 0.5); g.restore(); });
  for (var l = 0; l < 3; l++) line(g, [26 + l * 5, 48, 22 + l * 6, 56, 20 + l * 7, 61], css(d), 1.4);
  part(g, function (g) { blob(g, [14, 46, 18, 38, 30, 36, 40, 40, 40, 50, 30, 56, 18, 54]); }, d, { sd: 2.6 });
  for (var s = 0; s < 3; s++) curve(g, 18 + s * 7, 39, 20 + s * 7, 46, 18 + s * 7, 53, css(m(K.b || '#b6ff5a'), 0.6), 0.7);
  part(g, function (g) { blob(g, [30, 34, 34, 28, 44, 28, 48, 34, 46, 42, 36, 44]); }, a, { sd: 2 });
  part(g, function (g) { blob(g, [38, 24, 42, 16, 52, 16, 57, 24, 54, 32, 44, 33]); }, a, { sd: 2.2 });
  part(g, el(46, 22, 4.6, 5), m('#8a2a3a'), { sd: 1.4, gl: function (g) { E(g, 44.6, 20, 1.2, 1); } });
  part(g, el(53, 22.6, 3.4, 4.2), m('#8a2a3a'), { sd: 1.2 });
  part(g, function (g) { poly(g, [40, 17, 40, 10, 43, 13.6, 46, 8.6, 49, 13.6, 52, 10, 52, 17]); }, m('#c8a040'), { sd: 0.8 });
  line(g, [55, 30, 58 + pa * 2, 36], css(d), 1.2);
  for (var i = 0; i < 7; i++) { var fx = 6 + (i * 37) % 52, fy = 6 + (i * 23) % 40; dot(g, fx, fy, 1.1, css(m('#2a2a20'))); dot(g, fx - 1, fy - 1, 0.8, 'rgba(220,236,224,.6)'); }
}

function ballista(g, K, pose) {
  var wd = m('#8a6440'), dk = m('#5a3e28'), mt = m('#9aa2b2'), pa = poseA(pose);
  [[18, 54], [44, 54]].forEach(function (p) { part(g, circ(p[0], p[1], 7), dk, { sd: 2 }); part(g, circ(p[0], p[1], 2.2), mt, { sd: 0.6 }); for (var i = 0; i < 6; i++) { var q = i / 6 * 6.28; line(g, [p[0] + Math.cos(q) * 2.4, p[1] + Math.sin(q) * 2.4, p[0] + Math.cos(q) * 6, p[1] + Math.sin(q) * 6], css(sh1(dk)), 0.8); } });
  part(g, function (g) { RR(g, 10, 44, 42, 6, 2); }, wd, { sd: 1.6 });
  part(g, function (g) { poly(g, [26, 44, 30, 32, 36, 32, 40, 44]); }, dk, { sd: 1.4 });
  g.save(); g.translate(32, 30); g.rotate(-0.12 - pa * 0.05);
  part(g, function (g) { RR(g, -18, -3, 34, 6, 2); }, wd, { sd: 1.6 });
  part(g, function (g) { g.moveTo(10, -1); g.quadraticCurveTo(6, -18, -2, -22); g.lineTo(0, -24); g.quadraticCurveTo(10, -18, 13, -1); g.closePath(); g.moveTo(10, 1); g.quadraticCurveTo(6, 18, -2, 22); g.lineTo(0, 24); g.quadraticCurveTo(10, 18, 13, 1); g.closePath(); }, dk, { sd: 1 });
  line(g, [-1, -22.6, pa > 0 ? 6 : -10, 0, -1, 22.6], 'rgba(235,228,210,.9)', 0.7);
  if (pa <= 0) { part(g, function (g) { RR(g, -10, -1.2, 30, 2.4, 1); }, m('#6a5038'), { sd: 0.4 }); part(g, function (g) { poly(g, [20, -2.6, 26, 0, 20, 2.6]); }, mt, { sd: 0.6 }); }
  dot(g, -14, 0, 1.6, css(m(K.b || '#d8b450')));
  g.restore();
}

function duskKing(g, K, pose) {
  var a = m('#1e2a30'), d = m('#0e161a'), j = m(K.b || '#7dffb0'), pa = poseA(pose);
  dot(g, 32, 36, 29, 'rgba(110,220,170,.10)'); dot(g, 32, 36, 25, 'rgba(110,220,170,.10)');      // 흐린 비취빛 — 어두운 땅에서도 몸이 읽히게
  part(g, function (g) { g.moveTo(6, 61); g.quadraticCurveTo(8, 40, 14, 28); g.quadraticCurveTo(16, 10, 32, 7); g.quadraticCurveTo(48, 10, 50, 28); g.quadraticCurveTo(56, 40, 58, 61); g.lineTo(52, 56); g.lineTo(47, 61.6); g.lineTo(42, 55); g.lineTo(37, 61.6); g.lineTo(32, 55.6); g.lineTo(27, 61.6); g.lineTo(22, 55); g.lineTo(17, 61.6); g.lineTo(12, 56); g.closePath(); }, a, { sd: 5, hl: 0.6 });
  var F = [[18, 44, 3.4], [28, 50, 3], [41, 48, 3.6], [48, 38, 2.8], [16, 32, 2.6], [36, 38, 2.4], [24, 38, 2.2], [44, 56, 2.4], [20, 55, 2.2]];
  F.forEach(function (f, i) { g.beginPath(); E(g, f[0], f[1], f[2], f[2] * 1.25); g.fillStyle = css(mix(j, [200, 214, 210], 0.6), 0.16 + (i % 3) * 0.05); g.fill(); dot(g, f[0] - f[2] * 0.35, f[1] - 0.3, 0.45, css(j, 0.5)); dot(g, f[0] + f[2] * 0.35, f[1] - 0.3, 0.45, css(j, 0.5)); curve(g, f[0] - 0.8, f[1] + f[2] * 0.6, f[0], f[1] + f[2] * 0.4 + (i & 1 ? 0.5 : -0.3), f[0] + 0.8, f[1] + f[2] * 0.6, css(j, 0.35), 0.4); });
  for (var s = 0; s < 5; s++) curve(g, 12 + s * 10, 60, 10 + s * 11, 50, 16 + s * 8, 42 - s, css(d), 0.9);
  part(g, function (g) { blob(g, [20, 20, 24, 11, 32, 9, 40, 11, 44, 20, 40, 28, 32, 30, 24, 28]); }, d, { sd: 1, hl: 0 });
  eye(g, 28, 19.6, 1.8, K.x || '#ff4d6d', true); eye(g, 36.4, 19.4, 1.8, K.x || '#ff4d6d', true);
  for (var p = 0; p < 5; p++) (function (p) { var px = 19 + p * 6.4, py = 8 - (p === 2 ? 4 : p % 2 ? 2 : 0); g.save(); g.translate(px, py); g.rotate((p - 2) * 0.18);
    part(g, function (g) { RR(g, -2.4, -4, 4.8, 8, 0.6); }, m('#b8b09a'), { sd: 1, hl: 0.4, ln: 0.7 });
    line(g, [-1.4, -2, 1.4, -2], css(m('#5a5040')), 0.5); line(g, [-1.4, 0, 1.2, 0], css(m('#5a5040')), 0.5); line(g, [-1.8, 2.4, 1.8, -2.6], css(m('#3a2a2a')), 0.6);      // 이름 줄 위를 긁은 획
    g.restore(); })(p);
  var hx = 50 + pa * 4, hy = 36 - pa * 3;
  part(g, cap(42, 30, hx, hy, 3), a, { sd: 1.4 });
  part(g, function (g) { blob(g, [hx - 4, hy - 2, hx, hy - 5, hx + 5, hy - 3, hx + 5, hy + 3, hx - 2, hy + 4]); }, d, { sd: 1 });
  dot(g, hx + 2, hy - 6, 2.6, css(j, 0.35)); dot(g, hx + 2, hy - 6, 1.1, css(lt(j, 0.4)));
}
function impP(g, K, pose, kind) {
  var a = m(K.a), d = m(K.A), pa = poseA(pose);
  B3.membrane(g, kind === 2 ? m(K.w || '#6a7082') : d, 28, 36, 0.8, true);
  [[27], [36]].forEach(function (L) { part(g, cap(L[0], 48, L[0], 59, 2.4), sh1(a), { sd: 0.8 }); part(g, el(L[0] + 1, 60, 3, 1.6), d, { sd: 0.4 }); });
  part(g, function (g) { g.moveTo(24, 50); g.quadraticCurveTo(12, 54, 10, 46); g.quadraticCurveTo(14, 50, 22, 46); g.closePath(); }, a, { sd: 0.8 });
  part(g, function (g) { blob(g, [22, 42, 25, 35, 38, 35, 41, 42, 38, 51, 25, 51]); }, a, { sd: 2.6 });
  part(g, function (g) { blob(g, [18, 24, 20, 13, 31, 10, 42, 13, 45, 23, 41, 32, 31, 35, 22, 32]); }, a, { sd: 2.6, hl: 0.6 });
  [[21, -1], [41, 1]].forEach(function (h) { part(g, function (g) { var x = h[0], s = h[1]; g.moveTo(x - s * 2, 15); g.quadraticCurveTo(x + s * 2, 8, x + s * (kind === 1 ? 5 : 2), 2); g.quadraticCurveTo(x + s * 4, 10, x + s * 3, 16); g.closePath(); }, m(kind === 2 ? (K.w || '#6a7082') : '#e2d6bc'), { sd: 0.8 }); });
  eye(g, 32, 22, 1.7, K.x, true); eye(g, 39.6, 21.8, 1.5, K.x, true);
  part(g, function (g) { g.moveTo(32, 28); g.quadraticCurveTo(36, 30.6, 41, 27.6); g.quadraticCurveTo(37, 32, 32, 28); g.closePath(); }, '#3a2228', { sd: 0, hl: 0, ln: 0.6 });
  part(g, function (g) { poly(g, [34, 28.4, 35, 30.4, 36, 28.6]); }, m('#f0e6cc'), { sd: 0, hl: 0, ln: 0.4 });
  if (kind === 1) held(g, 46 + pa * 3, 44 - pa * 3, pa > 0 ? 1.2 : 0, 0.9, { cat: 'lance', kind: 'trident', t: 6, m: ['#d8c8a0', '#a08a50', '#6a5430'], acc: '#8a2a3a', gem: '#ffd24a', grade: 0 });
  part(g, cap(39, 39, 46 + pa * 3, 44 - pa * 3, 2), a, { sd: 0.8 });
  if (K.crack) [[26, 39, 29.6, 43, 27.6, 48], [36.4, 37, 34, 42, 37, 47.4], [24, 15, 27, 19.4, 25, 23]].forEach(function (l) { line(g, l, css(m(K.crack)), 1.3); line(g, l, css(m('#fff0a0')), 0.5); });      // 2.15.0: 흑요석 몸의 용암 금
  B3.membrane(g, kind === 2 ? m(K.W || '#7a8092') : sh1(a), 31, 38, 0.8, false);
}
function slimeP(g, pose, step) {
  var c = m('#6ab85a'), sq = step ? 1.06 : pose === 'atk' ? 0.9 : pose === 'hit' ? 1.12 : 1;
  g.save(); g.translate(32, 61.5); g.scale(sq, 2 - sq); g.translate(-32, -61.5);
  part(g, function (g) { g.moveTo(12, 61); g.quadraticCurveTo(10, 44, 22, 36); g.quadraticCurveTo(30, 28, 34, 30); g.quadraticCurveTo(38, 26, 42, 32); g.quadraticCurveTo(54, 40, 52, 61); g.quadraticCurveTo(32, 63.6, 12, 61); g.closePath(); }, c, { sd: 5, hl: 1, gl: function (g) { E(g, 22, 42, 3.4, 2, -0.6); } });
  dot(g, 46, 50, 1.6, css(lt(c, 0.4), 0.7));
  eye(g, 30, 47, 2.2, null, false); eye(g, 40, 46.6, 2, null, false);
  curve(g, 33, 53, 35.4, 55, 37.6, 53, css(ink(c)), 0.8);
  g.restore();
}


function hum(head, body, items, pal, ex) { return { kind: 'human', S: { head: head, body: body, items: items, pal: pal, cls: 'boss', tier: 9, age: ex && ex.age || '', sx: ex && ex.sx || 'm', w: ex && ex.w || null, a: ex && ex.a || null, faded: false }, ex: ex }; }
function A(cat, ln, leg, t) { var L = LEG[leg]; return { cat: cat, line: ln || 'A', t: t || 8, grade: L ? 5 : 3, sh: L ? L.sh : null, m: L ? L.m : MAT[t || 8], acc: L ? L.acc : ACC[t || 8], gem: L ? L.gem : '#62b0ee' }; }
var BOSS = {
  grok: { draw: function (g, p, s) { brute(g, { a: '#6a9a5a', A: '#3e6a3a', b: '#7a5a3a', x: '#ff4d6d' }, { head: 'orc', lump: 1, tusk: 1, weapon: W('grok', 'sword') }, p, s); } },
  shewolf: { draw: function (g, p, s) { quad(g, { a: '#9a9aa4', A: '#62626e', b: '#d0ccc4', x: '#ffd24a' }, { mother: 1 }, p, s); } },
  bargan: { draw: function (g, p, s) { brute(g, { a: '#8a5040', A: '#4a2a28', b: '#5a3a30', x: '#fff0a0' }, { head: 'lava', lava: 1, glow: 1, weapon: { cat: 'wand', kind: 'mace', t: 7, m: LEG.bargan.m, acc: LEG.bargan.acc, gem: '#ffd24a' }, cuff: '#3a3036' }, p, s); } },
  heron: { kind: 'cav', S: { head: 'tricorn', body: 'tunic', items: ['cape', 'spear'], pal: { a: '#7a5a3a', A: '#523a26', h: '#4a3a2a', q: '#8a3a3a', b: '#c8a040' }, cls: 'mar', tier: 8, sx: 'm', age: 'prime', w: W('heron', 'lance', 'spear') }, H: { c: '#7a5034', mane: '#2a1e18', cloth: '#6a2a2a', trim: '#c8a040' } },
  tormak: { draw: function (g, p, s) { brute(g, { a: '#8a5a40', A: '#5a3a28', b: '#4a3a30', x: '#ff4d6d' }, { head: 'bull', weapon: { cat: 'axe', kind: 'axe', t: 6, m: LEG.tormak.m, acc: '#6f4a2c', gem: '#ff4d6d' } }, p, s); } },
  pippin: hum('wizhat', 'robe', ['cape'], { a: '#4f9a6a', A: '#2f6a4a', b: '#c84a4a', q: '#c84a4a', c: '#e0c050', h: '#c87a3a' }, { w: W('pippin', 'staff', 'staff'), sx: 'm', age: 'youth' }),
  twinsnake: { draw: function (g, p) { serpent(g, { a: '#6a9a50', A: '#3e6a34', b: '#d0c870', x: '#ff4d6d' }, { heads: 2 }, p); } },
  volko: hum('tricorn', 'tunic', ['cape'], { a: '#3a4a6a', A: '#262e48', h: '#2a2230', b: '#c8a040', q: '#6a2a2a', B: '#4a3428' }, { w: W('volko', 'lance', 'spear'), age: 'prime' }),
  warden: { draw: function (g, p, s) { B3.golem(g, { m: '#9a96a4', M: '#6a6676', x: '#7fe3ff' }, s, p, null); line(g, [18, 34, 22, 30, 26, 34], css(m('#6a8a5a')), 1.6); dot(g, 20, 44, 2, css(m('#6a8a5a'), 0.9)); dot(g, 40, 30, 1.6, css(m('#6a8a5a'), 0.9)); } },
  nuri: { draw: function (g, p) { waterSpirit(g, {}, p); } },
  shara: { draw: function (g, p) { scorp(g, { a: '#c8783a', A: '#8a4a24', x: '#ff4d6d' }, p, { queen: 1 }); } },
  tombbeast: { draw: function (g, p, s) { quad(g, { a: '#c8b48a', A: '#8a7650', b: '#5e8a5a', x: '#7fe3ff' }, { lion: 1 }, p, s); } },
  king: hum('crown', 'robe', ['cape'], { s: '#b8c0c8', S: '#8a929e', a: '#4a3a6a', A: '#2e2448', b: '#c8a040', q: '#2a2438', h: '#d8d8dc', i: '#c8a040' }, { w: W('king', 'wand', 'cross'), age: 'elder' }),
  mire: { draw: function (g, p) { specter(g, { a: '#4a6a5a', A: '#2a4a3e', x: '#c8f0a0', z: '#0e1e18' }, p, { mud: 1 }); } },
  orbel: hum('hood', 'robe', ['cape'], { a: '#6a4a8a', A: '#462e60', b: '#c8a040', q: '#2a2448' }, { w: W('orbel', 'staff', 'staff'), age: 'elder' }),
  hagen: hum('hood', 'tunic', ['cape'], { a: '#5a6a3a', A: '#3a4624', q: '#4a3a2a', B: '#4a3428' }, { w: W('hagen', 'bow', 'xbow'), a: A('light', 'A', 'shewolf'), age: 'prime' }),
  gatekeeper: { draw: function (g, p, s) { brute(g, { a: '#4a4560', A: '#2c2740', b: '#6a2a3a', x: '#ff4d6d' }, { head: 'obs', obs: 1, glow: 1, weapon: { cat: 'staff', kind: 'staff', t: 6, m: LEG.gate.m, acc: LEG.gate.acc, gem: '#c9a227', sh: 'armil' } }, p, s); } },
  basil: { draw: function (g, p) { serpent(g, { a: '#5a8a3a', A: '#345a24', b: '#d8c060', x: '#ffd24a' }, { hood: 1, tongue: 1 }, p); } },
  belmar: hum('darkhood', 'robe', ['cape', 'mwing'], { a: '#7a2a3a', A: '#4a1626', z: '#14101e', x: '#ffd24a', q: '#1e1828', w: '#3a2a3a', b: '#c8a040' }, { w: W('belmar', 'staff', 'rune') }),
  ilva: hum('tiara', 'robe', ['cape'], { a: '#9ac8dc', A: '#5a8aa8', s: '#e4e8ee', h: '#e8f4fa', q: '#5a7aa0', i: '#c8e0ec', b: '#c8e8f4' }, { w: W('ilva', 'staff', 'orb'), sx: 'f', a: A('robe', 'B', 'ilva') }),
  kardan: hum('horned', 'armor', ['cape'], { a: '#8a2a2a', A: '#5a1a1a', b: '#e0a040', q: '#3a2a2a', m: '#4a3a3a' }, { w: W('kardan', 'sword', 'gsword'), a: A('heavy', 'A', 'kardan'), age: 'prime' }),
  swarm: { draw: function (g, p) { flyKing(g, { a: '#5d7a3a', A: '#3a4f24', b: '#b6ff5a' }, p); } },
  roen: hum('crown', 'armor', ['cape'], { a: '#5a3a8a', A: '#3a2460', b: '#c8a040', q: '#3a2a58', h: '#4a3a30' }, { w: W('dawn', 'lance', 'spear'), a: A('heavy', 'A', 'roen'), age: 'prime' }),
  morga: hum('mask', 'robe', ['cape'], { a: '#57524a', A: '#36322c', O: '#c8c0a8', q: '#3a362e', b: '#8aa83c' }, { w: W('morga', 'wand', 'cross') }),
  bonewyrm: { draw: function (g, p, s) { wyrm(g, { a: '#d8d0bc', A: '#a39a84', x: '#b6ff5a' }, { bone: 1, breath: '#b6ff5a' }, p, s); } },
  apostle: hum('hood', 'robe', ['cape'], { a: '#d8d0bc', A: '#a39a84', b: '#3a2a2a', q: '#5a2a2a' }, { w: W('apostle', 'staff', 'orb'), age: 'elder' }),
  glacia: { draw: function (g, p, s) { wyrm(g, { a: '#7ab0d0', A: '#4a7aa0', b: '#e0f0f8', x: '#c9f1ff' }, { ice: 1, breath: '#c9f1ff', horn: '#e0f4ff', wing: '#5a8ab0' }, p, s); } },
  ignar: { draw: function (g, p, s) { wyrm(g, { a: '#a8402e', A: '#6a2420', b: '#e0a060', x: '#ffd24a' }, { lava: 1, breath: '#ff9a3c', wing: '#6a2a24' }, p, s); } },
  herald: hum('darkhood', 'robe', ['cape'], { a: '#1f5a4c', A: '#0f3a30', z: '#0b1a17', x: '#7dffb0', q: '#14302a', b: '#5a8a6a' }, { w: { cat: 'lance', kind: 'spear', t: 3, m: ['#b8b0a0', '#7a7466', '#4a463e'], acc: '#6a6050', gem: '#7dffb0', grade: 0, sh: 'banner' }, ghost: 1 }),
  duskking: { draw: function (g, p) { duskKing(g, { b: '#7dffb0', x: '#ff4d6d' }, p); } },
  keeper: { draw: function (g, p, s) { B3.golem(g, { m: '#8a8070', M: '#5e5444', x: '#7fe3ff' }, s, p, null); part(g, function (g) { g.moveTo(28, 15); g.quadraticCurveTo(37, 4, 47, 13); g.lineTo(28, 15); g.closePath(); }, m('#c8a040'), { sd: 1 }); dot(g, 38, 9.6, 1.6, css(m('#fff0a0'))); held(g, 52, 44, 0.3, 1.2, W('keeper', 'lance', 'spear')); } }
};
var BIGM = {
  'b_brute|ogre': { draw: function (g, p, s) { brute(g, { a: '#b89a72', A: '#7e6648', b: '#6a4a34', x: '#ff4d6d' }, { head: 'ogre', tusk: 1, weapon: { cat: 'club', kind: 'club', t: 3, m: MAT[3], acc: ACC[3], gem: '#62b0ee' } }, p, s); } },
  'b_dragon|wyv': { draw: function (g, p, s) { wyrm(g, { a: '#4f8a6e', A: '#2f5e4a', b: '#d9d08a', x: '#ffd24a' }, { wing: '#3a6a58' }, p, s); } },
  'b_ballista|wood': { draw: function (g, p) { ballista(g, { b: '#d8b450' }, p); } },
  'b_caster|abbess': hum('veil', 'robe', ['cape'], { a: '#e8e0d0', A: '#b8ae98', b: '#c8a040', q: '#5a6a9a' }, { w: { cat: 'staff', kind: 'orb', t: 6, m: MAT[6], acc: ACC[6], gem: '#fff0a0', orb: '#fff0a0', grade: 0 }, sx: 'f', age: 'prime' })
};
function mon(fn) { return { draw16: fn }; }
var MON = {
  goblin: hum('goblin', 'tunic', ['club'], { a: '#8a5a36', A: '#5e3a22', s: '#7aa860', S: '#4a7a40', b: '#3a3350' }),
  gobArcher: hum('goblin', 'tunic', ['bow'], { a: '#6d4f7a', A: '#4a3356', s: '#7aa860', S: '#4a7a40', b: '#3a3350' }),
  orc: hum('orc', 'armor', ['axe'], { a: '#7a5a3c', A: '#523a25', s: '#5a8a50', S: '#3a6a3a', b: '#4a4258', m: '#6a6478' }),
  mummy: hum('mummy', 'robe', [], { a: '#c8bc9a', A: '#8e8466', s: '#c8bc9a', b: '#8e8466' }),
  wolf: mon(function (g, p, s) { quad(g, { a: '#8e96a8', A: '#5e667a', b: '#c8ccd6', x: '#ffd24a' }, {}, p, s); }),
  harpy: mon(function (g, p, s) { var S = { head: 'harpy', body: 'tunic', items: [], pal: { a: '#d8d0c0', A: '#a8a090', s: '#e8c8a8', h: '#b84a55', H: '#7e2c3a' }, cls: 'harpy', tier: 3, sx: 'f', pose: p, step: s }; B3.bigWing(g, m('#a84a55'), 26, 40, 0.95, p, true); DS.artHuman(g, S); B3.bigWing(g, m('#b85a64'), 30, 42, 0.9, p, false); }),
  lizard: mon(function (g, p, s) { B3.merman(g, { a: '#6a7a4a', e: '#4f9a86', E: '#2f6a5e', g: '#c8a040' }, s, p, 2, null); }),
  golem: mon(function (g, p, s) { B3.golem(g, { m: '#a9a294', M: '#7d766a', x: '#ffd24a' }, s, p, null); }),
  iceGolem: mon(function (g, p, s) { B3.golem(g, { m: '#a8cce0', M: '#6a98b8', x: '#e8f8ff' }, s, p, null); }),
  imp: mon(function (g, p, s, K) { impP(g, K || { a: '#b8404c', A: '#7a2834', x: '#ffd24a' }, p, 0); }),
  demon: mon(function (g, p, s, K) { impP(g, K || { a: '#9a3448', A: '#62203a', x: '#ffd24a' }, p, 1); }),
  gargoyle: mon(function (g, p, s, K) { impP(g, K || { a: '#8a90a2', A: '#5a6072', x: '#ff4d6d' }, p, 2); }),
  ghost: mon(function (g, p, s, K) { specter(g, K || { a: '#bcdce4', A: '#88b4c2', x: '#2a4a5a', z: '#e8f6fa' }, p); }),
  salamander: mon(function (g, p, s) { quad(g, { a: '#c8603a', A: '#8a3a24', b: '#f0b060', x: '#fff0a0' }, { lizard: 1 }, p, s); for (var i = 0; i < 3; i++) dot(g, 22 + i * 8, 38 - i, 1.4, css(m('#ffb347'), 0.9)); }),
  slime: mon(function (g, p, s) { slimeP(g, p, s); }),
  scorpion: mon(function (g, p) { scorp(g, { a: '#8a6a3a', A: '#5a4424', x: '#ff4d6d' }, p); }),
  saber: mon(function (g) { held(g, 32, 50, 0, 1.6, { cat: 'sword', kind: 'sword', t: 7, m: ['#f0c8d0', '#b84a6a', '#6a2a4a'], acc: '#c8a040', gem: '#ff4d6d', grade: 0 }); })
};

var headX = { goblin: 1, orc: 1, mummy: 1, harpy: 1 };
function faceShape(g) { g.moveTo(17.6, 24); g.quadraticCurveTo(17.6, 10.8, 31, 10.8); g.quadraticCurveTo(44.6, 10.8, 44.6, 23.4); g.quadraticCurveTo(44.8, 33, 38.6, 36.4); g.quadraticCurveTo(33, 38.6, 26.4, 36.6); g.quadraticCurveTo(17.6, 33.4, 17.6, 24); g.closePath(); }
DS.artHeadX = function (g, S) {
  if (!headX[S.head]) return false;
  var C = S.C, sk = C('s');
  if (S.head === 'harpy') {
    part(g, faceShape, sk, { sd: 2.6 });
    DS.artFace(g, S, 31, 24.5, 1);
    part(g, function (g) { g.moveTo(16, 32); g.quadraticCurveTo(13, 10, 31, 8.6); g.quadraticCurveTo(46, 9, 46, 22); g.lineTo(40, 18); g.lineTo(36, 20); g.lineTo(31, 16); g.lineTo(27, 21); g.quadraticCurveTo(24, 26, 25, 34); g.quadraticCurveTo(20, 40, 12, 40); g.quadraticCurveTo(16, 36, 16, 32); g.closePath(); }, C('h'), { sd: 2.2 });
    return true;
  }
  if (S.head !== 'mummy') part(g, function (g) { g.moveTo(21, 22); g.lineTo(S.head === 'goblin' ? 7 : 12, 15); g.lineTo(20, 30); g.closePath(); }, sk, { sd: 1 });
  part(g, faceShape, sk, { sd: 2.6, hl: 0.6 });
  if (S.head === 'mummy') { for (var i = 0; i < 6; i++) curve(g, 18, 14 + i * 4, 31, 12 + i * 4 + (i & 1) * 2, 44.6, 15 + i * 4, css(sh1(sk)), 0.7); dot(g, 34, 25, 1.6, '#2a2030'); dot(g, 34, 25, 0.7, css(mute('#ffd24a'))); return true; }
  var orc = S.head === 'orc';
  eye(g, 34, 25.6, 1.8, orc ? '#ff4d6d' : null, orc); eye(g, 41, 25.4, 1.5, orc ? '#ff4d6d' : null, orc);
  line(g, [31.6, 21.6, 36, 23], css(ink(sk)), 0.9); line(g, [39, 22.8, 43, 21.6], css(ink(sk)), 0.9);
  if (!orc) { part(g, function (g) { blob(g, [38, 28, 43, 26.6, 47, 29, 43, 31]); }, sk, { sd: 0.8 }); curve(g, 34, 32.6, 38, 34.6, 42, 32.4, css(ink(sk)), 0.7); }
  else { curve(g, 33, 33, 38, 31.6, 43, 33, css(ink(sk)), 0.8); part(g, function (g) { poly(g, [34, 33.2, 35, 29.6, 36, 33]); poly(g, [41, 33, 42, 29.6, 43, 32.6]); }, mute('#f0e6cc'), { sd: 0, hl: 0, ln: 0.5 }); part(g, function (g) { poly(g, [24, 13, 28, 6, 30, 12, 34, 5, 36, 12]); }, mute('#2b2440'), { sd: 0.5 }); }
  return true;
};


function bigDraw(fn) { return function (g, pose, step, mask) { if (mask) return; g.save(); g.translate(48, 95.5); g.scale(1.42, 1.42); g.translate(-32, -61.5); fn(g, pose, step); g.restore(); }; }
function smallDraw(fn, K) { return function (g, pose, step, mask) { if (mask) return; fn(g, pose, step, K); }; }
function clone(sp) { var o = {}, k; for (k in sp) o[k] = sp[k]; if (sp.S) { o.S = {}; for (k in sp.S) o.S[k] = sp.S[k]; } return o; }
function toSpec(d, lw, K) {
  if (!d) return null;
  if (d.draw) return { lw: lw, draw: lw > 16 ? bigDraw(d.draw) : smallDraw(d.draw), olw: lw > 16 ? 1.25 : 1.45 };
  if (d.draw16) return { lw: lw, draw: lw > 16 ? bigDraw(d.draw16) : smallDraw(d.draw16, K) };
  var sp = clone(d); sp.lw = lw; if (lw > 16) sp.olw = 1.25;
  if (d.ex && d.ex.ghost) { var S0 = sp.S; sp.draw = function (g, pose, step, mask) { if (mask) return; g.save(); g.translate(48, 95.5); g.scale(1.42, 1.42); g.translate(-32, -61.5); S0.pose = pose; S0.step = step; DS.artHuman(g, S0); g.restore(); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(30,80,70,.3)'; g.fillRect(0, 0, 999, 999); g.restore(); }; }
  return sp;
}


var ZV = {
  imp: { blood: { a: '#b9aca6', A: '#7a6e6a', x: '#ff9a3c' }, lava: { a: '#e8823a', A: '#a8501e', x: '#fff0a0' } },      // 재를 쓴 잿빛 · 불씨 눈 / 불씨 주황
  demon: { blood: { a: '#6a5552', A: '#3e2f30', x: '#ffb04a', crack: '#ff7a2a' }, lava: { a: '#3e3a52', A: '#24212f', x: '#ff9a3c', crack: '#ff9a3c' } },      // 타다 남은 숯빛에 불씨 금 / 흑요석에 용암 금
  gargoyle: { styx: { a: '#c9b796', A: '#8e7c5e', x: '#ff4d6d', w: '#9a8866', W: '#a89674' }, nether: { a: '#b49ae6', A: '#7a62b4', x: '#7fe3ff', w: '#8a70c4', W: '#9a80d4' },      // 바랜 사암 / 보랏빛 수정
    blood: { a: '#d2c8c2', A: '#968c88', x: '#ff9a3c', w: '#a89e9a', W: '#b8aeaa' }, lava: { a: '#b85a3e', A: '#7a3426', x: '#ffd24a', w: '#8a3e2c', W: '#9a4a36' } },      // 흰 재 / 달아오른 벽돌빛
  ghost: { styx: { a: '#d6f2c4', A: '#9cc88e', x: '#2a4a3a', z: '#f0fbe6' }, nether: { a: '#e6c8f4', A: '#b08ed0', x: '#4a2a5a', z: '#f8ecfc' }, lava: { a: '#ffd9b0', A: '#e0a070', x: '#5a2a1a', z: '#fff2e0' } }      // 도깨비불 연두 / 연보라 / 불빛 살구
};
DS.ART_ZV = DS.ART_ZV || {}; (function () { for (var k in ZV) { DS.ART_ZV[k] = {}; for (var t in ZV[k]) DS.ART_ZV[k][t] = 1; } })();
DS.artSpec2 = function (name, palKey) {
  if (DS.BIG && DS.BIG[name]) {
    var bk = null; if (DS.BOSSES) for (var k in DS.BOSSES) if (DS.BOSSES[k].sprite === name && (DS.BOSSES[k].pal || k) === palKey) { bk = k; break; }
    if (bk && BOSS[bk]) return toSpec(BOSS[bk], 24);
    if (BIGM[name + '|' + palKey]) return toSpec(BIGM[name + '|' + palKey], 24);
    return null;
  }
  if (MON[name]) return toSpec(MON[name], 16, palKey && palKey.slice(0, 2) === 'z:' && ZV[name] ? ZV[name][palKey.slice(2)] : null);
  return null;
};
DS.ART_BOSS = BOSS; DS.ART_MON = MON;
DS.artKit = { brute: brute, quad: quad, serpent: serpent, wyrm: wyrm, waterSpirit: waterSpirit, specter: specter, scorp: scorp, flyKing: flyKing, ballista: ballista, duskKing: duskKing, impP: impP, slimeP: slimeP, eye: eye, held: held, W: W, hum: hum, toSpec: toSpec };      // 2.3.0: art5 (새 몬스터 · 큰 보스) 가 같은 몸을 다시 쓴다
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var T = DS.artTools, KT = DS.artKit, HT = DS.artHumanTools, B3 = DS.artBeasts; if (!T || !KT || !HT || typeof document === 'undefined') return;
var part = T.part, mute = T.mute, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink;
var circ = HT.circ, el = HT.el, cap = HT.cap, AX = DS.ART_X || 6, BOSS = DS.ART_BOSS || {}, MON = DS.ART_MON || {};
function m(c) { return mute(c); }
function eye(g, x, y, r, col, glow) { KT.eye(g, x, y, r, col, glow); }
function pA(pose) { return pose === 'atk' ? 1 : pose === 'hit' ? -1 : 0; }
function clone(o) { var r = {}, k; for (k in o) r[k] = o[k]; return r; }
function humD(S0, extra) { return function (g, pose, step) { var S = clone(S0); S.pose = pose; S.step = step; DS.artHuman(g, S); if (extra) extra(g, pose, step); }; }


function boomerP(g, pose, step) {
  var c = m('#c8502a'), d = m('#7a2a1a'), sw = pose === 'cast' ? 1.12 : pose === 'hit' ? 0.94 : 1;
  part(g, el(25, 59.4 - (step === 1 ? 1.4 : 0), 4.6, 2.4), d, { sd: 0.8 }); part(g, el(39, 59.4 - (step === 2 ? 1.4 : 0), 4.6, 2.4), d, { sd: 0.8 });
  g.save(); g.translate(32, 60); g.scale(sw, 2 - sw); g.translate(-32, -60);
  part(g, circ(32, 44, 15), c, { sd: 4.4, gl: function (g) { E(g, 25, 37, 3.6, 2, -0.6); } });
  [[22, 47, 27, 43, 25, 38], [38, 53, 41, 47, 46, 45], [30, 56, 33, 51]].forEach(function (l) { line(g, l, css(m(pose === 'cast' ? '#fff0a0' : '#ffb347')), 1.5); line(g, l, css(m('#fff6d0')), 0.5); });
  part(g, function (g) { poly(g, [21, 33, 18, 25, 26, 31]); poly(g, [43, 31, 47, 23, 41, 29]); }, d, { sd: 0.8 });
  eye(g, 34, 41, 2.1, '#fff0a0', true); eye(g, 41.4, 40.6, 1.9, '#fff0a0', true);
  part(g, function (g) { g.moveTo(30, 47); g.quadraticCurveTo(37, 53, 45, 46.4); g.quadraticCurveTo(37, 50, 30, 47); g.closePath(); }, '#3a1410', { sd: 0, hl: 0, ln: 0.6 });
  curve(g, 30, 30, 26, 24, 28, 18, css(m('#5a4030')), 1.7);
  part(g, function (g) { blob(g, [28, 20, 24.6, 15, 28, 7, 30.6, 13, 33, 10, 31.6, 18]); }, m('#ff9a3c'), { sd: 0.8, hl: 0 }); dot(g, 28.6, 15, 1.7, css(m('#fff0a0')));
  if (pose === 'cast') { dot(g, 32, 44, 18, 'rgba(255,200,90,.22)'); }
  g.restore();
}
function bigSlimeP(g, pose, step) {
  var c = m('#7a6ad8'), d = m('#4a3a9a'), sq = step ? 1.06 : pose === 'atk' ? 0.9 : pose === 'hit' ? 1.12 : 1;
  g.save(); g.translate(32, 61.5); g.scale(sq * 1.08, (2 - sq) * 1.08); g.translate(-32, -61.5);
  part(g, function (g) { g.moveTo(9, 61); g.quadraticCurveTo(7, 42, 20, 33); g.quadraticCurveTo(29, 26, 34, 28); g.quadraticCurveTo(40, 24, 45, 31); g.quadraticCurveTo(57, 39, 55, 61); g.quadraticCurveTo(32, 64, 9, 61); g.closePath(); }, c, { sd: 5.4, hl: 1.2, gl: function (g) { E(g, 21, 40, 3.4, 2.2, -0.7); } });
  part(g, el(41, 53, 6, 4.4), lt(c, 0.25), { sd: 1.2, hl: 0 });      // 몸 안의 작은 덩이 (갈라질 것)
  part(g, el(24, 54, 4.6, 3.4), lt(c, 0.2), { sd: 1, hl: 0 });
  eye(g, 29, 44, 2.4, null, false); eye(g, 40, 43.4, 2.2, null, false);
  curve(g, 31, 51, 34.6, 53.6, 38, 51, css(ink(c)), 0.9);
  part(g, function (g) { poly(g, [24, 29, 25, 21, 29, 25.6, 32.4, 19, 35.6, 25.6, 39, 21, 40, 29]); }, m('#d8b450'), { sd: 0.8, gl: function (g) { E(g, 28, 25, 1, 0.8); } });      // 왕관
  dot(g, 32.4, 22.6, 1.1, css(m('#e0525e')));
  g.restore();
}
function wormP(g, pose, step, K) {      // 모래 벌레 · (큰 그림에서 몸만 길게)
  var a = m(K && K.a || '#c8a070'), d = m(K && K.A || '#8a6a44'), pa = pA(pose);
  part(g, function (g) { blob(g, [8, 61, 14, 52, 32, 49, 50, 52, 56, 61, 32, 63.4]); }, m(K && K.s || '#d8c08a'), { sd: 2, hl: 0 });      // 모래 둔덕
  for (var i = 0; i < 5; i++) dot(g, 12 + i * 10, 58 + (i & 1), 1.2, css(m('#a8885a'), 0.8));
  var hx = 36 + pa * 4, hy = 20 - pa * 2;
  part(g, function (g) { g.moveTo(20, 56); g.quadraticCurveTo(18, 36, hx - 8, hy + 6); g.lineTo(hx + 8, hy + 8); g.quadraticCurveTo(34, 38, 40, 56); g.closePath(); }, a, { sd: 3 });
  for (i = 0; i < 6; i++) curve(g, 20 + i * 1.4, 52 - i * 6, 28 + i * 1.8, 50 - i * 6.6, 37 + i * 0.6, 52 - i * 6.2, css(sh1(a)), 0.7);
  part(g, el(hx, hy + 2, 9.6, 8), a, { sd: 2.4 });
  part(g, el(hx + 1, hy + 2.4, 6, 4.8), m('#5a2a2a'), { sd: 1, hl: 0 });      // 둥근 입
  for (i = 0; i < 8; i++) { var q = i / 8 * 6.2832; part(g, function (g) { var x = hx + 1 + Math.cos(q) * 5.4, y = hy + 2.4 + Math.sin(q) * 4.2; poly(g, [x, y, x - Math.cos(q) * 2.4 + Math.sin(q) * 0.8, y - Math.sin(q) * 2 - Math.cos(q) * 0.8, x - Math.cos(q) * 2.4 - Math.sin(q) * 0.8, y - Math.sin(q) * 2 + Math.cos(q) * 0.8]); }, m('#f0e6cc'), { sd: 0, hl: 0, ln: 0.4 }); }
  dot(g, hx - 6, hy - 3, 1, css(d));
}
function toadP(g, pose, step) {
  var a = m('#6a8a3a'), d = m('#3e5a24'), b = m('#c8c870'), pa = pA(pose), sq = pose === 'atk' ? 0.94 : 1;
  g.save(); g.translate(32, 61); g.scale(2 - sq, sq); g.translate(-32, -61);
  [[16, 1], [46, 2]].forEach(function (L) { part(g, el(L[0], 58 - (step === L[1] ? 1.2 : 0), 7, 4), d, { sd: 1.2 }); });
  part(g, function (g) { blob(g, [9, 52, 12, 38, 24, 30, 40, 30, 52, 38, 56, 52, 48, 60, 16, 60]); }, a, { sd: 4.6, gl: function (g) { E(g, 20, 37, 4, 1.6, -0.4); } });
  part(g, function (g) { blob(g, [20, 52, 32, 47, 44, 52, 40, 58, 24, 58]); }, b, { sd: 1, hl: 0 });
  [[20, 42], [28, 36], [44, 40], [38, 46], [15, 48], [49, 47]].forEach(function (p) { part(g, circ(p[0], p[1], 1.8), lt(a, 0.15), { sd: 0.5, hl: 0, ln: 0.5 }); dot(g, p[0], p[1], 0.7, css(m('#b6ff5a'), 0.9)); });
  part(g, circ(25, 31, 5), a, { sd: 1.4 }); part(g, circ(39, 31, 5), a, { sd: 1.4 });
  eye(g, 25.6, 30.6, 2.6, '#ffd24a', true); eye(g, 39.6, 30.6, 2.6, '#ffd24a', true);
  if (pa > 0) part(g, function (g) { g.moveTo(22, 44); g.quadraticCurveTo(32, 50, 42, 44); g.quadraticCurveTo(32, 46, 22, 44); g.closePath(); }, '#7a2a3a', { sd: 0, hl: 0 });
  else curve(g, 20, 43, 32, 47.4, 44, 43, css(ink(a)), 0.9);
  for (var i = 0; i < 3; i++) dot(g, 26 + i * 6, 26 - (i & 1) * 3, 1.1, 'rgba(182,255,90,.55)');
  g.restore();
}
function wispP(g, pose) {
  var c = m('#9fd8f0'), w = m('#e8fbff'), d = m('#4a8ab8'), pa = pA(pose);
  dot(g, 32, 36, 20, 'rgba(160,220,255,.16)');
  part(g, function (g) { g.moveTo(32, 60); g.quadraticCurveTo(16, 54, 17, 40); g.quadraticCurveTo(18, 26, 26, 18); g.quadraticCurveTo(25, 26, 29, 27); g.quadraticCurveTo(30, 14, 37, 6); g.quadraticCurveTo(36, 18, 41, 22); g.quadraticCurveTo(44, 16, 45, 12); g.quadraticCurveTo(50, 26, 48, 40); g.quadraticCurveTo(48, 54, 32, 60); g.closePath(); }, c, { sd: 4, hl: 1 });
  part(g, function (g) { blob(g, [32, 56, 23, 49, 25, 38, 32, 33, 39, 38, 41, 49]); }, w, { sd: 1.4, hl: 0 });
  eye(g, 29, 43, 1.8, '#2a4a7a', false); eye(g, 36.4, 43, 1.8, '#2a4a7a', false);
  curve(g, 29, 49, 32.6, 51 + pa, 36, 49, css(d), 0.8);
  [[14, 26], [52, 30], [20, 14], [50, 52], [12, 50]].forEach(function (p, i) { part(g, function (g) { poly(g, [p[0], p[1] - 2.4, p[0] + 1, p[1], p[0], p[1] + 2.4, p[0] - 1, p[1]]); }, i & 1 ? w : c, { sd: 0, hl: 0, ln: 0.4 }); });
}
function hellhoundP(g, pose, step, K) {
  KT.quad(g, K || { a: '#4a2a2e', A: '#2a161c', b: '#8a3a2a', x: '#ff9a3c' }, {}, pose, step);
  var pa = pA(pose), hx = 50 + pa * 2, hy = 30 - pa;
  for (var i = 0; i < 5; i++) part(g, function (g) { var x = 16 + i * 6, y = 33 - (i % 2) * 2; g.moveTo(x - 2.6, y + 3); g.quadraticCurveTo(x - 2, y - 5, x + 1, y - 10 - (i % 2) * 3); g.quadraticCurveTo(x + 3, y - 4, x + 3, y + 3); g.closePath(); }, m(i % 2 ? '#ffb347' : '#e0603a'), { sd: 0.8, hl: 0 });      // 등의 불갈기
  part(g, function (g) { poly(g, [hx - 4, hy - 6, hx - 7, hy - 13, hx - 1, hy - 7.6]); }, m('#2a2030'), { sd: 0.6 });
  dot(g, hx + 13, hy + 2, pa > 0 ? 2.4 : 1.2, css(m('#ff9a3c'), 0.8));
}

function boarP(g, pose, step) {      // 들돼지: 낮고 굵은 몸 · 등의 갈기 · 엄니
  var a = m('#8a5a3c'), d = m('#55331f'), b = m('#c49a6e'), pa = pA(pose), i;
  curve(g, 11, 41, 5, 38, 8.6, 32, css(d), 1.5);
  [[19, step === 1 ? 2 : 0], [37, step === 2 ? 2 : 0]].forEach(function (L) { part(g, cap(L[0], 48, L[0] - 0.6, 59 - L[1], 2.8), sh1(a), { sd: 0.8 }); });
  g.save(); g.translate(pa * 3, pose === 'hit' ? 1 : 0);
  for (i = 0; i < 7; i++) part(g, function (g) { var x = 14 + i * 4.6, y = 32 - Math.sin((i + 0.6) / 7 * 3.14) * 4.6; poly(g, [x - 2.4, y + 4, x + 0.4, y - 5 - (i % 2) * 1.6, x + 3, y + 4]); }, d, { sd: 0.5, hl: 0 });
  part(g, function (g) { blob(g, [9, 44, 12, 33, 25, 28.6, 39, 29.6, 48, 36, 48, 47, 39, 53.4, 19, 53.4]); }, a, { sd: 4.4, gl: function (g) { E(g, 21, 34, 4, 1.2, -0.2); } });
  part(g, function (g) { blob(g, [18, 49, 29, 46.6, 40, 48, 37, 52.6, 22, 52.8]); }, b, { sd: 1, hl: 0 });
  g.restore();
  [[24, step === 2 ? 2 : 0], [42, step === 1 ? 2 : 0]].forEach(function (L) { part(g, cap(L[0] + pa * 3, 48, L[0] + pa * 3 + 0.4, 59 - L[1], 3), a, { sd: 1 }); part(g, el(L[0] + pa * 3 + 0.8, 60.2 - L[1], 3.2, 1.6), d, { sd: 0.4 }); });
  var hx = 48 + pa * 5, hy = 41 + (pose === 'hit' ? 1 : 0) + pa * 1.6;
  part(g, function (g) { poly(g, [hx - 6, hy - 8, hx - 8.6, hy - 15, hx - 1.6, hy - 9.6]); }, d, { sd: 0.7 });
  part(g, function (g) { blob(g, [hx - 10, hy - 2, hx - 6, hy - 9, hx + 3, hy - 9, hx + 9, hy - 3, hx + 9, hy + 5, hx + 2, hy + 9, hx - 7, hy + 7]); }, a, { sd: 2.6, hl: 0.7 });
  part(g, el(hx + 9.4, hy + 3.4, 4.4, 3.8), b, { sd: 1 }); dot(g, hx + 9, hy + 2.6, 0.8, '#2a2030'); dot(g, hx + 11.6, hy + 3.4, 0.8, '#2a2030');
  part(g, function (g) { g.moveTo(hx + 3, hy + 6.6); g.quadraticCurveTo(hx + 4, hy + 0.6, hx + 8, hy - 3.6); g.quadraticCurveTo(hx + 7.4, hy + 2, hx + 6.4, hy + 7); g.closePath(); }, m('#f6efd8'), { sd: 0.5, hl: 0, ln: 0.6 });
  line(g, [hx - 3, hy - 5.6, hx + 2.6, hy - 3.4], css(ink(a)), 1.1);
  eye(g, hx + 0.6, hy - 1.8, 1.5, pa > 0 ? '#ff6a4a' : '#ffd24a', true);
}
function gobRiderP(g, pose, step) {      // 늑대 탄 고블린: 갈색 늑대 등에 작은 고블린 (창 대신 굽은 칼)
  KT.quad(g, { a: '#7a624e', A: '#4e3c2e', b: '#b8a084', x: '#ffd24a' }, {}, pose, step);
  part(g, function (g) { RR(g, 22, 31, 14, 5.4, 2); }, m('#b8404c'), { sd: 0.8 });      // 안장 깔개
  B3.rider(g, { head: 'goblin', body: 'tunic', items: ['sword'], pal: { a: '#5a4a7a', A: '#3a2e56', s: '#7aa860', S: '#4a7a40', b: '#d8b450' }, cls: 'cav', tier: 1, sx: 'm', pose: pose, step: 0 }, 28, 34.6, 0.66);
}
function gustP(g, pose) {      // 돌개바람: 위가 넓은 회오리 · 감긴 바람 줄 · 휘말린 잎
  var c = m('#a8dcc0'), w = m('#f2fff6'), d = m('#3e8a6a'), pa = pA(pose), ln = pa * 3, i;
  dot(g, 32, 36, 21, 'rgba(180,240,205,.15)');
  part(g, function (g) { g.moveTo(31, 61.4); g.quadraticCurveTo(25, 54, 24, 46); g.quadraticCurveTo(15, 40, 13 + ln, 28); g.quadraticCurveTo(7 + ln, 14, 22 + ln, 9); g.quadraticCurveTo(36 + ln, 4, 50 + ln, 10); g.quadraticCurveTo(58 + ln, 16, 52 + ln, 28); g.quadraticCurveTo(48, 40, 41, 46); g.quadraticCurveTo(40, 55, 34, 61.4); g.closePath(); }, c, { sd: 4.4, hl: 1.2 });
  [[14 + ln, 17, 32 + ln, 23, 51 + ln, 15, 1.5], [16 + ln * 0.6, 30, 32 + ln * 0.6, 36, 48 + ln * 0.6, 29, 1.3], [24, 43, 32, 47.6, 41, 42.6, 1.1], [27, 52, 32, 55, 37, 52, 0.9]].forEach(function (q) { curve(g, q[0], q[1], q[2], q[3], q[4], q[5], css(w, 0.95), q[6]); });
  curve(g, 12 + ln, 22, 8 + ln, 12, 20 + ln, 7, css(d, 0.7), 1); curve(g, 52 + ln, 24, 57 + ln, 14, 46 + ln, 8, css(d, 0.7), 1);
  eye(g, 27 + ln, 20, 2.3, '#1e4a3a', false); eye(g, 38 + ln, 19.6, 2.1, '#1e4a3a', false);
  if (pa > 0 || pose === 'cast') part(g, el(33 + ln, 26.6, 2.2, 2.8), '#1e4a3a', { sd: 0, hl: 0, ln: 0.5 }); else curve(g, 30 + ln, 25.6, 33 + ln, 27.4, 36 + ln, 25.4, css(d), 0.9);
  [[9, 44, 0.5], [55, 38, -0.7], [50, 54, 0.9], [14, 56, -0.4]].forEach(function (q, i) { g.save(); g.translate(q[0], q[1]); g.rotate(q[2]); part(g, function (g) { g.moveTo(-3, 0); g.quadraticCurveTo(0, -2.6, 3, 0); g.quadraticCurveTo(0, 2.6, -3, 0); g.closePath(); }, m(i & 1 ? '#c8a040' : '#6aa84a'), { sd: 0, hl: 0, ln: 0.5 }); g.restore(); });
}
function crabP(g, pose, step) {      // 가시 게: 넓적한 등딱지 · 가시 · 큰 집게 둘 · 자루눈 (숨으면 눈과 집게를 접는다)
  var a = m('#d0603a'), d = m('#8a3320'), b = m('#f4d2a4'), pa = pA(pose), hide = pose === 'cast', i;
  for (i = 0; i < 3; i++) { var up = (step === 1 && i !== 1) || (step === 2 && i === 1) ? 1.4 : 0; line(g, [19 + i * 3, 52, 11 + i * 2, 54 - up, 8 + i * 3.4, 60.6 - up], css(d), 1.9); line(g, [45 - i * 3, 52, 53 - i * 2, 54 - up, 56 - i * 3.4, 60.6 - up], css(sh1(a)), 1.9); }
  if (!hide) { line(g, [27, 34, 26, 26], css(d), 1.5); line(g, [37, 34, 38, 26], css(d), 1.5); part(g, circ(26, 24.6, 3), b, { sd: 0.8 }); part(g, circ(38, 24.6, 3), b, { sd: 0.8 }); dot(g, 26.6, 24.6, 1.4, '#2a2030'); dot(g, 38.6, 24.6, 1.4, '#2a2030'); }
  [[-1, 14], [1, 50]].forEach(function (c) {
    var s = c[0], bx = c[1], cx = hide ? 32 + s * 13 : 32 + s * (23 + pa * 2), cy = hide ? 47 : 33 - pa * 3 - (s > 0 ? 2 : 0);
    part(g, cap(bx, 46, cx - s * 2, cy + 5, 2.4), d, { sd: 0.8 });
    part(g, function (g) { g.moveTo(cx - s * 5, cy + 6); g.quadraticCurveTo(cx - s * 8, cy - 4, cx - s * 1, cy - 9); g.quadraticCurveTo(cx + s * 5, cy - 10, cx + s * 6, cy - 3); g.lineTo(cx + s * 1.6, cy - 2.6); g.lineTo(cx + s * 5, cy + 2); g.quadraticCurveTo(cx + s * 1, cy + 8, cx - s * 5, cy + 6); g.closePath(); }, a, { sd: 1.8, gl: function (g) { E(g, cx - s * 3, cy - 3, 1.4, 1, 0.4); } });
  });
  part(g, function (g) { blob(g, [10, 50, 13, 40, 23, 33.6, 41, 33.6, 51, 40, 54, 50, 45, 56.4, 19, 56.4]); }, a, { sd: 4.2, gl: function (g) { E(g, 22, 39, 4, 1.4, -0.3); } });
  part(g, function (g) { blob(g, [18, 52, 32, 49.6, 46, 52, 42, 56, 22, 56]); }, b, { sd: 1, hl: 0 });
  [[17, 39, -0.5], [25, 34.4, -0.2], [32, 33, 0], [39, 34.4, 0.2], [47, 39, 0.5]].forEach(function (q) { part(g, function (g) { poly(g, [q[0] - 2.6, q[1] + 2.6, q[0] + q[2] * 5, q[1] - 6.4, q[0] + 2.6, q[1] + 2.6]); }, b, { sd: 0.5, hl: 0, ln: 0.6 }); });
  if (hide) { curve(g, 20, 46, 32, 43.6, 44, 46, css(ink(a)), 1); dot(g, 32, 44, 19, 'rgba(255,220,160,.16)'); }
  else curve(g, 28, 46, 32, 47.6, 36, 46, css(ink(a)), 0.9);
}
function springP(g, pose) {      // 샘 정령: 물웅덩이에서 솟은 물방울 · 머리의 연잎과 꽃
  var a = m('#4fc4c0'), d = m('#2a8a94'), l = m('#e2fbf8'), pa = pA(pose), cast = pose === 'cast', i;
  part(g, el(32, 58.6, 21, 4.2), m('#8ad8e0'), { sd: 0.8, hl: 0 }); g.beginPath(); E(g, 32, 58.6, 14, 2.4); g.lineWidth = 0.8; g.strokeStyle = css(l, 0.9); g.stroke();
  if (cast) { g.beginPath(); E(g, 32, 58.6, 26, 5.2); g.lineWidth = 1; g.strokeStyle = css(l, 0.8); g.stroke(); }
  part(g, cap(22, 42, 13 - pa * 2, 36 - pa * 5 - (cast ? 6 : 0), 2.6), a, { sd: 1 }); part(g, circ(12.6 - pa * 2, 34.6 - pa * 5 - (cast ? 6 : 0), 3), l, { sd: 0.8 });
  part(g, cap(42, 42, 51 + pa * 3, 36 - pa * 5 - (cast ? 6 : 0), 2.6), a, { sd: 1 }); part(g, circ(51.6 + pa * 3, 34.6 - pa * 5 - (cast ? 6 : 0), 3), l, { sd: 0.8 });
  part(g, function (g) { g.moveTo(32, 12); g.quadraticCurveTo(46, 28, 46, 42); g.quadraticCurveTo(46, 57, 32, 57.6); g.quadraticCurveTo(18, 57, 18, 42); g.quadraticCurveTo(18, 28, 32, 12); g.closePath(); }, a, { sd: 4.6, hl: 1.2, gl: function (g) { E(g, 25, 34, 2.2, 5, 0.3); } });
  part(g, function (g) { blob(g, [24, 50, 32, 46, 40, 50, 37, 55, 27, 55]); }, lt(a, 0.3), { sd: 0.8, hl: 0 });
  eye(g, 28, 39, 2.2, '#16485a', false); eye(g, 37, 38.8, 2, '#16485a', false);
  curve(g, 29.6, 45, 32.6, 47 + (pa < 0 ? -2 : 0), 35.6, 45, css(d), 0.9);
  part(g, function (g) { g.moveTo(32, 15); g.quadraticCurveTo(20, 8, 15, 15); g.quadraticCurveTo(22, 21, 32, 15); g.closePath(); }, m('#5aa84a'), { sd: 1, gl: function (g) { E(g, 22, 13.6, 2.4, 0.8, 0.2); } });
  part(g, function (g) { g.moveTo(32, 15); g.quadraticCurveTo(43, 9, 47, 16); g.quadraticCurveTo(40, 21, 32, 15); g.closePath(); }, m('#4a9440'), { sd: 1 });
  for (i = 0; i < 5; i++) { var q = -1.57 + (i - 2) * 0.62; part(g, el(32 + Math.cos(q) * 3.4, 11 + Math.sin(q) * 3.4, 2.2, 1.5), m('#ffb0cc'), { sd: 0, hl: 0, ln: 0.4 }); }
  dot(g, 32, 11.6, 1.5, css(m('#fff0a0')));
  [[10, 48], [54, 46], [48, 24]].forEach(function (p) { dot(g, p[0], p[1], 1.3, css(l, 0.9)); });
}
function leechP(g, pose, step) {      // 늪 거머리: 일어선 굵은 몸 · 마디 · 둥근 이빨 입
  var a = m('#a63e5c'), d = m('#5a1c30'), b = m('#eaa8b0'), pa = pA(pose), hx = 43 + pa * 5, hy = 26 - pa * 2 + (pose === 'hit' ? 4 : 0), w = step ? 1 : 0, i;
  part(g, el(29, 60, 21, 3.2), m('#4e6238'), { sd: 0.6, hl: 0 });
  part(g, function (g) { g.moveTo(7, 60); g.quadraticCurveTo(6, 49, 18, 46 - w); g.quadraticCurveTo(28, 45, 30, 38); g.quadraticCurveTo(31, 24, hx - 6, hy - 9); g.quadraticCurveTo(hx + 5, hy - 13, hx + 10, hy - 3); g.quadraticCurveTo(hx + 12, hy + 8, 48, 44); g.quadraticCurveTo(46, 58, 34, 60.6); g.quadraticCurveTo(20, 62, 7, 60); g.closePath(); }, a, { sd: 4, gl: function (g) { E(g, 35, 33, 1.6, 5, 0.2); } });
  part(g, function (g) { g.moveTo(40, 58); g.quadraticCurveTo(46, 50, 46, 42); g.quadraticCurveTo(hx + 8, hy + 12, hx + 7, hy + 6); g.quadraticCurveTo(42, 38, 41, 46); g.quadraticCurveTo(40, 54, 34, 58.6); g.closePath(); }, b, { sd: 0.8, hl: 0 });
  [[12, 50, 15, 58], [20, 46.6, 22, 59], [30, 42, 39, 44], [31, 35, 41, 37], [33, 28, 42, 30.6]].forEach(function (l) { curve(g, l[0], l[1], (l[0] + l[2]) / 2 + 1, (l[1] + l[3]) / 2 - 1.6, l[2], l[3], css(d, 0.75), 0.8); });
  part(g, el(hx + 5, hy - 1, 5.2, 5.8), '#2a0d16', { sd: 0, hl: 0, ln: 0.8 });
  for (i = 0; i < 8; i++) { var q = i / 8 * 6.2832; part(g, function (g) { var x = hx + 5 + Math.cos(q) * 4.6, y = hy - 1 + Math.sin(q) * 5.2; poly(g, [x - Math.sin(q) * 1.1, y + Math.cos(q) * 1.1, x - Math.cos(q) * 2.6, y - Math.sin(q) * 2.6, x + Math.sin(q) * 1.1, y - Math.cos(q) * 1.1]); }, m('#f6efd8'), { sd: 0, hl: 0, ln: 0.4 }); }
  if (pa > 0) dot(g, hx + 5, hy - 1, 2, css(m('#e0525e')));
  dot(g, hx - 2.6, hy - 8.4, 1, css(m('#ffd24a'))); dot(g, hx + 1.6, hy - 10, 1, css(m('#ffd24a')));
}
function mistFakeP(g, pose) {      // 안개 허깨비: 뭉게뭉게 흩어지는 보랏빛 안개 · 웃는 흰 탈
  var c = m('#c4b2ea'), w = m('#f4eefc'), d = m('#7a62b0'), pa = pA(pose), dy = pose === 'hit' ? 2 : 0;
  dot(g, 32, 38, 22, 'rgba(200,180,240,.14)');
  [[15, 53, 6.4], [49, 51, 7], [32, 57, 6], [11, 40, 4], [54, 37, 4.4]].forEach(function (p) { part(g, circ(p[0], p[1], p[2]), lt(c, 0.2), { sd: 1.2, hl: 0, ln: 0.6 }); });
  part(g, function (g) { blob(g, [14, 46, 12, 32, 18, 18, 32, 11, 46, 17, 52, 31, 50, 46, 42, 54, 32, 51, 23, 54.6]); }, c, { sd: 4.4, hl: 1.2 });
  part(g, cap(46, 36, 54 + pa * 3, 30 - pa * 4, 2.6), c, { sd: 1 }); part(g, cap(18, 36, 10 - pa * 2, 31 - pa * 3, 2.6), c, { sd: 1 });
  part(g, function (g) { g.moveTo(22, 22 + dy); g.quadraticCurveTo(22, 14 + dy, 32, 14 + dy); g.quadraticCurveTo(42, 14 + dy, 42, 22 + dy); g.quadraticCurveTo(42, 37 + dy, 32, 40 + dy); g.quadraticCurveTo(22, 37 + dy, 22, 22 + dy); g.closePath(); }, w, { sd: 1.6, gl: function (g) { E(g, 26.6, 19 + dy, 2, 1, -0.4); } });
  [[27, 1], [37, -1]].forEach(function (e) { part(g, function (g) { g.moveTo(e[0] - 3, 24.6 + dy); g.quadraticCurveTo(e[0], 20.6 + dy, e[0] + 3, 24.6 + dy); g.quadraticCurveTo(e[0], 23 + dy, e[0] - 3, 24.6 + dy); g.closePath(); }, '#2a1a40', { sd: 0, hl: 0, ln: 0.5 }); });
  part(g, function (g) { g.moveTo(26, 30 + dy); g.quadraticCurveTo(32, 37 + dy, 38, 30 + dy); g.quadraticCurveTo(32, 33 + dy, 26, 30 + dy); g.closePath(); }, '#2a1a40', { sd: 0, hl: 0, ln: 0.5 });
  dot(g, 24.6, 29 + dy, 1.7, css(m('#ff8ab0'), 0.9)); dot(g, 39.4, 29 + dy, 1.7, css(m('#ff8ab0'), 0.9));
  curve(g, 22, 22 + dy, 14, 20, 12, 26, css(d), 0.9); curve(g, 42, 22 + dy, 50, 20, 52, 26, css(d), 0.9);
  if (pose === 'cast') { g.beginPath(); E(g, 32, 27, 17, 17); g.lineWidth = 1; g.strokeStyle = css(m('#ff8ab0'), 0.7); g.stroke(); }
}
function spireEyeP(g, pose) {      // 첨탑의 눈: 박쥐 날개 달린 큰 눈알 · 세로 눈동자 · 꼬리
  var a = m('#5a2a6a'), d = m('#32143e'), w = m('#f2ead8'), ir = m(pose === 'cast' || pose === 'atk' ? '#ff5a4a' : '#e0408a'), pa = pA(pose), dy = pose === 'hit' ? 2 : 0;
  B3.membrane(g, d, 26, 34 + dy, 0.92, true);
  g.save(); g.translate(64, 0); g.scale(-1, 1); B3.membrane(g, a, 28, 33 + dy, 0.92, false); g.restore();
  B3.membrane(g, a, 28, 33 + dy, 0.92, false);
  curve(g, 32, 46 + dy, 27, 54, 33, 60, css(d), 2.2); part(g, function (g) { poly(g, [33, 60, 29.6, 62.6, 36, 62.4]); }, d, { sd: 0.4 });
  part(g, circ(32, 34 + dy, 14), a, { sd: 3.6 });
  part(g, circ(33, 34.6 + dy, 10.6), w, { sd: 2, gl: function (g) { E(g, 28, 29 + dy, 2.6, 1.6, -0.6); } });
  [[24, 30, 27, 33], [41, 29, 38.6, 32.6], [25, 41, 28, 38.6], [41, 41, 38.6, 38.6]].forEach(function (l) { line(g, [l[0], l[1] + dy, l[2], l[3] + dy], css(m('#c0525e'), 0.8), 0.6); });
  dot(g, 34 + pa * 1.6, 34.6 + dy, 8, css(ir, 0.3)); part(g, circ(34 + pa * 1.6, 34.6 + dy, 5.8), ir, { sd: 1.4, hl: 0 });
  part(g, el(34 + pa * 1.6, 34.6 + dy, 1.6, 4.6), '#1a0a1e', { sd: 0, hl: 0, ln: 0 }); dot(g, 32.4 + pa * 1.6, 32.4 + dy, 1.2, 'rgba(255,250,240,.9)');
  part(g, function (g) { g.moveTo(18, 33 + dy); g.quadraticCurveTo(19, 20 + dy, 32, 20 + dy); g.quadraticCurveTo(45, 20 + dy, 46, 33 + dy); g.quadraticCurveTo(40, 25 + dy, 33, 25 + dy); g.quadraticCurveTo(24, 25 + dy, 18, 33 + dy); g.closePath(); }, d, { sd: 1 });
  if (pose === 'cast') [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (q) { line(g, [34 + q[0] * 9, 34.6 + q[1] * 9, 34 + q[0] * 26, 34.6 + q[1] * 26], css(m('#ff8a7a'), 0.75), 1.6); });
}
function iceThornP(g, pose, step) {      // 서리 가시: 얼음 수정이 고슴도치처럼 돋은 낮은 몸 · 가시 사이의 푸른 눈
  var a = m('#7ab8e0'), d = m('#3a6aa0'), w = m('#f0fbff'), pa = pA(pose), up = pose === 'cast' ? 4 : pa > 0 ? 2 : 0, sh = step ? 0.6 : 0;
  part(g, el(32, 60, 22, 3.4), m('#bfe4f4'), { sd: 0.6, hl: 0 });
  [[12, 50, 2, 30, -0.5, 1], [20, 46, 13, 15, -0.28, 0], [32, 44, 32, 4, 0, 1], [44, 46, 51, 15, 0.28, 0], [52, 50, 62, 31, 0.5, 1]].forEach(function (s, i) {
    var tx = s[2] + (s[2] - 32) * up * 0.05, ty = s[3] - up - (i === 2 ? sh : 0), bw = 6.4;
    part(g, function (g) { poly(g, [s[0] - bw, s[1] + 4, tx, ty, s[0] + bw, s[1] + 4]); }, s[5] ? a : lt(a, 0.18), { sd: 2, hl: 0.9 });
    line(g, [s[0] - 1.6, s[1] + 2, tx, ty], css(w, 0.9), 0.9);
  });
  part(g, function (g) { blob(g, [11, 56, 13, 46, 22, 40, 42, 40, 51, 46, 53, 56, 44, 60.6, 20, 60.6]); }, d, { sd: 3.6, gl: function (g) { E(g, 22, 45, 3.6, 1.2, -0.3); } });
  [[19, 50, 24, 43, 28, 51], [36, 51, 40, 43, 45, 50]].forEach(function (q) { part(g, function (g) { poly(g, q); }, lt(a, 0.3), { sd: 0.6, hl: 0, ln: 0.6 }); });
  dot(g, 27, 51, 3.6, css(w, 0.3)); dot(g, 37, 51, 3.6, css(w, 0.3)); dot(g, 27, 51, 1.7, css(m('#eaffff'))); dot(g, 37, 51, 1.7, css(m('#eaffff')));
  line(g, [24, 47.4, 29.6, 48.8], css(ink(d)), 1); line(g, [40, 47.4, 34.4, 48.8], css(ink(d)), 1);
  if (pose === 'cast') { g.beginPath(); E(g, 32, 58, 29, 5); g.lineWidth = 1.2; g.strokeStyle = css(w, 0.85); g.stroke(); }
}
function magmaP(g, pose, step) {      // 용암 덩이: 검게 굳은 겉 · 벌어진 틈의 불빛 · 머리의 불 · 발밑에 흐르는 용암
  var c = m('#4a2c28'), d = m('#2a1614'), f = m('#ff9a3c'), y = m('#fff0a0'), sq = step ? 1.05 : pose === 'atk' ? 0.92 : pose === 'hit' ? 1.1 : 1, i;
  part(g, el(32, 60.4, 23, 3.4), m('#e0603a'), { sd: 0.6, hl: 0 }); part(g, el(30, 60.2, 12, 1.6), f, { sd: 0, hl: 0, ln: 0 });
  for (i = 0; i < 4; i++) part(g, function (g) { var x = 22 + i * 6.6, h = 9 + (i % 2) * 5; g.moveTo(x - 3, 30); g.quadraticCurveTo(x - 3.6, 30 - h * 0.6, x + 0.6, 30 - h); g.quadraticCurveTo(x + 4, 30 - h * 0.5, x + 3.4, 30); g.closePath(); }, i % 2 ? f : m('#e0603a'), { sd: 0.8, hl: 0 });
  g.save(); g.translate(32, 61); g.scale(sq, 2 - sq); g.translate(-32, -61);
  part(g, function (g) { blob(g, [10, 58, 10, 44, 18, 33, 31, 27.6, 45, 32, 54, 44, 54, 58, 32, 61.4]); }, c, { sd: 4.6, hl: 0.5 });
  [[15, 52, 21, 47, 19, 40, 25, 35], [48, 54, 44, 48, 48, 42, 43, 36], [27, 59, 31, 54, 28, 49], [36, 59, 39, 54, 37, 50], [30, 33, 33, 37, 31, 40]].forEach(function (l) { line(g, l, css(f), 1.9); line(g, l, css(y), 0.7); });
  dot(g, 27, 44, 4.4, css(f, 0.35)); dot(g, 39, 43.6, 4.2, css(f, 0.35));
  part(g, function (g) { poly(g, [23.6, 42, 30, 44.6, 24.6, 46.6]); }, y, { sd: 0, hl: 0, ln: 0.6 }); part(g, function (g) { poly(g, [42.4, 41.6, 36, 44.4, 41.4, 46.4]); }, y, { sd: 0, hl: 0, ln: 0.6 });
  part(g, function (g) { g.moveTo(26, 51); g.lineTo(29, 53.6); g.lineTo(32, 51); g.lineTo(35, 53.6); g.lineTo(38, 51); g.lineTo(36, 55.6); g.lineTo(28, 55.6); g.closePath(); }, f, { sd: 0, hl: 0, ln: 0.6 });
  g.restore();
  [[12, 28], [52, 24], [46, 14]].forEach(function (p, i) { dot(g, p[0], p[1], 1.5 - i * 0.2, css(i ? f : y, 0.85)); });
}
function ashGiantP(g, pose, step) {      // 재 거인: 잿빛 큰 몸 · 불 틈 · 머리 위 연기
  KT.brute(g, { a: '#77707a', A: '#3c363e', b: '#8a3a2a', x: '#ffb347' }, { head: 'obs', lava: 1, glow: 1, lump: 1, cuff: '#3c363e' }, pose, step);
  [[30, 6, 4.4], [37, 1.6, 3.4], [25, 0.6, 2.6]].forEach(function (p, i) { part(g, circ(p[0], p[1], p[2]), m(i ? '#b8b2bc' : '#9a949e'), { sd: 0.8, hl: 0, ln: 0.5 }); });
  [[14, 30], [52, 26], [48, 56], [12, 54]].forEach(function (p, i) { dot(g, p[0], p[1], 1.2, css(m(i & 1 ? '#ffb347' : '#d8d2dc'), 0.85)); });
}

var MON5 = {
  boomer: { draw16: boomerP },
  bigSlime: { draw16: bigSlimeP },
  sandworm: { draw16: function (g, p, s) { wormP(g, p, s); } },
  toad: { draw16: toadP },
  frostWisp: { draw16: wispP },
  hellhound: { draw16: hellhoundP },
  gobShaman: { draw16: humD({ head: 'goblin', body: 'robe', items: ['sstaff', 'beads'], pal: { a: '#6a4a8a', A: '#46305e', s: '#7aa860', S: '#4a7a40', b: '#c8a040', c: '#b6ff5a' }, cls: 'mon', tier: 3, sx: 'm' },
    function (g) { part(g, function (g) { g.moveTo(24, 12); g.quadraticCurveTo(18, 2, 20, -2); g.quadraticCurveTo(24, 4, 27, 11); g.closePath(); }, m('#e0525e'), { sd: 0.6 }); part(g, function (g) { g.moveTo(27, 11); g.quadraticCurveTo(26, 1, 30, -3); g.quadraticCurveTo(30, 5, 30, 11); g.closePath(); }, m('#f6cf57'), { sd: 0.6 }); }) },
  skelGuard: { draw16: humD({ head: 'skull', body: 'bones', items: ['sword', 'shield'], pal: { l: '#d8d0bc', L: '#a09a88', u: '#6a5a4a', U: '#463a2e', m: '#8a8e9a', M: '#5e6274' }, cls: 'inf', tier: 3, sx: 'm' },
    function (g) { dot(g, 35, 24.6, 1.2, css(m('#7fe3ff'))); dot(g, 40.6, 24.4, 1.1, css(m('#7fe3ff'))); }) },
  shade: { draw16: humD({ head: 'darkhood', body: 'robe', items: ['kunai', 'scarf'], pal: { a: '#2a2438', A: '#16121e', x: '#ff4d6d', z: '#0e0b14', q: '#5a2a4a' }, cls: 'sha', tier: 4, sx: 'm', faded: true },
    function (g) { for (var i = 0; i < 4; i++) dot(g, 12 + i * 4, 30 + i * 6, 2.2 - i * 0.3, 'rgba(40,30,60,' + (0.5 - i * 0.1) + ')'); }) },
  stormcaller: { draw16: humD({ head: 'hood', body: 'robe', items: ['staff', 'cape'], pal: { a: '#2f6a8a', A: '#1f4a66', q: '#4fb6d9', b: '#d6fbff', c: '#d6fbff', h: '#1a3a4a' }, cls: 'mag', tier: 4, sx: 'f' },
    function (g, pose) { var pa = pose === 'cast' || pose === 'atk' ? 1 : 0; line(g, [44, 18, 47, 12, 45, 9, 49, 3], css(m('#fff0a0'), 0.6 + pa * 0.4), 1.1); line(g, [44, 18, 47, 12, 45, 9, 49, 3], css(m('#ffffff')), 0.4); dot(g, 49, 3, 1.6 + pa, 'rgba(255,240,160,.5)'); }) },
  banshee: { draw16: function (g, p) { KT.specter(g, { a: '#d8dcec', A: '#9aa2c0', x: '#7a2a4a', z: '#3a2a4a' }, p); part(g, function (g) { g.moveTo(16, 20); g.quadraticCurveTo(8, 34, 10, 52); g.quadraticCurveTo(14, 42, 18, 36); g.quadraticCurveTo(16, 28, 20, 22); g.closePath(); }, m('#b8b0d0'), { sd: 1.4 }); part(g, el(34, 28.6, 2.4, p === 'cast' || p === 'atk' ? 3.4 : 1.6), '#2a1a2a', { sd: 0, hl: 0, ln: 0.5 }); } },
  cultist: { draw16: humD({ head: 'darkhood', body: 'robe', items: ['sstaff'], pal: { a: '#6a1e1e', A: '#3e1010', x: '#ffb347', z: '#1a0e0e', b: '#ff9a3c' }, cls: 'sha', tier: 4, sx: 'm' },
    function (g, pose) { [[44, 14], [47, 9], [43, 6]].forEach(function (q, i) { dot(g, q[0], q[1], 1.6 - i * 0.3 + (pose === 'cast' ? 0.6 : 0), css(m(i ? '#ff9a3c' : '#ffd24a'), 0.85)); }); }) },

  boar: { draw16: boarP }, gobRider: { draw16: gobRiderP }, gust: { draw16: gustP }, crab: { draw16: crabP }, spring: { draw16: springP }, leech: { draw16: leechP },
  mistFake: { draw16: mistFakeP }, spireEye: { draw16: spireEyeP }, iceThorn: { draw16: iceThornP }, magma: { draw16: magmaP }, ashGiant: { draw16: ashGiantP },
  rockOrc: { draw16: humD({ head: 'orc', body: 'tunic', items: [], pal: { a: '#a89068', A: '#74603e', s: '#5a8a50', S: '#3a6a3a', b: '#4a3428', B: '#4a3428' }, cls: 'arc', tier: 2, sx: 'm' },
    function (g, pose) { var pa = pA(pose), x = 45 + pa * 5, y = 20 - pa * 7; part(g, function (g) { blob(g, [x - 6.6, y + 1, x - 4, y - 6, x + 3, y - 7, x + 7, y - 1.6, x + 5, y + 5.4, x - 3, y + 6]); }, m('#9a968e'), { sd: 2, gl: function (g) { E(g, x - 2, y - 3, 1.8, 1, -0.4); } }); line(g, [x - 1, y - 3, x + 2, y, x + 1, y + 3], css(m('#5e5a54')), 0.7); part(g, el(24, 47, 4.4, 3.6), m('#5a4030'), { sd: 0.8 }); dot(g, 23, 44.6, 1.6, css(m('#9a968e'))); dot(g, 26, 44.4, 1.4, css(m('#8a867e'))); }) },
  boneCaller: { draw16: humD({ head: 'darkhood', body: 'robe', items: ['sstaff', 'beads'], pal: { a: '#ddd6c2', A: '#a59e88', x: '#7dffb0', z: '#16201c', b: '#5a6a4a', c: '#7dffb0' }, cls: 'mag', tier: 3, sx: 'm' },
    function (g, pose) { var gl = pose === 'cast' ? 1 : 0; [[13, 50, 0.5], [51, 54, -0.6]].forEach(function (b) { g.save(); g.translate(b[0], b[1] - gl * 4); g.rotate(b[2]); line(g, [-4, 0, 4, 0], css(m('#efe8d4')), 2); dot(g, -4.4, -1, 1.4, css(m('#efe8d4'))); dot(g, -4.4, 1, 1.4, css(m('#efe8d4'))); dot(g, 4.4, -1, 1.4, css(m('#efe8d4'))); dot(g, 4.4, 1, 1.4, css(m('#efe8d4'))); g.restore(); }); if (gl) dot(g, 32, 58, 16, 'rgba(125,255,176,.18)'); }) },
  pirate: { draw16: humD({ head: 'tricorn', body: 'tunic', items: ['trident', 'scarf'], pal: { a: '#b23a3e', A: '#742228', h: '#2a2430', H: '#16121c', b: '#e8c45a', q: '#f1ead9' }, cls: 'mar', tier: 3, sx: 'm' },
    function (g) { part(g, function (g) { RR(g, 33.6, 21.6, 4.6, 3.4, 1); }, '#16121c', { sd: 0, hl: 0, ln: 0.5 }); line(g, [28, 19.6, 40, 22.6], '#16121c', 0.8); }) },
  sandMage: { draw16: humD({ head: 'veil', body: 'robe', items: ['staff', 'cape'], pal: { a: '#e2c688', A: '#b08e50', q: '#c8703a', Q: '#8a4a26', c: '#7fe3ff', b: '#7a5a34', h: '#f1ead9' }, cls: 'mag', tier: 3, sx: 'm', faded: true },
    function (g, pose) { var k = pose === 'cast' ? 1 : 0; [[10, 56, 3], [18, 59, 2.2], [50, 57, 2.8], [56, 52, 2], [8, 46 - k * 6, 1.6], [54, 40 - k * 6, 1.6]].forEach(function (p) { dot(g, p[0], p[1], p[2], css(m('#e8d49a'), 0.6)); }); curve(g, 6, 58, 20, 52 - k * 4, 34, 60, css(m('#f4e6b8'), 0.75), 1.2); curve(g, 30, 60, 46, 53 - k * 4, 58, 58, css(m('#f4e6b8'), 0.75), 1.2); }) },
  emberSeer: { draw16: humD({ head: 'mask', body: 'robe', items: ['orb', 'beads'], pal: { a: '#b9a08c', A: '#7a6253', x: '#f4ead2', b: '#ff9a3c', c: '#ff9a3c', C: '#ffd24a', h: '#5a4338' }, cls: 'mag', tier: 4, sx: 'f' },      // 2.14.0: 옷이 끝의 땅 바닥(#4a3340)과 같은 어둠이라 묻혔다. 재를 뒤집어쓴 밝은 잿빛으로 (붉은 나무와도 갈린다)
    function (g, pose) { var k = pose === 'cast' || pose === 'atk' ? 1 : 0; [[24, 11, -0.5, '#e0603a'], [30, 8.6, -0.1, '#ff9a3c'], [36, 10, 0.3, '#ffd24a']].forEach(function (f) { g.save(); g.translate(f[0], f[1]); g.rotate(f[2]); part(g, function (g) { g.moveTo(-1.6, 2); g.quadraticCurveTo(-2.6, -6, 0, -11 - k * 2); g.quadraticCurveTo(2.6, -6, 1.6, 2); g.closePath(); }, m(f[3]), { sd: 0.6, hl: 0 }); g.restore(); }); [[12, 20], [52, 12], [56, 34], [8, 40]].forEach(function (q, i) { dot(g, q[0], q[1] + k * 3, 1.5 - (i & 1) * 0.4, css(m(i & 1 ? '#ffd24a' : '#ff9a3c'), 0.85)); line(g, [q[0], q[1] + k * 3 - 2, q[0] + 1, q[1] + k * 3 - 6], css(m('#ff9a3c'), 0.5), 0.7); }); }) }
};

var PX_ALIAS = { boomer: 'imp', bigSlime: 'slime', gobShaman: 'darkMage', skelGuard: 'skeleton', sandworm: 'scorpion', shade: 'darkMage', stormcaller: 'darkMage', toad: 'slime', frostWisp: 'ghost', banshee: 'ghost', cultist: 'darkPriest', hellhound: 'wolf',
  boar: 'wolf', gobRider: 'wolf', gust: 'ghost', rockOrc: 'orc', boneCaller: 'darkPriest', crab: 'scorpion', pirate: 'soldier', spring: 'ghost', sandMage: 'darkMage', leech: 'slime', mistFake: 'ghost', spireEye: 'imp', iceThorn: 'iceGolem', magma: 'slime', ashGiant: 'golem', emberSeer: 'darkPriest' };
if (DS.SPR) for (var pk in PX_ALIAS) if (!DS.SPR[pk] && DS.SPR[PX_ALIAS[pk]]) DS.SPR[pk] = DS.SPR[PX_ALIAS[pk]];




function fit(fn, s, dx, dy) {      // 64 단위 상자에 그린 옛 몸을 큰 상자 바닥 가운데에 s 배로
  return function (g, W, H, pose, step) { g.save(); g.translate(W / 2 + (dx || 0), H - 8 + (dy || 0)); g.scale(s, s); g.translate(-32, -61.5); fn(g, pose, step); g.restore(); };
}
function both(a, b) { return function (g, W, H, pose, step) { a(g, W, H, pose, step); b(g, W, H, pose, step); }; }
function bossFn(k) { var B = BOSS[k]; if (!B) return null; if (B.draw) return B.draw; if (B.kind === 'human') return humD(B.S); return null; }

function embers(cols, n, y0) { return function (g, W, H) { for (var i = 0; i < n; i++) { var x = W * (0.18 + 0.64 * ((i * 0.618) % 1)), y = (y0 || H * 0.3) + ((i * 37) % 40); dot(g, x, y, 1.6 + (i % 3) * 0.6, css(m(cols[i % cols.length]), 0.75)); } }; }
function runes(col) { return function (g, W, H) { var cx = W / 2, cy = H * 0.62; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.2832; line(g, [cx + Math.cos(a) * 18, cy + Math.sin(a) * 9, cx + Math.cos(a) * 24, cy + Math.sin(a) * 12], css(m(col), 0.7), 1.4); } }; }
function crown(x, y, s, col, gem) { return function (g) { g.save(); g.translate(x, y); g.scale(s, s); part(g, function (g) { poly(g, [-9, 4, -10, -6, -5, -1, 0, -9, 5, -1, 10, -6, 9, 4]); }, m(col || '#d8b450'), { sd: 1, gl: function (g) { E(g, -4, -1, 1.2, 0.8); } }); dot(g, 0, -1.6, 1.6, css(m(gem || '#e0525e'))); g.restore(); }; }


function longWyrm(K) {
  return function (g, W, H, pose, step) {
    var a = m(K.a), d = m(K.A), b = m(K.b || '#d9c88a'), wc = m(K.w || K.A), x0 = 24, gy = H - 8, fw = W - 48, pa = pA(pose), cast = pose === 'cast';
    var bx = x0 + fw * 0.46, by = gy - 46, hx = x0 + fw * 0.84 + pa * 8, hy = gy - 92 - pa * 4 + (pose === 'hit' ? 6 : 0);

    g.save(); g.translate(bx + 10, by - 26); g.scale(cast ? 3.4 : 3.1, cast ? 3.4 : 3.0); g.rotate(-0.25); B3.membrane(g, sh1(wc), 0, 0, 1, true); g.restore();

    part(g, function (g) { g.moveTo(bx - 40, by - 8); g.quadraticCurveTo(x0 + 40, gy - 50, x0 + 16, gy - 18); g.quadraticCurveTo(x0 + 2, gy - 6, x0 - 4, gy - 30); g.quadraticCurveTo(x0 + 10, gy - 16, x0 + 26, gy - 26); g.quadraticCurveTo(x0 + 52, gy - 28, bx - 30, by + 18); g.closePath(); }, a, { sd: 4 });
    part(g, function (g) { poly(g, [x0 - 4, gy - 30, x0 - 18, gy - 44, x0 - 2, gy - 40, x0 + 2, gy - 52]); }, d, { sd: 1.6 });      // 꼬리 끝 가시
    for (var i = 0; i < 6; i++) part(g, function (g) { var t = i / 6, x = bx - 36 - t * (bx - x0 - 30), y = by - 10 + t * 20 - Math.sin(t * 3) * 8; poly(g, [x - 4, y + 2, x, y - 8, x + 4, y + 2]); }, d, { sd: 0.6, hl: 0 });

    [[bx - 26, step === 1 ? 4 : 0], [bx + 24, step === 2 ? 4 : 0]].forEach(function (L) { part(g, cap(L[0], by + 10, L[0] - 4, gy - 4 - L[1], 8), sh1(a), { sd: 2 }); part(g, el(L[0] - 2, gy - 2 - L[1], 11, 4.4), d, { sd: 1 }); });

    part(g, function (g) { blob(g, [bx - 58, by + 6, bx - 46, by - 24, bx - 10, by - 36, bx + 34, by - 32, bx + 56, by - 14, bx + 54, by + 18, bx + 20, by + 32, bx - 34, by + 30]); }, a, { sd: 7, gl: function (g) { E(g, bx - 22, by - 20, 12, 4, -0.15); } });
    part(g, function (g) { blob(g, [bx - 40, by + 20, bx - 6, by + 12, bx + 40, by + 12, bx + 46, by + 24, bx + 10, by + 32, bx - 30, by + 30]); }, b, { sd: 2, hl: 0 });
    for (i = 0; i < 6; i++) line(g, [bx - 30 + i * 13, by + 15, bx - 28 + i * 13, by + 29], css(sh1(b)), 1);
    if (K.bone) { for (i = 0; i < 6; i++) curve(g, bx - 34 + i * 12, by - 22, bx - 30 + i * 12, by, bx - 32 + i * 12, by + 20, css(lt(a, 0.3)), 3); dot(g, bx + 4, by - 2, 10, css(m(K.x), 0.3)); dot(g, bx + 4, by - 2, 4, css(m(K.x))); }
    if (K.ice) for (i = 0; i < 5; i++) part(g, function (g) { var x = bx - 40 + i * 18, y = by - 30 + Math.abs(i - 2) * 4; poly(g, [x - 5, y + 6, x, y - 14 - (i % 2) * 6, x + 5, y + 6]); }, m('#d8f2ff'), { sd: 1.4 });
    if (K.lava) [[bx - 34, by - 12, bx - 20, by + 4, bx - 26, by + 18], [bx + 6, by - 20, bx + 16, by - 4, bx + 8, by + 10], [bx + 30, by - 10, bx + 40, by + 6]].forEach(function (l) { line(g, l, css(m('#ffb347')), 3.4); line(g, l, css(m('#fff0a0')), 1.2); });
    if (K.ash) for (i = 0; i < 7; i++) dot(g, bx - 40 + i * 14, by - 12 + (i % 3) * 10, 2.2, css(m('#5a5248'), 0.7));

    [[bx - 16, step === 2 ? 4 : 0], [bx + 36, step === 1 ? 4 : 0]].forEach(function (L) { part(g, cap(L[0], by + 14, L[0] + 2, gy - 4 - L[1], 8.6), a, { sd: 2.4 }); part(g, el(L[0] + 4, gy - 2 - L[1], 12, 4.6), d, { sd: 1 }); for (var c = 0; c < 3; c++) part(g, function (g) { var x = L[0] + 10 + c * 4; poly(g, [x, gy - 4 - L[1], x + 4, gy - L[1], x, gy - L[1]]); }, m('#f0e6cc'), { sd: 0, hl: 0, ln: 0.5 }); });

    part(g, function (g) { g.moveTo(bx + 30, by - 20); g.quadraticCurveTo(bx + 54, by - 70, hx - 18, hy + 10); g.lineTo(hx - 2, hy + 24); g.quadraticCurveTo(bx + 70, by - 40, bx + 54, by + 4); g.closePath(); }, a, { sd: 5 });
    for (i = 0; i < 4; i++) curve(g, bx + 36 + i * 6, by - 18 - i * 14, bx + 46 + i * 6, by - 22 - i * 14, bx + 52 + i * 5, by - 14 - i * 14, css(b), 1.6);
    part(g, function (g) { blob(g, [hx - 22, hy + 6, hx - 14, hy - 14, hx + 6, hy - 16, hx + 30, hy - 2, hx + 34, hy + 10, hx + 16, hy + 20, hx - 10, hy + 20]); }, a, { sd: 4.4, hl: 1.4 });
    var mo = pa > 0 || cast;
    if (mo) { part(g, function (g) { g.moveTo(hx + 4, hy + 10); g.lineTo(hx + 34, hy + 12); g.lineTo(hx + 26, hy + 30); g.lineTo(hx - 2, hy + 22); g.closePath(); }, sh1(a), { sd: 1.6 }); dot(g, hx + 40, hy + 16, cast ? 12 : 8, css(m(K.breath || '#ff9a3c'), 0.55)); dot(g, hx + 38, hy + 16, cast ? 6 : 4, css(lt(m(K.breath || '#ff9a3c'), 0.4))); for (var tq = 0; tq < 4; tq++) part(g, function (g) { var x = hx + 8 + tq * 6; poly(g, [x, hy + 12, x + 2, hy + 18, x + 4, hy + 12]); }, m('#f0e6cc'), { sd: 0, hl: 0, ln: 0.5 }); }
    else line(g, [hx + 6, hy + 10, hx + 32, hy + 8], css(ink(a)), 1.4);
    var hc = m(K.horn || '#e2d6bc');
    part(g, function (g) { g.moveTo(hx - 8, hy - 8); g.quadraticCurveTo(hx - 28, hy - 26, hx - 46, hy - 24); g.quadraticCurveTo(hx - 28, hy - 14, hx - 14, hy + 2); g.closePath(); }, hc, { sd: 1.6 });
    part(g, function (g) { g.moveTo(hx + 2, hy - 12); g.quadraticCurveTo(hx - 6, hy - 34, hx - 20, hy - 44); g.quadraticCurveTo(hx - 8, hy - 28, hx - 6, hy - 8); g.closePath(); }, hc, { sd: 1.6 });
    if (K.bone) { dot(g, hx + 8, hy - 2, 6, '#1e1824'); dot(g, hx + 8, hy - 2, 2.6, css(m(K.x))); } else eye(g, hx + 8, hy - 3, 3.4, K.x || '#ffd24a', true);

    g.save(); g.translate(bx + 22, by - 22); g.scale(cast ? 3.6 : 3.2, cast ? 3.6 : 3.1); g.rotate(-0.1); B3.membrane(g, wc, 0, 0, 1, false); g.restore();
  };
}

function longSerpent(K) {
  return function (g, W, H, pose) {
    var a = m(K.a), d = m(K.A), b = m(K.b || '#d0c870'), x0 = 24, gy = H - 8, fw = W - 48, pa = pA(pose), cast = pose === 'cast', worm = !!K.worm, i;
    var hx = x0 + fw * 0.82 + pa * 10, hy = gy - 100 - pa * 6 + (pose === 'hit' ? 8 : 0);
    if (worm) { part(g, function (g) { blob(g, [x0 - 6, gy, x0 + 20, gy - 18, x0 + fw * 0.5, gy - 24, x0 + fw - 10, gy - 18, x0 + fw + 8, gy, x0 + fw * 0.5, gy + 4]); }, m(K.s || '#8a7a5a'), { sd: 3, hl: 0 }); for (i = 0; i < 8; i++) dot(g, x0 + 10 + i * fw / 8, gy - 6 - (i % 2) * 6, 3, css(m('#5a4a36'), 0.8)); }

    [[0.12, 22], [0.34, 34], [0.56, 30]].forEach(function (q, j) {
      var cx = x0 + fw * q[0], r = q[1];
      part(g, function (g) { g.moveTo(cx - r * 1.3, gy - 4); g.quadraticCurveTo(cx - r * 1.2, gy - r * 2.2, cx, gy - r * 2.3); g.quadraticCurveTo(cx + r * 1.2, gy - r * 2.2, cx + r * 1.3, gy - 4); g.lineTo(cx + r * 0.7, gy - 4); g.quadraticCurveTo(cx + r * 0.6, gy - r * 1.4, cx, gy - r * 1.4); g.quadraticCurveTo(cx - r * 0.6, gy - r * 1.4, cx - r * 0.7, gy - 4); g.closePath(); }, j % 2 ? a : sh1(a), { sd: 5 });
      for (var s = 0; s < 4; s++) curve(g, cx - r * 1.05 + s * r * 0.5, gy - r * 1.7 - (s === 1 || s === 2 ? r * 0.35 : 0), cx - r * 0.9 + s * r * 0.5, gy - r * 2.0, cx - r * 0.75 + s * r * 0.5, gy - r * 1.7, css(sh1(a)), 1.2);
      if (!worm) for (s = 0; s < 3; s++) part(g, function (g) { var x = cx - r * 0.5 + s * r * 0.5; poly(g, [x - 4, gy - r * 2.2, x, gy - r * 2.2 - 12, x + 4, gy - r * 2.2]); }, m(K.fin || '#c0303a'), { sd: 0.8, hl: 0 });
    });

    var nx = x0 + fw * 0.74;
    part(g, function (g) { g.moveTo(nx - 22, gy - 4); g.quadraticCurveTo(nx - 26, hy + 50, hx - 16, hy + 14); g.lineTo(hx + 10, hy + 20); g.quadraticCurveTo(nx + 10, hy + 54, nx + 20, gy - 4); g.closePath(); }, a, { sd: 5 });
    part(g, function (g) { g.moveTo(nx - 8, gy - 4); g.quadraticCurveTo(nx - 12, hy + 56, hx - 4, hy + 22); g.lineTo(hx + 4, hy + 24); g.quadraticCurveTo(nx + 2, hy + 58, nx + 8, gy - 4); g.closePath(); }, b, { sd: 1.6, hl: 0 });
    for (i = 0; i < 6; i++) line(g, [nx - 10 + i * 0.6, gy - 14 - i * 14, nx + 8 - i * 0.8, gy - 16 - i * 14], css(sh1(b)), 1);
    if (worm) {
      part(g, el(hx, hy + 6, 24, 20), a, { sd: 4 });
      var mr = cast || pa > 0 ? 1.25 : 1;
      part(g, el(hx + 4, hy + 8, 15 * mr, 12 * mr), m('#5a2030'), { sd: 2, hl: 0 });
      for (i = 0; i < 12; i++) { var q2 = i / 12 * 6.2832; part(g, function (g) { var x = hx + 4 + Math.cos(q2) * 13 * mr, y = hy + 8 + Math.sin(q2) * 10 * mr; poly(g, [x, y, x - Math.cos(q2) * 6 + Math.sin(q2) * 2, y - Math.sin(q2) * 5 - Math.cos(q2) * 2, x - Math.cos(q2) * 6 - Math.sin(q2) * 2, y - Math.sin(q2) * 5 + Math.cos(q2) * 2]); }, m('#f0e6cc'), { sd: 0, hl: 0, ln: 0.6 }); }
      if (cast) dot(g, hx + 4, hy + 8, 9, css(m(K.x || '#b6ff5a'), 0.45));
      return;
    }
    if (K.hood) { part(g, function (g) { blob(g, [hx - 30, hy + 14, hx - 24, hy - 14, hx, hy - 8, hx + 24, hy - 14, hx + 30, hy + 14, hx + 12, hy + 34, hx - 12, hy + 34]); }, a, { sd: 4 }); part(g, el(hx, hy + 14, 12, 11), b, { sd: 1.4, hl: 0 }); }
    part(g, function (g) { blob(g, [hx - 18, hy + 6, hx - 12, hy - 12, hx + 12, hy - 14, hx + 30, hy - 2, hx + 36, hy + 8, hx + 18, hy + 16, hx - 8, hy + 18]); }, a, { sd: 4, hl: 1.6 });
    eye(g, hx + 8, hy - 4, 3.6, K.x || '#ff4d6d', true);
    if (pa > 0 || cast) { part(g, function (g) { g.moveTo(hx + 10, hy + 8); g.lineTo(hx + 38, hy + 8); g.lineTo(hx + 30, hy + 26); g.lineTo(hx + 6, hy + 18); g.closePath(); }, '#5a2030', { sd: 0, hl: 0 }); part(g, function (g) { poly(g, [hx + 16, hy + 9, hx + 18, hy + 18, hx + 20, hy + 9]); poly(g, [hx + 28, hy + 9, hx + 29, hy + 16, hx + 31, hy + 9]); }, m('#f0e6cc'), { sd: 0, hl: 0, ln: 0.5 }); dot(g, hx + 44, hy + 14, cast ? 10 : 6, css(m(K.breath || '#b6ff5a'), 0.5)); }
    else { line(g, [hx + 10, hy + 8, hx + 34, hy + 6], css(ink(a)), 1.4); line(g, [hx + 36, hy + 6, hx + 44, hy + 8, hx + 48, hy + 4, hx + 44, hy + 8, hx + 48, hy + 12], css(m('#c0303a')), 1.2); }
    if (K.horn) { part(g, function (g) { g.moveTo(hx - 6, hy - 10); g.quadraticCurveTo(hx - 20, hy - 30, hx - 32, hy - 30); g.quadraticCurveTo(hx - 18, hy - 20, hx - 12, hy - 2); g.closePath(); }, m(K.horn), { sd: 1.4 }); }
  };
}

function tallDusk(g, W, H, pose) {
  var a = m('#1e2a30'), d = m('#0e161a'), j = m('#7dffb0'), r = m('#ff4d6d'), pa = pA(pose), cast = pose === 'cast', x0 = 24, gy = H - 8, fw = W - 48, cx = W / 2, top = 40, i;
  dot(g, cx, gy - 120, 70, 'rgba(110,220,170,.08)'); dot(g, cx, gy - 120, 52, 'rgba(110,220,170,.09)');

  for (i = 0; i < 9; i++) curve(g, x0 + 6 + i * fw / 8, gy, x0 + i * fw / 8 + (i % 2 ? 10 : -8), gy - 60, cx + (i - 4) * 6, gy - 150, css(d), 1.4);

  part(g, function (g) { g.moveTo(x0 - 10, gy); g.quadraticCurveTo(x0 - 2, gy - 120, x0 + 14, gy - 180); g.quadraticCurveTo(x0 + 22, top + 34, cx, top + 24); g.quadraticCurveTo(x0 + fw - 22, top + 34, x0 + fw - 14, gy - 180); g.quadraticCurveTo(x0 + fw + 2, gy - 120, x0 + fw + 10, gy);
    for (var k = 0; k <= 8; k++) g.lineTo(x0 + fw + 10 - k * (fw + 20) / 8, gy - (k % 2 ? 14 : 0)); g.closePath(); }, a, { sd: 8, hl: 1.6 });

  var F = [[0.3, 0.78, 9], [0.62, 0.84, 8], [0.45, 0.66, 10], [0.74, 0.62, 7], [0.24, 0.55, 8], [0.56, 0.5, 9], [0.36, 0.4, 7], [0.7, 0.42, 6], [0.5, 0.9, 7], [0.2, 0.9, 6], [0.8, 0.78, 7]];
  F.forEach(function (f, k) { var fx = x0 + fw * f[0], fy = gy - (gy - top) * (1 - f[1]) - 10, rr = f[2]; g.beginPath(); E(g, fx, fy, rr, rr * 1.25); g.fillStyle = css(mix(j, [200, 214, 210], 0.6), 0.14 + (k % 3) * 0.05); g.fill(); dot(g, fx - rr * 0.35, fy - 1, 1.2, css(j, 0.55)); dot(g, fx + rr * 0.35, fy - 1, 1.2, css(j, 0.55)); curve(g, fx - rr * 0.3, fy + rr * 0.45, fx, fy + rr * 0.6, fx + rr * 0.3, fy + rr * 0.45, css(j, 0.3), 0.8); });

  [-1, 1].forEach(function (s) {
    var sx = cx + s * fw * 0.36, sy = top + 70, ex = cx + s * (fw * 0.62 + (cast ? 6 : 0)), ey = cast ? top + 20 : top + 112 - (s > 0 ? pa * 30 : 0);
    part(g, cap(sx, sy, ex, ey, 9), s > 0 ? a : sh1(a), { sd: 3 });
    part(g, function (g) { blob(g, [ex - 10, ey - 4, ex - 4, ey - 12, ex + 6, ey - 10, ex + 10, ey + 2, ex + 2, ey + 12, ex - 8, ey + 8]); }, d, { sd: 2 });
    for (var q = 0; q < 4; q++) line(g, [ex - 6 + q * 4, ey + 8, ex - 8 + q * 4 + s * 2, ey + 20], css(d), 1.6);
    if (cast) { dot(g, ex, ey, 16, css(j, 0.22)); dot(g, ex, ey, 6, css(lt(j, 0.3), 0.85)); }
  });

  var hx = cx + pa * 8, hy = top + 36 - pa * 4;
  part(g, function (g) { blob(g, [hx - 26, hy + 10, hx - 22, hy - 16, hx, hy - 26, hx + 22, hy - 16, hx + 26, hy + 10, hx + 12, hy + 26, hx - 12, hy + 26]); }, d, { sd: 2, hl: 0 });
  eye(g, hx - 8, hy + 2, 3.6, '#ff4d6d', true); eye(g, hx + 8, hy + 2, 3.6, '#ff4d6d', true);

  for (var p = 0; p < 7; p++) (function (p) { var px = hx - 27 + p * 9, py = hy - 30 - (p === 3 ? 10 : Math.abs(p - 3) < 2 ? 6 : 2); g.save(); g.translate(px, py); g.rotate((p - 3) * 0.14);
    part(g, function (g) { RR(g, -3.6, -7, 7.2, 14, 1); }, m('#b8b09a'), { sd: 1.4, hl: 0.6, ln: 1 });
    line(g, [-2, -3.6, 2, -3.6], css(m('#5a5040')), 0.8); line(g, [-2, 0, 1.6, 0], css(m('#5a5040')), 0.8); line(g, [-2.8, 4, 2.8, -4.6], css(m('#3a2a2a')), 1);
    g.restore(); })(p);
  dot(g, hx, hy - 50, 6, css(j, 0.35)); dot(g, hx, hy - 50, 2.4, css(lt(j, 0.4)));
  if (cast) for (i = 0; i < 10; i++) dot(g, x0 + (i * 0.618 % 1) * fw, top + 20 + (i * 53 % 200), 2.4, css(r, 0.5));
}

function tallTitan(g, W, H, pose, step) {
  var c = m('#6e665a'), d = m('#4a443a'), x = m('#7fe3ff'), o = m('#ffd24a'), pa = pA(pose), cast = pose === 'cast', x0 = 24, gy = H - 8, fw = W - 48, cx = W / 2, top = 36, i;

  [[cx - 22, step === 1 ? 4 : 0], [cx + 22, step === 2 ? 4 : 0]].forEach(function (L) { part(g, function (g) { blob(g, [L[0] - 16, gy - 70 - L[1], L[0] + 16, gy - 72 - L[1], L[0] + 18, gy - 2 - L[1], L[0] - 18, gy - 2 - L[1]]); }, d, { sd: 4 }); line(g, [L[0] - 10, gy - 50, L[0] + 6, gy - 40], css(sh2(d)), 1.2); });

  part(g, function (g) { blob(g, [cx - 52, gy - 150, cx - 44, gy - 200, cx, gy - 214, cx + 44, gy - 200, cx + 54, gy - 150, cx + 46, gy - 80, cx, gy - 66, cx - 46, gy - 80]); }, c, { sd: 8, gl: function (g) { E(g, cx - 26, gy - 190, 10, 4, -0.4); } });
  [[cx - 30, gy - 170, cx - 12, gy - 150, cx - 22, gy - 120], [cx + 10, gy - 190, cx + 26, gy - 160], [cx + 20, gy - 120, cx + 36, gy - 100]].forEach(function (l) { line(g, l, css(sh2(c)), 1.4); });
  [[cx - 20, gy - 130], [cx + 28, gy - 170], [cx - 34, gy - 180], [cx + 14, gy - 100], [cx - 8, gy - 186]].forEach(function (q, k) { part(g, function (g) { poly(g, [q[0], q[1] - 6, q[0] + 4, q[1], q[0], q[1] + 6, q[0] - 4, q[1]]); }, k % 2 ? o : x, { sd: 0.6, hl: 0.5, ln: 0.8 }); dot(g, q[0], q[1], 5, css(k % 2 ? o : x, 0.22)); });      // 박힌 광석

  dot(g, cx, gy - 150, cast ? 22 : 14, css(o, 0.25)); part(g, circ(cx, gy - 150, 7), o, { sd: 1, gl: function (g) { E(g, cx - 2, gy - 153, 2, 1.4); } });

  [-1, 1].forEach(function (s) {
    var sx = cx + s * 50, sy = gy - 190, hit = s > 0 && pa > 0, ex = cx + s * (fw * 0.6) + (hit ? 6 : 0), ey = hit ? gy - 60 : cast ? gy - 230 : gy - 100;
    part(g, cap(sx, sy, ex, ey, 14), s > 0 ? c : sh1(c), { sd: 4 });
    part(g, function (g) { blob(g, [ex - 18, ey - 8, ex - 6, ey - 18, ex + 12, ey - 14, ex + 18, ey + 4, ex + 6, ey + 18, ex - 14, ey + 14]); }, d, { sd: 3 });
    if (s < 0) for (var q = 0; q < 5; q++) part(g, circ(ex - 4 + q * 3, ey + 22 + q * 9, 3.4), m('#8a8e9a'), { sd: 0.8, hl: 0.6, ln: 0.8 });      // 쇠사슬
  });

  var hx = cx + pa * 6, hy = top + 18 - pa * 2;
  part(g, function (g) { blob(g, [hx - 22, hy + 8, hx - 18, hy - 14, hx, hy - 20, hx + 18, hy - 14, hx + 22, hy + 8, hx + 10, hy + 18, hx - 10, hy + 18]); }, c, { sd: 3 });
  part(g, function (g) { RR(g, hx - 16, hy - 2, 32, 7, 2); }, m('#2a2420'), { sd: 0, hl: 0 });
  eye(g, hx - 7, hy + 1.5, 3, '#7fe3ff', true); eye(g, hx + 7, hy + 1.5, 3, '#7fe3ff', true);
  part(g, function (g) { poly(g, [hx - 12, hy - 14, hx - 8, hy - 30, hx - 2, hy - 18]); poly(g, [hx + 12, hy - 14, hx + 8, hy - 30, hx + 2, hy - 18]); }, d, { sd: 1 });
  if (cast) for (i = 0; i < 8; i++) dot(g, x0 + (i * 0.618 % 1) * fw, gy - 20 - (i * 41 % 200), 3, css(x, 0.4));
}
var BIGART = {

  bargan: { draw: both(fit(bossFn('bargan'), 2.15), embers(['#ffb347', '#ff6a2a', '#fff0a0'], 9)), side: 6, up: 20 },
  tormak: { draw: fit(bossFn('tormak'), 1.8), side: 9, up: 16 },
  twinsnake: { draw: fit(bossFn('twinsnake'), 2.05, 0, 2), side: 4, up: 22 },
  warden: { draw: both(fit(bossFn('warden'), 2.15), runes('#7fe3ff')), side: 6, up: 18 },
  shara: { draw: fit(bossFn('shara'), 2.2, 4), side: 6, up: 16 },
  king: { draw: both(fit(bossFn('king'), 1.75), function (g, W, H) { dot(g, W * 0.66, H * 0.36, 10, 'rgba(127,227,255,.2)'); }), side: 9, up: 14 },
  gatekeeper: { draw: both(fit(bossFn('gatekeeper'), 2.15), embers(['#ff4d6d', '#c9a227'], 6)), side: 6, up: 18 },
  swarm: { draw: fit(bossFn('swarm'), 2.15, 0, -6), side: 6, up: 22 },
  bonewyrm: { draw: longWyrm({ a: '#d8d0bc', A: '#a39a84', b: '#8a8070', w: '#5a5072', x: '#b6ff5a', breath: '#b6ff5a', bone: 1 }), side: 6, up: 24 },
  glacia: { draw: longWyrm({ a: '#7ab0d0', A: '#4a7aa0', b: '#e0f0f8', w: '#5a8ab0', x: '#c9f1ff', breath: '#c9f1ff', horn: '#e0f4ff', ice: 1 }), side: 6, up: 24 },
  ignar: { draw: longWyrm({ a: '#a8402e', A: '#6a2420', b: '#e0a060', w: '#6a2a24', x: '#ffd24a', breath: '#ff9a3c', lava: 1 }), side: 6, up: 24 },
  duskking: { draw: tallDusk, side: 6, up: 12 },

  fb_dawn: { draw: both(fit(function (g, p, s) { KT.quad(g, { a: '#8a8a94', A: '#56565e', b: '#cfcbc0', x: '#ffd24a' }, { mother: 1 }, p, s); }, 2.05, 0, 2), function (g, W, H) { line(g, [W * 0.73, H * 0.26, W * 0.79, H * 0.4], css(m('#7a2a2a')), 2.2); }), side: 4, up: 22 },
  fb_windy: { draw: fit(function (g, p, s) { KT.brute(g, { a: '#6a7f3a', A: '#44541f', b: '#5a4a30', x: '#ffd24a' }, { head: 'bull', weapon: { cat: 'club', kind: 'club', t: 4, m: ['#c8b080', '#8a7050', '#5a4430'], acc: '#6f4a2c', gem: '#ffd24a' } }, p, s); }, 1.8), side: 9, up: 16 },
  fb_stone: { draw: both(fit(function (g, p, s) { B3.golem(g, { m: '#8f8b98', M: '#5f5b6a', x: '#ff4d6d' }, s, p, null); }, 2.15), runes('#ff4d6d')), side: 6, up: 18 },
  fb_coast: { draw: longSerpent({ a: '#3a3350', A: '#231d33', b: '#7fd6d0', x: '#7fe3ff', fin: '#2f86a6', breath: '#b6ff5a', hood: 1 }), side: 6, up: 26 },
  fb_isle: { draw: both(fit(function (g, p, s) { B3.golem(g, { m: '#5e8a6a', M: '#3a5e46', x: '#b6ff5a' }, s, p, null); }, 2.15), function (g, W, H) { for (var i = 0; i < 6; i++) dot(g, W * (0.3 + i * 0.08), H * (0.5 + (i % 2) * 0.1), 3, css(m('#7aa85a'), 0.8)); }), side: 6, up: 18 },
  fb_desert: { draw: fit(function (g, p) { KT.scorp(g, { a: '#b0503a', A: '#7a3024', x: '#ffd24a' }, p, { queen: 1 }); }, 2.2, 4), side: 6, up: 16 },
  fb_mire: { draw: fit(function (g, p) { KT.specter(g, { a: '#3a4a44', A: '#22302a', x: '#c8f0a0', z: '#0a1410' }, p, { mud: 1 }); }, 2.15), side: 6, up: 18 },
  fb_spire: { draw: fit(function (g, p) { KT.impP(g, { a: '#7a2a3a', A: '#4a1626', x: '#ffd24a' }, p, 1); }, 1.8), side: 9, up: 16 },
  fb_ash: { draw: both(fit(bossFn('bargan') || function () {}, 2.15), embers(['#ffb347', '#d9442b'], 8)), side: 6, up: 20 },
  fb_end: { draw: longWyrm({ a: '#57524a', A: '#36322c', b: '#a8a090', w: '#3a3630', x: '#ff9a3c', breath: '#ff9a3c', ash: 1 }), side: 6, up: 24 },

  pitGolem: { draw: both(fit(function (g, p, s) { B3.golem(g, { m: '#4b4560', M: '#2c2740', x: '#7fe3ff' }, s, p, null); }, 2.15), function (g, W, H) { dot(g, W * 0.6, H * 0.3, 7, 'rgba(255,214,90,.35)'); dot(g, W * 0.6, H * 0.3, 3, css(m('#ffd24a'))); }), side: 6, up: 18 },
  pitWorm: { draw: longSerpent({ a: '#a88a6a', A: '#6e5a44', b: '#d8c0a0', s: '#6a5a44', x: '#b6ff5a', worm: 1 }), side: 6, up: 28 },
  pitTitan: { draw: tallTitan, side: 6, up: 12 }
};
DS.BIGART = BIGART;

function mkC(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function finishR(L, o) {
  var Wp = L.width, Hp = L.height, out = mkC(Wp, Hp), g = out.getContext('2d'), r = (o && o.olw || 1.3) * AX / 4;
  var Tm = mkC(Wp, Hp), tg = Tm.getContext('2d'); tg.drawImage(L, 0, 0); tg.globalCompositeOperation = 'source-atop'; tg.fillStyle = 'rgba(30,22,32,0.86)'; tg.fillRect(0, 0, Wp, Hp);
  for (var i = 0; i < 12; i++) { var a = i / 12 * 6.2832; g.drawImage(Tm, Math.cos(a) * r, Math.sin(a) * r); }
  g.drawImage(L, 0, 0);
  return out;
}
var BC = {}, BN = 0;
function specFor(u) { var k = u.type, b = BIGART[k]; if (b) return b; var B = DS.BOSSES && DS.BOSSES[k]; return B && B.like && BIGART[B.like] ? BIGART[B.like] : null; }
DS.bigCanvas = function (u, o) {
  if (DS.ART !== 'new' || !u) return null;
  var sp = specFor(u); if (!sp) return null;
  o = o || {}; var fw = u.fw || 1, fh = u.fh || 1, key = (u.type || '') + '|' + fw + 'x' + fh + '|' + (o.pose || '') + '|' + (o.flip ? 1 : 0) + '|' + (o.tint || '');
  if (key in BC) return BC[key];
  var out = null;
  try {
    if (o.tint || o.flip) {
      var base = DS.bigCanvas(u, { pose: o.pose }); if (!base) return (BC[key] = null);
      var c2 = mkC(base.width, base.height), g2 = c2.getContext('2d');
      if (o.flip) { g2.translate(c2.width, 0); g2.scale(-1, 1); }
      g2.drawImage(base, 0, 0);
      if (o.tint) { g2.setTransform(1, 0, 0, 1, 0, 0); g2.globalCompositeOperation = 'source-in'; g2.fillStyle = o.tint; g2.fillRect(0, 0, c2.width, c2.height); }
      out = c2; out.lw = base.lw; out.lh = base.lh; out.ox = base.ox; out.oy = base.oy; out.pad = base.pad;
    } else {
      var side = sp.side || 6, up = sp.up || 16, lw = fw * 16 + side * 2, lh = fh * 16 + up + 2;
      var L = mkC(lw * AX, lh * AX), g = L.getContext('2d'); g.scale(AX / 4, AX / 4);
      sp.draw(g, lw * 4, lh * 4, o.pose || '', 0);
      out = finishR(L, sp);
      out.lw = lw; out.lh = lh; out.ox = side; out.oy = up;
      try { var dd = out.getContext('2d').getImageData(0, 0, out.width, out.height).data, rowB = out.width * 4, y; for (y = 0; y < out.height; y++) { var any = false; for (var x = 3; x < rowB; x += 16) if (dd[y * rowB + x] > 60) { any = true; break; } if (any) break; } out.pad = y / AX; } catch (x2) { out.pad = 0; }
    }
    BN++;
  } catch (e) { out = null; if (DS.DEBUG) throw e; }
  return (BC[key] = out);
};
DS.bigFlush = function () { BC = {}; };
DS.bigStat = function () { return { canvases: BN }; };

DS.bigPortrait = function (type, fw, fh, px) {
  var c = DS.bigCanvas({ type: type, fw: fw, fh: fh, face: -1 }, { flip: true }); if (!c) return null;
  var s = (px || 2), out = mkC(Math.round(c.lw * s), Math.round(c.lh * s)), g = out.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, out.width, out.height);
  return out;
};

var ZV5 = { hellhound: { blood: { a: '#8f6f66', A: '#5c423c', b: '#c85a3a', x: '#ffb347' }, lava: { a: '#8a4030', A: '#52201a', b: '#ff8a3a', x: '#fff0a0' } } };      // 2.15.0: 지옥 사냥개 — 검붉은 바닥에 묻히던 몸을 재빛 · 달아오른 빛으로
DS.ART_ZV = DS.ART_ZV || {}; DS.ART_ZV.hellhound = { blood: 1, lava: 1 };
var sp0 = DS.artSpec2;
DS.artSpec2 = function (name, palKey, base) {
  var K5 = palKey && palKey.slice(0, 2) === 'z:' && ZV5[name] ? ZV5[name][palKey.slice(2)] : null;      // 2.15.0 지역 빛깔 (art4 의 ZV 와 같은 약속)
  if (MON5[name]) return { lw: 16, draw: function (g, pose, step, mask) { if (mask) return; MON5[name].draw16(g, pose, step, K5); } };
  if (/^bb_/.test(name)) {
    var k = name.slice(3), sp = BIGART[k], B = DS.BOSSES && DS.BOSSES[k]; if (!sp || !B || !B.sz) return null;
    var fw = B.sz[0], fh = B.sz[1], lw = fw * 16 + (sp.side || 6) * 2, lh = fh * 16 + (sp.up || 16) + 2, s = Math.min(96 / (lw * 4), 96 / (lh * 4));
    return { lw: 24, draw: function (g, pose, step, mask) { if (mask) return; g.save(); g.translate(48 - lw * 2 * s, 96 - lh * 4 * s); g.scale(s, s); sp.draw(g, lw * 4, lh * 4, pose || '', step || 0); g.restore(); }, olw: 1.25 };
  }
  return sp0 ? sp0(name, palKey, base) : null;
};
DS.art5Kit = { fit: fit, both: both, embers: embers, runes: runes, crown: crown, longSerpent: longSerpent, longWyrm: longWyrm, tallTitan: tallTitan, MON5: MON5 };      // 5.1.0: 갱도의 굴(pitcave.js)이 같은 몸으로 새 보스를 그린다
})();

;document.getElementById('firstLight').parts++;
