// 같은 자리(함수 안이면 그 함수, 아니면 파일의 바깥 함수)에서 이름을 두 번 선언해 앞의 것을 덮은 곳을 찾는다.
//   오류가 나지 않고 그림만 사라지거나 바뀌어 다른 검사가 잡지 못한다 (8.9.57: 카이도의 용 머리 · 기영이의 바나나 · 샹크스의 번개).
//   찾는 것: ① function 이름이 겹침 ② function 이름을 나중에 var 로 선언하거나 값을 넣어 덮음
//   node tools/dupname.js [폴더=src] [파일 이름 앞부분]      타입스크립트가 없는 곳에서는 건너뛴다 (PASS 가 아니라 SKIP 이라고 적는다)
'use strict';
const ROOT = new Set(); let ts; try { ts = require('typescript'); } catch (e) { console.log('SKIP 타입스크립트가 없다'); process.exit(0); }
const fs = require('fs'), path = require('path'), dir = process.argv[2] || 'src', pre = process.argv[3] || ''; let bad = 0, n = 0;
for (const f of fs.readdirSync(dir).filter(x => /\.js$/.test(x) && x.startsWith(pre))) {
  const text = fs.readFileSync(path.join(dir, f), 'utf8'); if (text.length > 6e6 || /^[^\n]{2000000}/.test(text)) continue; n++;
  const sf = ts.createSourceFile(f, text, ts.ScriptTarget.ES2020, true), K = ts.SyntaxKind, at = x => sf.getLineAndCharacterOfPosition(x.getStart(sf)).line + 1;
  const isFn = x => ts.isFunctionLike(x) || x.kind === K.SourceFile;
  (function scope(node) {
    const F = new Map(), W = [], P = new Set(); if (node.parameters) node.parameters.forEach(p => { if (ts.isIdentifier(p.name)) P.add(p.name.text); });
    (function walk(x, inner) {
      ts.forEachChild(x, c => {
        if (c.kind === K.FunctionDeclaration && c.name) { const k = c.name.text; if (!inner) { if (F.has(k)) { bad++; console.log(f + ':' + at(c) + ' 함수 ' + k + ' 를 다시 선언 (앞의 것 ' + F.get(k) + '줄)'); } else F.set(k, at(c)); } }
        else if (c.kind === K.VariableDeclaration && ts.isIdentifier(c.name) && c.initializer) W.push([c.name.text, at(c), 'var']);
        else if (c.kind === K.BinaryExpression && c.operatorToken.kind === K.EqualsToken && ts.isIdentifier(c.left)) W.push([c.left.text, at(c), '값']);
        if (isFn(c)) scope(c); else walk(c, inner || c.kind === K.Block && !isFn(x));
      });
    })(node, false);
    // 이 자리의 함수를 이 자리나 안쪽에서 덮는가 (안쪽은 제 이름이 따로 있으면 아니다)
    if (F.size) (function inner(x, shadow) { ts.forEachChild(x, c => {
      let sh = shadow; if (isFn(c)) { sh = new Set(shadow); (c.parameters || []).forEach(p => { if (ts.isIdentifier(p.name)) sh.add(p.name.text); }); (function own(y) { ts.forEachChild(y, d => { if (d.kind === K.VariableDeclaration && ts.isIdentifier(d.name)) sh.add(d.name.text); if (d.kind === K.FunctionDeclaration && d.name) sh.add(d.name.text); if (!isFn(d)) own(d); }); })(c); }
      const hit = c.kind === K.BinaryExpression && c.operatorToken.kind === K.EqualsToken && ts.isIdentifier(c.left) ? c.left.text : c.kind === K.VariableDeclaration && ts.isIdentifier(c.name) && c.initializer && shadow === ROOT ? c.name.text : null;
      if (hit && F.has(hit) && !shadow.has(hit)) { bad++; console.log(f + ':' + at(c) + ' 함수 ' + hit + ' (' + F.get(hit) + '줄) 를 덮어씀'); }
      inner(c, sh); }); })(node, ROOT);
  })(sf);
}

console.log((bad ? 'FAIL' : 'PASS') + ' 이름 겹침 ' + bad + ' · 파일 ' + n); process.exitCode = bad ? 1 : 0;
