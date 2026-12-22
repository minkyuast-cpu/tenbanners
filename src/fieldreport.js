// 싸움이 끝난 뒤 그 판의 수치만 읽는다. 전투 중 쓰러진 이도 남아 있는 싸움터 명부를 쓴다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var kinds = [
  ['dmg', '준 피해', '#80e2cb', '소환수가 준 피해는 부른 사람 몫이다.'],
  ['kills', '처치', '#ffda83', '마지막 일격을 가한 사람의 몫이다.'],
  ['taken', '받은 피해', '#ffa68e', '소환수가 받은 피해는 뺐다.'],
  ['healed', '받은 회복', '#9bc9ff', '자신에게 뜬 회복량만 더했다.']
];
var css =
  '.fr55{box-sizing:border-box;scroll-margin:10px 0 30px;width:100%;min-width:0;height:max-content;min-height:46px;align-self:stretch;background:linear-gradient(110deg,#1d3643,#101f32);border:1px solid #546879;border-radius:12px;color:#e7f1f6;overflow:visible;text-align:left;font:600 13px/1.45 "TB Body B",sans-serif;font-variant-numeric:tabular-nums}' +
  '.fr55 summary{list-style:none;cursor:pointer;display:flex;align-items:center;padding:6px 10px;gap:8px;min-height:44px;color:#ffe0a0}' +
  '.fr55 summary::-webkit-details-marker{display:none}.fr55 summary svg{flex:none}.fr55 summary b{white-space:nowrap;font-size:14px}.fr55 summary span{font-weight:400;margin-left:auto;font-size:12px;color:#c0d7de}' +
  '.fr55 summary:after{content:"";flex:none;width:7px;height:7px;border:solid #ffda89;border-width:0 2px 2px 0;transform:rotate(45deg);margin:-4px 3px 0 0}.fr55[open] summary:after{transform:rotate(225deg);margin-top:4px}' +
  '.fr55 .fr-keys{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));background:#0b1724;border-block:1px solid #304759}' +
  '.fr55 .fr-keys button{padding:0;min-height:44px;font:inherit;font-size:12px;color:#c4d5de;white-space:nowrap}.fr55 .fr-keys button[aria-pressed=true]{color:var(--fr);box-shadow:inset 0 -2px var(--fr);background:#ffffff09}' +
  '.fr55 .fr-total,.fr55 .fr-row{display:flex;align-items:center;gap:7px}.fr55 .fr-total{justify-content:space-between;padding:8px 10px 5px;color:var(--fr)}' +
  '.fr55 .fr-chars{padding:0 10px;max-height:204px;overflow-y:auto;scrollbar-width:thin;scrollbar-color:#668194 transparent}.fr55 .fr-row{min-height:40px;padding:3px 0}.fr55 .fr-port{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#0c1b28;box-shadow:inset 0 0 0 1px #4b6475}.fr55 .fr-port canvas{object-fit:contain;max-width:26px;max-height:26px}' +
  '.fr55 .fr-val{min-width:0;flex:1;display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:2px 6px}.fr55 .fr-name{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.fr55 .fr-pct{color:var(--fr);min-width:35px;text-align:right;font-size:12px}' +
  '.fr55 .fr-track{grid-column:1/-1;background:#394958;border-radius:5px;height:5px;overflow:hidden}.fr55 .fr-track span{display:block;height:100%;background:var(--fr);border-radius:5px}' +
  '.fr55 .fr-note,.fr55 .fr-foe{padding:7px 10px;font-size:12px;font-weight:400;color:#c1d2df;word-break:keep-all;overflow-wrap:anywhere}.fr55 .fr-foe{color:#ffb498;border-top:1px solid #ffffff20}' +
  '.lose .fr55{scroll-margin-bottom:66px}.fr55 summary:focus-visible,.fr55 button:focus-visible{outline:2px solid #ffda89;outline-offset:-3px}' +
  '@media(prefers-reduced-motion:no-preference){html:not(.calm) .fr55 .fr-track span{transform-origin:left;animation:frGrow .28s ease-out}}@keyframes frGrow{from{transform:scaleX(0)}}';
function collect(sim, st) {
  var rows = [], sums = [0,0,0,0];
  sim.units.forEach(function (u) {
    if (u.side !== 'ally' || u.role !== 'cmd' && u.role !== 'merc') return;
    var values = kinds.map(function (kind,i) {
      var n = st[kind[0]] && st[kind[0]][u.id] || 0;
      sums[i] += n;
      return n;
    });
    rows.push({ name:u.mn || u.name, face:DS.unitSprite(u), values:values, pos:rows.length });
  });
  return { rows:rows, sums:sums };
}
DS.fieldReport = function (ov, scn, lost) {
  var g = DS.G, U = DS.ui;
  if (!g || !g.sim || !g.stats || !scn || g.scn !== scn || scn.pit || scn.stand || g.stand || ov.querySelector('.fr55')) return;
  if (DS.reelFinish) DS.reelFinish(ov, g.sim, lost);
  var at = ov.querySelector(lost ? '.result.lose [data-close]' : '.rbody > .kv');
  if (!at) return;
  var st = g.stats, data = collect(g.sim, st), first = data.sums.findIndex(function (n) { return n > 0; });
  if (first < 0) return;
  var card = document.createElement('details'), rows = data.rows, foe, n;
  card.className = 'fr55';
  card.innerHTML = '<style>' + css + '</style><summary><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20V11H7V20ZM10 20V4H14V20ZM17 20V8H21V20Z" fill="currentColor"/><path d="M3 12H7V20H3ZM17 13H21V20H17Z" fill="#80e2cb"/></svg>' +
    '<b>싸움 기록</b><span>출전 ' + rows.length + '명</span></summary><div class="fr-keys">' +
    kinds.map(function (k,i) { return '<button type="button" data-fr="' + i + '">' + k[1] + '</button>'; }).join('') +
    '</div><div class="fr-total" aria-live="polite"></div><div class="fr-chars"></div><div class="fr-note"></div>';
  // 전멸 창에는 이미 가장 많이 맞은 상대가 적혀 있다.
  if (!lost && data.sums[2] > 0) {
    for (n in st.threats) if (!foe || st.threats[n] > st.threats[foe]) foe = n;
    if (foe) card.insertAdjacentHTML('beforeend','<div class="fr-foe">가장 큰 피해 · ' + U.esc(foe) + ' ' + U.fmtN(st.threats[foe]) + ' (' + Math.round(st.threats[foe] / data.sums[2] * 100) + '%)</div>');
  }
  var list = card.querySelector('.fr-chars'), buttons = card.querySelectorAll('button');
  function show(i) {
    var k = kinds[i], total = data.sums[i];
    card.style.setProperty('--fr',k[2]);
    for (var j = 0; j < buttons.length; j++) buttons[j].setAttribute('aria-pressed', String(j === i));
    card.querySelector('.fr-total').innerHTML = '<span>' + (i === 3 ? '회복한 체력' : k[1]) + ' 합계</span><b>' + U.fmtN(total) + '</b>';
    card.querySelector('.fr-note').textContent = k[3];
    list.innerHTML = rows.slice().sort(function (a,b) { return b.values[i] - a.values[i] || a.pos - b.pos; }).map(function (r) {
      var v = r.values[i], pct = total ? v / total * 100 : 0;
      return '<div class="fr-row"><span class="fr-port">' + U.sprTag(U.esc(r.face[0]), U.esc(r.face[1] || ''), 1.55) + '</span>' +
        '<div class="fr-val"><span class="fr-name">' + U.esc(r.name) + '</span><b>' + U.fmtN(v) + '</b><span class="fr-pct">' + (pct > 0 && pct < 1 ? '&lt;1' : pct < 100 && pct > 99 ? '&gt;99' : Math.round(pct)) + '%</span>' +
        '<span class="fr-track"><span style="width:' + pct + '%"></span></span></div></div>';
    }).join('');
    U.hydrate(list); list.scrollTop = 0;
  }
  card.addEventListener('click',function (e) {
    var b = e.target.closest('[data-fr]');
    if (b) { U.A('tap'); show(+b.dataset.fr); }
  });
  card.addEventListener('toggle',function () {
    if (!card.open) return;
    if (!list.firstChild) show(first);
    card.scrollIntoView({ block:'nearest' });
  });
  at.insertAdjacentElement(lost ? 'beforebegin' : 'afterend',card);
};
})();
