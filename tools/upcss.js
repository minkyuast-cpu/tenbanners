// 세로 그대로(src/upright.js)를 위해 빌드 때 단위를 바꾼다. 휴대폰을 눕혔을 때 게임을 돌려 놓으면 vh · vw · safe-area 는 누운 화면의 값이라 틀리기 때문이다.
//   7vh → calc(var(--vh,1vh)*7) · 100dvh → calc(var(--vh,var(--dvh))*100) · env(safe-area-inset-top,0px) → var(--up-t,env(safe-area-inset-top,0px)) · touch-action:pan-y → var(--pan-y,pan-y)
//   --vh 들은 돌린 동안에만 값이 있다. 세로와 컴퓨터에서는 둘째 칸(원래 단위)이 그대로 쓰인다.
//   vmin · vmax 는 맞바꿔도 같으니 두고, @media 의 조건은 upright.js 가 돌린 동안에만 바꾼다.
//   소스에는 지금처럼 vh · vw · env() 를 그냥 쓰면 된다. 자바스크립트 속 스타일 글도 같다. 다만 style.height = n + 'vh' 처럼 숫자와 단위를 따로 붙이면 못 찾는다 (빌드가 알려 준다).
'use strict';
var UNIT = /(^|[\s:(,*\/])([-+]?(?:\d+\.?\d*|\.\d+))(d|s|l)?v([hw])(?=[\s;,)}!*\/'"]|$)/gm;
module.exports = function (t) {
  return t.replace(UNIT, function (m, pre, n, kind, ax) { return pre + 'calc(var(--v' + ax + ',' + (kind === 'd' ? 'var(--dv' + ax + ')' : '1' + (kind || '') + 'v' + ax) + ')*' + n + ')'; })
    .replace(/env\(safe-area-inset-(top|right|bottom|left)\s*(?:,[^)]*)?\)/g, function (m, k) { return 'var(--up-' + k[0] + ',' + m + ')'; })
    .replace(/(touch-action:\s*)(pan-[xy])(?=\s*[;}])/g, '$1var(--$2,$2)');
};
module.exports.stray = function (t) { return (t.match(/['"](?:d|s|l)?v[hw]['"]/g) || []).length; };
