// 웹판만 나눈다. 파일 수나 크기가 바뀌어도 뒤의 묶음까지 달라지지 않게 경계는 모듈 이름으로 정한다.
// 실행 순서는 build.js 의 ORDER 한 곳에서만 관리한다. 주소에 쓴 요약값은 브라우저가 원문과 다시 대조한다.
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const starts = new Set(('notes meta world save engine sprites tiles view play skfx game ui minimap final pitdeal stage trio asc film wi_data h1_data wi wi_art h1_inf_art wi_fx h1_inf_fx signature ultfx ultfx_m ultfx_z stellar_atlas direction ultmotion tales wingletter roundtable starlens voidblade mountainfall wishlamp wi_ui hall jointult landmarks skillhall daylight nighthunt roomprops scene6 prologue mon6 bossacting asura sk2 skyfight phone').split(' '));
// 위인 필살기 그림(sk2_1a ~ sk2_6e)은 파일마다 따로 나눈다. 한 묶음이 6.5MB 를 넘으면 브라우저가 기억하지 못해 첫 접속에 두 번 받는다 (t_webpacks 가 잡는다).
for (const k of '123456') for (const c of 'abcde') starts.add('sk2_' + k + c);

module.exports = function webPacks(web, html, names, modules, prefix) {
  const dir = path.join(web, 'packs'), keep = new Set();
  fs.mkdirSync(dir, {recursive:true});
  function asset(label, ext, body) {
    const hash = crypto.createHash('sha256').update(body).digest();
    const file = label + '.' + hash.toString('hex').slice(0,20) + '.' + ext;
    fs.writeFileSync(path.join(dir, file), body);
    keep.add(file);
    return '"packs/' + file + '" integrity="sha256-' + hash.toString('base64') + '"';
  }

  // 첫 그림과 세로 틀은 문서 안에 남긴다. 진행 표시는 실제 글꼴·그림·게임을 읽은 뒤에만 나간다.
  let style = 0;
  const cut = html.indexOf('<!--tb-start-->');
  html = html.slice(0, cut) + html.slice(cut).replace(/<style>([\s\S]*?)<\/style>/g, (tag, body) => {
    return '<link rel="stylesheet" href=' + asset('style'+(++style),'css',body) +
      ' onerror="document.getElementById(\'firstLight\').missing=true">';
  });

  const packs = [];
  names.forEach((name, i) => {
    if (!i || starts.has(name)) packs.push({name, parts: i ? [] : [prefix]});
    packs[packs.length-1].parts.push(modules[i]);
  });
  const light = "document.getElementById('firstLight')";
  const sizes = packs.map(p => Buffer.byteLength(p.parts.join('\n')));
  const bytes = sizes.reduce((s,n) => s+n,0);
  let read = 0;
  const js = packs.map((p,i) => {
    read += sizes[i];
    const body = p.parts.join('\n') + '\n;' + light + '.parts++;\n';
    return '<script src=' + asset(p.name,'js',body) + '></script>\n<script>' +
      'if (' + light + '.parts===' + (i+1) + ') ' + light + '.advance(' + (38+Math.floor(59*read/bytes)) + ');</script>';
  }).join('\n');
  const finish = '<script>(function(el){if (el.parts===' + packs.length + ' && !el.missing) el.loaded=true;' +
    'else { el.step(96,"파일을 다 받지 못했어요."); el.querySelector(".fl-help").hidden=false; }})(' + light + ');</script>';
  const version = modules[names.indexOf('notes')].match(/DS\.VERSION = '(\d+\.\d+\.\d+)'/)[1];
  html = html.replace('<script>@JS@</script>', () => js + '\n' + finish)
    .replace('</body></html>', '<!--tb-release:' + version + ':' + keep.size + '-->\n</body></html>');
  if (html.includes('@JS@') || !html.includes('<!--tb-release:') || !html.includes('<!--tb-start-->') ||
      html.split(' integrity="sha256-').length !== keep.size+1) throw Error('웹판 파일 목록 확인 필요');
  // 앞선 빌드가 만든 파일만 치운다.
  for (const f of fs.readdirSync(dir)) {
    if (/^[a-z0-9_]+\.[a-f0-9]{20}\.(js|css)$/.test(f) && !keep.has(f)) fs.unlinkSync(path.join(dir,f));
  }
  return html;
};
