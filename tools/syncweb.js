// TARGET=web node build.js 다음, 별도로 연 깨끗한 main 작업 폴더에 웹판을 옮긴다. 커밋과 게시는 하지 않는다.
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const dist = path.resolve(__dirname,'../../dist/web');
if (!process.argv[2]) throw Error('node tools/syncweb.js <main 작업 폴더>');
const target = fs.realpathSync(process.argv[2]);
function git(...args) {
  return require('child_process').execFileSync('git',args,{cwd:target,encoding:'utf8'}).trim();
}
if (target !== git('rev-parse','--show-toplevel') || git('status','--porcelain') ||
    !fs.existsSync(path.join(target,'.nojekyll')) || !fs.existsSync(path.join(target,'index.html'))) {
  throw Error('깨끗한 웹판 작업 폴더인지 확인해 주세요.');
}
const html = fs.readFileSync(path.join(dist,'index.html'),'utf8');
const all = Array.from(html.matchAll(/"(packs\/[a-z0-9_]+\.[a-f0-9]{20}\.(?:css|js))" integrity="sha256-([^"]+)"/g));
const release = html.match(/<!--tb-release:([\d.]+):(\d+)-->/);
if (!release || all.length !== Number(release[2]) || !all.length) throw Error('웹판을 다시 빌드해 주세요.');
const keep = new Set();
for (const [,name,sum] of all) {
  const raw = fs.readFileSync(path.join(dist,name));
  if (crypto.createHash('sha256').update(raw).digest('base64') !== sum) throw Error(name);
  keep.add(name);
}
const dir = path.join(target,'packs');
if (fs.existsSync(dir) && fs.lstatSync(dir).isSymbolicLink()) throw Error(dir);
fs.mkdirSync(dir,{recursive:true});
for (const name of [...keep,...fs.readdirSync(path.resolve(__dirname,'../web_assets')),'index.html']) {
  const dest = path.join(target,name);
  if (fs.existsSync(dest) && fs.lstatSync(dest).isSymbolicLink()) throw Error(dest);
  fs.copyFileSync(path.join(dist,name),dest);
}
// 기존 웹 빌드가 낸 것으로 확인한 추적 파일만 걷는다. 게시처의 별도 파일은 건드리지 않는다.
for (const name of git('ls-files','--','packs').split('\n')) {
  if (/^packs\/[a-z0-9_]+\.[a-f0-9]{20}\.(css|js)$/.test(name) && !keep.has(name)) fs.unlinkSync(path.join(target,name));
}
console.log('웹판',release[1],'묶음',keep.size);
