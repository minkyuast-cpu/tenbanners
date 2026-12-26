// node tools/h_story6.js — 6.0 이야기의 규칙과, 옛 이야기의 흔적이 화면의 글에 남지 않았는지
//   ① 원고의 규칙: 한 줄 60자 · 금지어 · 줄표 · 갈래마다 줄 수 · 시조가 깨는 차례 · 20화 맺음부터 31화까지 빈 「선대」 방 · 화 이름
//   ② 병과 열 × 갈림 넷으로 서른두 화와 여는 장면, 엔딩을 풀어 본다. 빈 줄도, 덜 채운 글도 없다
//   ③ 소스의 모든 글자열(따옴표 안)에서 옛 낱말을 찾는다. 지난 공지(notes.js)와 옛 저장을 읽는 표만 뺀다
'use strict';
const fs = require('fs'), path = require('path'), A = require('node:assert/strict');
const D = require('./load')();
const bad = [], say = (m) => bad.push(m);
const BAD = [[/[—–]/, '줄표'], [/위력/, '위력'], [/대장(?!간|장)/, '대장'], [/교회/, '교회'], [/장부|빚을|빚이|밑동/, '곁가지 설정'], [/첫 맹주/, '첫 맹주'], [/줄기(?!차)/, '줄기']];
const FOUND = { cle: 2, arc: 3, cav: 4, mag: 5, mon: 6, pike: 7, mar: 9, fly: 11, sha: 13 };
// ── ① 원고 ──
const shown = (t) => [...t.replace(/\{hero\}/g, '김유신').replace(/\{(yw|ww|a|b|c|h|n|w|p|list|k|dead\w*|prev|fallen)\}/g, '가나다').replace(/\{(이가|은는|을를|과와|으로|이냐)\}/g, '이').replace(/김철수/g, '[김철수]')].length;
function texts(l) { if (typeof l === 'string') return [l]; const o = ['t', 'a', 'heir', 'gone'].filter((k) => typeof l[k] === 'string').map((k) => l[k]); if (l.own) Object.keys(D.CAST_NAME).forEach((k) => { if (!l.own[k]) say('Own 에 ' + k + ' 가 없다'); else o.push(l.own[k]); }); return o; }
function rule(t, at) { if (shown(t) > 60) say(at + ' ' + shown(t) + '자: ' + t); BAD.forEach(([r, m]) => { if (r.test(t)) say(at + ' ' + m + ': ' + t); }); }
function lines(ls, at, id) {
  ls.forEach((l, i) => {
    texts(l).forEach((t) => { if (!t && !(l.a === '')) say(at + ' ' + i + ' 빈 글'); rule(t, at + ' ' + i); });
    if (typeof l !== 'object') return;
    if (id >= 1 && id <= 31 && l.anc && !l.own) {
      if (l.c !== 'inf' && FOUND[l.c] > id) say(at + ' ' + i + ' 아직 못 찾은 시조 ' + D.CAST_NAME[l.c]);
      if (l.c === 'inf' && id < 13 && !l.house) say(at + ' ' + i + ' 킹기태는 13화까지 빈자리 줄에만');
    }
    if (l.w === '선대 단톡방' && id > 20 && id < 32) say(at + ' ' + i + ' 빈 방에서 단톡방이 말한다');
    if (l.whole && id > 0 && id < 32) say(at + ' ' + i + ' whole 은 32화부터');
  });
}
const PICK = ['---', 'aaa', 'bbb', 'aba'], save = (cls, route) => { const s = D.newSave('김유신', cls); s.chs = { k: D.cycKey(s) }; [3, 13, 24].forEach((n, i) => { if (route[i] !== '-') s.chs[n] = route[i]; }); return s; };
const raw = (sc, k) => { const g = D.storyFit; D.storyFit = (l) => l; try { return sc[k] || []; } finally { D.storyFit = g; } };
D.G = { save: save('inf', '---') };
A.deepEqual(D.STORY_LOG.err, []); A.deepEqual(D.STORY_LOG.skip, []);
A.equal(new Set(D.DRAMA_TITLES).size, 32); A.ok(D.DRAMA_TITLES.every((t) => t && [...t].length <= 16), '화 이름 16자');
D.SCENARIOS.forEach((sc) => ['intro', 'outro', 'outroAlt'].forEach((k) => lines(raw(sc, k), sc.id + '화 ' + k, sc.id)));
lines(D.LORE.prologue, '여는 장면', 0);
D.LORE.campAll.forEach((c) => { if (!Object.getOwnPropertyDescriptor(c, 'lines').get) lines(c.lines, '막간 ' + c.id, 0); });
Object.keys(D.CHOICE_TXT).forEach((n) => { const T = D.CHOICE_TXT[n]; if (!T.a) return; ['q', 'qg'].forEach((k) => rule(T[k], '갈림길 ' + n)); if (T.a.after.length !== T.b.after.length) say('갈림길 ' + n + ' 두 갈래의 줄 수가 다르다'); ['a', 'b'].forEach((k) => { lines(T[k].after, '갈림길 ' + n + k, 0); rule(T[k].eg, '갈림길 ' + n + k); }); });
[D.FINAL_TXT.ph, D.FINAL_TXT.gen.ph].forEach((ph) => { for (const n in ph) { ph[n].l.forEach((l) => { if ([...l[1]].length > 34) say('마지막 싸움 ' + n + '막 34자: ' + l[1]); rule(l[1], '마지막 싸움 ' + n + '막'); }); if (ph[n].t && [...ph[n].t].length > 12) say('막 이름 12자: ' + ph[n].t); } });
D.EP.slice(1).forEach((e, i) => { rule(e.ask, '물음 ' + (i + 1)); rule(e.ans, '답 ' + (i + 1)); });
Object.keys(D.BOSSES).forEach((k) => { const b = D.LORE.boss[k] || D.FIELD_BOSS[k.slice(3)]; const T = b && (b.title || D.BOSSES[k].title); if (!T || !b.say || !b.last) say('보스 글이 없다 ' + k); else if (k !== 'keeper') [T, b.say, b.last].forEach((t) => rule(t, '보스 ' + k)); });
D.SCENARIOS.forEach((s) => { if (s.boss && !(D.BANTER_TXT.boss[s.boss] || []).length) say('싸움 말풍선이 없다 ' + s.boss); });
Object.keys(D.BANTER_TXT.boss).forEach((k) => D.BANTER_TXT.boss[k].forEach((p) => p.forEach((t) => { if ([...t].length > 16) say('말풍선 16자 ' + k + ': ' + t); })));
// ── ② 풀어 보기 ──
let n = 0; const size = {};
for (const cls of Object.keys(D.CAST_NAME)) for (const r of PICK) {
  const s = D.G.save = save(cls, r);
  const walk = (ls, at, min) => { if (ls.length < min) say(at + ' ' + cls + ' ' + r + ' ' + ls.length + '줄'); ls.forEach((l) => { n++; const t = typeof l === 'string' ? l : l.t; if (!t || /undefined|NaN|\{(?!hero)|\[object/.test(t)) say(at + ' ' + cls + ' ' + r + ' 덜 채운 글: ' + t); }); return ls.length; };
  D.SCENARIOS.forEach((sc) => ['intro', 'outro'].forEach((k) => { const len = walk(sc[k], sc.id + '화 ' + k, 12), key = cls + sc.id + k; (size[key] = size[key] || new Set()).add(len); }));
  walk(D.LORE.ending, '엔딩', 20);
  // 훈수: 방이 빈 동안에는 윤슬이, 그 밖에는 단톡방이. 32화에는 다시 단톡방
  for (let i = 1; i <= 31; i++) s.cleared[i] = 1;
  if (!D.msnAir(s, D.scn(31)) || !D.msnAir(s, D.scn(22)) || D.msnAir(s, D.scn(32))) say('훈수를 말하는 이 ' + cls);
  s.cleared[32] = 1; if (D.msnAir(s, D.scn(22))) say('32화 뒤의 훈수'); for (let i = 20; i <= 32; i++) delete s.cleared[i]; if (D.msnAir(s, D.scn(12))) say('19화까지의 훈수');
}
// ── ③ 옛 낱말 ──
const OLD = /바람 언덕|돌마루|고원 맨 끝|도담|가온 (성당|시장)|거인의 고개|산마을 사당|(아무도 안 온|불 꺼진|빈) 전민동|해준|옥분|봄이(가|는|의|를|한테)|배표|큰물|스물여덟 번째 아이|28번|물속 (전민|대전|한빛)|거울길|저녁 당번|저녁 먹고 가세요|(^|[^가-힣])솔이|밤 학교|문 앞 식당|바르간|그록|오르벨|벨마르|하겐|피핀|볼코|샤라|헤론|토르막|바실의|일바|카르단|로엔|모르가|글라시아|이그나르|쿠르간|바하르|물의 정령|돌지기|돌쇠|평원지기|추동 나루|물밑 왕릉|서리궁|얼음성|고블린|슬라임|오크(?!통)|스켈레톤|다크 메이지|하피|리자드맨|데몬|가고일|샐러맨더|스콜피온|제국 (병사|궁병)|암흑(기사|사제)|구독료|대공(?!원)|주방장|그릇집|나루가|나루의|누리가|누리의/;
const SKIP = { 'notes.js': 1, 'prologue.js': 1, 'kname.js': 1, 'kname2.js': 1, 'scene6.js': 1 };      // 지난 공지 · 서막 담당 · 아이 이름 표 · 장면 화가
const ALLOW = [/^(추동 나루|물밑 왕릉|유성온천 서리궁|보문산 얼음성|물속 전민동|아무도 안 온 전민동|대전천 거울길)$/];      // world.js OLD_PLACE: 옛 저장의 기록을 읽는 표
function strings(s) {      // 메모를 건너뛰고 따옴표 안만 모은다
  const out = []; let i = 0, prev = '';
  while (i < s.length) {
    const c = s[i];
    if (c === '/' && s[i + 1] === '/') { i = s.indexOf('\n', i); if (i < 0) break; continue; }
    if (c === '/' && s[i + 1] === '*') { i = s.indexOf('*/', i) + 2; continue; }
    if (c === "'" || c === '"' || c === '`') { let j = i + 1; while (j < s.length && s[j] !== c) j += s[j] === '\\' ? 2 : 1; out.push([s.slice(i + 1, j), i]); i = j + 1; prev = c; continue; }
    if (c === '/' && /[(,=:[!&|?{};+\n]/.test(prev || '(')) { let j = i + 1, cls = false; while (j < s.length && (s[j] !== '/' || cls) && s[j] !== '\n') { if (s[j] === '\\') j++; else if (s[j] === '[') cls = true; else if (s[j] === ']') cls = false; j++; } i = j + 1; prev = '/'; continue; }
    if (!/\s/.test(c)) prev = c;
    i++;
  }
  return out;
}
const SRC = path.join(__dirname, '..', 'src'); let seen = 0;
fs.readdirSync(SRC).filter((f) => /\.js$/.test(f) && !SKIP[f] && !/^mon6/.test(f)).forEach((f) => {
  const s = fs.readFileSync(path.join(SRC, f), 'utf8').replace(/^var OLD_KIND = .*$/m, '');      // 옛 저장을 고치는 이름표는 이야기가 아니다
  strings(s).forEach(([t, at]) => { if (!/[가-힣]/.test(t)) return; seen++; const m = OLD.exec(t); if (m && !ALLOW.some((r) => r.test(t))) say('옛 낱말 「' + m[0] + '」 ' + f + ':' + s.slice(0, at).split('\n').length + ' ' + t.slice(0, 60)); });
});
const css = fs.readFileSync(path.join(SRC, 'style.css'), 'utf8'); (css.match(/content:\s*'[^']*[가-힣][^']*'/g) || []).forEach((t) => { if (OLD.test(t) || /오후 6시/.test(t)) say('옛 낱말 style.css ' + t); });
// 괄호: 합칠 때 닫는 괄호 하나가 빠지면 그 뒤의 모양이 통째로 죽는다. 끝에서 열린 채 남은 묶음이 없어야 한다 (옛 군더더기 닫는 괄호 둘은 −2)
{ const c = css.replace(/\/\*[\s\S]*?\*\//g, ''), d = c.split('{').length - c.split('}').length; if (d !== -2) say('style.css 괄호 ' + d); }
// 바탕이 바뀌는 줄: 원고에 그 글이 꼭 한 번 있고, 그 바탕을 그리는 손이 있다
{ const sc6 = fs.readFileSync(path.join(SRC, 'scene6.js'), 'utf8') + fs.readFileSync(path.join(SRC, 'scene6b.js'), 'utf8'), cue = new Function('var DS = {}; ' + /DS\.LAND_CUE = \{[\s\S]*?\n\};/.exec(fs.readFileSync(path.join(SRC, 'storypic.js'), 'utf8'))[0] + ' return DS.LAND_CUE;')();
  for (const id in cue) { const ep = fs.readFileSync(path.join(SRC, '..', 'docs', 'story6', 'ep', ('0' + id).slice(-2) + '.js'), 'utf8'), cut = ep.search(/\n\s*outro:/);
    for (const k of ['a', 'b']) cue[id][k].forEach(c => { const part = k === 'a' ? ep.slice(0, cut) : ep.slice(cut); if (c[0] && part.split(c[0]).length !== 2) say('바탕의 신호 ' + id + k + ' 「' + c[0] + '」'); if (!new RegExp('\\n  ' + c[1] + ': function|\\nS6\\.land_' + c[1] + ' = function').test(sc6)) say('바탕 그림 ' + c[1]); }); } }
if (bad.length) { console.log(bad.slice(0, 80).join('\n')); console.log('FAIL ' + bad.length + '곳'); process.exit(1); }
console.log('PASS 원고의 규칙 · 병과 열 × 갈림 넷 ' + n + '줄 · 소스의 글 ' + seen + '토막에 옛 이야기가 없다');
