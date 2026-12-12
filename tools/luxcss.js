// 4.1.0 고급: 빌드 때 style.css 의 색 글자를 var(--qN, 원래 색) 으로 바꾸고, html.lux 에 새 색 표(검정 · 아이보리 · 샴페인 금)를 붙인다.
//   · 원래 색은 var() 의 둘째 칸에 그대로 남는다 → html.lux 이 없으면 예전 화면과 한 점도 다르지 않다 (선택자 · 순서 · 무게는 그대로).
//   · 색은 쓰이는 자리(글자 · 테 · 그림자 · 바탕)에 따라 따로 옮긴다: 나무 바탕 → 검정, 황동 테 → 가는 샴페인 금, 양피지 → 아이보리, 붉은 옻 → 깊은 붉은빛.
//   · url(...) · 문자열 · 주석 안은 건드리지 않는다. 손으로 쓴 html.lux 규칙(파일 끝의 블록)이 이 표보다 앞선다.
//   module.exports = function (css) → 바뀐 css
'use strict';
function hsl(r, g, b) {
  r /= 255; g /= 255; b /= 255; var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn, h = 0, s = 0;
  if (d) { s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [h, s, l];
}
function rgb(h, s, l) {
  h = ((h % 360) + 360) % 360 / 360; s = Math.max(0, Math.min(1, s)); l = Math.max(0, Math.min(1, l));
  function f(p, q, t) { if (t < 0) t += 1; if (t > 1) t -= 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }
  var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  return [Math.round(f(p, q, h + 1 / 3) * 255), Math.round(f(p, q, h) * 255), Math.round(f(p, q, h - 1 / 3) * 255)];
}
// ctx: 't' 글자 · 'l' 테 · 's' 그림자 · 'b' 바탕(그 밖)
//   검정: 푸른 기도 누런 기도 거의 없는 검정 (밝기 단은 그대로 둔다 — 판의 높낮이가 남게)
//   아이보리: 누런 양피지 대신 맑은 아이보리 · 샴페인 금: 번쩍이는 금 대신 채도를 낮춘 금 · 붉은 옻 → 깊은 붉은빛
function N(l, t) { return rgb(240, t == null ? 0.05 : t, l); }
function pop(r, g, b, ctx) {
  var a = hsl(r, g, b), h = a[0], s = a[1], l = a[2];
  if (l > 0.985 || l < 0.012) return [r, g, b];
  if (s < 0.08) return [r, g, b];      // 잿빛은 그대로
  if (h >= 12 && h <= 64) {      // 따뜻한 쪽: 나무 · 황동 · 금 · 양피지
    var ch = Math.max(r, g, b) - Math.min(r, g, b);      // 빛깔의 세기 (밝은 색은 HSL 채도가 부풀어서 이것으로 금과 양피지를 가른다)
    if (l < 0.34 && (s < 0.8 || (ctx === 't' && l < 0.2))) {      // 나무 · 어두운 황동 (4.2.0: 아주 짙고 채도 높은 글자색(#2a1a04 들)도 여기로. 금 단추 위의 검정 글자가 잿빛이 되어 안 읽히던 것)
      if (ctx === 's') return N(Math.max(0.02, l * 0.4));
      if (ctx === 'l') return l < 0.16 ? N(Math.max(0.03, l * 0.8)) : rgb(42, 0.16, l * 0.92);      // 어두운 테 → 검정 실선 / 조금 밝은 테 → 바랜 금
      if (ctx === 't') return l < 0.2 ? N(Math.max(0.05, l * 0.6)) : rgb(40, 0.08, 0.64);      // 밝은 단추 위의 검정 글자 / 어두운 판 위의 흐린 글자
      return N(Math.max(0.03, l * 0.8 + 0.008));      // 바탕 → 검정
    }
    if (l < 0.58 && ch < 110) {      // 가운데 밝기의 갈색 · 바랜 황동
      if (ctx === 's') return N(0.05);
      if (ctx === 'l') return rgb(42, 0.26, Math.min(0.5, Math.max(0.3, l * 0.96)));      // 테 → 가는 샴페인 금
      if (ctx === 't') return rgb(40, 0.1, Math.max(l + 0.2, 0.66));
      return rgb(240, 0.04, Math.min(0.32, 0.07 + l * 0.5));      // 바탕 → 짙은 잿빛
    }
    if (h < 26 && ch >= 110) return rgb(h, s * 0.8, l);      // 불빛 · 주황은 빛깔을 지키고 조금만 가라앉힌다
    if (l < 0.58) return rgb(43, 0.4, Math.min(0.64, l + 0.07));      // 짙은 금 → 샴페인 금
    if (ch >= 70) return rgb(44, 0.5, Math.min(0.86, l + (ctx === 't' ? 0.07 : 0.04)));      // 밝은 금 → 밝은 샴페인
    if (l >= 0.84) return rgb(40, 0.36, Math.min(0.955, l + 0.02));      // 양피지 흰빛 → 아이보리
    return rgb(40, 0.15, Math.min(0.9, l + (ctx === 't' ? 0.05 : 0.01)));      // 바랜 양피지 → 잿빛 아이보리
  }
  if (h < 12 || h >= 338) {      // 붉은 쪽
    if (s < 0.2) return [r, g, b];
    if (l < 0.2) return rgb(350, Math.min(0.62, s), l);
    if (ctx === 't' && l > 0.5) return [r, g, b];      // 위험 · 손해를 알리는 밝은 붉은 글자는 그대로 (또렷해야 한다)
    if (l > 0.72) return rgb(6, s * 0.7, l);      // 옅은 분홍 바탕 → 살구빛 분홍
    if (l > 0.55) return rgb(h, s * 0.9, l);      // 밝은 붉은 표시(위인 표 · 경고 바탕)는 빛깔을 지키고 조금만 가라앉힌다
    return rgb(351, Math.min(0.8, s * 0.96), ctx === 't' ? l : l * 0.96);      // 붉은 옻 → 깊은 붉은빛
  }
  if (h >= 200 && h <= 290 && l < 0.26) return ctx === 't' ? [r, g, b] : rgb(h, l < 0.14 ? Math.min(s, 0.07) : s * 0.45, ctx === 's' ? l * 0.6 : l * 0.9);      // 어두운 남청 → 검정
  if (ctx === 't') return [r, g, b];      // 이득(초록) · 마나(파랑) · 등급(보라) 글자는 뜻이 있는 색이라 그대로
  return rgb(h, s * 0.86, l);      // 풀 · 물 · 보라 바탕: 조금 가라앉힌다
}
function ctxOf(prop) {
  prop = prop.trim().toLowerCase();
  if (/^(color|fill|stroke|-webkit-text-fill-color|-webkit-text-stroke(-color)?|caret-color|text-decoration(-color)?)$/.test(prop)) return 't';
  if (/^(border|outline|column-rule)/.test(prop)) return 'l';
  if (/shadow$|^filter$|^backdrop-filter$/.test(prop)) return 's';
  if (/^--/.test(prop)) return /(txt|text|bone|mute|dim|paper|on-|leaf|azure|blood)/.test(prop) ? 't'      /* 이득 · 마나 · 위험을 알리는 이름표 색은 글자처럼 다룬다 (또렷하게 둔다) */ : /(^--bd|line|edge|frame)/.test(prop) ? 'l' : 'b';
  return 'b';
}
var NAMES = {}, LIST = [], seq = 0;
function nameOf(key, val) { var n = NAMES[key]; if (!n) { n = NAMES[key] = '--q' + (seq++).toString(36); LIST.push(n + ':' + val); } return n; }
function hex2(v) { return (v < 16 ? '0' : '') + v.toString(16); }
function value(val, ctx) {
  // url(...) · 문자열은 가려 두고 바꾼다
  var keep = [], masked = val.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, function (m) { keep.push(m); return '\u0001' + (keep.length - 1) + '\u0002'; });
  if (!/#[0-9a-fA-F]{3}|rgba?\(/.test(masked)) return val;
  masked = masked.replace(/rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?=[,)])/g, function (m, r, g, b) {
    r = +r; g = +g; b = +b; var p = pop(r, g, b, ctx); if (p[0] === r && p[1] === g && p[2] === b) return m;
    var fn = m.slice(0, m.indexOf('(') + 1);
    return fn + 'var(' + nameOf('r' + ctx + r + ',' + g + ',' + b, p.join(',')) + ',' + r + ',' + g + ',' + b + ')';
  });
  masked = masked.replace(/#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-fA-F])/g, function (m, x) {
    var al = ''; if (x.length === 3) x = x[0] + x[0] + x[1] + x[1] + x[2] + x[2]; if (x.length === 8) { al = x.slice(6); x = x.slice(0, 6); }
    var r = parseInt(x.slice(0, 2), 16), g = parseInt(x.slice(2, 4), 16), b = parseInt(x.slice(4, 6), 16), p = pop(r, g, b, ctx);
    if (p[0] === r && p[1] === g && p[2] === b) return m;
    return 'var(' + nameOf('h' + ctx + x.toLowerCase() + al, '#' + hex2(p[0]) + hex2(p[1]) + hex2(p[2]) + al) + ',' + m + ')';
  });
  return masked.replace(/\u0001(\d+)\u0002/g, function (m, i) { return keep[+i]; });
}
module.exports = function (css) {
  NAMES = {}; LIST = []; seq = 0;
  var cut = css.indexOf('/*LUX-RAW*/'), tail = '';      // 이 표시 뒤(손으로 쓴 블록)는 옮기지 않는다
  if (cut >= 0) { tail = css.slice(cut); css = css.slice(0, cut); }
  var out = '', buf = '', i = 0, n = css.length, par = 0, ch, q;
  function flushDecl(end) {
    var k = buf.indexOf(':');
    if (k > 0 && !/^\s*@/.test(buf)) { var prop = buf.slice(0, k), val = buf.slice(k + 1); out += prop + ':' + value(val, ctxOf(prop)) + end; }
    else out += buf + end;
    buf = '';
  }
  while (i < n) {
    ch = css[i];
    if (ch === '/' && css[i + 1] === '*') { var e = css.indexOf('*/', i + 2); e = e < 0 ? n : e + 2; buf += css.slice(i, e); i = e; continue; }
    if (ch === '"' || ch === "'") { q = ch; var j = i + 1; while (j < n && css[j] !== q) { if (css[j] === '\\') j++; j++; } buf += css.slice(i, j + 1); i = j + 1; continue; }
    if (ch === '(') { par++; buf += ch; i++; continue; }
    if (ch === ')') { if (par > 0) par--; buf += ch; i++; continue; }
    if (par === 0 && ch === '{') { out += buf + ch; buf = ''; i++; continue; }      // 선택자 · @규칙 머리
    if (par === 0 && (ch === ';' || ch === '}')) { flushDecl(ch); i++; continue; }
    buf += ch; i++;
  }
  out += buf;
  return out + '\n/* 4.1.0 고급 색 표 (tools/luxcss.js 가 만든다) */\nhtml.lux{' + LIST.join(';') + '}\n' + tail;
};
module.exports.pop = pop;
