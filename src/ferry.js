// 5.28.0에서 실제로 건넌 길만 남긴다. 옛 편지를 검증하는 데 필요한 지형과 이동 규칙이다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var maps = {
  first: { max:6, rocks:[12,16,18], lamps:[[10,14]] },
  l2: { max:10, rocks:[17,11,8], lamps:[[15,14],[1,4]] },
  r2: { max:10, rocks:[16,12,9], lamps:[[20,8],[0,2]] },
  l3: { max:14, rocks:[17,11,13,2], lamps:[[20,14],[5,4],[1,12]] },
  r3: { max:14, rocks:[7,11,18,9], lamps:[[21,14],[0,13],[1,24]] }
};
var moves = {U:-5,L:-1,R:1,D:5,S:0};
function step(pos, key, m) {
  if (!Object.prototype.hasOwnProperty.call(moves,key)) return -1;
  var n = pos + moves[key];
  return n < 0 || n > 24 || Math.abs(pos % 5 - n % 5) > 1 || m.rocks.indexOf(n) >= 0 ? -1 : n;
}
function path(m, str) {
  if (typeof str !== 'string' || str.length > m.max || /[^ULRDS]/.test(str)) return null;
  var p = [22];
  for (var i=0; i<str.length; i++) {
    var n = step(p[i], str.charAt(i), m);
    if (n < 0) return null;
    p.push(n);
  }
  return p;
}
// 어제의 길을 짧게 적어도 배가 사라지지 않는다. 마지막 칸에서 남은 박자를 기다린다.
function at(p,t) { return p[Math.min(t,p.length-1)]; }
function run(m, a, b) {
  var old = path(m,a), now = path(m,b);
  if (!old || !now) return null;
  var lit = [], count = 0, route = '', win = 0;
  for (var t=1; t<now.length; t++) {
    var x = at(old,t), y = now[t];
    m.lamps.forEach(function (pair,i) {
      if (!lit[i] && ((pair[0] === x && pair[1] === y) || (pair[1] === x && pair[0] === y))) {
        lit[i] = t; count++;
        if (!i) route = x === pair[0] ? 'l' : 'r';
      }
    });
    if (count === m.lamps.length && !win) win = t;
  }
  return {win:win, route:route};
}
function key(route,n) { return n === 1 ? 'first' : route + n; }
// 최고 기록은 두 줄의 노 젓기만 남긴다. 저장에서 읽을 때 실제로 불이 켜지는 길인지 다시 본다.
function clean(v) {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
  var f = {};
  ['l','r'].forEach(function (k) {
    for (var n=1; n<=3; n++) {
      var line = v[k+n], m = maps[key(k,n)];
      if (typeof line !== 'string' || line.length > m.max*2+1) break;
      var p = line.split('.');
      if (p.length !== 2) break;
      var z = run(m,p[0],p[1]);
      if (!z || !z.win || z.win !== p[1].length || (n===1 && z.route !== k)) break;
      f[k+n] = line;
    }
  });
  if (!f.l1 && !f.r1) return null;
  f.route = v.route === 'r' && f.r1 || !f.l1 ? 'r' : 'l';
  if (f.l3 || f.r3) f.end = v.end === 'r' && f.r3 || !f.l3 ? 'r' : 'l';
  return f;
}
DS.ferryFix = function (s) {
  var f = clean(s.ferry);
  if (f) s.ferry = f; else delete s.ferry;
};
// 한 통이라도 부친 사람의 기록은 이야기 책갈피에서 읽을 수 있다.
DS.ferryRecord = function (s) {
  var f=clean(s.ferry), parts=[];
  if (!f) return '';
  ['l','r'].forEach(function(k) {
    var best=[];
    for (var i=1;i<=3 && f[k+i];i++) best.push(f[k+i].split('.')[1].length+'수');
    if (best.length) parts.push((k==='l'?'불빛 ':'휘파람 ')+best.join(' · '));
  });
  return parts.length ? '어제의 배 기록 · '+parts.join(' / ') : '';
};
})();
