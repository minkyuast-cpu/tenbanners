// 8.4.0 비책 싸움: 도전 결투(전당 · 현황의 도전 · 실시간)의 첫 순간, 두 사람에게 똑같은 비책 셋이 나온다. 저마다 몰래 하나를 고른다.
//   같은 것을 고르면 둘 다 사라진다. 다르면 저마다 제 비책으로 끝까지 싸운다. 좋은 것을 바로 고를지, 겹칠까 봐 피할지 눈치를 보는 싸움이다.
//   셋은 싸움의 씨앗에서 정하니 실시간의 두 기기가 같다. 고른 것은 명령 c (a = 몇째 · b = 번호)로 오간다. 안 고르면 엔진이 굴린다.
//   duelfun.js 의 DS.duelFun 끝에서 단다. 집안 대결과 무술대회에는 붙지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var P = DS.DUELPICK = { on: true, me: 8, live: 9.5, foe: 1.4, show: 2.1 };
var CARD = DS.DUELCARD = [
  { k: 'blade', n: '날 선 칼', d: '주는 피해 +10%', c: '#ff8a5a', v: 0.10 },
  { k: 'wall', n: '두꺼운 방패', d: '받는 피해 10% 줄어듦', c: '#8fb8ff', v: 0.10 },
  { k: 'boots', n: '빠른 발', d: '행동력이 15% 빨리 참', c: '#7fe8c0', v: 0.15 },
  { k: 'spark', n: '불씨', d: '필살 게이지가 50% 빨리 참', c: '#ffb347', v: 0.5 },
  { k: 'grit', n: '뒷심', d: '체력이 절반 아래면 받는 피해 17% 줄어듦', c: '#c8a0ff', v: 0.17 },
  { k: 'leech', n: '피의 맹세', d: '준 피해의 9%만큼 체력 회복', c: '#ff6a8a', v: 0.09 },
  { k: 'rush', n: '선제공격', d: '처음 20초 동안 주는 피해 +30%', c: '#ffe45a', v: 0.30, t: 20 },
  { k: 'thorn', n: '가시 갑옷', d: '받은 피해의 10%를 돌려줌', c: '#9fd86a', v: 0.10 }
];
// 셋을 뽑는다 (씨앗의 해시로만)
DS.duelCards = function (seed) {
  var L = CARD.map(function (c, i) { return { i: i, h: Math.imul(((seed | 0) + 13) ^ Math.imul(i + 1, 1540483477), 2654435761 | 0) >>> 0 }; });
  L.sort(function (a, b) { return a.h - b.h || a.i - b.i; }); return L.slice(0, 3).map(function (o) { return CARD[o.i]; });
};
DS.duelPick = function (D, o) {
  if (!P.on || D.pk) return D;
  var sim = D.sim, step0 = D.step, hurt0 = sim.hurt, hash0 = D.hash, cmd0 = D.cmd, on = { arA: null, arB: null }, back = false;
  var q = D.pk = { id: 1, t: 0, cards: DS.duelCards(D.seed), pick: { arA: null, arB: null }, res: null, over: false, on: on };
  function side(u) { return !u ? null : u === D.A || u === D.B ? u.id : u.owner === 'arA' || u.owner === 'arB' ? u.owner : null; }
  function limit(s) { return D.fast ? 0 : o.live ? P.live : s === o.me ? P.me : P.foe; }
  function tick(w) {
    q.t += w;
    if (q.res == null) {
      ['arA', 'arB'].forEach(function (s) { if (q.pick[s] == null && q.t >= limit(s) - 1e-6) q.pick[s] = Math.floor(sim.rand() * 3) % 3; });
      if (q.pick.arA == null || q.pick.arB == null) return;
      q.res = q.pick.arA === q.pick.arB ? 'same' : 'ok'; q.t = 0;
      if (q.res === 'ok') { on.arA = q.cards[q.pick.arA]; on.arB = q.cards[q.pick.arB]; }
      return;
    }
    if (!D.fast && q.t < P.show - 1e-6) return;
    q.over = true; D.restPrompt();
  }
  sim.hurt = function (v, dmg, src, ho) {
    var a = side(src), b = side(v), foe = a && b && a !== b, ca = foe ? on[a] : null, cb = foe ? on[b] : null;
    if (!foe || !(dmg > 0) || back) return hurt0.call(this, v, dmg, src, ho);
    var m = 1; if (ca) { if (ca.k === 'blade') m *= 1 + ca.v; else if (ca.k === 'rush' && sim.t < ca.t) m *= 1 + ca.v; }
    if (cb) { if (cb.k === 'wall') m *= 1 - cb.v; else if (cb.k === 'grit' && v.hp < v.mhp * 0.5) m *= 1 - cb.v; }
    if (m !== 1) dmg = Math.max(1, Math.round(dmg * m));
    var h0 = v.hp, r = hurt0.call(this, v, dmg, src, ho), n = Math.max(0, h0 - v.hp), me = a === 'arA' ? D.A : D.B;
    if (n > 0 && !D.ko) {
      if (ca && ca.k === 'leech' && !me.dead) me.hp = Math.min(me.mhp, me.hp + n * ca.v);
      if (cb && cb.k === 'thorn' && !me.dead) { back = true; try { me.hp = Math.max(1, me.hp - n * cb.v); } finally { back = false; } }      // 가시로는 쓰러뜨리지 못한다
    }
    return r;
  };
  D.step = function (dt, one, wall) {
    if (wall == null) wall = (one ? 0.05 : dt) / DS.DUEL_PACE;
    if (!q.over && !D.done) { D.wt += wall; tick(wall); return sim.drain(); }
    var was = [D.A, D.B].map(function (u) { return [u, u.gauge, u.uc || 0]; }), ev = step0(dt, one, wall);
    if (!D.done) was.forEach(function (p) {
      var u = p[0], c = on[u.id], n = u.gauge - p[1], m = (u.uc || 0) - p[2]; if (!c) return;
      if (c.k === 'boots' && n > 0) u.gauge = Math.min(100, u.gauge + n * c.v); else if (c.k === 'spark' && m > 0) u.uc = Math.min(100, u.uc + m * c.v);
    });
    return ev;
  };
  D.cardPick = function (s, a, id) { a |= 0; if (q.over || q.res != null || q.pick[s] != null || a < 0 || a > 2 || (id | 0) !== q.id) return false; q.pick[s] = a; return true; };
  if (cmd0) D.cmd = function (s, op, a, b) { return op === 'c' ? !D.done && D.cardPick(s === 'arB' ? 'arB' : 'arA', a, b) : cmd0(s, op, a, b); };
  if (hash0) D.hash = function () { var h = hash0(); [q.over ? 1 : 0, Math.round(q.t * 20), q.pick.arA == null ? 7 : q.pick.arA, q.pick.arB == null ? 7 : q.pick.arB].forEach(function (n) { h = Math.imul(h ^ (n | 0), 16777619) >>> 0; }); return h; };
  return D;
};

if (typeof document === 'undefined' || !DS.ui) return;
// ───────── 화면 ─────────
var U = DS.ui, esc = U.esc;
function A(k) { try { U.A(k); } catch (x) {} }
function H(n) { try { U.haptic(n); } catch (x) {} }
var W = DS.DUELPICK_TXT = { h: '비책을 골라라', s: '같은 것을 고르면 둘 다 사라진다', w: '상대를 기다리는 중', same: '통했다! 둘 다 사라졌다', ok: '비책 공개!', none: '사라짐' };
function face(c) { return '<span class="dp-g" aria-hidden="true">' + GL[c.k] + '</span>'; }
// 그림은 우리가 그린 간단한 선 그림 (24칸)
function sv(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; }
var GL = {
  blade: sv('<path d="M19 3 9 13l2 2L21 5V3zM8 12l4 4M9.5 14.5 4 20"/>'), wall: sv('<path d="M12 3l8 3v6c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V6zM12 7v10"/>'),
  boots: sv('<path d="M8 3v9l-3 4v3h15v-2c0-2-3-2.5-5-4l-1-10zM2 8h3M2 12h2"/>'), spark: sv('<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 1-5 1-9z"/>'),
  grit: sv('<path d="M5 20V10M10 20V6M15 20V12M20 20V3M3 20h18"/>'), leech: sv('<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11zM12 11v6M9 14h6"/>'),
  rush: sv('<path d="M13 2 5 13h6l-1 9 9-12h-6z"/>'), thorn: sv('<path d="M12 2l2.5 6L21 6l-3 6 3 6-6.5-2L12 22l-2.5-6L3 18l3-6-3-6 6.5 2z"/>')
};
// 매 프레임 (duelfun.js 의 DS.duelFunView 앞). st = { D, me, root, view, say, name, send, phase, live }
DS.duelPickView = function (st) {
  var D = st.D, q = D.pk, stage = st.root.querySelector('.ar-stage'); if (!q || !stage) return;
  var el = stage.querySelector('.dp-ov'); if (q.over || D.done || st.phase !== 'fight') { if (el) el.remove(); if (q.over && !D.done) tags(st, stage); return; }
  if (!el) { el = document.createElement('div'); el.className = 'dp-ov'; stage.appendChild(el); }
  var me = st.me, sig = q.res == null ? 'p' : 'r';
  if (el._sig !== sig) {
    el._sig = sig;
    if (sig === 'p') {
      el.innerHTML = '<div class="dp-c"><h3>' + W.h + '</h3><p>' + W.s + '</p><div class="dp-l">' + q.cards.map(function (c, i) { return '<button data-ar="dpick" data-i="' + i + '" style="--c:' + c.c + '">' + face(c) + '<b>' + esc(c.n) + '</b><em>' + esc(c.d) + '</em></button>'; }).join('') + '</div><div class="dp-t"><u></u></div><small></small></div>';
      A('ultReady'); H(25);
    } else {
      var same = q.res === 'same', col = function (s) { var c = q.cards[q.pick[s]]; return '<span class="dp-r' + (same ? ' x' : '') + (s === me ? ' me' : '') + '" style="--c:' + c.c + '"><small>' + esc(st.name(s)) + '</small>' + face(c) + '<b>' + esc(c.n) + '</b><em>' + esc(same ? W.none : c.d) + '</em></span>'; };
      el.innerHTML = '<div class="dp-c res"><h3 class="' + (same ? 'same' : '') + '">' + (same ? W.same : W.ok) + '</h3><div class="dp-v">' + col('arA') + '<i>VS</i>' + col('arB') + '</div></div>';
      A(same ? 'deny' : 'win'); H(same ? 20 : 45); if (st.view && !same) st.view.shake = Math.max(st.view.shake || 0, 0.25);
      if (st.say) st.say(same ? '같은 비책을 골랐습니다! 둘 다 사라집니다!' : st.name('arA') + ', ' + q.cards[q.pick.arA].n + '! ' + st.name('arB') + ', ' + q.cards[q.pick.arB].n + '!');
    }
  }
  if (sig === 'p') {
    var lim = st.live ? P.live : P.me, mine = q.pick[me] != null || el._hit != null, sm = el.querySelector('small');
    el.querySelector('.dp-t u').style.width = Math.max(0, 100 - q.t / lim * 100).toFixed(1) + '%';
    if (!mine) { var left = Math.max(0, Math.ceil(lim - q.t)); if (el._n !== left) { el._n = left; sm.textContent = left + '초 남았다'; } }
    if (mine && !el._w) { el._w = 1; el.classList.add('off'); sm.textContent = W.w; }
  }
};
DS.duelPickHit = function (st, t) {
  var q = st.D.pk, el = st.root.querySelector('.dp-ov'), i = +t.dataset.i; if (!q || q.over || q.res != null || !el || el._hit != null) return;
  if (!st.send('c', i, q.id)) return; el._hit = i; t.classList.add('on'); A('ok'); H(20);
};
// 싸우는 동안: 싸움터 위쪽 양 끝의 작은 이름표
function tags(st, stage) {
  if (stage.querySelector('.dp-tags')) return; var q = st.D.pk, b = document.createElement('div'); b.className = 'dp-tags';
  b.innerHTML = ['arA', 'arB'].map(function (s) { var c = q.on[s]; return c ? '<span style="--c:' + c.c + '" aria-label="' + esc(c.n + '. ' + c.d) + '">' + face(c) + esc(c.n) + '</span>' : '<span class="no"></span>'; }).join(''); stage.appendChild(b);
}
var css = document.createElement('style'); css.id = 'dpCss';
css.textContent = '.dp-ov{position:absolute;inset:0;z-index:7;display:grid;place-items:center;padding:10px;background:radial-gradient(circle at 50% 45%,rgba(60,40,96,.72),rgba(6,6,14,.92));font-family:var(--f-ui);animation:dfIn .16s ease-out}.dp-c{width:100%;max-width:430px;display:grid;justify-items:center;gap:8px;text-align:center;color:var(--bone)}.dp-c h3{margin:0;padding:0;border:0;background:none;font-size:28px;line-height:36px;color:#ffe08a;text-shadow:0 2px 0 #2a1404}.dp-c h3.same{color:#ff9aa9}.dp-c p{margin:0;font-size:15px;line-height:21px;color:#e6def4}.dp-c>small{min-height:20px;font-size:14px;line-height:20px;color:#c9c2d8}' +
  '#app .dp-l{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:4px}#app .dp-l button{min-width:0;min-height:148px;padding:12px 6px;border:0;border-radius:16px;display:grid;grid-template-rows:44px auto 1fr;justify-items:center;align-items:start;gap:6px;font-family:var(--f-ui);color:#f4efe2;background:linear-gradient(#2c2840,#15131f);box-shadow:inset 0 0 0 2px var(--c),0 5px 0 rgba(0,0,0,.45);touch-action:manipulation;animation:dfPop .3s cubic-bezier(.3,1.5,.5,1) backwards}#app .dp-l button:nth-child(2){animation-delay:.07s}#app .dp-l button:nth-child(3){animation-delay:.14s}#app .dp-l button:active{transform:translateY(3px)}#app .dp-l b{font-size:16px;line-height:21px;color:var(--c);word-break:keep-all}#app .dp-l em{font-style:normal;font-size:14px;line-height:19px;word-break:keep-all;overflow-wrap:anywhere}' +
  '.dp-g{display:grid;place-items:center;color:var(--c)}.dp-g svg{width:40px;height:40px;filter:drop-shadow(0 0 6px var(--c))}#app .dp-ov.off .dp-l button{opacity:.38}#app .dp-ov.off .dp-l button.on{opacity:1;background:linear-gradient(#4a4170,#231f38);box-shadow:inset 0 0 0 3px #fff3c4,0 0 22px var(--c)}.dp-t{width:100%;height:8px;border-radius:4px;overflow:hidden;background:rgba(0,0,0,.5)}.dp-t u{display:block;height:100%;background:linear-gradient(90deg,#f0b83a,#ffe9a8)}' +
  '.dp-v{width:100%;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:8px}.dp-v>i{font-style:normal;font-size:18px;color:#ffd75e}.dp-r{position:relative;display:grid;justify-items:center;gap:5px;min-width:0;padding:14px 8px;border-radius:16px;background:linear-gradient(#2c2840,#15131f);box-shadow:inset 0 0 0 2px var(--c);animation:dfPop .3s cubic-bezier(.3,1.6,.5,1)}.dp-r small{font-size:14px;line-height:19px;overflow-wrap:anywhere}.dp-r b{font-size:18px;line-height:24px;color:var(--c)}.dp-r em{font-style:normal;font-size:14px;line-height:19px;word-break:keep-all}.dp-r.x{filter:grayscale(.8);opacity:.75}.dp-r.x::after{content:"";position:absolute;left:12%;right:12%;top:50%;height:4px;border-radius:2px;background:#ff5a6a;transform:rotate(-14deg)}' +
  '.dp-tags{position:absolute;left:8px;right:8px;top:8px;z-index:3;display:flex;justify-content:space-between;pointer-events:none}.dp-tags>span{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:12px;font:700 13px/19px var(--f-ui);color:var(--c);background:rgba(10,12,20,.8);box-shadow:inset 0 0 0 1px var(--c)}.dp-tags .no{visibility:hidden}.dp-tags .dp-g svg{width:15px;height:15px;filter:none}' +
  '@media (max-width:350px){#app .dp-l{gap:6px}#app .dp-l b{font-size:15px}}@media (max-height:640px){.dp-c h3{font-size:22px;line-height:28px}#app .dp-l button{min-height:112px;grid-template-rows:32px auto 1fr;padding:8px 5px;gap:3px}.dp-g svg{width:30px;height:30px}}@media (prefers-reduced-motion:reduce){.dp-ov,#app .dp-l button,.dp-r{animation:none!important}}html.calm .dp-ov,html.calm #app .dp-l button,html.calm .dp-r{animation:none!important}.dp-tags{z-index:3}';
(document.head || document.documentElement).appendChild(css);
})();
