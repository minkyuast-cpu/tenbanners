// 원고(ep/*.js)를 소스에 넣는다. 원고가 다듬어지면 다시 한 번 돌리면 된다.
//   node tools/ep2src.js [원고 폴더]        기본은 docs/story6/ep
//   node tools/ep2src.js [원고 폴더] check   소스가 원고와 같은지만 본다 (다르면 1 로 끝난다)
// 소스의  // <ep 열쇠>  와  // </ep 열쇠>  사이를 통째로 갈아 끼운다. 그 사이는 손으로 고치지 않는다.
// 원고는 글자 그대로 옮긴다(셈하지 않는다). 그래서 원고 안의 함수 · 조건 · 메모도 그대로 산다.
'use strict';
const fs = require('fs'), path = require('path');
const EP = process.argv[2] || process.env.EP || path.join(__dirname, '..', 'docs', 'story6', 'ep'), CHECK = process.argv[3] === 'check';
const SRC = path.join(__dirname, '..', 'src');
const read = (n) => fs.readFileSync(path.join(EP, n + '.js'), 'utf8');

// i 자리의 글자 · 메모 · 묶음을 건너뛴 다음 자리
function skip(s, i) {
  const c = s[i];
  if (c === "'" || c === '"' || c === '`') { for (i++; s[i] !== c; i++) if (s[i] === '\\') i++; return i + 1; }
  if (c === '/' && s[i + 1] === '/') { while (i < s.length && s[i] !== '\n') i++; return i; }
  if (c === '/' && s[i + 1] === '*') return s.indexOf('*/', i) + 2;
  if (c === '/' && /[(,=:[!&|?{};]\s*$/.test(s.slice(Math.max(0, i - 6), i))) { for (i++; s[i] !== '/'; i++) if (s[i] === '\\') i++; return i + 1; }
  if ('([{'.includes(c)) { for (i++; !')]}'.includes(s[i]); ) i = skip(s, i); return i + 1; }
  return i + 1;
}
function body(s) {      // 맨 앞 메모를 떼고 ( … ) 속의 묶음 하나
  let i = 0;
  while (s[i] !== '(') i = skip(s, i);
  return s.slice(i + 1, skip(s, i) - 1).trim();
}
function props(o) {      // { 열쇠: 값, … } 를 열쇠마다의 글로
  const out = {}; let i = 1;
  while (i < o.length - 1) {
    while (/[\s,]/.test(o[i])) i++;
    if (o[i] === '/') { i = skip(o, i); continue; }
    if (o[i] === '}') break;
    const m = /^(['"]?)([\w$]+)\1\s*:\s*/.exec(o.slice(i, i + 80)); if (!m) throw new Error('열쇠를 못 읽었다: ' + o.slice(i, i + 60));
    let j = i += m[0].length;
    while (j < o.length - 1 && o[j] !== ',') j = skip(o, j);
    out[m[2]] = o.slice(i, j).trim().replace(/^\(\)\s*=>\s*/, '');
    i = j;
  }
  return out;
}
const one = (n) => props(body(read(n)));
const pad = (n) => ('0' + n).slice(-2);

const camp = one('camp'), gen = one('gen'), ch = one('choice'), stand = gen.STAND, r2 = props(gen.R2);
const PARTS = {
  'story2.js': {
    SCN: 'var SCN = {\n' + Array.from({ length: 32 }, (x, i) => '  ' + (i + 1) + ': ' + body(read(pad(i + 1)))).join(',\n') + '\n};',
    ENDING: 'var ENDING = ' + one('33').lines + ';',
    CAMP2: 'var CAMP2 = ' + camp.CAMP2 + ';',
    BOSSGEN: 'DS.STORY_BOSSGEN = ' + gen.STORY_BOSSGEN + ';',
    CHOICE: 'DS.CHOICE_TXT = ' + ch.CHOICE_TXT + ';',
    FINAL: 'DS.FINAL_TXT = ' + body(read('final')) + ';\nDS.FINAL_TXT.gen = ' + gen.FINAL_GEN + ';'
  },
  'lore.js': {
    CAMP: 'var CAMP = ' + camp.CAMP + ';',
    LINCAMP: 'CAMP.push.apply(CAMP, ' + camp.LINCAMP + ');',
    GEN: 'var GEN = ' + gen.GEN + ';',
    PROLOGUE: 'var PROLOGUE = ' + one('00').lines + ';'
  },
  'endgame.js': { EG: 'DS.EG_TXT = ' + gen.EG_TXT + ';' },
  'nightclass.js': { NIGHT: 'var NIGHT = ' + ch.NIGHT + ';' },
  'stand.js': { STAND: 'var LINES = ' + stand + ';' },
  'r2.js': { SCN: 'var R2_SCN = ' + r2.scn + ';', FIN: 'var R2_FIN = ' + r2.finStory + ';' }
};
let bad = 0;
// 넣기 전에 본다: 화 이름 서른둘이 모두 다른가 · 물음과 답이 있는가 · 한 화의 도입 첫 줄과 맺음 첫 줄이 다른가(이야기 창이 그것으로 앞뒤를 가린다)
//   · 줄의 표시가 이야기에서 살아남는 것인가(story.js keep) · 그림 열쇠가 정한 이름인가 (그림이 정말 있는지는 화면 시험 t_story6 이 본다)
(function () {
  const keep = /function keep\(o, x\) \{ \[([^\]]+)\]/.exec(fs.readFileSync(path.join(SRC, 'story.js'), 'utf8'))[1].match(/'(\w+)'/g).map((x) => x.slice(1, -1)).concat(['w', 't', 'c']);
  const PIC = ['starsTwenty', 'tenSun', 'redEyes', 'riverUp', 'skyWorlds', 'giantWalk', 'doorHill', 'manStanding', 'lakeSky', 'stillBlast', 'sandTower', 'twoTowers', 'twoSeats', 'helmetOpen', 'pushingHand', 'oneLine', 'stairTwelve', 'runningHills'];
  const DS = require('./load')(), K = DS.HANDS, names = Object.keys(K), seen = {}, say = (m) => { console.log('원고 ' + m); bad++; };
  for (let n = 0; n <= 33; n++) {
    let o; try { o = new Function(...names, 'return (' + body(read(pad(n))) + ')')(...names.map((k) => K[k])); } catch (e) { say(n + '화 읽을 수 없다: ' + e.message); continue; }
    const txt = (l) => (typeof l === 'string' ? l : l.t);
    if (n >= 1 && n <= 32) {
      if (!o.title || !o.ask || !o.ans) say(n + '화 title · ask · ans 가운데 빈 것');
      if (seen[o.title]) say(n + '화 이름이 ' + seen[o.title] + '화와 같다'); seen[o.title] = n;
      ['outro', 'outroAlt'].forEach((k) => { if (o[k] && txt(o[k][0]) === txt(o.intro[0])) say(n + '화 도입과 ' + k + ' 의 첫 줄이 같다'); });
      if (n === 5 && !o.outroAlt) say('5화 outroAlt 가 없다');
    }
    Object.keys(o).forEach((k) => { if (Array.isArray(o[k])) o[k].forEach((l, i) => {
      if (l == null || !txt(l)) return say(n + '화 ' + k + ' ' + i + ' 빈 줄');
      if (typeof l === 'object') Object.keys(l).forEach((m) => { if (keep.indexOf(m) < 0) say(n + '화 ' + k + ' ' + i + ' 모르는 표시 ' + m + ' (story.js keep 과 DS.LINE_ART)'); });
      if (l.pic && PIC.indexOf(l.pic) < 0) say(n + '화 ' + k + ' ' + i + ' 모르는 그림 ' + l.pic);
    }); });
  }
})();
if (bad) { console.log('원고를 고친 뒤에 넣는다'); process.exit(1); }
Object.keys(PARTS).forEach((f) => {
  const p = path.join(SRC, f); let s = fs.readFileSync(p, 'utf8'), was = s;
  Object.keys(PARTS[f]).forEach((k) => {
    const a = '// <ep ' + k + '>', b = '// </ep ' + k + '>', i = s.indexOf(a), j = s.indexOf(b);
    if (i < 0 || j < i) { console.log('자리가 없다', f, k); bad++; return; }
    const from = s.indexOf('\n', i) + 1; s = s.slice(0, from) + PARTS[f][k] + '\n' + s.slice(j);
  });
  if (s === was) return;
  if (CHECK) { console.log('원고와 다르다', f); bad++; } else { fs.writeFileSync(p, s); console.log('넣었다', f); }
});
console.log(bad ? bad + '곳' : 'OK'); process.exit(bad ? 1 : 0);
