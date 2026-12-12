// 전민 — 빌드: src/*.js · src/style.css · fonts/*.woff2 → ../dist/index.html (아티팩트 판) · ../dist/test.html · ../dist/web/ (TARGET=web, Firebase 판)
// 2.2.0 복구판: 2.1.2 배포본에서 되살린 틀(tmpl/)에 그대로 끼워 넣는다 — 같은 소스면 배포본과 바이트까지 같다.
const fs = require('fs'), path = require('path');
const WEB = process.env.TARGET === 'web';
const SRC = path.join(__dirname, 'src');
const ORDER = ['data', 'lux', 'kname', 'rise', 'notes', 'meta', 'loot', 'lineage', 'age', 'banner', 'temper', 'crest', 'icons', 'tune', 'world', 'lore', 'story2', 'story', 'save', 'engine', 'shade', 'field', 'bigmon', 'sprites', 'sprites2', 'art', 'art2', 'art3', 'rise_art', 'art4', 'art5', 'tiles', 'view', 'play', 'nemesis', 'death', 'audio', 'skfx', 'skfx_inf', 'skfx_cav', 'skfx_fly', 'skfx_mar', 'skfx_pike', 'skfx_arc', 'skfx_cle', 'skfx_mon', 'skfx_mag', 'skfx_sha', 'skfx_pk', 'skfx_fb', 'game', 'joystick', 'ui', 'minimap', 'dex', 'cine', 'endgame', 'years_txt', 'years', 'stand', 'final', 'social', 'legacy', 'arena', 'mission', 'tactic', 'combo', 'pitdeal', 'streak', 'stars', 'wins', 'finish', 'guard', 'welcome4', 'banter', 'heirloom', 'choice', 'handover', 'stage', 'blades', 'saga', 'trio', 'trio_data_a', 'trio_data_b', 'trio_data_c', 'trio_data_d', 'asc', 'asc_data_a', 'asc_data_b', 'asc_data_c', 'asc_data_d', 'film', 'funeral', 'cutin', 'peers', 'weekly', 'museum', 'visit', 'r2', 'wi_data', 'wi_data2', 'wi_data3', 'wi', 'wi2', 'wi3', 'wi_art', 'wi_art2', 'wi_art3', 'wi_fx', 'wi_fx2', 'wi_fx3', 'wi_ui', 'wi_bond', 'norare', 'dexhall', 'hall', 'kname2'];
const list = ORDER.concat(WEB ? ['online_fb', 'online'] : ['online']).concat(['migrate']).filter(f => fs.existsSync(path.join(SRC, f + '.js')));
const js = '\n' + list.map(f => fs.readFileSync(path.join(SRC, f + '.js'), 'utf8')).join('\n');
const css = require('./tools/luxcss.js')(fs.readFileSync(path.join(SRC, 'style.css'), 'utf8'));      // 4.1.0 고급: 색 글자를 var() 로 바꾸고 html.lux 색 표를 붙인다
let html = fs.readFileSync(path.join(__dirname, 'tmpl', WEB ? 'web.html' : 'art.html'), 'utf8');
html = html.replace(/@F:([A-Za-z0-9-]+)@/g, (m, n) => fs.readFileSync(path.join(__dirname, 'fonts', n + '.woff2')).toString('base64'));
html = html.split('@CSS@').join(css).split('@JS@').join(js);
const OUT = path.join(__dirname, '..', 'dist');
fs.mkdirSync(OUT, { recursive: true });
if (WEB) {
  const W = path.join(OUT, 'web'); fs.mkdirSync(W, { recursive: true });
  fs.writeFileSync(path.join(W, 'index.html'), html);
  const A = path.join(__dirname, 'web_assets');
  if (fs.existsSync(A)) fs.readdirSync(A).forEach(f => fs.copyFileSync(path.join(A, f), path.join(W, f)));
  console.log('web', html.length, 'chars,', list.length, 'files');
} else {
  fs.writeFileSync(path.join(OUT, 'index.html'), html);
  fs.writeFileSync(path.join(OUT, 'test.html'), html);
  console.log('artifact', html.length, 'chars,', list.length, 'files');
}
