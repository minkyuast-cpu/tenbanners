// 전민 — 빌드: src/*.js · src/style.css · fonts/*.woff2 → ../dist/index.html (아티팩트 판) · ../dist/test.html · ../dist/web/ (TARGET=web, Firebase 판)
// 2.2.0 복구판: 2.1.2 배포본에서 되살린 틀(tmpl/)에 그대로 끼워 넣는다 — 같은 소스면 배포본과 바이트까지 같다.
const fs = require('fs'), path = require('path');
const WEB = process.env.TARGET === 'web';
const SRC = path.join(__dirname, 'src');
const ORDER = ['data', 'lux', 'bl3d', 'kname', 'rise', 'notes', 'meta', 'loot', 'recast', 'lineage', 'age', 'banner', 'temper', 'crest', 'icons', 'tune', 'world', 'neighborhood', 'lore', 'story2', 'storytrail', 'story', 'save', 'engine', 'shade', 'field', 'bigmon', 'sprites', 'sprites2', 'art', 'art2', 'art3', 'rise_art', 'art4', 'art5', 'tiles', 'world3d', 'view', 'play', 'nemesis', 'death', 'audio', 'skfx', 'skfx_inf', 'skfx_cav', 'skfx_fly', 'skfx_mar', 'skfx_pike', 'skfx_arc', 'skfx_cle', 'skfx_mon', 'skfx_mag', 'skfx_sha', 'skfx_pk', 'skfx_fb', 'signature_base', 'signature_high', 'orders_fx', 'xphud', 'game', 'joystick', 'forgefire', 'ui', 'minimap', 'dex', 'cine', 'generationwheel', 'endgame', 'years_txt', 'years', 'stand', 'final', 'social', 'legacy', 'arena', 'mission', 'tactic', 'combo', 'pitdeal', 'pitcave', 'streak', 'stars', 'wins', 'finish', 'guard', 'welcome4', 'banter', 'heirloom', 'choice', 'nightclass', 'handover', 'stage', 'drama', 'blades', 'saga', 'trio', 'triofocus', 'trio_data_a', 'trio_data_b', 'trio_data_c', 'trio_data_d', 'asc', 'asc_data_a', 'asc_data_b', 'asc_data_c', 'asc_data_d', 'film', 'funeral', 'cutin', 'peers', 'weekly', 'museum', 'visit', 'rearguard', 'r2', 'wi_data', 'wi_data2', 'wi_data3', 'wi_dawn', 'wi_parody', 'wi_parody2', 'wi_doom', 'wi_opn', 'wi_jjk', 'wi_kr', 'wi_scr', 'h1_data', 'wi_stats', 'wi', 'wi2', 'wi3', 'riding', 'wi_art', 'wi_art2', 'wi_art3', 'wi_dawn_art', 'wi_parody_art', 'wi_parody2_art', 'wi_doom_art', 'wi_refresh_art', 'wi_opn_art', 'wi_jjk_art', 'wi_kr_art', 'wi_scr_art', 'h1_inf_art', 'h1_cav_art', 'h1_fly_art', 'h1_mar_art', 'h1_pike_art', 'h1_arc_art', 'h1_cle_art', 'h1_mon_art', 'h1_mag_art', 'h1_sha_art', 'wi_plus_a1', 'wi_plus_a2', 'wi_plus_a3', 'wi_fx', 'wi_fx2', 'wi_fx3', 'wi_dawn_fx', 'wi_doom_fx', 'wi_parody_fx', 'wi_opn_fx', 'wi_jjk_fx', 'wi_kr_fx', 'wi_scr_fx', 'h1_inf_fx', 'h1_cav_fx', 'h1_fly_fx', 'h1_mar_fx', 'h1_pike_fx', 'h1_arc_fx', 'h1_cle_fx', 'h1_mon_fx', 'h1_mag_fx', 'h1_sha_fx', 'signature', 'awaken', 'cadence', 'ultfx', 'ultfx_a', 'ultfx_b', 'ultfx_c', 'ultfx_d', 'ultfx_e', 'ultfx_f', 'ultfx_g', 'ultfx_h', 'ultfx_i', 'ultfx_j', 'ultfx_k', 'ultfx_l', 'ultfx_m', 'ultfx_n', 'ultfx_o', 'ultfx_p', 'ultfx_q', 'ultfx_r', 'ultfx_s', 'ultfx_t', 'ultfx_u', 'ultfx_w', 'ultfx_x', 'ultfx_y', 'ultfx_z', 'ultfx_aa', 'ultfx_ab', 'ultfx_ac', 'ultfx_ad', 'ultfx_ae', 'ultfx_ag', 'ultfx_ah', 'ultfx_ai', 'ultfx_aj', 'ultfx_ak', 'ultfx_al', 'ultfx_am', 'ultfx_end', 'stellar_atlas', 'stellar', 'stellar_inf', 'stellar_arc', 'stellar_mag', 'stellar_cav', 'stellar_fly', 'stellar_mar', 'stellar_pike', 'stellar_mon', 'stellar_cle', 'stellar_sha', 'direction', 'direction_inf', 'direction_mag', 'direction_mon', 'direction_cle', 'direction_mar', 'direction_sha', 'ultmotion', 'dawnmotion', 'palmwind', 'solstice', 'tales', 'seastars', 'gustsail', 'moonride', 'gatewatch', 'wingletter', 'sunsetbow', 'nightbloom', 'foldingscreen', 'dawnbell', 'inkshadow', 'bronze', 'roundtable', 'silkdance', 'searoad', 'starclock', 'bridle', 'apothecary', 'crescent', 'oathgarden', 'batwing', 'eastwind', 'cloudstaff', 'lamplight', 'clubfire', 'snowpass', 'sunstring', 'bridgecry', 'sluice', 'tidefleet', 'sillablade', 'starlens', 'printshop', 'firewheel', 'sunborder', 'shieldwall', 'islandwake', 'wingmill', 'templebell', 'applefall', 'dragonpath', 'vowflag', 'redtide', 'royalmeal', 'floodgate', 'shoreparty', 'starspike', 'voidblade', 'fortressbow', 'kitewing', 'bronzepeal', 'watchlight', 'cloudtrail', 'chainshot', 'stoneapron', 'laststand', 'fogbattery', 'spiritseal', 'stormwheel', 'glassrain', 'liftgate', 'smokekeel', 'knotlance', 'riverline', 'mountainfall', 'fourremedies', 'brokenpikes', 'stonegaze', 'tigerjar', 'waxwing', 'steppebow', 'redspur', 'tidepilot', 'soulbalance', 'whalefall', 'coilstrike', 'deepdeal', 'wishlamp', 'skycourse', 'wingranks', 'frostfan', 'hawser', 'petalpress', 'ironorbit', 'raincell', 'hornwall', 'shuttersight', 'stonepress', 'tideedge', 'nethercord', 'shelter', 'thinfoil', 'breakwater', 'inkmantle', 'foldcoat', 'rivetguard', 'guardknot', 'ashstaff', 'bluepinion', 'duneblade', 'signalflight', 'palmguard', 'basalt', 'tidalglass', 'pikeguard', 'fletching', 'quill', 'quillwind', 'sapwood', 'freewheel', 'nightfold', 'longglass', 'steelvow', 'shuttle', 'thunderstep', 'faultline', 'draftcoil', 'drawbridge', 'strawbell', 'sunforge', 'bottomdeal', 'breaker', 'heelwind', 'pollenclock', 'tapespool', 'reedpoint', 'pistonarm', 'inkfang', 'skyspar', 'joinery', 'stormstep', 'oathsteel', 'drumdrive', 'linkshift', 'ripsaw', 'keelplate', 'heelturn', 'icebrake', 'shale', 'bellmetal', 'reedstep', 'plumesaber', 'pumice', 'knead', 'cornerguard', 'brine', 'canopy', 'fulgur', 'rotor', 'slipwing', 'cleft', 'sugarcut', 'tidefin', 'bookseam', 'ironcomb', 'vise', 'rosepoint', 'icekiln', 'nightforge', 'petalsteel', 'slagaxe', 'bridgebow', 'windlass', 'saddlebell', 'spindle', 'kitepatrol', 'quarry', 'rivet', 'suture', 'kiln', 'bankturn', 'bellows', 'frostline', 'hoarfrost', 'ratchet', 'emberguard', 'mallet', 'downdraft', 'seedbow', 'paperfall', 'windspool', 'keelguard', 'pulsebox', 'redpress', 'oathmast', 'clockbomb', 'mirrorscale', 'heatgauntlet', 'rosecanopy', 'seedpod', 'reedkiln', 'moondeal', 'undertow', 'finishline', 'fieldblade', 'ampoule', 'snowfoil', 'silverink', 'griddle', 'riftflow', 'snapback', 'splitray', 'capillary', 'moonedge', 'tailplate', 'faultaxe', 'healfort', 'papercut', 'keystone', 'borepoint', 'cordbrace', 'markedvolley', 'snapfletch', 'throwforge', 'sweetwind', 'hemloom', 'twinbore', 'railheel', 'tuner', 'hornrun', 'turnshield', 'ovenstep', 'hatcord', 'icekeel', 'pinflight', 'shellgift', 'frostmantle', 'breakplate', 'rubberstep', 'reedquiver', 'viperpole', 'thornchime', 'nightclasp', 'prismbow', 'pressurefist', 'surfcleaver', 'mirrorgate', 'lotusfold', 'festivalfuse', 'inkbind', 'jetbrace', 'lanternroad', 'snowwrap', 'glasshorn', 'starfolio', 'gustpress', 'silverfoil', 'linkage', 'clockshaft', 'ultfx_af', 'pawstorm', 'fallingore', 'arcjaw', 'twinwake', 'opalguard', 'dewglass', 'jetwake', 'ashsteel', 'crownseal', 'shoalfork', 'starfault', 'scrollclaw', 'leafskip', 'partitionglass', 'rockloom', 'moonclasp', 'hingeblade', 'moonchime', 'icechime', 'prismloom', 'smokepot', 'voltaic', 'fieldstandard', 'fanglock', 'rainwhip', 'hailrose', 'starshackle', 'jadeglass', 'coilpin', 'crimpglove', 'reedhorn', 'treadshift', 'resinlace', 'sunbreaker', 'quillarm', 'floeedge', 'caldera', 'amberpin', 'nightsteel', 'cradlerock', 'quillseal', 'plumestone', 'rawhide', 'flint', 'voicecoil', 'echobrass', 'tideveil', 'tidegate', 'emberhook', 'dewshell', 'splitflight', 'rubyshale', 'novaore', 'scissorstep', 'bonewake', 'breakerwall', 'pulsekit', 'cinderpass', 'lilyguard', 'glassshutter', 'glasslily', 'foldcase', 'heatpipe', 'quench', 'whorlknife', 'ratchetstaff', 'foldrule', 'foldspark', 'emberwing', 'dewings', 'glacierfall', 'trefoil', 'wingheel', 'skaterun', 'prismrack', 'mirrorfist', 'glasskama', 'sherbet', 'timebow', 'sawtooth', 'trayturn', 'moonlash', 'cablewheel', 'emberkiln', 'wingloom', 'reedpool', 'meteorbrace', 'ridgecall', 'emberheel', 'onyxvault', 'palmshift', 'sunwheel', 'ironwing', 'stride', 'quickdraw', 'faultarm', 'ironroot', 'wickowl', 'stonehilt', 'redstitch', 'bogbell', 'wakewheel', 'starball', 'brasshour', 'nightford', 'starpress', 'fluxcradle', 'snapdial', 'skyknot', 'stormmaul', 'roseheel', 'thornvault', 'garnetrail', 'skyheel', 'sunfold', 'sparkcore', 'skyglass', 'stormbellows', 'hourpress', 'glasshart', 'snapscale', 'bandsnap', 'sunclasp', 'irissplit', 'kilnrush', 'tideguard', 'escapement', 'emberfall', 'toysplash', 'peachchime', 'ulttempo', 'direction_arc', 'direction_fly', 'direction_pike', 'direction_cav', 'hitfx', 'hitfx_inf', 'hitfx_cav', 'hitfx_fly', 'hitfx_mar', 'hitfx_pike', 'hitfx_arc', 'hitfx_cle', 'hitfx_mon', 'hitfx_mag', 'hitfx_sha', 'wi_ui', 'herodraw', 'wi_bond', 'second_data', 'second', 'norare', 'dexhall', 'navigation', 'journey', 'hall', 'live', 'momentum', 'duelpick', 'duelfun', 'jointult', 'nemraid', 'kname2', 'expart', 'expfight', 'expview', 'expedition', 'landmarks', 'polishtitle', 'polishtown', 'polishloot', 'polishbattle', 'polishworld', 'landlight', 'waterlight', 'skillhall', 'skillguide', 'passing', 'ultstage', 'bodysize', 'fieldreport', 'reel', 'reelgif', 'gatebrief', 'daylight', 'townlife', 'fieldlife', 'soundscape', 'atlas', 'wayfinder', 'arenascene', 'impact', 'battleaudio', 'bossmeter', 'laurels', 'sidestep', 'salute', 'nighthunt', 'dexslip', 'bow', 'lamps', 'outfit', 'relaykit', 'startdraw', 'crosswind', 'lastlight', 'triage', 'homeward', 'lanterns', 'airwaves', 'forgecall', 'returnstage', 'treasure', 'keepsake', 'bequest', 'roomprops', 'footing', 'gapcheon', 'daejeon', 'storypic', 'scene6', 'scene6b', 'seven', 'prolart', 'prologue', 'founder', 'firstrun', 'bondrecord', 'mon6', 'mon6dream', 'mon6a', 'mon6b', 'mon6c', 'mon6d', 'bossacting', 'finalstage', 'finalhud', 'stemart', 'stem', 'heroacting', 'stagevista', 'relight', 'asura', 'sunart', 'sunraid', 'firstbell', 'suncombat', 'sunnet', 'bellart', 'bellsky', 'sunfield', 'bellnotice', 'bellgift', 'sunroom', 'sk2', 'sk2_a', 'sk2_1a', 'sk2_1b', 'sk2_1c', 'sk2_1d', 'sk2_1e', 'sk2_2a', 'sk2_2b', 'sk2_2c', 'sk2_2d', 'sk2_2e', 'sk2_3a', 'sk2_3b', 'sk2_3c', 'sk2_3d', 'sk2_3e', 'sk2_4a', 'sk2_4b', 'sk2_4c', 'sk2_4d', 'sk2_4e', 'sk2_5a', 'sk2_5b', 'sk2_5c', 'sk2_5d', 'sk2_5e', 'sk2_6a', 'sk2_6b', 'sk2_6c', 'sk2_6d', 'sk2_6e'];
if (new Set(ORDER).size !== ORDER.length) throw new Error('두 번 넣은 파일 ' + ORDER.filter((f,i) => ORDER.indexOf(f) !== i).join(', '));
const list = ORDER.concat(WEB ? ['phone', 'online_fb', 'online'] : ['online']).concat(['squadview', 'watch', 'migrate']).filter(f => fs.existsSync(path.join(SRC, f + '.js')));
const up = require('./tools/upcss.js');      // 휴대폰을 눕혀도 세로 그대로: vh · vw · safe-area 를 바꿔 끼울 수 있는 꼴로 (src/upright.js)
// 단독판은 글꼴과 원화까지 한 파일, 웹판은 바뀐 묶음만 다시 받는다. 주석만 있는 행은 줄 번호를 유지하고 본문만 덜어 낸다.
// 여러 줄 문자열이나 저작권 표시가 있는 모듈과 블록 주석을 닫는 행은 그대로 둔다.
function inlineSource(t) {
  if (/`|\\[\r\n\u2028\u2029]|@license|copyright|SPDX-/i.test(t)) return t;
  if (WEB) t = t.replace(/[ \t]+$/gm, '');
  return t.replace(/^[ \t]*\/\/(?![!#@]|\s*[*])(?!.*\*\/).*$/gm, '');
}
const modules = list.map(f => {
  const t = fs.readFileSync(path.join(SRC, f + '.js'), 'utf8');
  if (f === 'notes') return t;
  if (up.stray(t)) console.log('주의: ' + f + '.js 에 숫자와 떨어진 vh · vw 가 있다 (upcss.js 가 못 바꾼다)');
  return inlineSource(up(t));
});
const css = up(require('./tools/luxcss.js')(fs.readFileSync(path.join(SRC, 'style.css'), 'utf8')));      // 4.1.0 고급: 색 글자를 var() 로 바꾸고 html.lux 색 표를 붙인다
// 4.4.0 블렌더 렌더: assets/bl/*.webp 를 CSS 변수(--bl-이름)로 끼운다. 그림은 파일에 한 번만 들어간다 (JS 는 DS.blUrl(이름) 으로 같은 것을 읽는다).
const BLD = path.join(__dirname, 'assets', 'bl');
const BLN = fs.existsSync(BLD) ? fs.readdirSync(BLD).filter(f => /\.webp$/.test(f)).sort() : [];
// 한 파일을 차례로 읽으면서 진행률을 알린다. 개별 파일·CSS 선언 안에서는 자르지 않는다.
const light = "document.getElementById('firstLight')";
const marker = n => '<script>' + light + '.advance(' + n + ')</script>';
function sections(parts, from, to, boundary) {
  const bytes = parts.map(t => Buffer.byteLength(t)), total = bytes.reduce((a,b) => a+b, 0);
  let read=0, last=from;
  return parts.map((part,i) => {
    read += bytes[i];
    const pct = from + Math.floor((to-from)*read/total);
    if (i===parts.length-1 || pct<=last) return part;
    last=pct;
    return part+boundary(pct);
  }).join('\n');
}
const styleBreak = n => '</style>'+marker(n)+'<style>';
const blNames = BLN.map(f => f.replace(/\.webp$/, ''));
// 레이드 원화가 바뀌어도 배경과 아이콘의 전송 경계와 캐시 주소를 유지한다.
const fieldArt = [], raidArt = [];
BLN.forEach((f,i) => {
  const group = blNames[i] === 'winterbell' ? raidArt : fieldArt;
  group.push('--bl-' + blNames[i].replace(/_/g, '-') + ':url(data:image/webp;base64,' +
    fs.readFileSync(path.join(BLD, f)).toString('base64') + ');');
});
const blCss = (fieldArt.length ? ':root{' + sections(fieldArt,8,22,n => '}'+styleBreak(n)+':root{') + '}' + styleBreak(22) : '') +
  (raidArt.length ? ':root{' + raidArt.join('\n') + '}' + styleBreak(23) : '');
// ic_<아이콘 이름>.webp 가 있으면 고급 차림에서 그 선 아이콘(svg.ic-이름) 대신 3D 렌더를 보여 준다 (JS 는 그대로 — 선 그림은 숨기고 바탕에 렌더를 깐다)
const blIcons = BLN.filter(f => /^ic_/.test(f) && !/^ic_star_off/.test(f)).map(f => f.replace(/\.webp$/, '').slice(3));
const blIcCss = blIcons.map(n => 'html.lux svg.ic.ic-' + n + ':not(.icsm){background:var(--bl-ic-' + n.replace(/_/g, '-') + ') center/contain no-repeat}html.lux svg.ic.ic-' + n + ':not(.icsm)>*{visibility:hidden}').join('') + (blIcons.length ? '\n' : '');
const blJs = '\nvar DS = globalThis.DS = globalThis.DS || {}; DS.BLN = ' + JSON.stringify(blNames) + ';\n';
let html = fs.readFileSync(path.join(__dirname, 'tmpl', WEB ? 'web.html' : 'art.html'), 'utf8');
if (!WEB) html = html.replace('@FAVICON@', fs.readFileSync(path.join(__dirname, 'web_assets', 'icon-16.png')).toString('base64'));
html = html.replace('@FIRST@', () => '<style>\n' + fs.readFileSync(path.join(__dirname, 'tmpl', 'upright.css'), 'utf8') + '</style>\n<script>\n' + fs.readFileSync(path.join(__dirname, 'tmpl', 'upright0.js'), 'utf8') + '</script>\n' + up(fs.readFileSync(path.join(__dirname, 'tmpl', 'first.html'), 'utf8')) + '\n<script>\n' + fs.readFileSync(path.join(SRC, 'upright.js'), 'utf8') + '</script>');      // 첫 그림은 처음 16KB 안에 와야 한다 (t_firstlight): 앞에는 돌려 두는 짧은 줄만, 나머지는 첫 그림 뒤에
// 웹 판은 글꼴을 읽는 동안 온라인 파일도 미리 받는다. 실행 순서는 그대로 둔다.
if (WEB) html = html.replace('@PRELOAD@', Array.from(html.matchAll(/<script src="([^"]+)"><\/script>/g), m => '<link rel="preload" as="script" href="' + m[1] + '">').join('\n'));
html = html.replace(/@F:([A-Za-z0-9-]+)@/g, (m, n) => fs.readFileSync(path.join(__dirname, 'fonts', n + '.woff2')).toString('base64'));
let face=1;
html = html.replace(/\n@font-face\{/g, () => (face<6 ? styleBreak(++face) : '') + '\n@font-face{');
if (WEB) {
  let connected=30;
  html = html.replace(/<script src="[^"]+"><\/script>/g, tag => tag+marker(connected+=2));
}
html = html.split('@CSS@').join(blCss + css + blIcCss);
const OUT = path.join(__dirname, '..', 'dist');
fs.mkdirSync(OUT, { recursive: true });
if (WEB) {
  const W = path.join(OUT, 'web'); fs.mkdirSync(W, { recursive: true });
  html = require('./tools/webpacks.js')(W, html, list, modules, blJs);
  fs.writeFileSync(path.join(W, 'index.html'), html);
  const A = path.join(__dirname, 'web_assets');
  if (fs.existsSync(A)) fs.readdirSync(A).forEach(f => fs.copyFileSync(path.join(A, f), path.join(W, f)));
  console.log('web', html.length, 'chars,', list.length, 'files');
} else {
  // 처음부터 차례로 실행하되 마지막 파일까지 도착한 뒤에만 첫 화면을 연다.
  let groups = 0;
  const js = sections(modules, 30, 97,
    n => '\n;if (++' + light + '.parts===' + (++groups) + ') ' + light + '.advance(' + n + ');</script><script>') +
    '\n;if (' + light + '.parts===' + groups + ') {' + light + '.advance(97);' + light + '.loaded=true;}\n';
  html = html.split('@JS@').join(blJs + js);
  fs.writeFileSync(path.join(OUT, 'index.html'), html);
  fs.writeFileSync(path.join(OUT, 'test.html'), html);
  console.log('artifact', html.length, 'chars,', list.length, 'files');
}
