// 친구의 부대 보기 (6.7.0 · 주인의 말: 「구경하기 누르면 현재 부대 구성을 구경할 수 있게」)
//   · 이름: DS.playerName(저장) = 처음에 적은 이름 (서막의 이름 칸 save.founder, 그 전의 저장은 연맹 이름 칸 save.ally). 현황 · 소문 · 구경이 모두 이것을 쓴다. 맹주 영웅의 이름이 아니다.
//   · 부대 글: 사람마다 「병과,레벨,누구,표시,무기,방어구」를 ; 로 이은 한 줄. 맹주가 맨 앞이다. 표시 = 1 맹주 · 2 출전 · 4 각성 · 8 위인 · 16 여자.
//   · 실리는 곳 둘: 공개 기록의 x.sq (접속하지 않은 사람도 마지막 부대가 보인다 · online.js xOf) · 구경 장면의 여섯째 칸 (지금 부대 · watch.js build).
//     구경 허락을 끈 사람은 싣지 않는다. 받은 글은 믿지 않는다: 아는 병과, 아는 위인, 거른 이름, 아는 장비만 그린다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var B = { lord: 1, out: 2, aw: 4, wi: 8, f: 16 }, MAX = 10;
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
DS.playerName = function (s) {
  if (!s) return ''; var n = '';
  try { n = DS.founderOf ? DS.founderOf(s) : ''; } catch (x) { n = ''; }
  if (!n && typeof s.ally === 'string') n = s.ally.trim();
  return Array.from(n || String(s.name || '').trim()).slice(0, 8).join('');
};
function gearTxt(id) { var g = id && DS.gear ? DS.gear(id) : null; if (!g) return ''; var m = /^([A-Za-z0-9_]+\.[A-Za-z0-9]+)/.exec(String(id)); return m ? m[1] + (g.enh ? '+' + g.enh : '') : ''; }
// full 0: 출전한 사람만 장비까지 · 1: 모두 장비까지
DS.squadPack = function (s, full) {
  if (!s || !s.chars) return '';
  var L = (DS.charList ? DS.charList(s) : []).filter(function (c) { return c && !c.vac; }), party = s.party || [];
  L.sort(function (a, b) { return (b.id === s.hero ? 1 : 0) - (a.id === s.hero ? 1 : 0) || (party.indexOf(b.id) >= 0 ? 1 : 0) - (party.indexOf(a.id) >= 0 ? 1 : 0); });
  return L.map(function (c) {
    var lord = c.id === s.hero, p = lord ? c.ps : DS.bearer ? DS.bearer(s, c) : null; if (!lord && !p) return '';
    var out = lord || party.indexOf(c.id) >= 0, wi = p && own(DS.WI, p.wi) ? p.wi : '', sx = p && (p.x === 'f' || p.sx === 'f');
    var nm = wi || String(lord ? DS.charName(c, s) : p.n || '').replace(/[,;|]/g, '').slice(0, 10), g = out || full;
    return [c.cls, c.L | 0, nm, (lord ? B.lord : 0) | (out ? B.out : 0) | (p && p.wa ? B.aw : 0) | (wi ? B.wi : 0) | (sx ? B.f : 0), g ? gearTxt(c.w) : '', g ? gearTxt(c.a) : ''].join(',').replace(/,+$/, '');
  }).filter(Boolean).slice(0, MAX).concat(['@,' + Math.max(1, (s.eg && s.eg.gen) | 0) + ',' + Math.max(0, Math.round((s.lg && +s.lg.pts) || 0))]).join(';');      // 7.0.0: 맨 끝에 가문의 명성 (몇 대째 · 위업 점수). 옛 판은 모르는 칸이라 건너뛴다
};
// 부대 글에 실린 가문의 명성 → { g: 몇 대째, n: 등급 이름, r: 등급 번호 }
DS.squadHouse = function (t) { var m = typeof t === 'string' && t.length <= 900 && /(?:^|;)@,(\d{1,3}),(\d{1,7})$/.exec(t); if (!m || !DS.lgRank || !DS.LG) return null; var p = +m[2]; return { g: Math.max(1, +m[1]), n: DS.LG.ranks[DS.lgRank(p)].n + (DS.lgStars(p) ? ' ' + DS.lgStars(p) + '별' : ''), r: DS.lgRank(p) }; };
function cleanName(v) { v = String(v || '').trim(); return v.length <= 10 && /^[가-힣A-Za-z0-9 .]+$/.test(v) && !(DS.NAME_BAN || []).some(function (w) { return v.toLowerCase().replace(/ /g, '').indexOf(String(w).toLowerCase()) >= 0; }) ? v : ''; }
function gearOK(t) { if (!t || !/^[A-Za-z0-9_]+\.[A-Za-z0-9]+(\+\d{1,2})?$/.test(t)) return null; var g = null; try { g = DS.gear(t); } catch (x) { g = null; } return g && g.name ? g : null; }
DS.squadRead = function (t) {
  if (typeof t !== 'string' || !t || t.length > 900) return null;
  var out = [], seen = {}, lord = 0;
  t.split(';').filter(function (r) { return r.charAt(0) !== '@'; }).slice(0, MAX).forEach(function (r) {
    var a = r.split(','), C = own(DS.CLASSES, a[0]) ? DS.CLASSES[a[0]] : null, L = +a[1], f = +a[3]; if (!C || seen[a[0]] || !(L >= 1 && L <= 200 && L === Math.floor(L)) || !(f >= 0 && f < 32 && f === Math.floor(f))) return;
    var wi = f & B.wi && own(DS.WI, a[2]) ? DS.WI[a[2]] : null; if (f & B.lord) { if (lord) return; lord = 1; } seen[a[0]] = 1;
    out.push({ cls: a[0], L: L, tier: DS.tierOfL(L), lv: DS.lvOfL(L), wi: wi ? wi.id : '', n: wi ? (f & B.aw && wi.at ? wi.n : wi.n) : cleanName(a[2]) || C.name, lord: !!(f & B.lord), out: !!(f & B.out), aw: !!(wi && f & B.aw), sx: wi ? wi.look && wi.look.sx || 'm' : f & B.f ? 'f' : 'm', w: gearOK(a[4]), a: gearOK(a[5]) });
  });
  return out.length && lord === 1 ? out : null;
};
// 공개 기록에 싣는 칸 (online.js 가 400자를 넘으면 이 칸부터 뺀다)
(DS.onlineXP = DS.onlineXP || []).push(function (s) { if (!s || (DS.watchAllow && !DS.watchAllow(s))) return null; var q = DS.squadPack(s, 0); return q && q.length <= 356 ? { sq: q } : null; });

if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, esc = U.esc;
function face(p, px) { var nm = DS.dressName(DS.lookName(p.cls, p.tier), { x: p.sx === 'f' ? 'f' : 'm' }); if (p.wi && DS.wiDressAdd) nm = DS.wiDressAdd(nm, p.wi, p.aw); return U.sprTag(nm, '', px); }
function gears(p) {
  return '<span class="sqg">' + [['w', '무기'], ['a', '방어구']].map(function (k) { var g = p[k[0]], gr = g ? Math.max(1, Math.min(5, +g.grade || 1)) : 0; return g ? '<i class="lr' + gr + '" title="' + esc(g.name + (g.enh ? ' +' + g.enh : '')) + '">' + (DS.iconHtml ? DS.iconHtml('gear', g.id, { size: p.lord ? 22 : 18 }) : '') + (g.enh ? '<b class="num">+' + g.enh + '</b>' : '') + '</i>' : ''; }).join('') + '</span>';
}
function cell(p) {
  return '<div class="sqc' + (p.lord ? ' lord' : '') + (p.out ? ' out' : '') + '" style="--fc:' + (DS.FLAG[p.cls] || '#c9a96a') + '" aria-label="' + esc(DS.CLASSES[p.cls].name + ' ' + p.n + ', ' + p.tier + '단 레벨 ' + p.lv + (p.out ? ', 출전' : '')) + '">' +
    '<small class="sqk">' + esc(DS.CLASSES[p.cls].name) + (p.lord ? ' <i>맹주</i>' : p.out ? ' <i>출전</i>' : '') + '</small><span class="sqf">' + face(p, p.lord ? 3 : 2) + '</span>' + gears(p) +
    '<span class="sqt"><b>' + esc(p.n) + (p.aw ? ' <em>각성</em>' : '') + '</b><small class="num">' + p.tier + '단 Lv' + p.lv + '</small></span></div>';
}
// 맹주 한 칸 아래에 아홉 병과를 세 칸씩 (부대 탭과 같은 모양 · 같은 차례)
DS.squadHtml = function (L) {
  if (!L) return ''; var ord = Object.keys(DS.CLASSES).filter(function (k) { return !DS.CLASSES[k].master; }), by = {}, lord = null;
  L.forEach(function (p) { if (p.lord) lord = p; else by[p.cls] = p; });
  return '<div class="sqv">' + (lord ? cell(lord) : '') + '<div class="sq9">' + ord.filter(function (k) { return !lord || k !== lord.cls; }).map(function (k) { return by[k] ? cell(by[k]) : '<div class="sqc none"><small class="sqk">' + esc(DS.CLASSES[k].name) + '</small><span>아직 없음</span></div>'; }).join('') + '</div></div>';
};
// 목록의 작은 그림: 그 사람의 지금 맹주 모습 (부대가 실려 있을 때)
DS.squadFace = function (t) { var L = DS.squadRead(t), l = L && L.filter(function (p) { return p.lord; })[0]; return l ? face(l, 2) : ''; };
// 부대만 보는 창 (접속하지 않은 사람 · 구경이 이어지지 않은 때). why: 위에 한 줄
DS.squadOpen = function (name, sq, when, why) {
  var L = typeof sq === 'string' ? DS.squadRead(sq) : sq; if (!L) { U.toast('아직 올라온 부대가 없어요. 그 친구가 새 판으로 한 번 접속하면 보여요.', 3600); return null; }
  var n = L.filter(function (p) { return p.out; }).length;
  var o = U.overlay('<header class="sh"><h3>' + esc(name) + '의 부대</h3><span>출전 ' + n + '명</span></header><div class="sb">' + (why ? '<p class="hint sm sqwhy">' + esc(why) + '</p>' : '') + DS.squadHtml(L) + (when ? '<p class="hint sm">' + esc(when) + '</p>' : '') + '</div><div class="sfoot"><button class="btn wide" data-close>닫기</button></div>', 'sqov');
  U.hydrate(o); return o;
};
var css = document.createElement('style'); css.id = 'sqCss';
css.textContent = '.sqv{display:grid;gap:6px}.sq9{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}' +
  '.sqc{position:relative;min-width:0;display:grid;justify-items:center;align-content:start;gap:2px;padding:6px 4px 7px;border-radius:10px;border:1px solid rgba(255,255,255,.1);background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(0,0,0,.18));color:var(--bone)}' +
  '.sqc.out{border-color:color-mix(in srgb,var(--fc) 70%,#fff 10%);background:linear-gradient(180deg,color-mix(in srgb,var(--fc) 26%,transparent),rgba(0,0,0,.2))}' +
  '.sqk{font:600 11px/14px var(--f-ui);color:#b9b4c8;white-space:nowrap}.sqk i{font-style:normal;color:#ffd98a}.sqf{height:44px;display:grid;place-items:center}.sqf canvas,.sqf img{max-height:44px;width:auto!important}' +
  '.sqt{display:grid;justify-items:center;max-width:100%;min-width:0}.sqt b{max-width:100%;font:700 13px/16px var(--f-ui);text-align:center;word-break:keep-all;overflow-wrap:anywhere}.sqt em{font-style:normal;font-size:11px;color:#ffd98a}.sqt small{font-size:12px;line-height:15px;color:#cfc8dc}' +
  '.sqg{position:absolute;right:4px;top:21px;display:grid;gap:2px}.sqg i{position:relative;display:grid;place-items:center;width:22px;height:20px;border-radius:5px;background:rgba(0,0,0,.35);font-style:normal}.sqg b{position:absolute;right:-1px;bottom:-3px;font-size:10px;line-height:11px;color:#ffe9a8;text-shadow:0 0 2px #000,0 1px 1px #000}' +
  '.sqc.none{align-content:center;opacity:.55;min-height:64px}.sqc.none span{font-size:12px;color:#9c97ab}' +
  '.sqc.lord{grid-template-columns:auto auto minmax(0,1fr);justify-items:start;align-items:center;column-gap:10px;padding:7px 12px}.sqc.lord .sqk{grid-column:3;grid-row:1;font-size:12px}.sqc.lord .sqf{grid-column:1;grid-row:1/3;height:56px}.sqc.lord .sqf canvas,.sqc.lord .sqf img{max-height:56px}.sqc.lord .sqg{position:static;grid-column:2;grid-row:1/3}.sqc.lord .sqt{grid-column:3;grid-row:2;justify-items:start}.sqc.lord .sqt b{font-size:16px;line-height:20px;text-align:left}' +
  '.sqwhy{margin:0 0 8px}.orow .wtbtn{display:flex;gap:6px;justify-content:flex-end}.orow .oend{display:grid;justify-items:end;gap:4px;align-self:center}.orow .oend .oago{padding:0}.orow .oend .btn{min-width:56px;min-height:44px;padding:0 10px}' +
  '.wt-sq{grid-column:1/-1;max-height:min(46vh,372px);overflow-y:auto;overscroll-behavior:contain;padding:8px;border-radius:12px;background:rgba(12,10,22,.9);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}.wt-sq[hidden]{display:none}.wt-sq .sqc{padding:3px 3px 4px;gap:0}.wt-sq .sqf{height:36px}.wt-sq .sqf canvas,.wt-sq .sqf img{max-height:36px}.wt-sq .sqc.none{min-height:48px}.wt-sq .sqc.lord{padding:4px 12px;column-gap:10px}.wt-sq .sqc.lord .sqf{height:46px}.wt-sq .sqc.lord .sqf canvas,.wt-sq .sqc.lord .sqf img{max-height:46px}.wt-sq .sqv,.wt-sq .sq9{gap:4px}.wt-sq .hint{margin:0;padding:10px;text-align:center}' +
  '#app .wt-bot.sq3{grid-template-columns:repeat(3,minmax(0,1fr))}@media (orientation:landscape) and (max-height:560px){.wt-bot.sq3{width:min(400px,52%)!important}.wt-sq{max-height:62vh}}';
(document.head || document.documentElement).appendChild(css);
})();
