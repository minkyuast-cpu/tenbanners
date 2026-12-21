// 위쪽 띠의 높이를 그대로 두고 이름, 남은 체력, 기술을 세 줄로 나눈다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.ui) return;
var box, bar, chip, hp, face, cast, last, oldHp, hits = [], clock, prevWidth;
var css = document.createElement('style'), top = 'html body #app#app #s-game #top';
var q = top+' #boss.bm', small = top+':has(#boss.bm:not([hidden]))';
css.textContent = [
  q+'{grid-template-columns:minmax(0,1fr) auto;gap:0 4px;align-items:center;align-content:center;padding-block:0;min-height:44px}',
  q+' > b{grid-area:1/1/2/-1;overflow:hidden;text-overflow:ellipsis;font-size:13px;line-height:15px}',
  q+' > em{display:none}',
  q+'.bmLong > b{font-size:12px;letter-spacing:-.6px}',
  q+' .bbar{grid-area:2/1/3/2;height:7px;border-radius:2px}',
  q+' .bbar u{position:relative;border-radius:2px;background:linear-gradient(#ff9980,#e34c42 45%,#b52a33 55%,#e4453b)}',
  q+' .bmChip{position:absolute;inset:0 auto 0 0;background:#ffdc92}',
  q+' .bmHp{grid-area:2/2/3/3;color:#fff0df;font:700 12px/12px var(--f-11);font-variant-numeric:tabular-nums;text-align:right;min-width:36px}',
  q+' .bct:not(:empty){grid-area:3/1/4/-1;display:flex;align-items:center;justify-content:space-between;gap:2px;color:#ffda89;font:700 12px/13px var(--f-11);overflow:hidden}',
  q+' .bmMove{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
  q+' .bmTime{flex:none;color:#fff3ce;font-variant-numeric:tabular-nums}',
  q+' .cbar{grid-area:4/1/5/-1;height:2px;background:#1b0b0a}',
  q+' .cbar u{background:#ffd675}',
  q+':not(.bmTimed) .cbar{display:none}',
  q+' .bmFace{display:none;pointer-events:none}',
  '@media(orientation:portrait) and (min-width:380px){'+q+'{padding-right:94px}}',
  '@media(orientation:landscape) and (max-height:560px){',
  q+'{padding-right:110px}',
  q+'.fbon{padding-right:80px}',
  '}',
  '@media(orientation:landscape) and (max-height:560px) and (max-width:840px){',
  small+'{grid-template-columns:37% minmax(0,1fr) max(184px,28%)}',
  small+' #quest.retreat{display:flex;padding:0 4px;gap:0;clip-path:none;background:none}',
  small+' #quest.retreat .qm{display:none}',
  q+':not(.fbon){padding-right:58px}',
  '}',
  '@media(min-width:380px) and (orientation:portrait),(min-width:800px) and (min-height:561px){'+q+'.bmArt{padding-left:40px}'+q+' .bmFace:not(:empty){position:absolute;left:5px;top:50%;transform:translateY(-50%);display:grid;place-items:center;border-radius:6px;border:1px solid #a55d50;background:radial-gradient(#8c4137,#260f17);width:31px;height:31px}'+q+' .bmFace canvas{width:28px!important;height:28px!important}}'
].join('\n');
document.head.appendChild(css);
function add(root, tag, cls) {
  var el = document.createElement(tag);
  el.className = cls; root.appendChild(el); return el;
}
function mount() {
  box = document.getElementById('boss');
  box.classList.add('bm');
  bar = box.querySelector('.bbar'); cast = box.querySelector('.bct');
  chip = add(bar,'i','bmChip');
  bar.insertBefore(chip,bar.firstChild);
  hp = add(box,'span','bmHp');
  face = add(box,'span','bmFace'); face.setAttribute('aria-hidden','true');
}
function portrait(b) {
  face.textContent = '';
  var sp = b && DS.unitSprite && DS.unitSprite(b);
  if (sp && sp[0]) {
    face.innerHTML = DS.ui.sprTag(DS.ui.esc(sp[0]),DS.ui.esc(sp[1] || ''),1.5,true);
    DS.ui.hydrate(face);
  }
  box.classList.toggle('bmArt',!!face.firstChild);
  box.classList.toggle('bmLong',box.querySelector('b').textContent.length >= 9);
}
// 기술 이름이 길어도 남은 시간은 항상 보이게 한다. 글이 바뀔 때만 나눈다.
function showCast(bc) {
  if (!cast || !cast.firstChild || cast.firstElementChild) return;
  var timed = !!(bc && bc.tid), text = cast.textContent.replace(/^▶\s*/, '');
  var split = timed ? text.lastIndexOf(' ') : -1;
  cast.textContent = '';
  add(cast,'span','bmMove').textContent = split < 0 ? text : text.slice(0,split);
  if (split >= 0) add(cast,'span','bmTime').textContent = text.slice(split);
}
DS.bossMeter = function () {
  var G = DS.G, sim = G.sim;
  if (!G.bossId || !sim) { last = null; return; }
  if (!box) mount();
  var b = sim.byId[G.bossId], t = sim.t;
  var pct = b && !b.dead && b.mhp > 0 ? Math.max(0,Math.min(100,b.hp / b.mhp * 100)) : 0;
  var fresh = last !== b || t < clock;
  if (fresh) portrait(b);
  // 전투 시계를 따라 줄어든 자리에 금빛을 잠시 남긴다. 회복과 새 싸움에는 남기지 않는다.
  if (fresh || pct > oldHp || (DS.calmFx && DS.calmFx()) || (DS.fxLite && DS.fxLite())) {
    hits.length = 0;
  } else if (pct < oldHp) {
    hits.push({ hp:oldHp, t:t });
  }
  while (hits.length && t - hits[0].t >= 0.6) hits.shift();
  var w = pct;
  for (var i = 0; i < hits.length; i++) {
    var h = hits[i], f = Math.min(1,(h.t + 0.6 - t) / 0.4);
    w = Math.max(w,pct + (h.hp - pct) * f);
  }
  if (prevWidth !== w) { chip.style.width = w.toFixed(2) + '%'; prevWidth = w; }
  var value = (pct > 0 ? Math.max(1,Math.round(pct)) : 0) + '%';
  if (hp.textContent !== value) hp.textContent = value;
  box.classList.toggle('bmTimed',!!(G.bcast && G.bcast.tid));
  showCast(G.bcast);
  last = b; oldHp = pct; clock = t;
};
})();
