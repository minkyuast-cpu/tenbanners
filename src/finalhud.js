// 32화 마지막 싸움의 왕의 판(HUD)과 모양 (finalstage.js 의 무대 위에 늘 떠 있는 것). 규칙은 없다.
//   화면 너비 한 줄(64px): 얼굴 · 이름 · 고비 · 큰 체력 줄(다음 고비의 눈금) · 줄 열 가닥의 등 · 다음 큰 공격과 남은 초 · 퇴각.
//   이 싸움 동안 숨기는 것: 지역 이름 · 골드 · 훈수 줄 · 연속 처치의 큰 숫자 · 적의 수 · 연계 띠. 안내 한 줄과 초 세기는 판 바로 밑에.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.ui || !DS.G) return;
var G = DS.G, R = 'html body #app#app#app #s-game.fin32 ', last = '', lines = null, next = null;
function esc(t) { return DS.ui.esc(String(t == null ? '' : t)); }
var CSS = [
  // 띠: 싸움터의 아래쪽 (왕과 하늘을 가리지 않는다). 큰 장면 위에서는 바탕 없이 맨 아래에
  '#finband{position:absolute;left:0;right:0;bottom:calc(var(--bot-h,171px) + 104px);z-index:40;display:flex;justify-content:center;pointer-events:auto;cursor:pointer;animation:finIn .28s ease both}',
  '#finband.out{animation:finOut .22s ease both}',
  '#finband .fbbar{position:relative;width:100%;max-width:560px;box-sizing:border-box;padding:12px 16px 14px;background:linear-gradient(180deg,rgba(14,8,26,.94),rgba(24,12,40,.94));border-top:1px solid #7446ad;border-bottom:1px solid #7446ad;box-shadow:0 0 0 100vmax rgba(6,3,14,.3);text-align:center;overflow:hidden}',
  '#finband .fbl{position:absolute;left:-30%;top:0;bottom:0;width:30%;background:linear-gradient(90deg,transparent,rgba(224,200,255,.14),transparent);animation:finSweep 1.1s ease-out .1s both}',
  '#finband .fbend{margin:0 0 8px;font-family:var(--f-11);font-size:14px;line-height:1.5;color:#efe6d0;word-break:keep-all;text-wrap:balance}',
  '#finband .fbe{margin:0;display:flex;align-items:center;justify-content:center;gap:8px;font-family:var(--f-11);font-size:13px;color:#c7b6e6;letter-spacing:.12em}',
  '#finband .fbpips{display:inline-flex;gap:4px}#finband .fbpips i{display:inline-block;width:7px;height:7px;border-radius:1px;background:#2a1840;box-shadow:inset 0 0 0 1px #5a3a85}#finband .fbpips i.done{background:#7446ad}#finband .fbpips i.on{background:#e0c8ff;box-shadow:0 0 6px #b48cff}',
  '#finband .fbt{margin:4px 0 2px;font-family:var(--f-11);font-size:24px;line-height:1.3;color:#f3ecff;letter-spacing:.06em;animation:finTitle .5s ease both}',
  '#finband .fbs{margin:0 0 6px;font-family:var(--f-11);font-size:14px;line-height:1.45;color:#cfc3e4;word-break:keep-all}',
  '#finband .fbln{display:grid;gap:4px;margin-top:6px;text-align:left}',
  '#finband .fbq{margin:0;display:flex;align-items:center;gap:8px;font-family:var(--f-11);font-size:14px;line-height:1.4;color:#efe6d0;opacity:0;animation:finLine .3s ease both;animation-delay:calc(.35s + var(--i) * .55s);word-break:keep-all}',
  '#finband .fbq b{color:#e0c8ff;white-space:nowrap}#finband .fbq.nar span{color:#cfc3e4}',
  '#finband .fbf{flex:none;width:28px;height:28px;display:grid;place-items:center;overflow:hidden}',
  '#finband .fbtime{position:absolute;left:0;bottom:0;height:2px;width:100%;background:#7446ad;transform-origin:left;animation:finTime var(--fd) linear both}',
  '#finband.kG .fbbar{border-color:#f6cf57}#finband.kG .fbt{color:#fff3d6}#finband.kG .fbtime{background:#f6cf57}',
  '#finband.onfilm{bottom:0;animation:none}#finband.onfilm .fbbar{max-width:none;padding:44px 18px calc(22px + env(safe-area-inset-bottom,0px));border:0;box-shadow:none;background:linear-gradient(180deg,rgba(5,3,12,0),rgba(5,3,12,.82) 38%);text-shadow:0 1px 6px #000}#finband.onfilm .fbl,#finband.onfilm .fbtime{display:none}',
  '#finband.onfilm .fbhead{animation:finTitle .7s ease both;animation-delay:var(--t0,0s)}#finband.onfilm .fbt{animation:none;font-size:28px}#finband.onfilm .fbln{width:fit-content;max-width:100%;margin-inline:auto}#finband.onfilm .fbq{animation-delay:calc(var(--q0,0s) + var(--i) * .7s)}#finband.onfilm .fbend{animation:finPass var(--t0,2s) linear both}#finband.onfilm.all .fbend{animation:none;opacity:0}',
  '#finband.onfilm.all .fbhead,#finband.onfilm.all .fbq{animation-delay:calc(var(--i,0) * .25s)}',
  '#finband.calm,#finband.calm *{animation:none!important}#finband.calm .fbq{opacity:1}',
  // 큰 장면
  '#finfilm{position:absolute;inset:0;z-index:39;background:#04030a;overflow:hidden;cursor:pointer;animation:ffIn .35s ease both}#finfilm.out{opacity:0;transition:opacity .32s;pointer-events:none}#finfilm.calm{animation:none}#finfilm>canvas{position:absolute;inset:0;width:100%;height:100%;display:block}',
  '#finfilm .ff-cap{position:absolute;left:20px;right:20px;bottom:calc(34px + env(safe-area-inset-bottom,0px));margin:0;text-align:center;color:#fff3d8;font:600 19px/1.6 var(--f-ui);text-shadow:0 2px 12px #000,0 0 2px #000;word-break:keep-all;text-wrap:balance;opacity:0}#finfilm .ff-cap.on{animation:finLine .5s ease both}#finfilm.calm .ff-cap.on{animation:none;opacity:1}',
  '#finfilm.f-pull .ff-cap{bottom:21%;font-size:17px}#finfilm .sv7-big{top:15%}#finown{position:absolute;inset:0;z-index:39;background:rgba(5,3,12,.72)}',
  // 단추
  '#finask{position:absolute;left:0;right:0;bottom:calc(var(--bot-h,171px) + 12px);z-index:41;display:grid;justify-items:center;gap:8px;pointer-events:none;animation:finLine .25s ease both}',
  '#finask p{margin:0;padding:6px 12px;border-radius:999px;background:#0c0a18e6;font:700 13px/1.4 var(--f-11);color:#ffe9b0}#finask p[hidden]{display:none}#finask.wait p{box-shadow:0 0 0 2px #f6cf57}',
  '#finask button{pointer-events:auto;min-width:172px;min-height:58px;padding:0 26px;border:2px solid #fff0bc;border-radius:16px;background:linear-gradient(180deg,#ffe9a8,#eebf6a 60%,#d79d50);color:#2c180d;font:700 22px/1 var(--f-14);letter-spacing:.02em;box-shadow:0 5px 0 #7a4a20,0 0 24px #f6cf5766;cursor:pointer}#finask button:active{transform:translateY(3px)}#finask button:focus-visible{outline:3px solid #fff;outline-offset:3px}',
  '#finask.hold{inset:0;bottom:0;align-content:end;padding-bottom:calc(var(--bot-h,171px) + 12px);pointer-events:auto;background:linear-gradient(180deg,rgba(4,2,10,.1),rgba(4,2,10,.5));z-index:41}#finask.calm{animation:none}',
  // 초 세기: 왕의 판 바로 밑
  '#fincount{position:absolute;left:50%;top:calc(var(--top-h,151px) + 4px);z-index:30;transform:translateX(-50%);display:none}#fincount.on{display:grid}',
  '#fincount small,#fincount .airWard{display:block;font-family:var(--f-11)}#fincount b{display:block;font-family:var(--f-11);line-height:1.1;color:#f3ecff}',
  '#fincount.tick b{animation:finTick .35s ease both}',
  '@keyframes ffIn{from{opacity:0}}@keyframes finIn{from{opacity:0;transform:scaleY(.6)}to{opacity:1;transform:none}}@keyframes finOut{to{opacity:0;transform:scaleY(.7)}}@keyframes finSweep{to{left:100%}}@keyframes finTitle{from{opacity:0;letter-spacing:.3em}to{opacity:1}}@keyframes finPass{0%,6%{opacity:0}14%,86%{opacity:1}100%{opacity:0}}@keyframes finLine{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}@keyframes finTime{from{transform:scaleX(1)}to{transform:scaleX(0)}}@keyframes finTick{from{transform:scale(1.35)}to{transform:none}}',
  '@media (prefers-reduced-motion: reduce){#finband,#finband *,#fincount b,#finfilm,#finfilm .ff-cap,#finask{animation:none!important}#finband .fbq,#finfilm .ff-cap.on{opacity:1}}',
  '#boss .bbar{position:relative}#boss .finmk{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:#fff3d6;opacity:.95;z-index:2}',
  // ── 왕의 판 (세로 화면과 큰 가로 화면) ──
  R + ':is(#msn,#streak,#foes,#cmbin,#cmbtag,#trioBtn .trn){display:none!important}',
  R + '#toast:not(.over){top:calc(var(--top-h,151px) + 6px)!important;bottom:auto!important;font-size:12.5px;padding:6px 24px;text-wrap:balance;word-break:keep-all}' + R + ':is(#s-game,#top):has(#fincount.on) #toast:not(.over){top:calc(var(--top-h,151px) + 66px)!important}html body #app#app#app #s-game.fin32:has(#fincount.on) #toast:not(.over){top:calc(var(--top-h,151px) + 66px)!important}',
  R.replace(/ $/, '') + ':has(#finfilm) #toast{visibility:hidden}',
  R.replace(/ $/, '') + ':has(#finband,#finfilm,#finask.hold) :is(#triocut,#trioplate,#cutin,#ultcut,#tacin,#shadecut,.tr-sight){visibility:hidden!important}',      // 고비의 띠와 큰 장면 위에 필살기 판이 겹치지 않게
  R + '#top #boss :is(em,.bct,.bmFace+.x){display:none}' + R + '#bsay{display:none}',
  R + '#top #boss{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:16px 12px 22px;gap:2px 8px;align-content:center;align-items:center;box-sizing:border-box;min-height:64px;padding:4px 62px 4px 50px;border:1px solid #6a2a3a;border-radius:10px;background:linear-gradient(180deg,rgba(52,16,28,.97),rgba(20,10,24,.97))}',
  R + '#top #boss>b{grid-area:1/1;font-size:13px;line-height:16px;letter-spacing:0;color:#ffe9e0}' + R + '#top #boss .finph{grid-area:1/2;display:block;order:0}' + R + '#top #boss .finph i{display:none}' + R + '#top #boss .finph small{margin:0;font:600 12px/16px var(--f-11);color:#e8c9ff;white-space:nowrap}',
  R + '#top #boss .bbar{grid-area:2/1/3/-1;height:11px;border-radius:3px;background:#0b0510;box-shadow:inset 0 0 0 1px #000}' + R + '#top #boss .bmHp{grid-area:2/1/3/-1;justify-self:end;z-index:3;padding-right:4px;font:700 12px/12px var(--f-11);text-shadow:0 0 3px #000,0 1px 2px #000}' + R + '#top #boss .cbar{position:absolute;left:0;right:0;bottom:0;height:3px;grid-area:auto}',
  R + '#top #boss .bmFace:not(:empty){position:absolute;left:5px;top:50%;width:40px;height:44px;transform:translateY(-50%);display:grid;place-items:center;border:1px solid #a55d50;border-radius:7px;background:radial-gradient(#4a2440,#120812);overflow:hidden}' + R + '#top #boss .bmFace canvas{width:36px!important;height:36px!important}',
  R + '#top #boss .finrow{grid-area:3/1/4/-1;display:flex;align-items:center;gap:7px;min-width:0;height:22px}' + R + '#top #boss .finln{flex:none;display:flex;gap:3px}' + R + '#top #boss .finln i{width:7px;height:14px;border-radius:2px;background:var(--c)}' + R + '#top #boss .finln i.hero{background:#1a1020;box-shadow:inset 0 0 0 1px var(--c)}' + R + '#top #boss .finln i.out{background:#1a1020;box-shadow:inset 0 0 0 1px #6a5a78}' + R + '#top #boss .finln i.gone{height:3px;background:#5a4a66}' + R + '#top #boss .finln i.warn{background:#ff4d4d;box-shadow:0 0 0 2px #fff}',
  R + '#top #boss .finnx{flex:1;min-width:0;display:flex;justify-content:space-between;gap:4px;padding-left:7px;border-left:1px solid #5a3a4a;font:700 12px/15px var(--f-11);color:#d9c6d2;white-space:nowrap}' + R + '#top #boss .finnx span{overflow:hidden;text-overflow:ellipsis}' + R + '#top #boss .finnx b{font-size:12px;color:#fff3ce;font-variant-numeric:tabular-nums}' + R + '#top #boss .finnx.on{color:#ffda89}' + R + '#top #boss .finnx.hot{color:#ff9a8a}',
  '@media (orientation:portrait),(orientation:landscape) and (min-height:561px){' + R + '#top:has(#boss:not([hidden])) :is(.zn,.cur){display:none}' + R + '#top:has(#boss:not([hidden])) #boss{grid-area:2/1/3/-1}' + R + '#top:has(#boss:not([hidden])) #quest.retreat{grid-area:2/1/3/-1;justify-self:end;align-self:center;width:50px;min-width:50px;height:46px;min-height:46px;margin:0 6px 0 0;padding:0;display:block;clip-path:none;background:none;border:0;box-shadow:none;z-index:4}' + R + '#top:has(#boss:not([hidden])) #quest.retreat :is(.qm,span){display:none}' + R + '#top:has(#boss:not([hidden])) #quest.retreat b{display:grid;place-items:center;width:50px;height:46px;margin:0;padding:0;border:1px solid #c04a50;border-radius:8px;background:#7a1f2a;color:#fff;font:700 13px/1 var(--f-11)}' + R + '#top:has(#boss:not([hidden])) #quest.retreat b::after{display:none}' + R + '#top:has(#boss:not([hidden])) #quest.retreat b svg{display:none}}',
  '@media (orientation:landscape) and (max-height:560px){' + R + '#top #boss{grid-template-rows:14px 9px 16px;gap:1px 6px;min-height:44px;padding:2px 74px 2px 8px}' + R + '#top #boss .bmFace:not(:empty){display:none}' + R + '#top #boss .finrow{height:16px}' + R + '#top #boss .finln i{width:5px;height:11px;}#finband .fbbar{padding-block:8px}#finband{bottom:calc(var(--bot-h,56px) + 8px)}}'
].join('\n');
function css() { if (document.getElementById('fincss')) return; var st = document.createElement('style'); st.id = 'fincss'; st.textContent = CSS; document.head.appendChild(st); }
function row() {
  var bx = document.getElementById('boss'), el = bx && bx.querySelector('.finrow'); if (!bx) return null; if (el) return el;
  el = document.createElement('div'); el.className = 'finrow'; el.innerHTML = '<span class="finln" role="img"></span><span class="finnx"><span></span><b></b></span>'; bx.appendChild(el); last = ''; return el;
}
// 다음 큰 공격과 남은 초: 엔진이 알려 주면(C.next) 그대로, 옛 규칙이면 걸어 둔 때에서 읽는다
function nextOf(C, sim) {
  if (C.next) { var q = C.next(); return q && q.t != null ? q : null; } var at = C.at || {}, L = [['judge', 'fin_judge'], ['rain', 'fin_rain'], ['hand', 'fin_hand'], ['cnt', 'fin_end']], r = null; if (C.cnt) return { name: DS.SKILLS.fin_end.name, t: C.cnt.end - sim.t, cast: 1 };
  L.forEach(function (l) { var t = at[l[0]] - sim.t; if (!(t >= 0) || (l[0] === 'hand') !== (C.ph === 2) || (l[0] === 'cnt') !== (C.ph === 5)) return; if (!r || t < r.t) r = { name: DS.SKILLS[l[1]].name, t: t }; }); return r;
}
function tick() {
  var sim = G.sim, C = sim && sim.fin; if (!C || !DS.finStage || !DS.finStage.on() || !G.bossId) return; var el = row(); if (!el) return; var R0 = DS.finRopes(C), W = DS.finWho, k, T = DS.finText ? DS.finText() : {}, nx = null, bc = G.bcast;
  k = R0.map(function (r, i) { return DS.finStage.warnOf(i) && r.by === 'hand' ? 'w' : r.by === 'hand' ? 'h' : r.by === 'hero' ? 'n' : r.by === 'out' ? 'o' : 'g'; });
  var ks = k.join(''); if (ks !== last) {
    last = ks; lines = el.firstChild; var hands = T.hands || {}, on = 0, wn = []; R0.forEach(function (r, i) { if (k[i] === 'h' || k[i] === 'w') on++; if (k[i] === 'w') wn.push((hands[r.who] || W[i]).n); });
    lines.innerHTML = [8, 5, 3, 0, 1, 9, 2, 4, 6, 7].map(function (i) { return '<i class="' + ({ w: 'warn', h: '', n: 'hero', o: 'out', g: 'gone' }[k[i]]) + '" style="--c:' + DS.prolArt.WCOL[W[i].c] + '"></i>'; }).join('');
    lines.setAttribute('aria-label', '줄 열 가닥 가운데 ' + on + '가닥' + (wn.length ? ', 위험한 줄 ' + wn.join(' ') : ''));
  }
  if (bc && bc.tid) nx = { name: bc.name, t: Math.max(0, bc.dur - (sim.t - bc.t0)), cast: 1 }; else nx = nextOf(C, sim); var cast = nx && nx.cast, show = nx && (cast || nx.t <= 6), nm = show ? (cast ? '▶ ' : '') + nx.name : T.idle || '', s = show ? (cast ? nx.t.toFixed(1) : Math.max(1, Math.ceil(nx.t))) + '초' : '', key = nm + s; if (key === next) return; next = key;
  var x = el.lastChild; x.className = 'finnx' + (show ? cast || nx.t <= 3 ? ' on hot' : ' on' : ''); x.firstChild.textContent = nm; x.lastChild.textContent = s;
}
var bm0 = DS.bossMeter; DS.bossMeter = function () { if (bm0) bm0.apply(this, arguments); if (G.view && G.view.fin) try { tick(); } catch (x) { if (DS.DEBUG) throw x; } };
DS.finHud = { css: css, on: function () { css(); last = next = ''; var g = document.getElementById('s-game'); if (g) g.classList.add('fin32'); if (DS.layoutInsets) DS.layoutInsets(); },
  off: function () { var g = document.getElementById('s-game'), r = document.querySelector('#boss .finrow'); if (r) r.remove(); if (g && g.classList.contains('fin32')) { g.classList.remove('fin32'); if (DS.layoutInsets) DS.layoutInsets(); } } };
})();
