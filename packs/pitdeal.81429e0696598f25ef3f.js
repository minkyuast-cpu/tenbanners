






(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
var D = DS.DEAL = {
  every: 3, max: 3, gold: 0.1, wait: 20,      // wait: 손대지 않으면 이만큼(초) 뒤에 저절로 지나간다 (자동으로 돌리는 판이 멈추지 않게). 그러면 그 갱도에서는 더 묻지 않는다
  e: { atk: 1.02, hp: 1.04 },      // 한 장의 값 (적). 재 본 값 (30판씩, 갱도 30층 L76/82/88 · 15층 L71; 카드 없이 53/73/97/100%): 1.06·1.10 은 3장에 7/47/77/63%, 1.03·1.05 는 27/63/87/83%, 1.02·1.03 은 43/73/93/100%
  up: {
    blade: { n: '날 선 칼', t: '모두의 공격 +15%', c: '#ff8a6a', a: { atk: 1.15 }, p: 'M6 26l3 3 4-4 3 3 2-2-3-3 13-13 1-7-7 1-13 13-3-3-2 2 3 3z' },
    hide: { n: '두꺼운 가죽', t: '모두의 방어 +20%', c: '#7fb8ff', a: { def: 1.2 }, p: 'M16 3l11 4v8c0 7-5 12-11 14C10 27 5 22 5 15V7z' },
    feet: { n: '가벼운 발', t: '모두 10% 더 자주 움직인다', c: '#7fe0b0', a: { spd: 1.1 }, p: 'M4 22c6 0 9-3 11-8l4 1c0 3 2 5 6 6l3 1v4H4zM17 4l9 3-5 2 4 2-7 1z' },
    hand: { n: '빠른 손', t: '기술을 20% 빨리 다시 쓴다', c: '#c9a0ff', a: { cd: 0.8 }, p: 'M8 3h16v4c0 4-3 6-5 9 2 3 5 5 5 9v4H8v-4c0-4 3-6 5-9-2-3-5-5-5-9z' },
    blood: { n: '끓는 피', t: '필살 게이지가 50% 빨리 찬다', c: '#ff6a8a', a: { ult: 1.5 }, p: 'M16 2c2 6 9 9 9 17a9 9 0 0 1-18 0c0-4 2-6 4-8 0 3 1 4 2 5 0-5 1-9 3-14z' },
    lord: { n: '맹주의 불', t: '맹주의 공격 +30%', c: '#ffd35a', a: { heroAtk: 1.3 }, p: 'M3 10l6 5 7-10 7 10 6-5-3 15H6z' },
    kin: { n: '식구의 손', t: '가문원의 공격 +30%', c: '#ffb35a', a: { mercAtk: 1.3 }, p: 'M10 6a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm12 0a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM2 27c0-6 4-10 8-10s5 2 6 4c1-2 2-4 6-4s8 4 8 10z' }
  }
};
var KEYS = Object.keys(D.up);
function cnt(list, k) { var n = 0; (list || []).forEach(function (x) { if (x === k) n++; }); return n; }

DS.dealMul = function (list) {
  var a = {}, e = { atk: 1, hp: 1 }, n = 0;
  (list || []).forEach(function (k) { var c = D.up[k]; if (!c) return; n++; for (var s in c.a) a[s] = (a[s] || 1) * c.a[s]; e.atk *= D.e.atk; e.hp *= D.e.hp; });
  return { a: a, e: e, n: n };
};
DS.dealApply = function (sim, list) {
  var m = DS.dealMul(list); if (!sim || !m.n) return null;
  sim.tac = { a: m.a, e: { atk: m.e.atk } }; sim.dealN = m.n;
  var hk = m.e.hp, up = function (u) { if (u && u.side === 'enemy' && !u._dealHp) { u._dealHp = 1; u.mhp = Math.round(u.mhp * hk); u.hp = Math.round(u.hp * hk); } };
  sim.units.forEach(up);
  var a0 = sim.add; sim.add = function (s) { var u = a0.call(this, s); up(u); return u; };
  return m;
};

DS.dealOffer = function (run, rnd) {
  var have = (run && run.deals) || [], pool = KEYS.filter(function (k) { return cnt(have, k) < D.max; }), out = []; rnd = rnd || Math.random;
  while (pool.length && out.length < 3) out.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
  return out;
};
DS.dealGold = function (s, n) { return n > 0 && DS.scnGold ? Math.max(1, Math.round(DS.scnGold(s) * D.gold * n)) : 0; };
if (typeof document === 'undefined' || !DS.ui || !DS.G) return;

var U = DS.ui, G = DS.G, esc = U.esc;
function calm() { return (U.calm && U.calm()) || (DS.cineMode && DS.cineMode() === 'off'); }
function emb(c, sz) { return '<svg viewBox="0 0 32 32" width="' + sz + '" height="' + sz + '" aria-hidden="true"><path d="' + c.p + '" fill="currentColor"/></svg>'; }

function embRich(c, k) {
  var id = 'dg' + k;
  return '<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity=".72"/></linearGradient></defs>' +
    '<circle cx="24" cy="24" r="22.4" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width=".9" stroke-dasharray=".6 3"/>' +
    '<circle cx="24" cy="24" r="18.6" fill="rgba(0,0,0,.3)" stroke="currentColor" stroke-opacity=".75" stroke-width="1"/>' +
    '<path d="M24 .6l1.7 2.9-1.7 2.9-1.7-2.9zM24 41.6l1.7 2.9-1.7 2.9-1.7-2.9zM.6 24l2.9-1.7 2.9 1.7-2.9 1.7zM41.6 24l2.9-1.7 2.9 1.7-2.9 1.7z" fill="currentColor"/>' +
    '<g transform="translate(11.8 11.4) scale(.76)"><path d="' + c.p + '" fill="#000" fill-opacity=".5" transform="translate(0 1.8)"/><path d="' + c.p + '" fill="url(#' + id + ')"/><path d="' + c.p + '" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".9" stroke-linejoin="round"/></g></svg>';
}
function chip() {
  var host = document.getElementById('s-game'), run = G.pitRun, n = run && !run.fin && G.scn && G.scn.pit && run.deals ? run.deals.length : 0, el = document.getElementById('dealchip');
  if (!host) return;
  if (!n) { if (el) el.hidden = true; return; }
  if (!el) { el = document.createElement('button'); el.id = 'dealchip'; el.type = 'button'; host.appendChild(el); el.addEventListener('click', function () { DS.dealList(); }); }
  el.hidden = false; el.innerHTML = '<i aria-hidden="true"></i>거래 <b class="num">' + n + '</b>'; el.setAttribute('aria-label', '어스름의 거래 ' + n + '장. 누르면 모은 것을 본다');
}
function sumLines(list) {
  var h = '';
  KEYS.forEach(function (k) { var n = cnt(list, k), c = D.up[k]; if (n) h += '<li style="--c:' + c.c + '"><i>' + emb(c, 22) + '</i><b>' + esc(c.n) + '</b><span>' + esc(c.t) + '</span><em class="num">' + n + '겹</em></li>'; });
  return h;
}
function pct(x) { return Math.round((x - 1) * 100); }
DS.dealList = function () {
  var run = G.pitRun, list = (run && run.deals) || [], m = DS.dealMul(list); if (!m.n) return null;
  return U.overlay('<div class="result deal deal-list">' + U.navTitle('<p class="eyebrow">바닥 없는 갱도</p>') + '<h2 class="deal-h">모은 거래 ' + m.n + '장</h2><ul class="deal-sum">' + sumLines(list) + '</ul>' +
    '<p class="deal-cost">적의 공격 +' + pct(m.e.atk) + '%, 체력 +' + pct(m.e.hp) + '%. 층 골드 +' + Math.round(D.gold * 100 * m.n) + '%</p>' +
    '<p class="deal-note">이번 갱도가 끝나면 모두 사라진다.</p><button class="btn gold wide" data-close>닫기</button></div>', 'center dealov');
};

DS.pitRecLast = 0;
function record(run, s) {
  if (run.recShown || !run.best0 || !(s.pit > run.best0)) return;
  run.recShown = 1; DS.pitRecLast = s.pit;
  if ((G.quiet && !DS.dealForce) || (DS.cineMode && DS.cineMode() === 'off')) return;
  var host = document.getElementById('s-game'); if (!host) return;
  var old = document.getElementById('pitnew'); if (old) old.remove();
  var el = document.createElement('div'); el.id = 'pitnew'; el.className = calm() ? 'calm' : ''; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<div><b>새 기록</b><span class="num">' + s.pit + '층</span></div>'; host.appendChild(el);
  setTimeout(function () { try { U.A('level'); } catch (x) {} }, 250);
  setTimeout(function () { if (el.parentNode) el.remove(); }, 2000);
}

DS.pitDealWin = function (run, s) {
  var sv = G.save; if (!run || !s || !sv) return;
  try { record(run, s); } catch (x) { if (DS.DEBUG) throw x; }
  if (!run.deals) run.deals = [];
  var g = DS.dealGold(s, run.deals.length);
  if (g) { sv.gold = (sv.gold || 0) + g; run.dealGold = (run.dealGold || 0) + g; }
  if (run.cleared % D.every !== 0 || run.dealOff) return;
  if (G.quiet && !DS.dealForce) return;
  var of = DS.dealOffer(run); if (!of.length) return;
  if (G.quiet) open(run, s, of); else setTimeout(function () { if (G.pitRun === run && !run.fin && run.rest) open(run, s, of); }, calm() ? 250 : 900);
};
DS.dealOpen = null;      // 지금 떠 있는 창 (시험)
function open(run, s, of) {
  var have = run.deals, m = DS.dealMul(have), cl = calm();
  var h = '<div class="result deal' + (cl ? ' calm' : '') + '"><i class="deal-fog" aria-hidden="true"></i><p class="eyebrow">' + s.pit + '층 아래, 어둠 속에서</p><h2 class="deal-h">어스름의 거래</h2>' +
    '<p class="deal-sub">어스름이 속삭인다. 한 장 받고 어깨를 조금만 빌려 달란다. 이번 갱도가 끝나면 도로 내린다.</p><div class="deal-row">';
  of.forEach(function (k, i) {
    var c = D.up[k], n = cnt(have, k);
    h += '<button class="dealc" data-deal="' + k + '" style="--i:' + i + ';--c:' + c.c + '" aria-pressed="false" aria-label="' + esc(c.n + '. ' + c.t) + '"><span class="dealc-in"><i class="deal-pip tl" aria-hidden="true">' + emb(c, 12) + '</i><i class="deal-pip br" aria-hidden="true">' + emb(c, 12) + '</i><i class="deal-ic">' + embRich(c, k) + '</i><b>' + esc(c.n) + '</b><span>' + esc(c.t) + '</span>' +
      '<small>' + (n ? n + '겹 → ' + (n + 1) + '겹' : '새 카드') + '</small></span></button>';
  });
  h += '</div><p class="deal-cost">받으면 적도 조금 세진다 (공격 +' + pct(D.e.atk) + '%, 체력 +' + pct(D.e.hp) + '%). 층 골드는 10% 는다.</p>' +
    (m.n ? '<p class="deal-have">지금 ' + m.n + '장을 들고 있다</p>' : '') +
    '<div class="deal-btns"><button class="btn gold wide" data-dealgo disabled>카드를 고른다</button><button class="lnk" data-dealskip>안 받고 내려간다</button></div></div>';
  var o = U.overlay(h, 'modal center dealov'), box = o.querySelector('.deal'), go = o.querySelector('[data-dealgo]'), skip = o.querySelector('[data-dealskip]'), sel = '', done = false, left = D.wait, touched = false;
  var cd = setInterval(function () {      // 손대지 않으면 저절로 지나간다
    if (!o.isConnected || done || touched) { clearInterval(cd); if (o.isConnected && !done) skip.textContent = '안 받고 내려간다'; return; }
    left--; skip.textContent = '안 받고 내려간다 (' + Math.max(0, left) + ')';
    if (left <= 0) { clearInterval(cd); done = true; run.dealOff = 1; o.close(); U.toast('거래를 지나쳤다. 이번 갱도에서는 더 묻지 않는다', 2400); }
  }, 1000);
  skip.textContent = '안 받고 내려간다 (' + left + ')';
  DS.dealOpen = o; o.onclose = function () { if (DS.dealOpen === o) DS.dealOpen = null; };
  if (!cl) { U.A('swell'); of.forEach(function (k, i) { setTimeout(function () { if (o.isConnected) U.A('tap'); }, 380 + i * 170); }); }
  o.addEventListener('click', function (e) {
    if (done) return;
    touched = true;
    var cb = e.target.closest('[data-deal]');
    if (cb) {
      sel = cb.dataset.deal; U.A('tap');
      [].forEach.call(o.querySelectorAll('.dealc'), function (b) { var on = b === cb; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      go.disabled = false; go.textContent = '「' + D.up[sel].n + '」 받는다'; return;
    }
    if (e.target.closest('[data-dealskip]')) { done = true; U.A('cancel'); o.close(); U.toast('거래를 지나쳤다', 1400); return; }
    if (e.target.closest('[data-dealgo]') && sel) {
      done = true; take(run, sel);
      var card = o.querySelector('.dealc.on'); box.classList.add('took'); if (card) card.classList.add('took');
      setTimeout(function () { o.close(); }, cl ? 60 : 720);
    }
  });
  return o;
}
function take(run, k) {
  var c = D.up[k]; if (!c || G.pitRun !== run) return;
  run.deals.push(k); DS.dealLast = { key: k, n: run.deals.length };
  U.A('level'); if (U.haptic) U.haptic(18);
  setTimeout(function () { if (G.pitRun === run && !run.fin && U.vban) U.vban('wave', '「' + c.n + '」', c.t + (cnt(run.deals, k) > 1 ? ', ' + cnt(run.deals, k) + '겹' : ''), calm() ? 1100 : 1500); }, calm() ? 80 : 760);
  chip();
}
DS.dealTake = function (k) { var run = G.pitRun; if (!run || run.fin || !D.up[k]) return false; if (!run.deals) run.deals = []; if (cnt(run.deals, k) >= D.max) return false; take(run, k); return true; };

setInterval(function () { try { chip(); } catch (x) {} }, 500);

var pr0 = DS.pitRunResult;
if (pr0) DS.pitRunResult = function (run, cb) {
  var r = pr0.apply(this, arguments);
  try {
    var n = run && run.deals ? run.deals.length : 0;
    if (n) { var ov = document.querySelectorAll('.ov .result.pitres'), box = ov[ov.length - 1], kv = box && box.querySelector('.kv'); if (kv) kv.insertAdjacentHTML('beforeend', '<span>어스름의 거래</span><b class="num dealkv">' + n + '장' + (run.dealGold ? ', 골드 +' + U.fmtN(run.dealGold) : '') + '</b>'); }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
})();








(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
var EN = DS.ENEMIES, BO = DS.BOSSES, SK = DS.SKILLS; if (!EN || !BO || !SK || !DS.pit) return;


SK.e_chomp = SK.e_chomp || { name: '덥석', tick: 40, rng: [1, 1], tg: 'enemy', fx: 'slash', cd: 6, eff: [{ t: 'dmg', m: 1.5 }, { t: 'status', s: 'slow', dur: 3 }] };
EN.goldSlime = { name: '금빛 별똥', kind: 'beast', mt: 'foot', sprite: 'goldSlime', skills: ['e_mirage'],
  base: { hp: 54, atk: 9, def: 12, mag: 0, res: 10 }, grow: { hp: 5.0, atk: 0.9, def: 1.5, mag: 0, res: 1.2 }, spd: 14, mv: 0.7, rng: [1, 1], atk: 'melee', info: '단단하고 잽싸다. 잡으면 골드를 쏟는다.' };
EN.mimic = { name: '빵 상자 도깨비', kind: 'beast', mt: 'foot', sprite: 'mimic', skills: ['e_chomp'],
  base: { hp: 80, atk: 17, def: 9, mag: 0, res: 6 }, grow: { hp: 7.2, atk: 1.5, def: 1.2, mag: 0, res: 0.8 }, spd: 9, mv: 1.2, rng: [1, 1], atk: 'melee', info: '빵 상자인 척한다. 입이 크다. 잡으면 골드가 쏟아진다.' };
DS.PIT_ONLY = { goldSlime: 8, mimic: 14 };      // 갱도 전용 몬스터 → 골드 배율


var REF = EN.golem, RL = 72, R2 = function (v) { return Math.round(v * 100) / 100; };
function stat(e, n) { return e.base[n] + e.grow[n] * (RL - 1); }

function mulOf(like, p) {
  var e = EN[like], o = {}; p = p || {};
  o.hp = R2((p.hp || 1) * stat(REF, 'hp') * 2.8 / stat(e, 'hp'));
  var at = (p.atk || 1) * stat(REF, 'atk') * 1.15;
  if (stat(e, 'atk') > 40) o.atk = R2(at / stat(e, 'atk'));
  if (stat(e, 'mag') > 20) o.mag = R2(at * (p.mag || 1) / stat(e, 'mag'));
  o.def = R2((p.def || 1) * stat(REF, 'def') * 1.15 / stat(e, 'def'));
  o.res = R2((p.res || 1) * stat(REF, 'res') * 3.0 / stat(e, 'res'));
  o.spd = R2((p.spd || 1) * REF.spd * 1.2 / e.spd);
  return o;
}
var ENR = function (add, say, th) { return { th: th || 0.4, atk: 0.12, spd: 0.15, add: add, say: say || '격노' }; };
function boss(key, o, p) { o.mul = mulOf(o.like, p); if (o.guard == null) o.guard = 4; if (o.sz) { o.sprite = 'bb_' + key; o.pal = ''; } else { o.sprite = o.sprite || 'b_brute'; o.pal = key; } if (!BO[key]) BO[key] = o; }

boss('pc_gobK', { name: '꺽다리', title: '그늘 굴지기', like: 'orc', skills: ['b_charge', 'b_howl', 'e_smash'] }, { def: 0.9, res: 0.9, spd: 1.1 });
boss('pc_wetK', { name: '고인 물', title: '물 고인 굴지기', like: 'stormcaller', sprite: 'b_caster', mt: 'swim', passive: 'marine', kind: 'spirit', skills: ['b_tide', 'e_soak', 'e_chain'] }, { hp: 0.95, def: 0.75, res: 1.4, spd: 1.1 });
boss('pc_iceK', { name: '서리지기', title: '얼음 굴지기', like: 'iceGolem', skills: ['b_boulder', 'b_harden', 'bb_stomp'], aura: { s: 'slow', r: 1, dur: 3 } }, { res: 1.1 });
boss('pc_lavaK', { name: '불지기', title: '쇳물 굴지기', like: 'salamander', tags: ['fire'], passive: 'fireborn', skills: ['b_erupt', 'e_firewall', 'e_smash'], aura: { s: 'burn', r: 1, p: 2, dur: 4 } }, { def: 0.85, res: 1.2, mag: 0.8 });
boss('pc_tombK', { name: '관지기', title: '잊힌 무덤의 굴지기', like: 'mummy', tags: ['undead'], skills: ['b_sumSkel', 'b_spikes', 'b_curse', 'e_poison'] }, { hp: 1.05, atk: 0.95, def: 0.9, res: 1.1 });
boss('pc_gemK', { name: '수정지기', title: '수정 굴지기', like: 'golem', skills: ['b_boulder', 'b_harden', 'b_cavein'] }, { hp: 0.95, def: 1.1, res: 1.2 });
boss('pc_sandK', { name: '모래지기', title: '모래 굴지기', like: 'scorpion', sprite: 'b_beast', skills: ['b_spikes', 'b_pounce', 'e_poison'] }, { atk: 1.05, def: 0.9, spd: 1.1 });
boss('pc_rotK', { name: '역병지기', title: '썩은 굴지기', like: 'cultist', sprite: 'b_witch', skills: ['b_cloud', 'b_plague', 'b_curse'] }, { atk: 0.95, def: 0.75, res: 1.4 });
boss('pc_bloodK', { name: '피지기', title: '붉은 굴지기', like: 'demon', sprite: 'b_demon', tags: ['demon'], skills: ['b_cross', 'b_breath', 'e_smash'] }, { atk: 0.92, mag: 0.6 });
boss('pc_duskK', { name: '그림자지기', title: '어스름 굴지기', like: 'shade', sprite: 'b_caster', tags: ['demon'], skills: ['e_shadow', 'b_scythe', 'b_blink'] }, { hp: 0.9, def: 0.85, res: 1.3, spd: 1.1 });

boss('pc_gobL', { name: '그늘 임금 뚝심', title: '그늘 굴의 주인', like: 'orc', sz: [2, 2], skills: ['b_sumGob', 'bb_rush', 'b_howl', 'bb_stomp', 'e_smash'], enr: ENR(['bu_cataclysm'], '임금이 방망이를 고쳐 쥔다') }, { hp: 1.2, atk: 1.08, def: 0.95, res: 0.9, spd: 1.05 });
boss('pc_wetL', { name: '늪 임금 꾸룩', title: '물 고인 굴의 주인', like: 'toad', sz: [2, 2], mt: 'swim', passive: 'marine', skills: ['bb_pool', 'b_venom', 'bb_slam'], enr: ENR(['bu_plague'], '울음주머니가 부푼다') }, { hp: 0.82, atk: 0.9, def: 0.9, res: 1.1, mag: 0.75 });
boss('pc_iceL', { name: '얼음 구렁이 시리', title: '얼음 굴의 주인', like: 'iceThorn', sz: [4, 2], kind: 'beast', mv: 1.1, skills: ['bb_frostbreath', 'bb_burrow', 'bb_tail', 'b_frost'], enr: ENR(['bu_glacier'], '굴이 통째로 언다', 0.35) }, { hp: 0.95, def: 0.95, res: 0.8, mag: 0.75, spd: 0.95 });
boss('pc_lavaL', { name: '쇳물 거인 부글', title: '쇳물 굴의 주인', like: 'magma', sz: [2, 2], kind: 'giant', tags: ['fire'], passive: 'fireborn', skills: ['b_erupt', 'bb_slam', 'bb_meteor', 'e_smash'], enr: ENR(['bu_inferno'], '쇳물이 넘친다') }, { hp: 0.9, atk: 0.95, res: 0.8, mag: 0.7 });
boss('pc_tombL', { name: '관 임금 잠꼬대', title: '잊힌 무덤의 주인', like: 'boneCaller', sz: [1, 2], kind: 'spirit', tags: ['undead'], dtype: 'magic', rng: [1, 3], atk: 'bolt', skills: ['b_sumSkel', 'b_curse', 'b_dark', 'bb_bonebreath'], enr: ENR(['bu_tomb'], '관 뚜껑이 모두 열린다') }, { def: 0.8, res: 1.3, spd: 1.05 });
boss('pc_gemL', { name: '천 개의 눈', title: '수정 굴의 주인', like: 'spireEye', sz: [2, 2], mt: 'fly', tags: ['fly'], dtype: 'magic', rng: [1, 3], atk: 'bolt', skills: ['b_cross', 'b_meteor', 'b_fire'], enr: ENR(['bu_tomb'], '눈이 모두 뜬다') }, { hp: 0.8, atk: 0.68, def: 0.75, res: 1.3 });
boss('pc_rotL', { name: '파리 어미 윙윙', title: '썩은 굴의 주인', like: 'demon', sz: [2, 2], mt: 'fly', tags: ['demon', 'fly'], skills: ['b_sumImp', 'b_cloud', 'bb_wing', 'b_plague', 'e_smash'], enr: ENR(['bu_plague'], '알이 한꺼번에 깬다', 0.35) }, { hp: 0.95, mag: 0.6, def: 0.9, res: 1.0 });
boss('pc_bloodL', { name: '굴 용 아가리', title: '붉은 굴의 주인', like: 'demon', sz: [4, 2], kind: 'beast', tags: ['demon'], skills: ['bb_firebreath', 'bb_wing', 'bb_tail', 'b_sumImp'], enr: ENR(['bu_inferno'], '아가리가 끝까지 벌어진다', 0.35) }, { hp: 0.85, atk: 0.95, mag: 0.6, res: 0.9 });
boss('pc_duskL', { name: '낫 든 그림자', title: '어스름 굴의 주인', like: 'demon', sz: [2, 2], kind: 'spirit', tags: ['demon'], skills: ['b_scythe', 'b_dark', 'b_sumGhost', 'e_drain'], enr: ENR(['bu_dusk'], '등불이 모두 꺼진다', 0.35) }, { hp: 0.85, atk: 0.92, mag: 0.6, def: 0.9, res: 1.2 });
if (BO.pitGolem) BO.pitGolem.title = '버려진 갱도의 주인'; if (BO.pitWorm) BO.pitWorm.title = '모래 굴의 주인';
if (DS.BIG_BOSSES) DS.BIG_BOSSES = Object.keys(BO).filter(function (k) { return BO[k].sz && (BO[k].sz[0] > 1 || BO[k].sz[1] > 1); });


var LB = {
  pc_gobK: ['그늘 굴지기', '통행세다. 없으면 돌아가라.', '거스름돈은… 없다…'],
  pc_wetK: ['물 고인 굴지기', '(물이 일어선다. 젖은 발자국이 이쪽으로 온다.)', '(물이 도로 눕는다.)'],
  pc_iceK: ['얼음 굴지기', '(얼음 기둥이 고개를 돌린다.)', '(금이 간다. 조용히 무너진다.)'],
  pc_lavaK: ['쇳물 굴지기', '불 꺼뜨리지 마라. 천 년째 내가 본다.', '이제… 네가 봐라…'],
  pc_tombK: ['잊힌 무덤의 굴지기', '조용히 해라. 다들 겨우 잠들었다.', '이제… 나도 좀… 눕자…'],
  pc_gemK: ['수정 굴지기', '(빛나는 돌덩이가 일어선다. 만지지 말라는 뜻이다.)', '(빛이 꺼진다. 그냥 돌이다.)'],
  pc_sandK: ['모래 굴지기', '(모래가 솟는다. 집게가 먼저 나온다.)', '(모래 속으로 꺼진다.)'],
  pc_rotK: ['썩은 굴지기', '기침 한 번만 하고 가라. 금방 옮는다.', '약은… 안 듣는다…'],
  pc_bloodK: ['붉은 굴지기', '여기까지 내려온 놈은 오랜만이군.', '위로… 가져가라…'],
  pc_duskK: ['어스름 굴지기', '(네 그림자가 너보다 먼저 움직인다.)', '(그림자가 제자리로 돌아온다.)'],
  pc_gobL: ['그늘 굴의 주인', '여기 금은 다 내 거다. 네 주머니 것도 포함이다.', '왕관은… 놓고 가라… 빌린 거다…'],
  pc_wetL: ['물 고인 굴의 주인', '(늪이 운다. 한 번 울 때마다 물이 찬다.)', '(큰 물방울 하나가 터진다.)'],
  pc_iceL: ['얼음 굴의 주인', '(얼음 밑에서 긴 것이 돈다. 한 바퀴가 굴 전체다.)', '(얼음이 갈라지고, 다시 언다.)'],
  pc_lavaL: ['쇳물 굴의 주인', '식기 전에 쳐라. 그게 쇳물 굴 법이다.', '잘… 벼렸다…'],
  pc_tombL: ['잊힌 무덤의 주인', '누가 깨웠나. 오 분만 더 잔다고 했다.', '오 분만… 더…'],
  pc_gemL: ['수정 굴의 주인', '(벽의 보석이 한꺼번에 깜빡인다. 모두 눈이다.)', '(눈이 하나씩 감긴다.)'],
  pc_rotL: ['썩은 굴의 주인', '(윙 소리가 굴을 채운다. 숨을 참아도 들린다.)', '(소리가 멎는다. 냄새는 남는다.)'],
  pc_bloodL: ['붉은 굴의 주인', '(굴인 줄 알았던 것이 입을 벌린다.)', '(굴이 다문다.)'],
  pc_duskL: ['어스름 굴의 주인', '등불을 켰구나. 꺼 주마.', '불은… 네가 들고 가라…']
};
if (DS.LORE) { DS.LORE.boss = DS.LORE.boss || {}; if (DS.LORE.boss.pitGolem) DS.LORE.boss.pitGolem.title = '버려진 갱도의 주인'; if (DS.LORE.boss.pitWorm) DS.LORE.boss.pitWorm.title = '모래 굴의 주인'; for (var lk in LB) if (!DS.LORE.boss[lk]) DS.LORE.boss[lk] = { title: LB[lk][0], say: LB[lk][1], last: LB[lk][2] }; }



var NAT = function (base, f) { return { base: base || '.', wall: 'M', f: f }; };
var CAVES = DS.CAVES = [
  { id: 'mine', n: '버려진 갱도', d: '탑의 뿌리를 따라 판 첫 굴. 곡괭이 소리가 아직 난다.', th: 'ruins', lay: ['hall', 'fort', 'gate', 'hall', 'hall'], mobs: ['skeleton', 'golem', 'darkMage', 'skelArcher', 'ghost'], keep: 'keeper', lord: 'pitGolem', tr: ['hard', 'swarm'], mk: 1, c: '#b9a88a' },
  { id: 'gob', n: '그늘 굴', d: '밑에서 올라온 그늘이 여기서 쉬어 간다. 통행세도 받는다.', th: 'canyon', lay: ['cave'], cav: NAT('.', [['h', 0.62, 3], ['M', 0.82, 3], ['p', 0.9, 2, 5, 14]]), mobs: ['goblin', 'gobArcher', 'gobShaman', 'gobRider', 'rockOrc', 'boomer'], keep: 'pc_gobK', lord: 'pc_gobL', tr: ['swarm', 'fast'], mk: 1.06, c: '#8fc46a' },
  { id: 'wet', n: '물 고인 굴', d: '대청호의 밑바닥이 샌다. 물 밑에서 뭔가 본다.', th: 'swamp', lay: ['cave'], cav: NAT('.', [['s', 0.6, 3], ['w', 0.74, 4, 4, 15]]), mobs: ['lizard', 'toad', 'leech', 'stormcaller', 'crab'], keep: 'pc_wetK', lord: 'pc_wetL', tr: ['venom', 'hard'], mk: 0.95, mkL: 0.9, c: '#6fb6c8' },
  { id: 'ice', n: '얼음 굴', d: '얼어붙은 온천의 지하실이다. 미끄러지면 끝이다.', th: 'snow', lay: ['cave'], cav: NAT('.', [['i', 0.5, 4], ['w', 0.78, 3, 4, 15], ['p', 0.87, 2, 4, 15]]), mobs: ['iceGolem', 'frostWisp', 'iceThorn', 'ghost', 'skelGuard'], keep: 'pc_iceK', lord: 'pc_iceL', tr: ['rime', 'hard'], mk: 1, c: '#a8dcf0' },
  { id: 'lava', n: '쇳물 굴', d: '원동 대장간의 지하실이다. 불이 아직 안 꺼졌다.', th: 'lava', lay: ['cave'], cav: NAT('.', [['L', 0.66, 3, 4, 15], ['h', 0.72, 4], ['M', 0.86, 3]]), mobs: ['salamander', 'magma', 'boomer', 'hellhound', 'emberSeer', 'cultist'], keep: 'pc_lavaK', lord: 'pc_lavaL', tr: ['ember', 'rage'], mk: 1, c: '#ff9a4a' },
  { id: 'tomb', n: '잊힌 무덤', d: '마루네 왕릉과 벽 하나 사이다. 여기는 아무도 안 잔다.', th: 'tomb', lay: ['hall', 'fort', 'hall', 'fort', 'hall'], mobs: ['mummy', 'skelGuard', 'boneCaller', 'banshee', 'scorpion', 'skeleton'], keep: 'pc_tombK', lord: 'pc_tombL', tr: ['swarm', 'elite'], mk: 1, c: '#d8c088' },
  { id: 'gem', n: '수정 굴', d: '별이 박힌 돌이 자란다. 빛나는 것이 다 별은 아니다.', th: 'moon', lay: ['cave'], cav: NAT('.', [['f', 0.68, 3], ['p', 0.86, 2, 4, 15], ['h', 0.74, 4]]), mobs: ['gargoyle', 'spireEye', 'golem', 'mistFake', 'shade', 'frostWisp'], keep: 'pc_gemK', lord: 'pc_gemL', tr: ['gold', 'hard'], mk: 0.95, mkL: 0.88, c: '#c9a0ff' },
  { id: 'sand', n: '모래 굴', d: '할아버지네 모래 대전의 밑이다. 서 있으면 가라앉는다.', th: 'desert', lay: ['cave'], cav: NAT('d', [['h', 0.64, 4], ['p', 0.87, 2, 5, 15], ['M', 0.86, 3]]), mobs: ['sandworm', 'scorpion', 'sandMage', 'mummy', 'gust'], keep: 'pc_sandK', lord: 'pitWorm', tr: ['fast', 'elite'], mk: 1.08, mkL: 1.15, c: '#e8c878' },
  { id: 'rot', n: '썩은 굴', d: '거인네 시장의 하수도다. 냄새가 먼저 온다. 그다음이 파리다.', th: 'plague', lay: ['cave'], cav: NAT('.', [['s', 0.58, 3], ['w', 0.82, 4, 4, 15], ['h', 0.76, 4]]), mobs: ['leech', 'toad', 'ghost', 'cultist', 'imp', 'mummy'], keep: 'pc_rotK', lord: 'pc_rotL', tr: ['venom', 'swarm'], mk: 1.08, c: '#a8c860' },
  { id: 'blood', n: '붉은 굴', d: '이천 년 전에 열 가문이 싸운 자리의 밑이다.', th: 'blood', lay: ['fort', 'hall', 'gate', 'fort', 'hall'], mobs: ['demon', 'hellhound', 'darkPriest', 'imp', 'darkKnight', 'gargoyle'], keep: 'pc_bloodK', lord: 'pc_bloodL', tr: ['rage', 'ember'], mk: 1.03, mkL: 0.9, c: '#e0606a' },
  { id: 'dusk', n: '어스름 굴', d: '어스름이 갇힌 데서 제일 가깝다. 등불이 스스로 꺼진다.', th: 'nether', lay: ['hall', 'fort', 'hall', 'fort', 'hall'], mobs: ['shade', 'banshee', 'ghost', 'darkMage', 'mistFake', 'spireEye'], keep: 'pc_duskK', lord: 'pc_duskL', tr: ['fast', 'rage'], mk: 0.95, mkL: 0.85, c: '#9a8cff' },
  { id: 'deep', n: '밑바닥', d: '여기가 바닥이라고 적혀 있다. 그 밑에 또 적혀 있다.', th: 'palace', lay: ['gate', 'fort', 'hall', 'gate', 'gate'], mobs: ['golem', 'demon', 'gargoyle', 'darkKnight', 'skelGuard', 'emberSeer', 'iceThorn'], keep: 'keeper', lord: 'pitTitan', tr: ['elite', 'hard'], mk: 1, c: '#f0c860' }
];
var LOOPN = ['', '깊은 ', '더 깊은 '];
DS.caveAt = function (f) {      // 층 → { C 굴, i 굴 번호(0부터, 돌아도 이어 센다), k 굴 안의 몇째 층(0~4), loop 몇 바퀴째, f0 · f1 그 굴의 첫 층 · 끝 층, name }
  f = DS.pitFloor(f);
  var i = Math.floor((f - 1) / 5), C = CAVES[i % CAVES.length], loop = Math.floor(i / CAVES.length);
  return { C: C, i: i, k: (f - 1) % 5, loop: loop, f0: i * 5 + 1, f1: i * 5 + 5, name: (loop < LOOPN.length ? LOOPN[loop] : (loop + 1) + '바퀴째 ') + C.n };
};



var TR = DS.CAVE_TR = {
  rage:  { n: '성난 층', d: '적의 공격이 15% 세다', e: { atk: 1.15 }, c: '#ff8a6a' },
  fast:  { n: '날랜 층', d: '적이 15% 더 자주 움직인다', e: { spd: 1.15 }, c: '#7fe0b0' },
  hard:  { n: '단단한 층', d: '적의 방어가 25% 높다', e: { def: 1.25 }, c: '#9fb4d8' },
  swarm: { n: '우글대는 층', d: '무리마다 하나씩 더 있다', size: 1, c: '#d0a8ff' },
  elite: { n: '정예의 층', d: '무리마다 정예가 하나 선다. 정예는 골드를 세 배 준다', elite: { hp: 1.7, atk: 1.2, gold: 3 }, c: '#ffb35a' },
  venom: { n: '독 고인 층', d: '바닥에 독웅덩이가 자꾸 생긴다', env: { k: 'poison', s: 'poison' }, c: '#9ccc3c' },
  ember: { n: '불길 이는 층', d: '바닥에서 불길이 자꾸 솟는다', env: { k: 'fire', s: 'burn' }, c: '#ff9a3c' },
  rime:  { n: '살얼음 층', d: '바닥에 서리가 자꾸 낀다. 밟으면 느려진다', env: { k: 'frost', s: 'slow' }, c: '#a8dcf0' },
  gold:  { n: '금맥 층', d: '층 골드가 절반 더. 적의 체력이 15% 많다', goldK: 1.5, hp: 1.15, good: 1, c: '#f6cf57' },
  chest: { n: '빵 상자 층', d: '빵 상자 도깨비가 숨어 있다. 잡으면 골드가 쏟아진다', add: ['mimic'], good: 1, c: '#f6cf57' },
  gslime:{ n: '금빛 층', d: '금빛 별똥 둘이 돌아다닌다. 잡으면 골드가 쏟아진다', add: ['goldSlime', 'goldSlime'], good: 1, c: '#f6cf57' }
};
var TR_ANY = ['rage', 'fast', 'hard', 'swarm', 'elite'], TR_GOOD = ['gold', 'chest', 'gslime'];
DS.CAVE_ENV = { every: 6, n: 5, dur: 7, p: 2, first: 4 };      // 바닥의 위험: every 초마다 n 칸 · dur 초 남는다 · 초마다 체력의 p%

DS.caveTraits = function (i, seed) {
  var C = CAVES[i % CAVES.length], rnd = DS.rng((Math.imul((seed || 0) + 1, 2654435761) ^ Math.imul(i + 1, 40503) ^ 0x5bd1e995) >>> 0), pick = function (a) { return a[Math.floor(rnd() * a.length)]; };
  rnd(); rnd(); rnd();
  var a = rnd() < 0.7 ? C.tr[0] : C.tr[1], rest = TR_ANY.filter(function (k) { return k !== a; }), b = pick(rest), good = rnd() < 0.62 ? pick(TR_GOOD.filter(function (k) { return k !== a; })) : null;
  var c = good || pick(rest.filter(function (k) { return k !== b; })), out = [a, b, c], j, t, q;
  for (j = 2; j > 0; j--) { q = Math.floor(rnd() * (j + 1)); t = out[j]; out[j] = out[q]; out[q] = t; }
  return out;
};
DS.pitSeed = 0;      // 걷는 판이 없을 때의 씨앗 (0 = 굴 번호로 정해진 것). 걷는 판은 제 씨앗(G.pitRun.seed)을 쓴다


var pit1 = DS.pit;
DS.pit = function (f, seed) {
  var s = pit1(f), A = DS.caveAt(s.pit), C = A.C, k = A.k, M = C.mobs.filter(function (m) { return EN[m]; }), mobs = [], j;
  for (j = 0; j < 4 && j < M.length; j++) mobs.push(M[(k + j) % M.length]);
  s.cave = C.id; s.caveN = A.name; s.caveK = k; s.caveI = A.i; s.caveC = C.c;
  s.theme = C.th; s.layout = C.lay[k % C.lay.length]; s.cav = s.layout === 'cave' ? C.cav : null;
  s.mobs = mobs; s.mobK = (k === 4 && C.mkL) || C.mk || 1;      // mkL: 주인 층의 무리 세기 (주인 곁을 지키는 무리까지)
  s.boss = k === 4 ? C.lord : C.keep;
  s.outro = [josa(BO[s.boss] ? BO[s.boss].name : '굴지기') + ' 무너졌다. 아래로 가는 길이 드러났다. 바닥은 아직이다.'];
  var run = DS.G && DS.G.pitRun, sd = seed != null ? seed : run && !run.fin ? run.seed || 0 : DS.pitSeed;      // 걷는 판이 있으면 그 판의 씨앗
  var svp = DS.G && DS.G.save;
  if (seed == null && svp && run && !run.fin && run.seed && s.pit > (+svp.pitBest || 0)) {      // 5.2.0: 아직 못 깬 층의 성질은 저장마다 정해져 있다 (나갔다 다시 들어와 성질을 다시 뽑을 수 없다). 깬 층은 판마다 다르다
    if (!(svp.pitSd > 0)) svp.pitSd = 1 + Math.floor(Math.random() * 1e9);
    sd = 1 + ((Math.imul(svp.pitSd | 0, 2654435761) ^ Math.imul(A.i + 1, 40503)) >>> 0) % 999999937;
  }
  var tk = k >= 1 && k <= 3 ? DS.caveTraits(A.i, sd)[k - 1] : null;
  if (tk && TR[tk] && TR[tk].good && run && !run.fin && seed == null && run.f0 > 1 && s.pit === run.f0) tk = null;      // 5.2.0: 이어서 시작한 첫 층에는 골드 성질이 붙지 않는다 (들어가서 골드만 줍고 나오기를 막는다)
  if (DS.pitForce && k >= 1 && k <= 3) tk = DS.pitForce.trait || null;      // 시험 · 재기: 성질을 하나로 못 박는다 ('' 이면 없음)
  var T = tk && TR[tk];
  if (T) { s.trait = tk; if (T.size) s.sizeAdd = T.size; if (T.goldK) s.goldK = T.goldK; }
  var wl = DS.pitWi(s.pit, sd); if (wl.length) s.wi = wl;      // 5.3.0: 굴의 넷째 층에는 위인이 길을 막는다
  return s;
};





DS.PIT_WI = { from: 9, steps: [[9, 1], [29, 2], [49, 3], [69, 4]], hp: 5, atk: 0.6, kp: 0.5, def: 1.1, exp: 5, gold: 8, uc: 50, sum: { hp: 0.12, atk: 0.5, life: 20 } };      // kp: 공격에 곱하는 층 배율의 지수 (1 = 그대로 · 0.5 = 제곱근)
DS.pitWiN = function (f) { var W = DS.PIT_WI, A = DS.caveAt(f), n = 0; if (A.k !== 3 || f < W.from) return 0; W.steps.forEach(function (st) { if (f >= st[0]) n = st[1]; }); return n; };
DS.pitWi = function (f, seed) {
  var n = DS.pitWiN(f), L = DS.WI_LIST || [], out = []; if (!n || !L.length) return out;
  var rnd = DS.rng((Math.imul((seed || 0) + 7, 2246822519) ^ Math.imul(f + 3, 3266489917)) >>> 0), i, g = 0; rnd(); rnd();
  while (out.length < n && g++ < 60) { var w = L[Math.floor(rnd() * L.length) % L.length]; if (w && DS.CLASSES[w.cls] && out.indexOf(w.id) < 0) out.push(w.id); }
  return out;
};

function wiFoe(id, s, at, n) {
  var w = DS.WI && DS.WI[id], W = DS.PIT_WI, C = w && DS.CLASSES[w.cls]; if (!w || !C) return null;
  var L = s.L, Lc = Math.min(100, L), ch = { id: 0, cls: w.cls, L: Lc }, st = DS.charStats(ch), K = DS.pitK(s.pit) * ((s.mobK || 1) > 1 ? Math.sqrt(s.mobK) : 1);
  var ref = DS.enemySpec(s.mobs[0], L, { diff: s.diff || 1 });
  var foe = { id: 'pw' + n, side: 'enemy', role: 'cmd', type: 'wi_' + id, name: w.n, title: w.t, L: L, tier: DS.tierOfL(L), cls: w.cls, look: [w.cls, Math.min(10, DS.tierOfL(L))], wiShow: id, wiFoe: id, pitWi: 1, pitElite: 1,
    hp: Math.round(st.hp * W.hp * K), mhp: Math.round(st.hp * W.hp * K), mp: st.mp, mmp: st.mp, atk: Math.round(st.atk * W.atk * Math.pow(K, W.kp)), mag: Math.round(st.mag * W.atk * Math.pow(K, W.kp)), def: Math.round(st.def * W.def), res: Math.round(st.res * W.def),
    spd: st.spd, mv: C.mv, mt: C.mt, rng: st.rng.slice(), atkKind: C.atk, dtype: C.dtype, kind: C.kind, tags: (C.tags || []).slice(), basic: C.basic || 1, passive: C.passive, skills: DS.charSkills(ch).slice(),
    drain: st.drain, crit: st.crit, ult: 'w_' + id, ultP: 1, ultR: 1, uc: W.uc, auto: true, grp: at.grp, x: at.x, y: at.y + 1 + (n >> 1), exp: Math.round((ref.exp || 0) * W.exp), gold: Math.round((ref.gold || 0) * W.gold), info: w.t };
  return DS.wiStatApply ? DS.wiStatApply(foe, id) : foe;      // 위인의 특색 (wi_stats.js): 적으로 서도 같은 사람이다. 곱이 1 이라 층의 세기는 평균해서 그대로
}

function josa(w) { var c = w.charCodeAt(w.length - 1); return w + (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? '이' : '가'); }
var sg0 = DS.scnGold;
if (sg0) DS.scnGold = function (s) { var g = sg0(s); return s && s.pit && s.goldK ? Math.round(g * s.goldK) : g; };

var bs1 = DS.buildScenario;
if (bs1) DS.buildScenario = function (s, partyN, heroCls, forceDiff) {
  var r = bs1(s, partyN, heroCls, forceDiff), T = (s && s.pit && s.trait && TR[s.trait]) || null, WL = (s && s.pit && s.wi) || [];
  if ((!T && !WL.length) || !r || !r.units) return r;
  var seen = {}, posts = {};
  r.units.forEach(function (u) {
    if (u.side !== 'enemy') return;
    if (/^g\d/.test(u.grp || '')) { if (!posts[u.grp]) posts[u.grp] = u; }
    if (!T) return;
    if (T.hp) { u.hp = u.mhp = Math.round(u.hp * T.hp); }
    if (T.elite && /^g\d/.test(u.grp || '') && !seen[u.grp]) {
      seen[u.grp] = 1; u.hp = u.mhp = Math.round(u.hp * T.elite.hp); u.atk = Math.round(u.atk * T.elite.atk); u.mag = Math.round(u.mag * T.elite.atk); u.gold = Math.round(u.gold * T.elite.gold); u.name = '정예 ' + u.name; u.pitElite = 1;
    }
  });
  WL.forEach(function (id, n) { var p = posts[['g1', 'g2', 'g0'][n % 3]] || posts.g0 || posts.g1 || posts.g2, u = p ? wiFoe(id, s, p, n) : null; if (u) r.units.push(u); });
  ((T && T.add) || []).forEach(function (type, n) {
    var g = ['g1', 'g0', 'g2'][n % 3], p = posts[g] || posts.g0; if (!p || !EN[type]) return;
    var u = r.mk(type, { x: p.x, y: p.y + 1, grp: g, L: s.L }); u.gold = Math.round(u.gold * (DS.PIT_ONLY[type] || 1)); u.pitRare = 1; r.units.push(u);
  });
  return r;
};

DS.caveApply = function (sim, s) {
  if (sim && s && s.pit && s.wi && s.wi.length && !sim._wiThink) {
    sim._wiThink = 1; var th0 = sim.think, NOINV = {}, mk0 = sim.mk;

    sim.mk = function (type, q) {
      var M = type && !EN[type] && DS.MERCS && DS.MERCS[type]; if (!M) return mk0.apply(this, arguments);
      var w = null, i, us = this.units, Sm = DS.PIT_WI.sum; q = q || {};
      for (i = 0; i < us.length; i++) if (us[i].wiFoe && !us[i].dead && (!w || (us[i].x === q.x && us[i].y === q.y))) w = us[i];
      if (!w) w = { L: s.L, mhp: 1000, atk: 100, mag: 100, def: 50, res: 50 };
      var a = Math.round(Math.max(w.atk, w.mag) * Sm.atk);
      return { side: 'enemy', role: 'summon', type: type, name: M.name, L: w.L, look: [type, 1], hp: Math.round(w.mhp * Sm.hp), mhp: Math.round(w.mhp * Sm.hp), mp: 0, mmp: 0, atk: a, mag: a, def: Math.round(w.def * 0.9), res: Math.round(w.res * 0.7),
        spd: M.spd, mv: M.mv, mt: M.mt, rng: M.rng.slice(), atkKind: M.atk, dtype: M.dtype, kind: M.kind, tags: (M.tags || []).slice(), life: Sm.life, x: q.x, y: q.y, grp: q.grp };
    };
    sim.think = function (u) {
      if (!u.wiFoe || !u.aggro || u.veil || u.dead) return th0.call(this, u);
      u.idle = false;
      if (u.wiSay) { var q0 = u.wiSay; u.wiSay = ''; this.say(u, q0); }      // 싸움이 붙으면 제 말 한마디
      var al = this.allies(), f = null, fd = 1e9, i, inv0 = this.inv;
      for (i = 0; i < al.length; i++) { var d = Math.abs(al[i].x - u.x) + Math.abs(al[i].y - u.y); if (!al[i].veil && d < fd) { fd = d; f = al[i]; } }
      this.inv = NOINV;
      try { if (f && DS.arenaUltTry && DS.arenaUltTry(this, u, f)) return; return this.aiCmd(u); } finally { this.inv = inv0; }
    };
    sim.units.forEach(function (u) { var w = u.wiFoe && DS.WI[u.wiFoe]; if (w && w.q) u.wiSay = w.q; });
  }
  var T = s && s.pit && s.trait && TR[s.trait]; if (!sim || !T) return null;
  if (T.e) { var tc = sim.tac = sim.tac || {}, e = tc.e = tc.e || {}; for (var k in T.e) e[k] = (e[k] || 1) * T.e[k]; }
  if (T.env) sim.env = { k: T.env.k, s: T.env.s, t: DS.CAVE_ENV.first };
  sim.trait = s.trait;
  return T;
};

var P = DS.Sim && DS.Sim.prototype;
if (P) P.envTick = function (dt) {
  var E = this.env, K = DS.CAVE_ENV; if (!E || this.result || !this.combat) return;
  E.t -= dt; if (E.t > 0) return;
  E.t += K.every;
  var self = this, al = [], en = [], tiles = [], i, u, who = { side: 'env', id: 0 };
  for (i = 0; i < this.units.length; i++) { u = this.units[i]; if (u.dead) continue; if (u.side === 'ally') al.push(u); else if (u.side === 'enemy' && u.awake !== false) en.push(u); }
  if (!al.length) return;
  for (i = 0; i < K.n; i++) {
    var src = i < 3 || !en.length ? al[Math.floor(this.rand() * al.length)] : en[Math.floor(this.rand() * en.length)];
    var x = src.x + Math.floor(this.rand() * 5) - 2, y = src.y + Math.floor(this.rand() * 5) - 2;
    if (x < 0 || y < 0 || x >= this.w || y >= this.h || !this.pass('foot', x, y)) continue;
    this.hazAt(x, y, E.k, K.dur, K.p, E.s, who); tiles.push([x, y]);
  }
  if (tiles.length) { this.emit({ t: 'hazard', id: 0, k: E.k, tiles: tiles, dur: K.dur, env: 1 }); this.reDanger(); }
};

if (typeof document === 'undefined') return;


var AT = DS.artTools, KT = DS.artKit, B3 = DS.artBeasts, K5 = DS.art5Kit;
if (AT && KT && B3 && K5 && DS.BIGART) (function () {
  var part = AT.part, mute = AT.mute, blob = AT.blob, E = AT.E, RR = AT.RR, poly = AT.poly, line = AT.line, curve = AT.curve, dot = AT.dot, css = AT.css, lt = AT.lt, sh1 = AT.sh1, ink = AT.ink;
  var m = function (c) { return mute(c); }, fit = K5.fit, both = K5.both, crown = K5.crown, embers = K5.embers, M5 = K5.MON5 || {};
  var CLUB = { cat: 'club', kind: 'club', t: 4, m: ['#c8b080', '#8a7050', '#5a4430'], acc: '#6f4a2c', gem: '#ffd24a' }, AXE = { cat: 'axe', kind: 'axe', t: 6, m: ['#d8c8c8', '#8a5a5a', '#4a2a2e'], acc: '#3a2228', gem: '#ff4d6d' };
  function shards(col) { return function (g) { [[18, 26, -1], [44, 22, 1], [30, 12, 0], [47, 40, 1]].forEach(function (q) { part(g, function (g) { poly(g, [q[0] - 3, q[1] + 5, q[0] + q[2] * 2, q[1] - 7, q[0] + 3, q[1] + 5]); }, m(col), { sd: 0.8, hl: 0.8 }); }); }; }

  var KEEP = {
    pc_gobK: function (g, p, s) { KT.brute(g, { a: '#7fae52', A: '#4c7a36', b: '#6a4a2e', x: '#ffd24a' }, { head: 'orc', tusk: 1, weapon: CLUB }, p, s); },
    pc_wetK: function (g, p) { KT.waterSpirit(g, {}, p); dot(g, 32, 30, 15, 'rgba(110,220,170,.16)'); },
    pc_iceK: function (g, p, s) { B3.golem(g, { m: '#bfe6f6', M: '#7fb4d0', x: '#ffffff' }, s, p, null); shards('#e8f8ff')(g); },
    pc_lavaK: function (g, p, s) { KT.brute(g, { a: '#5a3a34', A: '#2e1c1c', b: '#3a2a26', x: '#fff0a0' }, { head: 'lava', lava: 1, glow: 1, cuff: '#2a2024' }, p, s); },
    pc_tombK: function (g, p) { KT.specter(g, { a: '#d8cfa8', A: '#a39a70', x: '#7fe3ff', z: '#2a2418' }, p, {}); for (var i = 0; i < 4; i++) curve(g, 19, 34 + i * 5, 31, 32 + i * 5 + (i & 1) * 2, 44, 35 + i * 5, css(m('#8a8060')), 0.8); },
    pc_gemK: function (g, p, s) { B3.golem(g, { m: '#b48ae6', M: '#7a56b4', x: '#7fe3ff' }, s, p, null); shards('#e6d0ff')(g); },
    pc_sandK: function (g, p) { KT.scorp(g, { a: '#d8b86a', A: '#a08440', x: '#ff4d6d' }, p, {}); },
    pc_rotK: function (g, p) { KT.specter(g, { a: '#7f8f3e', A: '#4a5a24', x: '#e6ff8a', z: '#141a0a' }, p, { mud: 1 }); dot(g, 24, 16, 2, css(m('#b6ff5a'), 0.6)); dot(g, 44, 12, 1.6, css(m('#b6ff5a'), 0.6)); },
    pc_bloodK: function (g, p, s) { KT.brute(g, { a: '#8a2a34', A: '#4a121c', b: '#2a1a20', x: '#ffd24a' }, { head: 'obs', obs: 1, glow: 1, weapon: AXE }, p, s); },
    pc_duskK: function (g, p) { KT.specter(g, { a: '#3a3350', A: '#1e1a30', x: '#b89cff', z: '#07060c' }, p, {}); line(g, [50, 38, 56, 14], css(m('#8a8aa0')), 1.3); part(g, function (g) { g.moveTo(56, 14); g.quadraticCurveTo(46, 8, 40, 15); g.quadraticCurveTo(48, 13, 56, 17); g.closePath(); }, m('#c8c8e0'), { sd: 0.6 }); }
  };
  var sp0 = DS.artSpec2;

  function goldSlimeP(g, pose, step) {
    var c = m('#f0c040'), sq = step ? 1.06 : pose === 'atk' ? 0.9 : pose === 'hit' ? 1.12 : 1;
    g.save(); g.translate(32, 61.5); g.scale(sq, 2 - sq); g.translate(-32, -61.5);
    part(g, function (g) { g.moveTo(12, 61); g.quadraticCurveTo(10, 44, 22, 36); g.quadraticCurveTo(30, 28, 34, 30); g.quadraticCurveTo(38, 26, 42, 32); g.quadraticCurveTo(54, 40, 52, 61); g.quadraticCurveTo(32, 63.6, 12, 61); g.closePath(); }, c, { sd: 5, hl: 1.6, gl: function (g) { E(g, 22, 42, 4, 2.4, -0.6); } });
    dot(g, 46, 50, 1.8, css(lt(c, 0.5), 0.8));
    KT.eye(g, 30, 47, 2.2, null, false); KT.eye(g, 40, 46.6, 2, null, false);
    curve(g, 33, 53, 35.4, 55, 37.6, 53, css(ink(c)), 0.8);
    part(g, function (g) { poly(g, [26, 31, 25, 23, 29, 27, 33, 20, 37, 27, 41, 23, 40, 31]); }, m('#fff0a0'), { sd: 0.8, hl: 1 });      // 작은 왕관
    [[16, 40], [50, 34], [44, 24]].forEach(function (q, i) { line(g, [q[0] - 2.4, q[1], q[0] + 2.4, q[1]], css(m('#ffffff'), 0.9), 0.8); line(g, [q[0], q[1] - 2.4, q[0], q[1] + 2.4], css(m('#ffffff'), 0.9), 0.8); });      // 반짝임
    g.restore();
  }
  function mimicP(g, pose, step) {
    var w = m('#8a5a30'), d = m('#5a3a1e'), gd = m('#e0b040'), open = pose === 'atk' ? 9 : pose === 'cast' ? 7 : step ? 5 : 3, bob = pose === 'hit' ? 2 : 0;
    part(g, function (g) { RR(g, 13, 40 + bob, 38, 20, 3); }, w, { sd: 3 });      // 몸통
    [[21, 40], [32, 40], [43, 40]].forEach(function (q) { line(g, [q[0], q[1] + bob + 2, q[0], 59 + bob], css(sh1(w)), 0.9); });
    part(g, function (g) { RR(g, 13, 43 + bob, 38, 3, 1); }, gd, { sd: 0.6 }); part(g, function (g) { RR(g, 13, 54 + bob, 38, 3, 1); }, gd, { sd: 0.6 });
    part(g, function (g) { g.moveTo(12, 40 + bob); g.lineTo(52, 40 + bob); g.lineTo(50, 44 + bob); g.lineTo(14, 44 + bob); g.closePath(); }, m('#3a0a14'), { sd: 0, hl: 0 });      // 입 속
    for (var i = 0; i < 6; i++) part(g, function (g) { var x = 15 + i * 6; poly(g, [x, 40 + bob, x + 3, 45.5 + bob, x + 6, 40 + bob]); }, m('#fff6e0'), { sd: 0.3, hl: 0, ln: 0.5 });      // 아랫니
    part(g, function (g) { g.moveTo(26, 42 + bob); g.quadraticCurveTo(34, 50 + bob + open * 0.3, 44, 46 + bob + open * 0.2); g.quadraticCurveTo(36, 44 + bob, 26, 42 + bob); g.closePath(); }, m('#e0525e'), { sd: 0.6 });      // 혀
    g.save(); g.translate(13, 40 + bob); g.rotate(-open * 0.03); g.translate(-13, -(40 + bob));
    part(g, function (g) { g.moveTo(12, 40 + bob - open); g.quadraticCurveTo(13, 22 + bob - open, 32, 21 + bob - open); g.quadraticCurveTo(51, 22 + bob - open, 52, 40 + bob - open); g.closePath(); }, w, { sd: 3, gl: function (g) { E(g, 22, 28 + bob - open, 5, 2, -0.3); } });      // 뚜껑
    part(g, function (g) { RR(g, 12, 35 + bob - open, 40, 3, 1); }, gd, { sd: 0.6 });
    for (i = 0; i < 6; i++) part(g, function (g) { var x = 15 + i * 6; poly(g, [x, 39.4 + bob - open, x + 3, 44 + bob - open, x + 6, 39.4 + bob - open]); }, m('#fff6e0'), { sd: 0.3, hl: 0, ln: 0.5 });      // 윗니
    part(g, function (g) { RR(g, 28.6, 31 + bob - open, 6.8, 7, 1.4); }, gd, { sd: 0.8, hl: 1 }); dot(g, 32, 34.6 + bob - open, 1.2, css(d));      // 자물쇠
    KT.eye(g, 23, 29 + bob - open, 2.2, '#ffd24a', true); KT.eye(g, 41, 29 + bob - open, 2.2, '#ffd24a', true);
    g.restore();
    part(g, AT.E ? function (g) { E(g, 20, 61, 5, 1.8); E(g, 44, 61, 5, 1.8); } : function () {}, d, { sd: 0.5, hl: 0 });      // 발
  }
  var SMALL = { goldSlime: goldSlimeP, mimic: mimicP };
  DS.artSpec2 = function (name, palKey, base) {
    if (SMALL[name]) return { lw: 16, draw: function (g, pose, step, mask) { if (mask) return; SMALL[name](g, pose, step); } };
    if (palKey && KEEP[palKey] && DS.BIG && DS.BIG[name]) return { lw: 24, olw: 1.25, draw: function (g, pose, step, mask) { if (mask) return; g.save(); g.translate(48, 95.5); g.scale(1.42, 1.42); g.translate(-32, -61.5); KEEP[palKey](g, pose, step); g.restore(); } };
    return sp0 ? sp0(name, palKey, base) : null;
  };
  if (DS.SPR) { if (!DS.SPR.goldSlime && DS.SPR.slime) DS.SPR.goldSlime = DS.SPR.slime; if (!DS.SPR.mimic && DS.SPR.golem) DS.SPR.mimic = DS.SPR.golem; }      // 예전 픽셀 그림에서는 닮은 몸으로
  if (DS.BPAL) {      // 예전 픽셀 그림의 굴지기 빛깔
    var PX = { pc_gobK: ['#6aa84f', '#3e7033', '#8a5a36', '#ffd24a'], pc_wetK: ['#4fb6d9', '#2a7fa3', '#d6fbff', '#1a4a66'], pc_iceK: ['#bfe6f6', '#7fb4d0', '#e8f8ff', '#ffffff'], pc_lavaK: ['#d9543a', '#8f2f24', '#ffb347', '#fff0a0'], pc_tombK: ['#d8d0bc', '#a39a84', '#7446ad', '#7fe3ff'],
      pc_gemK: ['#b48ae6', '#7a56b4', '#e6d0ff', '#7fe3ff'], pc_sandK: ['#d8b86a', '#a08440', '#8a5a36', '#ff4d6d'], pc_rotK: ['#7f8f3e', '#4a5a24', '#9ccc3c', '#e6ff8a'], pc_bloodK: ['#b02a3c', '#701627', '#1b1626', '#ffd24a'], pc_duskK: ['#3a3350', '#231d33', '#7fd6d0', '#b89cff'] };
    for (var pk in PX) if (!DS.BPAL[pk]) DS.BPAL[pk] = { a: PX[pk][0], A: PX[pk][1], b: PX[pk][2], B: PX[pk][1], x: PX[pk][3], y: PX[pk][3], z: '#1b1626', k: '#0f0c18' };
  }

  var brute = function (K, o) { return function (g, p, s) { KT.brute(g, K, o, p, s); }; };
  var BA = DS.BIGART;
  BA.pc_gobL = { draw: both(fit(brute({ a: '#7fae52', A: '#4c7a36', b: '#8a3a4a', x: '#ffd24a' }, { head: 'orc', tusk: 1, lump: 1, weapon: CLUB }), 2.15), function (g, W, H) { crown(W / 2 + 9, H - 8 - 104, 1.5, '#e8c050', '#e0525e')(g); }), side: 6, up: 20 };
  BA.pc_wetL = { draw: both(fit(function (g, p, s) { if (M5.toad) M5.toad.draw16(g, p, s); }, 2.7, 0, 0), function (g, W, H) { crown(W / 2, H - 8 - 92, 1.5, '#e8c050', '#62b0ee')(g); }), side: 6, up: 16 };
  BA.pc_iceL = { draw: K5.longSerpent({ a: '#9fd4ea', A: '#5a94b8', b: '#e8f8ff', x: '#ffffff', fin: '#7fc4e0', breath: '#c9f1ff' }), side: 6, up: 26 };
  BA.pc_lavaL = { draw: both(fit(brute({ a: '#4a4450', A: '#26222c', b: '#3a3036', x: '#fff0a0' }, { head: 'lava', lava: 1, glow: 1, cuff: '#1e1a22' }), 2.15), embers(['#fff0a0', '#ffb347', '#ff6a2a'], 12)), side: 6, up: 20 };
  BA.pc_tombL = { draw: both(fit(function (g, p) { KT.specter(g, { a: '#e0d8b8', A: '#a89c70', x: '#7fe3ff', z: '#1e1a12' }, p, {}); }, 1.9), function (g, W, H) { crown(W / 2, H - 8 - 108, 1.3, '#e8c050', '#7fe3ff')(g); }), side: 9, up: 16 };
  BA.pc_gemL = { draw: both(fit(function (g, p, s) { if (M5.spireEye) M5.spireEye.draw16(g, p, s); }, 2.7, 0, -4), function (g, W, H) { [[0.17, 0.44], [0.84, 0.38], [0.12, 0.68], [0.88, 0.64], [0.5, 0.13], [0.3, 0.22], [0.71, 0.2], [0.24, 0.84], [0.77, 0.84]].forEach(function (q, i) { var r = i < 5 ? 9 : 6.5; dot(g, W * q[0], H * q[1], r + 1.6, css(m('#2a1a40'))); dot(g, W * q[0], H * q[1], r, css(m('#f4ecff'))); dot(g, W * q[0], H * q[1], r * 0.5, css(m(i % 2 ? '#ff4d6d' : '#7a3ad0'))); dot(g, W * q[0], H * q[1], r * 0.2, '#14081e'); dot(g, W * q[0] - r * 0.3, H * q[1] - r * 0.3, r * 0.18, '#ffffff'); }); }), side: 6, up: 22 };
  BA.pc_rotL = { draw: fit(function (g, p) { KT.flyKing(g, { a: '#7a5a8a', A: '#4a3458', b: '#d8ff7a' }, p); }, 2.15, 0, -6), side: 6, up: 22 };
  BA.pc_bloodL = { draw: K5.longWyrm({ a: '#7a1c26', A: '#3e0c14', b: '#c8787a', w: '#2a0a10', x: '#ffd24a', breath: '#ff6a4a', lava: 1 }), side: 6, up: 24 };
  BA.pc_duskL = { draw: both(fit(function (g, p) { KT.specter(g, { a: '#3a3350', A: '#17142a', x: '#b89cff', z: '#050409' }, p, {}); }, 2.15), function (g, W, H, pose) { var a = pose === 'atk' ? 0.5 : 0, x0 = W * 0.8, y0 = H * 0.86, x1 = W * 0.86 - a * 30, y1 = H * 0.18 + a * 30; line(g, [x0, y0, x1, y1], css(m('#6a6a80')), 3); part(g, function (g) { g.moveTo(x1, y1); g.quadraticCurveTo(x1 - 46, y1 - 22, x1 - 74, y1 + 10); g.quadraticCurveTo(x1 - 40, y1 - 4, x1 + 2, y1 + 10); g.closePath(); }, m('#d0d0e8'), { sd: 1.6, hl: 1 }); }), side: 6, up: 20 };
  if (DS.bigFlush) DS.bigFlush();
})();

if (!DS.ui || !DS.G) return;
var U = DS.ui, G = DS.G, esc = U.esc;
var chipT = 0;
DS.caveChip = function () {
  var host = document.getElementById('s-game'), s = G.scn, on = !!(s && s.pit && s.caveN && G.pitRun && !G.pitRun.fin), T = on && s.trait ? TR[s.trait] : null, el = document.getElementById('cavechip');
  if (!host) return;
  if (!on) { if (el) el.hidden = true; return; }
  var line = function () { var sc = G.scn, t = sc && sc.trait && TR[sc.trait], A = sc && sc.pit ? DS.caveAt(sc.pit) : null, B = sc && BO[sc.boss]; return t ? t.d : A && A.k === 4 && B ? '굴의 주인 ' + B.name : A ? A.C.d : ''; };
  var open = function (ms) { el.querySelector('small').textContent = line(); el.classList.add('open'); clearTimeout(chipT); chipT = setTimeout(function () { el.classList.remove('open'); }, ms); };
  if (!el) { el = document.createElement('button'); el.id = 'cavechip'; el.type = 'button'; host.appendChild(el); el.addEventListener('click', function () { if (!G.scn || !G.scn.pit) return; U.A('tap'); if (el.classList.contains('open')) { el.classList.remove('open'); clearTimeout(chipT); } else open(5200); }); }
  el.hidden = false; el.style.setProperty('--c', (T && T.c) || s.caveC || '#c9a96a'); el.classList.toggle('good', !!(T && T.good));
  el.innerHTML = '<span><i aria-hidden="true"></i><b>' + esc(s.caveN) + (T ? ', ' + esc(T.n) : '') + '</b></span><small></small>';
  el.setAttribute('aria-label', s.caveN + (T ? '. 층의 성질 ' + T.n + '. ' + T.d : '') + '. 누르면 설명을 본다');
  if (T || s.caveK === 0 || s.caveK === 4) open(G.quiet ? 1200 : 6500); else el.classList.remove('open');      // 띠는 금방 지나간다: 성질 · 굴의 첫 층 · 주인 층은 딱지가 몇 초 동안 한 줄을 펴 둔다
};

DS.caveStrip = function (best) {
  var n = Math.min(CAVES.length, Math.max(3, Math.floor((best || 0) / 5) + 2)), h = '<ol class="cavestrip" aria-label="갱도의 굴">';
  for (var i = 0; i < n; i++) {
    var C = CAVES[i], seen = (best || 0) + 1 >= i * 5 + 1, lord = seen && (best || 0) >= i * 5 + 4, B = BO[C.lord];
    h += '<li class="' + (seen ? 'on' : 'off') + '" style="--c:' + (seen ? C.c : '#6a6478') + '"><small class="num">' + (i * 5 + 1) + '~' + (i * 5 + 5) + '층</small><b>' + (seen ? esc(C.n) : '???') + '</b><span>' + (lord && B ? '주인 ' + esc(B.name) : seen ? '주인 ???' : '') + '</span></li>';
  }
  return h + '</ol>';
};
})();





(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
var K = DS.STREAK = { win: 3.5, from: 3, hold: 1400 };
if (typeof document === 'undefined' || !DS.ui || !DS.G) return;
var U = DS.ui, G = DS.G;
var cur = null;      // { sim, n, t, top }
var el = null, hideT = 0;
function off() { return (G.quiet && !DS.streakForce) || (DS.cineMode && DS.cineMode() === 'off'); }
function tier(n) { return n >= 10 ? 3 : n >= 5 ? 2 : 1; }
function show(n) {
  var host = document.getElementById('s-game'); if (!host || off()) return;
  if (!el || !el.isConnected) { el = document.createElement('div'); el.id = 'streak'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = '<b class="num"></b><span>연속 처치</span>'; host.appendChild(el); }
  el.hidden = false; el.className = 't' + tier(n) + (U.calm && U.calm() ? ' calm' : '');
  el.firstChild.textContent = n;
  void el.offsetWidth; el.classList.add('pop');
  clearTimeout(hideT); hideT = setTimeout(function () { if (el) { el.classList.add('out'); setTimeout(function () { if (el && el.classList.contains('out')) el.hidden = true; }, 320); } }, K.win * 1000 / Math.max(1, (G.save && G.save.opt && +G.save.opt.speed) || 1) + K.hold);
  if (DS.Audio && DS.Audio.sfx) try { DS.Audio.sfx(n === 10 ? 'level' : n === 5 ? 'star' : 'tap'); } catch (x) {}
}
function kill(sim) {
  if (!cur || cur.sim !== sim) cur = { sim: sim, n: 0, t: -99, top: 0 };
  cur.n = sim.t - cur.t <= K.win ? cur.n + 1 : 1; cur.t = sim.t;
  if (cur.n > cur.top) cur.top = cur.n;
  if (cur.n >= K.from) show(cur.n);
}
DS.streakNow = function () { return cur && cur.sim === G.sim ? { n: G.sim.t - cur.t <= K.win ? cur.n : 0, top: cur.top } : { n: 0, top: 0 }; };
setInterval(function () {
  try {
    var sim = G.sim;
    if (sim && !sim._stkW) {
      sim._stkW = 1; var e0 = sim.emit;
      sim.emit = function (e) { if (e && e.t === 'die' && !e.flee) { var v = this.byId[e.id]; if (v && v.side === 'enemy') try { kill(this); } catch (x) { if (DS.DEBUG) throw x; } } return e0.call(this, e); };
    }
    if (el && !el.hidden && (!sim || (cur && cur.sim !== sim))) el.hidden = true;
  } catch (x) {}
}, 200);
var sr0 = DS.showResult;
if (sr0) DS.showResult = function (s, out, cb) {
  var top = cur && cur.sim === G.sim ? cur.top : 0, r = sr0.apply(this, arguments);
  try {
    if (top >= K.from) { var ov = document.querySelectorAll('.ov .result.res2'), box = ov[ov.length - 1], kv = box && box.querySelector('.kv'); if (kv && !kv.querySelector('.stkkv')) kv.insertAdjacentHTML('beforeend', '<span>가장 긴 연속 처치</span><b class="num stkkv">' + top + '</b>'); }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
})();







(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
var K = DS.STARS = {
  per: 3,
  steps: [{ n: 10, tk: 1, gold: 3000 }, { n: 20, tk: 1, gold: 6000 }, { n: 30, tk: 1, gold: 10000 }, { n: 45, tk: 2, gold: 20000 }, { n: 60, tk: 2, gold: 40000 }, { n: 75, tk: 2, gold: 70000 }, { n: 90, tk: 3, gold: 150000 }],
  why: { 3: '아무도 잃지 않았다', 2: '쓰러진 사람이 있다', 1: '떠난 이가 있다' }
};
function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
function okId(id) { var s = DS.scn ? DS.scn(+id) : null; return !!(s && !s.pit && !s.gen && +s.id === +id); }
function cl(n) { n = Math.round(+n || 0); return n < 0 ? 0 : n > K.per ? K.per : n; }

function view(sv) {
  var out = {}, k; if (!sv) return out;
  var st = sv.stars;
  if (st && typeof st === 'object' && !Array.isArray(st)) for (k in st) if (own(st, k) && String(+k) === k && okId(k) && cl(st[k]) > 0) out[+k] = cl(st[k]);      // 4.3.2: 반듯한 번호만 (「01」 · 「1e1」 · 「 5」 같은 열쇠가 다른 판의 별로 읽히던 것)
  if (sv.cleared && typeof sv.cleared === 'object') for (k in sv.cleared) if (own(sv.cleared, k) && String(+k) === k && sv.cleared[k] > 0 && okId(k) && !out[+k]) out[+k] = 1;
  return out;
}
function paid(sv) { var max = K.steps.length, p = Math.round(+(sv && sv.starPaid) || 0); return p < 0 ? 0 : p > max ? max : p; }

DS.starsFix = function (sv) { if (!sv) return {}; sv.stars = view(sv); sv.starPaid = paid(sv); return sv.stars; };
DS.starsCount = function (sc) { return !!(sc && !sc.pit && okId(sc.id)); };      // 별이 세어지는 판인가 (wins.js 도 이 잣대를 쓴다)
DS.starsOf = function (sv, id) { return view(sv)[+id] || 0; };
DS.starsTotal = function (sv) { var st = view(sv), n = 0, k; for (k in st) n += st[k]; return n; };
DS.starsMax = function () { var n = 0; (DS.SCENARIOS || []).forEach(function (s) { if (s && !s.pit && !s.gen) n++; }); return n * K.per; };
DS.starsNext = function (sv) { return K.steps[paid(sv)] || null; };

DS.starPut = function (sv, id, n) {
  n = cl(n); if (!sv || !okId(id) || !n) return null;
  var st = DS.starsFix(sv), prev = st[+id] || 0; if (n > prev) st[+id] = n;
  var total = DS.starsTotal(sv), got = [];
  while (sv.starPaid < K.steps.length && total >= K.steps[sv.starPaid].n) {
    var s = K.steps[sv.starPaid]; sv.starPaid++;
    sv.tickets = (sv.tickets || 0) + s.tk; sv.gold = (sv.gold || 0) + s.gold; got.push(s);
  }
  return { prev: prev, now: Math.max(prev, n), won: n, total: total, max: DS.starsMax(), got: got, next: K.steps[sv.starPaid] || null };
};

var lr0 = DS.lapseRestart;
if (lr0) DS.lapseRestart = function (save) { try { if (save) DS.starsFix(save); } catch (x) {} return lr0.apply(this, arguments); };
if (typeof document === 'undefined' || !DS.ui || !DS.G) return;
var U = DS.ui, G = DS.G, esc = U.esc || String, fmtN = U.fmtN || String;
function ic(n, sz) { return U.svg ? U.svg(n, sz) : ''; }
function starRow(n, sz) { var h = ''; for (var i = 0; i < K.per; i++) h += '<i class="stm' + (i < n ? '' : ' off') + '">' + ic('star', sz || 12) + '</i>'; return h; }

DS.starsTag = function (sv, id) { var n = DS.starsOf(sv, id); return n ? '<i class="mt stars' + (n >= K.per ? ' all' : '') + '" role="img" aria-label="별 ' + n + '개">' + starRow(n, 12) + '</i>' : ''; };

function track(t, pd) {
  var max = DS.starsMax() || 1, h = '<span class="mst-track" role="img" aria-label="선물 ' + K.steps.length + '칸 가운데 ' + pd + '칸 받음"><i class="mst-bar"><u style="width:' + Math.min(100, Math.round(t / max * 1000) / 10) + '%"></u></i>';
  K.steps.forEach(function (st, i) { h += '<i class="mst-n' + (i < pd ? ' got' : t >= st.n ? ' due' : '') + '" style="left:' + Math.round(st.n / max * 1000) / 10 + '%">' + (i < pd ? ic('check', 10) : st.n) + '</i>'; });
  return h + '</span>';
}

function dueSum(sv, t) { var o = { tk: 0, gold: 0 }, i; for (i = paid(sv); i < K.steps.length && t >= K.steps[i].n; i++) { o.tk += K.steps[i].tk; o.gold += K.steps[i].gold; } return o; }
DS.starsLine = function (sv) {
  var t = DS.starsTotal(sv), nx = DS.starsNext(sv), due = !!nx && t >= nx.n;
  return '<span class="mstars' + (due ? ' due' : '') + '"><span class="mst-h"><i class="stm">' + ic('star', 14) + '</i>모은 별 <b class="num">' + t + '</b> / ' + DS.starsMax() + (DS.winsTag ? DS.winsTag(sv) : '') + '</span>' + track(t, paid(sv)) +
    (due ? '<button type="button" class="stclaim" data-starclaim>선물 받기</button><small class="stwhat">' + rewardText(dueSum(sv, t)) + '</small>' : nx ? '<small>' + nx.n + '개에 ' + rewardText(nx) + '</small>' : '<small>모두 받았다</small>') + '</span>';
};

DS.starsClaim = function (sv) {
  var got = []; if (!sv) return got;
  DS.starsFix(sv); var total = DS.starsTotal(sv);
  while (sv.starPaid < K.steps.length && total >= K.steps[sv.starPaid].n) { var s = K.steps[sv.starPaid]; sv.starPaid++; sv.tickets = (sv.tickets || 0) + s.tk; sv.gold = (sv.gold || 0) + s.gold; got.push(s); }
  return got;
};

function burst(el) {
  try {
    if (!el || (U.calm && U.calm())) return;
    var r = el.getBoundingClientRect(); if (!r.width) return;
    var w = document.createElement('i'), h = ''; w.className = 'stburst'; w.setAttribute('aria-hidden', 'true');
    w.style.left = Math.round(r.left + r.width / 2) + 'px'; w.style.top = Math.round(r.top + r.height / 2) + 'px';
    for (var i = 0; i < 10; i++) { var a = i / 10 * Math.PI * 2 + (i % 2) * 0.3, d = 44 + (i % 3) * 18; h += '<b style="--dx:' + Math.round(Math.cos(a) * d) + 'px;--dy:' + Math.round(Math.sin(a) * d - 12) + 'px;--dl:' + (i % 4) * 30 + 'ms"></b>'; }
    w.innerHTML = h; document.body.appendChild(w); setTimeout(function () { try { w.remove(); } catch (x) {} }, 1200);
  } catch (x) {}
}
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest ? e.target.closest('[data-starclaim]') : null; if (!b || b.disabled) return;
  b.disabled = true;
  try {
    var L = DS.wkLive && DS.wkLive(), sv = L && L.real ? L.real : G.save, got = DS.starsClaim(sv); if (!got.length) return;      // 4.3.0: 주간 도전 중에는 진짜 저장에 준다 (예전: 버려지는 사본에 주고 「받았다」고 했다)
    if (sv !== G.save && G.save) G.save.starPaid = sv.starPaid;
    var tk = 0, gold = 0; got.forEach(function (g) { tk += g.tk; gold += g.gold; });
    try { U.A('coinLand'); } catch (x) {}
    burst(b);
    if (U.toast) U.toast((got.length > 1 ? '별 선물 ' + got.length + '개: 모집권 ' : '별 ' + got[0].n + '개 선물: 모집권 ') + tk + '장, ' + fmtN(gold) + '골드를 받았다', 4200);
    var line = b.closest('.mstars'); if (line) line.outerHTML = DS.starsLine(sv);
    if (DS.hudRepaint) DS.hudRepaint(); if (U.persist) U.persist();
  } catch (x) { if (DS.DEBUG) throw x; }
});


DS.starsGate = function (sv, sc) {
  if (!sc || sc.pit || !okId(sc.id)) return '';
  var n = DS.starsOf(sv, sc.id);
  return '<dt>별</dt><dd class="gstars"><span class="gst" role="img" aria-label="별 ' + n + '개">' + starRow(n, 14) + '</span><small>' + (n >= K.per ? '별 셋을 모두 받았다' : '아무도 잃지 않으면 별 셋') + '</small></dd>';
};
function rewardText(s) { return '모집권 ' + s.tk + '장, ' + fmtN(s.gold) + '골드'; }
DS.starsRewardText = rewardText;

DS.starsAtWin = function (s, out) {
  if (!s || !out || s.pit || !okId(s.id) || !DS.resultStars || out.star) return null;
  var res = DS.starPut(G.save, s.id, DS.resultStars()); if (res) out.star = res;
  return res;
};

var sr0 = DS.showResult;
if (sr0) DS.showResult = function (s, out, cb) {
  var r = sr0.apply(this, arguments);
  try {
    if (!s || s.pit || !okId(s.id)) return r;
    var ov = document.querySelectorAll('.ov .result.res2'), box = ov[ov.length - 1], rs = box && box.querySelector('.rstars'), hd = box && box.querySelector('.rhead');
    if (!rs || !hd || box.querySelector('.strl')) return r;
    var n = rs.querySelectorAll('.st:not(.off)').length, res = out && out.star && out.star.won === n ? out.star : DS.starPut(G.save, s.id, n);      // 이긴 자리에서 적은 것과 창의 별이 같으면 그것을 그린다 (다르면 창의 별로 한 번 더: 오를 수만 있다)
    if (!res) return r;
    var html = '<p class="strl' + (res.won > res.prev ? ' new' : '') + '"><span class="strw1">' + esc(res.won === 3 && n === 3 && box.classList.contains('rdead') ? '싸움에서는 아무도 잃지 않았다' : K.why[res.won] || '') + '</span>' + (res.won > res.prev && !(out && out.first) ? '<em>새 기록</em>' : '') +
      '<span class="strt"><i class="stm">' + ic('star', 13) + '</i>모은 별 <b class="num">' + res.total + '</b> / ' + res.max + '</span></p>';
    res.got.forEach(function (g) { html += '<p class="strg"><b>별 ' + g.n + '개를 모았다</b><span>' + rewardText(g) + '</span></p>'; });
    hd.insertAdjacentHTML('afterend', html);
    if (res.got.length) { try { U.A('coinLand'); } catch (x) {} if (DS.hudRepaint) DS.hudRepaint(); }
    if (U.persist) U.persist();
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
})();






(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
var K = DS.WINS = { per: 5, max: 25, from: 2 };
function int(v, hi) { v = Math.round(+v || 0); return v < 0 ? 0 : v > hi ? hi : v; }
function st(sv) { var w = sv.ws; if (!w || typeof w !== 'object' || Array.isArray(w)) w = sv.ws = { n: 0, best: 0 }; w.n = int(w.n, 9999); w.best = Math.max(w.n, int(w.best, 9999)); return w; }
DS.winsFix = function (sv) { if (sv && sv.ws != null) st(sv); };
DS.winsOf = function (sv) { var w = sv && sv.ws; return w && typeof w === 'object' ? int(w.n, 9999) : 0; };
DS.winsBest = function (sv) { var w = sv && sv.ws; return w && typeof w === 'object' ? Math.max(int(w.n, 9999), int(w.best, 9999)) : 0; };
DS.winsPct = function (n) { n = int(n, 9999); return n >= K.from ? Math.min(K.max, (n - K.from + 1) * K.per) : 0; };

DS.winsPut = function (sv, stars, gold) {
  if (!sv) return null;
  var w = st(sv), was = w.n, out = { was: was, n: 0, pct: 0, gold: 0, up: false, broke: 0, rec: false };
  if (+stars >= 3) {
    w.n = Math.min(9999, was + 1); out.n = w.n; out.up = true; out.pct = DS.winsPct(w.n);
    out.gold = out.pct ? Math.max(0, Math.round((+gold || 0) * out.pct / 100)) : 0;
    if (out.gold) sv.gold = (sv.gold || 0) + out.gold;
    if (w.n > w.best) { w.best = w.n; out.rec = w.n >= K.from; }
  } else { w.n = 0; out.broke = was >= K.from ? was : 0; }
  out.best = w.best;
  return out;
};
DS.winsBreak = function (sv) { if (!sv || sv.ws == null) return 0; var w = st(sv), was = w.n; w.n = 0; return was; };
if (typeof document === 'undefined' || !DS.ui || !DS.G) return;
var U = DS.ui, G = DS.G, esc = U.esc || String, fmtN = U.fmtN || String;
var FLAME = '<svg class="wsf" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M12 2.5c.8 3.5 5.5 5.6 5.5 10.6a5.5 5.5 0 0 1-11 0c0-2.2 1-3.7 2.2-4.8.1 1.9.9 2.8 1.7 2.8C9.9 8 10.4 4.7 12 2.500z"/></svg>';
function countable(s) { return !!(s && !s.stand && DS.starsCount && DS.starsCount(s)); }      // 별이 세어지는 판만 (stars.js 와 같은 잣대)

function wsUnqueue() { var q = G.laterQ || [], n0 = q.length; G.laterQ = q.filter(function (e) { return !(e && e[2] === 'ws'); }); return G.laterQ.length < n0; }
DS.winsAtWin = function (s, out) {
  if (!s || !out || out.ws || !out.star || !G.save) return null;      // out.star = 이 판의 별을 적었다 (stars.js). 없으면 세지 않는 판
  var res = DS.winsPut(G.save, out.star.won, out.gold); if (res) out.ws = res;
  var m = G.wsMid; if (res && !res.up && !res.broke && m && m.sim === G.sim && m.was >= K.from) res.broke = m.was;
  wsUnqueue();      // 결과 창이 같은 말을 한다 (아직 뜨지 않은 알림은 걷는다)      // 싸우는 중에 이미 끊긴 판 (winsMid)
  return res;
};



DS.winsMid = function (say) {
  var sv = G.save, s = G.scn, sim = G.sim;
  if (!sv || !s || !sim || sim.mode !== 'scn' || !countable(s) || !DS.resultStars || (DS.wkLive && DS.wkLive())) return 0;
  var was = 0;
  var stars = DS.resultStars(), fell = false;
  var b0 = G.wsBase;      // 이 싸움에 들어올 때 이미 쓰러져 있던 이는 세지 않는다 (전 싸움의 일로 이 판의 연승을 끊지 않는다)
  if (!b0 || b0.sim !== sim) { b0 = G.wsBase = { sim: sim, down: {}, pre: {}, stars: 3 }; (sv.party || []).forEach(function (id) { var c = sv.chars && sv.chars[id]; if (c && c.down) b0.down[id] = 1; }); try { DS.charList(sv).forEach(function (c) { if (c && c.down && !c.vac && !sim.result && (sim.t || 0) < 2) b0.pre[c.id] = 1; }); } catch (x) {} b0.stars = stars = DS.resultStars(); }      // pre: 들어올 때 이미 쓰러져 있던 지휘관 (출전 목록에서 빠져 있어도). ui.js deathPre 가 읽는다
  fell = stars < b0.stars;
  if (!fell && sv.party && sv.chars) fell = sv.party.some(function (id) { var c = sv.chars[id]; return !!(c && c.down && !c.vac && !b0.down[id]); });      // 쓰러진 맹주 · 가주는 싸움이 끝나야 장부에 오른다 (game.js downNames 와 같은 잣대)
  if (DS.winsOf(sv) >= 1 && fell) {
    was = DS.winsBreak(sv); G.wsMid = { sim: sim, was: was };
    if (was >= K.from && !say && !sim.result) { G.wsMid.said = true; try { (G.laterQ = G.laterQ || []).unshift(['연승이 ' + was + '에서 끊겼다', 3200, 'ws']); } catch (x) {} }      // 4.3.1: 싸우는 중에 바로 알린다 (쓰러짐 알림 다음 차례로)
  }
  var m = G.wsMid;
  if (say && m && m.sim === sim && m.was >= K.from && !m.said) { m.said = true; try { U.toast('연승이 ' + m.was + '에서 끊겼다', 3200); } catch (x) {} }
  return was;
};

setInterval(function () { try { if (G.scn && G.sim && !G.sim.result && !G.ending && !G.saveStale) DS.winsMid(false); } catch (x) { if (DS.DEBUG) throw x; } }, 1000);

DS.winsAtLose = function (s) {
  if (!G.save || !countable(s) || !G.sim || G.sim.mode !== 'scn') return 0;
  var pend = wsUnqueue();      // 줄 서 있기만 하고 아직 뜨지 않은 알림은 여기서 바로 말한다
  var was = DS.winsBreak(G.save), m = G.wsMid && G.wsMid.sim === G.sim ? G.wsMid : null, n = was || (m && (!m.said || pend) ? m.was : 0);
  if (m) m.said = true;
  if (n >= K.from) try { U.toast('연승이 ' + n + '에서 끊겼다', 3200); } catch (x) {}      // 4.3.0: 진 자리에서도 말한다
  return was;
};

DS.winsGate = function (sv, sc) {
  var n = DS.winsOf(sv); if (!n || !countable(sc)) return '';
  var p = DS.winsPct(n + 1);
  return '<dt>연승</dt><dd class="gwins"><b class="wsn">' + FLAME + n + '</b><small>별 셋으로 이기면 ' + (p ? '골드 +' + p + '%' : '연승 ' + (n + 1)) + '</small></dd>';
};

DS.winsTag = function (sv) { var n = DS.winsOf(sv); return n >= K.from ? '<i class="wstag" role="img" aria-label="연승 ' + n + '">' + FLAME + '연승 <b class="num">' + n + '</b></i>' : ''; };

var sr0 = DS.showResult;
if (sr0) DS.showResult = function (s, out, cb) {
  var r = sr0.apply(this, arguments);
  try {
    var x = out && out.ws; if (!x || (x.n < K.from && !x.broke)) return r;
    var ov = document.querySelectorAll('.ov .result.res2'), box = ov[ov.length - 1], at = box && (box.querySelector('.strl') || box.querySelector('.rhead'));
    if (!at || box.querySelector('.wsl')) return r;
    var html = x.broke ? '<p class="wsl broke"><span>연승이 ' + x.broke + '에서 끊겼다</span></p>'
      : '<p class="wsl' + (x.rec ? ' wsrec' : '') + '"><b class="wsn">' + FLAME + '연승 <i class="num">' + x.n + '</i></b>' + (x.gold ? '<span>골드 +' + fmtN(x.gold) + '</span>' : '') + (x.rec ? '<em>가장 긴 연승</em>' : '') + '</p>';
    var last = at; while (last.nextElementSibling && /\bstrg\b/.test(last.nextElementSibling.className)) last = last.nextElementSibling;
    last.insertAdjacentHTML('afterend', html);
    if (x.gold) { var gb = document.getElementById('gold'); if (gb && G.save) gb.textContent = fmtN(G.save.gold); }
  } catch (e) { if (DS.DEBUG) throw e; }
  return r;
};
})();





(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
var K = DS.FINISH = { slow: 0.28, dur: 0.72, zoom: 1.3, extra: 520, fresh: 1.2 };
if (typeof document === 'undefined' || !DS.ui || !DS.G) return;
var U = DS.ui, G = DS.G;
var last = null;      // { sim, x, y, t, boss } 마지막으로 쓰러진 적
setInterval(function () {
  try {
    var sim = G.sim;
    if (sim && !sim._finW && sim.emit) {
      sim._finW = 1; var e0 = sim.emit;
      sim.emit = function (e) { if (e && e.t === 'die' && !e.flee) { var v = this.byId[e.id]; if (v && v.side === 'enemy') last = { sim: this, x: v.x, y: v.y, t: this.t, boss: v.role === 'boss' }; } return e0.call(this, e); };
    }
  } catch (x) {}
}, 200);
function off() { return !DS.finishForce && (!!G.quiet || !!(DS.calmFx && DS.calmFx())); }
DS.finisher = function (s) {
  var v = G.view, sim = G.sim;
  if (!v || !sim || !s || s.pit || off()) return 0;
  var p = last && last.sim === sim && sim.t - last.t <= K.fresh ? last : null; if (!p) return 0;
  var zoomed = false; try { zoomed = !!(v.spotSet && v.spotSet({ x: p.x, y: p.y, dur: K.dur + 0.5, want: K.zoom })); } catch (x) {}
  v.finT = K.dur; v.finK = K.slow;
  v.cheer = (v.time || 0) + K.dur + 0.05;      // 느려짐이 풀리면 살아남은 아군이 폴짝 뛴다 (view.drawUnit)
  try { v.flashA = Math.max(v.flashA || 0, 0.14); } catch (x) {}
  try {
    var sg = document.getElementById('s-game'), old = document.getElementById('finfx'); if (old) old.remove();
    if (sg) {
      var ins = v.inset || {}, cr = v.cv.getBoundingClientRect(), gr = sg.getBoundingClientRect(), sp = v.screenOf(p.x, p.y);
      var el = document.createElement('div'); el.id = 'finfx'; el.setAttribute('aria-hidden', 'true');
      el.style.cssText = 'left:' + Math.round(cr.left - gr.left) + 'px;top:' + Math.round(cr.top - gr.top + (ins.top || 0)) + 'px;width:' + Math.round(cr.width) + 'px;height:' + Math.max(0, Math.round(cr.height - (ins.top || 0) - (ins.bottom || 0))) + 'px';
      var cut = false; try { cut = DS.cutinInfo ? !!DS.cutinInfo().on : !!p.boss; } catch (x) {}      // 4.3.0: 「결정타」 띠가 그 자리를 덮는 판에서는 고리를 그리지 않는다 (띠 밑에 반쯤 가려졌다)
      el.innerHTML = '<i class="fb t"></i><i class="fb b"></i>' + (cut ? '' : '<i class="fr" style="left:' + Math.round(sp.x) + 'px;top:' + Math.round(sp.y - (ins.top || 0)) + 'px"></i>');
      sg.appendChild(el); setTimeout(function () { if (el.parentNode) el.remove(); }, 1300);
      var fr = el.querySelector('.fr'), follow = function () {      // 화면이 그 자리로 다가가는 동안 고리가 쓰러진 자리를 따라간다 (예전: 다가가기 전의 자리에 그려, 가로 화면에서는 화면 밖에 있었다)
        if (!el.parentNode || !fr) return;
        try { var q = v.screenOf(p.x, p.y), i2 = v.inset || {}; fr.style.left = Math.round(q.x) + 'px'; fr.style.top = Math.round(q.y - (i2.top || 0)) + 'px'; } catch (x) { return; }
        requestAnimationFrame(follow);
      };
      requestAnimationFrame(follow);
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  try { U.A('crit'); } catch (x) {}
  DS.finishN = (DS.finishN || 0) + 1; DS.finishLast = { x: p.x, y: p.y, zoom: zoomed, boss: p.boss, ring: !!document.querySelector('#finfx .fr') };
  return K.extra;
};
})();






(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
if (typeof window === 'undefined' || typeof document === 'undefined' || !DS.ui || !DS.G || !DS.Save) return;
var U = DS.ui, G = DS.G, KEY = DS.Save.KEY;
var OWN = 'tenbanners_own', ME = Date.now().toString(36) + Math.random().toString(36).slice(2, 8), ownIv = 0, titleIv = 0;
function show() {
  var old = document.querySelector('.tabstale');
  if (old) { var all = document.querySelectorAll('.ov'); if (all[all.length - 1] === old || !old.parentNode) return; try { old.parentNode.appendChild(old); } catch (x) {} return; }      // 4.3.0: 뒤에 뜬 창이 덮었으면 맨 위로 다시
  if (document.querySelector('.mvsig')) return;
  var q = null;
  try { q = U.overlay('<div class="result onl-ask mv-ask"><h2>다른 창에서 게임을 하고 있습니다</h2><p>같은 게임이 두 창에 열려 있습니다. 서로 저장을 덮지 않게 이 창을 멈췄습니다. 여기서 이어 하려면 새로 고침을 누르세요. 그러면 다른 창이 멈춥니다.</p><button class="btn gold wide" id="tsReload">새로 고침</button></div>', 'modal center mv tabstale'); } catch (x) {}
  if (!q) return;
  q.close = function () {};      // 닫히지 않는다: 새로 고침만 남는다
  var b = q.querySelector('#tsReload'); if (b) b.addEventListener('click', function () { try { location.reload(); } catch (e) {} });
}
function stale() {
  G.saveStale = true; show();
  if (!ownIv) ownIv = setInterval(function () { try { if (G.saveStale) show(); } catch (x) {} }, 1000);      // 다른 창이 걷어 냈으면 다시 띄운다
}
DS.tabStaleShow = show;


DS.tabClaim = function () { try { localStorage.setItem(OWN, ME + ':' + Date.now()); } catch (x) {} };
DS.tabStale = function (e) {
  if (!e) return false;
  var t = document.getElementById('s-title'), atTitle = !!(t && !t.hidden);
  if (e.key === OWN) {      // 다른 창이 게임을 시작했다
    if (!e.newValue || String(e.newValue).split(':')[0] === ME || atTitle || !G.save || !G.running) return false;
    stale(); return true;
  }
  if (e.key !== KEY) return false;      // 저장소를 통째로 비운 것(key 가 null)은 다른 창의 저장이 아니다
  if (e.newValue === e.oldValue) return false;
  if (atTitle) {      // 첫 화면: 저장을 다시 읽는다. 창이 떠 있으면 「이어하기」를 누를 때 다시 읽는다 (ui.js)
    G.titleStale = true;
    if (!document.querySelector('.ov') && DS.titleRedraw) { G.titleStale = false; try { DS.titleRedraw(); } catch (x) {} }
    else if (!titleIv) titleIv = setInterval(function () {      // 4.3.0: 떠 있던 창이 닫히면 그때 다시 그린다 (예전: 이어하기를 누를 때만 다시 읽어, 「새로 시작」은 옛 화면 그대로였다)
      try {
        var t2 = document.getElementById('s-title');
        if (!G.titleStale || !t2 || t2.hidden) { clearInterval(titleIv); titleIv = 0; return; }
        if (!document.querySelector('.ov') && DS.titleRedraw) { G.titleStale = false; clearInterval(titleIv); titleIv = 0; DS.titleRedraw(); }
      } catch (x) {}
    }, 500);
    return false;
  }
  if (!G.save) return false;
  stale();
  return true;
};
var sg0 = DS.startGame;
if (sg0) DS.startGame = function () { var r = sg0.apply(this, arguments); DS.tabClaim(); return r; };
window.addEventListener('storage', function (e) { try { DS.tabStale(e); } catch (x) { if (DS.DEBUG) throw x; } });
})();





(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, esc = U.esc;
var DUR = [2600, 2500, 2500, 2500];      // 장면 ①~④ 가 머무는 시간 (ms)
function crest(k) { return DS.houseCrest ? DS.houseCrest(k, 30) : ''; }
function dealEmb(k) { var c = DS.DEAL && DS.DEAL.up[k]; return c ? '<i class="w4-dc" style="--c:' + c.c + '"><svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path d="' + c.p + '" fill="currentColor"/></svg></i>' : '<i class="w4-dc"></i>'; }
DS.welcome4 = function (s, done) {
  DS.Save.setMeta({ w4: 1, w3: 1, seenVer: DS.VERSION });
  var calm = U.calm && U.calm(), ks = Object.keys(DS.FLAG || {}).slice(0, 3), gift = (DS.GIFT_MAIL || []).filter(function (g) { return g.id === 'v4open'; })[0];
  var got = gift && s && Array.isArray(s.pmail) && s.pmail.some(function (m) { return m && m.id === 'v4open'; });
  var h = '<div class="result w4" data-at="' + (calm ? 4 : 0) + '"><i class="w4-bg" aria-hidden="true"></i>' +

    '<section class="w4-s w4-a" data-s="0"><p class="eyebrow w4-eye">따끄쎄이버</p><div class="w4-numw" aria-hidden="true"><i class="w4-ring"></i><i class="w4-ring r2"></i><div class="w4-num"><b>4</b><span>판</span></div></div>' +
    '<h2 class="w4-h">네 번째 판이 열렸다</h2><p class="w4-sub">' + esc(s && s.name || '') + ' 맹주님, 하던 판은 그대로 이어집니다.</p></section>' +

    '<section class="w4-s w4-b" data-s="1"><div class="w4-art" aria-hidden="true"><i class="w4-card c1"><em>철벽</em></i><i class="w4-card c2"><em>선봉</em></i><i class="w4-card c3"><em>큰 내기</em></i></div>' +
    '<p class="w4-k">새로 1</p><h2 class="w4-h">작전 카드</h2><p class="w4-sub">싸우기 전에 석 장 가운데 한 장을 고른다.</p></section>' +

    '<section class="w4-s w4-c" data-s="2"><div class="w4-art" aria-hidden="true"><i class="w4-link"></i>' + ks.map(function (k, i) { return '<i class="w4-node n' + (i + 1) + '" style="--c:' + (DS.FLAG[k] || '#c9a96a') + '">' + crest(k) + '</i>'; }).join('') + '<b class="w4-x">연계 3!</b></div>' +
    '<p class="w4-k">새로 2</p><h2 class="w4-h">연계</h2><p class="w4-sub">서로 다른 가주의 기술을 이어 맞히면 더 아프다.</p></section>' +

    '<section class="w4-s w4-d" data-s="3"><div class="w4-art" aria-hidden="true">' + dealEmb('blade') + dealEmb('blood') + dealEmb('lord') + '</div>' +
    '<p class="w4-k">새로 3</p><h2 class="w4-h">어스름의 거래</h2><p class="w4-sub">갱도 세 층마다 힘을 한 장 얻는다. 쌓일수록 세진다.</p></section>' +

    '<section class="w4-s w4-e" data-s="4"><div class="w4-mini" aria-hidden="true"><b>4</b><span>판</span></div><h2 class="w4-h">네 번째 판</h2>' +
    '<ul class="w4-new"><li><b>작전 카드</b><span>싸우기 전에 한 장을 고른다</span></li><li><b>연계</b><span>기술을 이어 맞히면 더 아프다</span></li><li><b>어스름의 거래</b><span>갱도 세 층마다 힘을 한 장</span></li><li><b>연속 처치</b><span>잇달아 쓰러뜨리면 수가 오른다</span></li></ul>' +
    (got ? '<p class="w4-gift">' + (DS.iconHtml ? DS.iconHtml('misc', 'ticket', { size: 28 }) : '') + '<span><b>맞이 선물이 우편으로 왔습니다</b><small>영웅 모집권 ' + (gift.tk || 0) + '장, 전설 영웅 모집권 ' + (gift.ltk || 0) + '장</small></span></p>' : '') +
    '<div class="w4-btns"><button class="btn gold wide" data-w4go="1">깃발을 든다</button><button class="lnk" data-w4go="2">바뀐 것 모두 보기</button></div></section>' +
    '<p class="w4-dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></p><p class="w4-hint" aria-hidden="true">누르면 넘어간다</p></div>';
  var o = U.overlay(h, 'modal center w4ov');
  o.classList.add('nodismiss'); if (U.hydrate) U.hydrate(o);
  var box = o.querySelector('.w4'), at = calm ? 4 : 0, notes = false, t0 = performance.now(), tm = 0, SND = ['slam', 'tap', 'star', 'swell', 'level'];
  function go(i) {
    at = Math.max(0, Math.min(4, i)); box.dataset.at = at; t0 = performance.now(); clearTimeout(tm);
    if (!calm) { try { U.A(SND[at]); } catch (x) {} if (at === 0) setTimeout(function () { if (o.isConnected && at === 0) U.A('level'); }, 520); }
    if (at < 4) tm = setTimeout(function () { if (o.isConnected) go(at + 1); }, DUR[at]);
  }
  if (!calm) { U.A('swell'); go(0); }
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-w4go]');
    if (at < 4) { if (performance.now() - t0 > 300) go(at + 1); return; }
    if (!b || performance.now() - t0 < 350) return;
    notes = b.dataset.w4go === '2'; U.A('ok'); o.close();
  });
  o.onclose = function () { clearTimeout(tm); if (done) done(notes); };
  DS.w4At = function () { return o.isConnected ? at : -1; };
  return o;
};
})();








var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.BANTER = { gap: 1.7, life: 2.6, hold: 5 };      // 보스의 말 뒤 맹주가 대꾸하기까지(초) · 말풍선이 떠 있는 시간(초) · 미루다 버리기까지(초)
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }

DS.banterOk = function (sim, sc) {
  var T = DS.BANTER_TXT; if (!T || !sim || !sc || sim.mode !== 'scn' || sc.pit || sc.gen || sc.stand) return false;
  return !!((sc.boss && T.boss) || (T.wave && own(T.wave, sc.id)));
};
DS.banterArm = function (sim, sc) { return { id: sc.id, said: {}, q: [], log: [] }; };

DS.banterSee = function (B, sim, e) {
  var T = DS.BANTER_TXT; if (!B || !T || !e) return;
  if (e.t === 'hit') {
    var u = sim.byId[e.id]; if (!u || u.side !== 'enemy' || u.role !== 'boss' || !u.obj || u.fake || !(u.hp > 0) || !(u.mhp > 0)) return;
    var L = T.boss && own(T.boss, u.type) ? T.boss[u.type] : null; if (!L) return;
    var r = u.hp / u.mhp, at = T.at || [], pick = -1;
    for (var i = 0; i < at.length && i < L.length; i++) if (r <= at[i] && !B.said[u.type + ':' + i]) { B.said[u.type + ':' + i] = 1; pick = i; }      // 넘은 문턱은 모두 지나간 것으로, 말은 가장 낮은 것 하나
    if (pick < 0 || !L[pick]) return;
    if (L[pick][0]) B.q.push({ who: 'boss', id: u.id, key: u.type, i: pick, text: String(L[pick][0]), dt: 0 });
    if (L[pick][1]) B.q.push({ who: 'hero', id: sim.heroId, key: u.type, i: pick, text: String(L[pick][1]), dt: L[pick][0] ? DS.BANTER.gap : 0 });
  } else if (e.t === 'wave') {
    var W = T.wave && own(T.wave, B.id) ? T.wave[B.id] : null, t = W && own(W, e.n) ? W[e.n] : '';
    if (t && !B.said['w' + e.n]) { B.said['w' + e.n] = 1; B.q.push({ who: 'hero', id: sim.heroId, key: 'wave', i: e.n, text: String(t), dt: 1.2 }); }
  }
};


if (typeof document === 'undefined') return;
var G = DS.G, cur = null;      // 지금 싸움의 것 { sim, B }
DS.banterCur = function () { return cur ? cur.B : null; };
function on() { var sv = G && G.save; return !!(sv && !(sv.opt && sv.opt.bark === false)); }
function busy() {      // 지금은 말풍선을 띄울 때가 아니다
  var v = G.view; if (!v || !v.bark) return true;
  if (v.dz || (v.casting && v.casting()) || G.ending || (DS.finBusy && DS.finBusy())) return true;
  return !!document.querySelector('.cine');
}
function start(sim, sc) {
  var B = DS.banterArm(sim, sc), me = cur = { sim: sim, B: B }, e0 = sim.emit;
  sim.emit = function (e) {      // 이 싸움의 사건만 몰래 듣는다 (엔진은 그대로)
    try { if (cur === me) { var n = B.q.length; DS.banterSee(B, sim, e); for (var i = n; i < B.q.length; i++) B.q[i].due = performance.now() + B.q[i].dt * 1000; } } catch (x) {}
    return e0.call(this, e);
  };
}
setInterval(function () {
  try {
    var sim = G && G.sim, sc = G && G.scn;
    if (!sc || !sim || sim.result) { if (!sc || !sim) cur = null; return; }
    if (cur && cur.sim !== sim) cur = null;      // 지난 싸움의 것
    if (!cur && on() && DS.banterOk(sim, sc)) start(sim, sc);
    if (!cur || !cur.B.q.length) return;
    var B = cur.B, now = performance.now(), it = B.q[0];
    if (now < it.due) return;
    var u = sim.byId[it.id], dead = !u || u.dead || !(u.hp > 0);
    if (dead || (it.who === 'hero' && DS.battleLoss(G)) || !on() || now - it.due > DS.BANTER.hold * 1000) { B.q.shift(); return; }      // 말할 사람이 없다 · 너무 늦었다
    if (busy() || !G.view.onScreen(u.x, u.y)) return;
    B.q.shift();
    G.view.bark(u.id, it.text, DS.BANTER.life);
    B.log.push({ who: it.who, key: it.key, i: it.i, text: it.text });
  } catch (x) { if (DS.DEBUG) throw x; }
}, 200);
})();











var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.HL = { step: 0.03, max: 3, prefer: 1.12 };
DS.HL_TXT = { tag: '유품', of: '{n}의 유품', pass: '대를 넘긴 수 {N}', when: '{y}년, {at}', whenY: '{y}년', whenA: '{at}', bonus: '{h} 들면 {s} +{v}%', other: '다른 가문이 들면 덤이 없다', cine: '유품: {n}의 {g}', lw: '「{lw}」' };
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function str(x, n) { return typeof x === 'string' ? Array.from(x).slice(0, n).join('') : ''; }
var cur = null;      // 순수 함수(유닛 사양 · 점수)가 쓰는 지금 판: 화면이면 DS.G.save, 아니면 마지막으로 만지던 저장
function S(s) { return s || (DS.G && DS.G.save) || cur; }
DS.hlOf = function (s, id) { s = S(s); var r = s && s.gh && id && own(s.gh, id) ? s.gh[id] : null; return r && r.hl && typeof r.hl === 'object' ? r.hl : null; };
DS.hlStep = function (h) { return h ? Math.max(1, Math.min(DS.HL.max, Math.round(+h.N || 1))) : 0; };
function caster(cls) { var C = DS.CLASSES[cls]; return !!C && (C.dtype === 'magic' || C.kind === 'holy') && !C.martial; }
DS.hlStat = function (cls, slot) { var m = caster(cls); return slot === 'a' ? (m ? ['res', '마방'] : ['def', '방어']) : (m ? ['mag', '마공'] : ['atk', '공격']); };

DS.hlBonus = function (s, ch) {
  s = S(s); var out = null; if (!s || !ch) return null;
  ['w', 'a'].forEach(function (sl) {
    var h = DS.hlOf(s, ch[sl]); if (!h || h.hc !== ch.id) return;
    var st = DS.hlStat(ch.cls, sl)[0]; out = out || {}; out[st] = (out[st] || 0) + DS.HL.step * DS.hlStep(h);
  });
  return out;
};
function yrNow(s) { try { return DS.calNow ? DS.calNow(s).yr : null; } catch (x) { return null; } }
function heldN(s, id) { var n = (s.gear && s.gear[id]) || 0; DS.charList(s).forEach(function (c) { if (c.w === id) n++; if (c.a === id) n++; }); return n; }

DS.hlMake = function (s, ch, who) {
  if (!s || !ch || !who || !who.n) return null;
  cur = s;
  if (!s.gh || typeof s.gh !== 'object' || Array.isArray(s.gh)) s.gh = {};
  if (!s.lock || typeof s.lock !== 'object' || Array.isArray(s.lock)) s.lock = {};
  var made = null;
  ['w', 'a'].forEach(function (sl) { var h = DS.hlOf(s, ch[sl]); if (h && h.hc === ch.id && !(h.p && h.p === who.p)) h.N = Math.min(99, (h.N || 1) + 1); });      // 물려받아 들던 것을 또 다음 사람에게
  ['w', 'a'].some(function (sl) {
    var id = ch[sl], g = id && DS.gear(id); if (!g || DS.hlOf(s, id) || (g.grade < 4 && heldN(s, id) > 1)) return false;      // 보통 장비는 같은 것이 둘 이상이면 누구 것인지 가릴 수 없다
    var r = own(s.gh, id) ? s.gh[id] : (s.gh[id] = { h: [] });
    var y = yrNow(s), hn = ''; try { hn = DS.flagHouse ? DS.flagHouse(s, ch.cls) || '' : ''; } catch (x) { hn = ''; }
    r.hl = { n: str(who.n, 12), p: +who.p || 0, lw: str(who.lw, 24), at: str(who.at, 24), hc: ch.id, hn: str(hn || (DS.flagName ? DS.flagName(ch.cls, s) : ''), 16), k: who.k === 'h' ? 'h' : 'c', N: 1, g: DS.egGen ? DS.egGen(s) : 1 };
    if (y != null) r.hl.y = y;
    made = { id: id, sl: sl };
    return true;
  });
  if (DS.ghTouch) DS.ghTouch(s);
  return made;
};
DS.hlFix = function (s) {
  if (!s || !s.gh || typeof s.gh !== 'object') return s;
  for (var id in s.gh) {
    if (!own(s.gh, id)) continue; var r = s.gh[id]; if (!r || typeof r !== 'object' || r.hl == null) continue;
    var h = r.hl, g = DS.gear(id);
    if (!h || typeof h !== 'object' || Array.isArray(h) || typeof h.n !== 'string' || !h.n || !g || !(+h.hc >= 1)) { delete r.hl; if (g && g.grade < 4) delete s.gh[id]; continue; }
    var o = { n: str(h.n, 12), p: Math.max(0, Math.round(+h.p || 0)), lw: str(h.lw, 24), at: str(h.at, 24), hc: Math.round(+h.hc), hn: str(h.hn, 16), k: h.k === 'h' ? 'h' : 'c', N: Math.max(1, Math.min(99, Math.round(+h.N || 1))), g: Math.max(1, Math.round(+h.g || 1)) };
    if (h.y != null && isFinite(+h.y)) o.y = Math.round(+h.y);
    r.hl = o;
  }
  cur = s;
  return s;
};

var md0 = DS.linMercDied;
if (md0) DS.linMercDied = function (s, m, at, why) {
  var fb = m && m.h && m.o && s && s.chars && s.chars[m.o] ? s.chars[m.o] : null;
  var evs = md0.apply(this, arguments);
  if (fb) { try { var d = (evs || []).filter(function (e) { return e && e.t === 'death'; })[0], P = s.lin && s.lin.P, p = d && P ? P[d.a] : null;
    var mk = DS.hlMake(s, fb, { n: m.n || m.ttl || (p && p.n) || '', p: p ? p.id : m.pid || 0, lw: m.lw || (p && p.lw) || '', at: at || '', k: 'c' });
    if (mk && !d && typeof document !== 'undefined' && DS.ui && DS.ui.toast && DS.G && DS.G.save === s) { var tx = DS.hlCineTxt(s, -1, mk.id); if (tx) setTimeout(function () { DS.ui.toast(tx, 3200); }, 1600); }      // 가계도 밖의 가주: 이별 연출이 없으니 한 줄 알림으로
  } catch (x) { if (DS.DEBUG) throw x; } }
  return evs;
};
var ls0 = DS.linSettle;
if (ls0) DS.linSettle = function (s, at) {
  var evs = ls0.apply(this, arguments);
  try { (evs || []).forEach(function (e) {
    if (!e || e.t !== 'death' || e.k !== 'c' || e.ch == null) return;
    var ch = s.chars[e.ch], p = s.lin && s.lin.P && s.lin.P[e.a]; if (!ch || !p) return;
    var n = p.ttl || (DS.linName ? DS.linName(s, p.id) : p.n) || '';
    DS.hlMake(s, ch, { n: n, p: p.id, lw: p.lw || '', at: (p.d && p.d.at) || at || '', k: 'h' });
  }); } catch (x) { if (DS.DEBUG) throw x; }
  return evs;
};

var cs0 = DS.cmdSpec;
if (cs0) DS.cmdSpec = function (ch, hero, who) {
  var u = cs0.apply(this, arguments), b = null; try { b = DS.hlBonus(null, ch); } catch (x) { b = null; }
  if (b && u) ['atk', 'mag', 'def', 'res'].forEach(function (k) { if (b[k] && u[k] != null) u[k] = Math.round(u[k] * (1 + b[k])); });
  return u;
};

var gs0 = DS.gearScore;
if (gs0) DS.gearScore = function (g, ch) {
  var v = gs0.apply(this, arguments); if (!g || !ch || !(v > 0)) return v;
  var h = DS.hlOf(null, g.id); return h && h.hc === ch.id ? Math.round(v * DS.HL.prefer * 10) / 10 : v;
};
var ae0 = DS.autoEquip;
if (ae0) DS.autoEquip = function (save) { if (save) cur = save; return ae0.apply(this, arguments); };
['fixSave', 'newSave'].forEach(function (k) { var f = DS[k]; if (f) DS[k] = function () { var r = f.apply(this, arguments); if (r && typeof r === 'object') cur = r; return r; }; });

function fill(t, o) { return String(t).replace(/\{(\w+)\}/g, function (a, k) { return o && o[k] != null ? o[k] : ''; }); }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
DS.hlWhen = function (h) { if (!h) return ''; var T = DS.HL_TXT; return h.y != null && h.at ? fill(T.when, h) : h.y != null ? fill(T.whenY, h) : h.at ? fill(T.whenA, h) : ''; };
DS.hlBonusTxt = function (s, id, ch) {
  s = S(s); var h = DS.hlOf(s, id), g = DS.gear(id); if (!h || !g) return '';
  var hc = s && s.chars && s.chars[h.hc], cls = hc ? hc.cls : ch ? ch.cls : null; if (!cls) return '';
  var hn = DS.classForHouse(String(h.hn || '').replace(/^大 /, '').replace(/ 가문$/, '')) || h.hn || '그 가문', c = hn.charCodeAt(hn.length - 1), j = hn + (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? '이' : '가');
  return fill(DS.HL_TXT.bonus, { h: j, s: DS.hlStat(cls, g.slot)[1], v: Math.round(DS.HL.step * DS.hlStep(h) * 100) });
};
DS.hlHtml = function (s, id, ch) {
  s = S(s); var h = DS.hlOf(s, id); if (!h) return '';
  var T = DS.HL_TXT, w = DS.hlWhen(h), bt = DS.hlBonusTxt(s, id, ch), other = ch && ch.id !== h.hc;
  return '<span class="lhlb"><b>' + esc(fill(T.of, h)) + '</b>' + (h.lw ? '<q>' + esc(fill(T.lw, h)) + '</q>' : '') + '<small>' + esc([w, fill(T.pass, h)].filter(Boolean).join(' · ')) + '</small>' +
    (bt ? '<small class="lhlx' + (other ? ' off' : '') + '">' + esc(bt) + (other ? ', ' + esc(T.other) : '') + '</small>' : '') + '</span>';
};
DS.hlCineTxt = function (s, pid, only) {
  s = S(s); if (!s || !s.gh || !(pid || only)) return '';
  for (var id in s.gh) { var h = DS.hlOf(s, id); if (h && (only ? id === only : h.p === pid)) { var g = DS.gear(id); if (g) return fill(DS.HL_TXT.cine, { n: h.n, g: g.short || g.name }); } }
  return '';
};
})();







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.CHOICE_IDS = [3, 13, 24];

DS.CHOICE = { 3: { a: { tk: 1 }, b: { ember: 1 } }, 13: { a: { tk: 1 }, b: { gold: 3000 } }, 24: { a: { uw: 1 }, b: { tk: 1 } } };
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function key(s) { return DS.cycKey ? DS.cycKey(s) : 'g1r0'; }
DS.chPick = function (s, n) { var c = s && s.chs; return c && typeof c === 'object' && c.k === key(s) && (c[n] === 'a' || c[n] === 'b') ? c[n] : ''; };
DS.chFix = function (s) {
  if (!s || typeof s !== 'object' || s.chs == null) return s;
  var c = s.chs; if (typeof c !== 'object' || Array.isArray(c) || typeof c.k !== 'string') { delete s.chs; return s; }
  var o = { k: c.k.slice(0, 16) }; DS.CHOICE_IDS.forEach(function (n) { if (c[n] === 'a' || c[n] === 'b') o[n] = c[n]; });
  if (validBack(c.back)) o.back = c.back;
  s.chs = o; return s;
};


function validBack(x) { return typeof x === 'string' && x.length === 3 && /^[ab-]{3}$/.test(x) && x !== '---'; }
function back(s) {
  var c = s && s.chs, g = s && DS.egGen(s);
  if (!c || !(g > 1)) return '';
  var now = key(s);
  if (c.k === now) return validBack(c.back) ? c.back : '';
  if (c.k !== now.replace(/^g[0-9]+r/, 'g' + (g - 1) + 'r')) return '';
  var a = DS.CHOICE_IDS.map(function (n) { return c[n] === 'a' || c[n] === 'b' ? c[n] : '-'; }).join('');
  return validBack(a) ? a : '';
}
DS.chOld = function (s, n) {
  var k = back(s).charAt(DS.CHOICE_IDS.indexOf(+n));
  return k === 'a' || k === 'b' ? k : '';
};
function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function heroCls(s) { var h = s && s.chars && s.chars[s.hero]; return h ? h.cls : 'inf'; }
function emberId(s) { var G0 = DS.CLS_GEAR[heroCls(s)] || DS.CLS_GEAR.inf; return G0.a[0] + '.A~ember'; }
DS.chRwText = function (n, k) {
  var r = DS.CHOICE[n] && DS.CHOICE[n][k]; if (!r) return '';
  if (r.tk) return '영웅 모집권 ' + r.tk + '장';
  if (r.gold) return fmt(r.gold) + '골드';
  if (r.ember) { var eg = DS.gear('heavy.A~ember'), ax = eg && (eg.affix || []).filter(function (x) { return x.key === 'ember'; })[0]; return '〈불목〉 방어구 한 점, ' + (ax ? ax.desc : '용암에서 화상을 입지 않는다'); }
  if (r.uw) return '맹주 병과의 유니크 무기 한 점';
  return '';
};

function give(s, n, k, sc) {
  var r = DS.CHOICE[n][k], out = { txt: DS.chRwText(n, k) };
  if (r.tk) s.tickets = (s.tickets || 0) + r.tk;
  if (r.gold) s.gold = (s.gold || 0) + r.gold;
  if (r.ember || r.uw) {
    var id = r.ember ? emberId(s) : null;
    if (r.uw) { var Gw = DS.CLS_GEAR[heroCls(s)] || DS.CLS_GEAR.inf; try { id = DS.rollGear({ L: (sc && sc.L) || 30, cat: Gw.w[0], grade: 4, boss: true, save: s }); } catch (x) { id = null; } if (!id || !DS.gear(id)) id = Gw.w[0] + '.A~keen5'; }
    var d = DS.lootPut ? DS.lootPut(s, id, { at: (sc && sc.name) || '' }) : null;
    if (!DS.lootPut) s.gear[id] = (s.gear[id] || 0) + 1;
    var g = DS.gear(id); out.id = id; out.drop = d;
    if (g) out.txt = g.name + (d && d.sold ? ' (가방이 가득해 ' + fmt(d.sold) + '골드에 팔았다)' : '');
  }
  return out;
}

DS.chSet = function (s, n, k, sc) {
  if (!s || DS.CHOICE_IDS.indexOf(+n) < 0 || (k !== 'a' && k !== 'b') || DS.chPick(s, n)) return null;
  var c = s.chs;
  if (!c || typeof c !== 'object' || c.k !== key(s)) {
    var old = back(s);
    c = s.chs = { k: key(s) };
    if (old) c.back = old;
  }
  c[n] = k; if (s.chPend && +s.chPend.n === +n) delete s.chPend;
  if (DS.egDawnAnswer && completed(s, DS.egGen(s))) DS.egDawnAnswer(s, n, k);
  return give(s, n, k, sc || (DS.scn ? DS.scn(n) : null));
};


function completed(s,g) {
  var e=s.eg;
  return !!(g>1 && e && e.gen===g && !e.on && e.c && DS.egOn(s) &&
    e.hist && e.hist.some(function (h) { return h.g===g; }) &&
    DS.SCENARIOS.every(function (b) { return e.c[b.id]; }));
}

DS.chDue = function (s, sc, out) {
  if (!s || !sc || sc.pit || DS.CHOICE_IDS.indexOf(sc.id) < 0 || DS.chPick(s, sc.id)) return 0;
  if (sc.gen) {
    if (DS.egActive(s) && s.eg.gen === sc.gen) return sc.id;
    var eg=out && out.eg;
    return eg && eg.fresh && eg.done && eg.g===sc.gen && completed(s,sc.gen) ? sc.id : 0;
  }
  var p = s.chPend; if (p && typeof p === 'object' && +p.n === sc.id && p.k === key(s)) return sc.id;      // 4.2.0: 이긴 뒤 고르기 전에 창을 닫았던 판
  return out && out.first ? sc.id : 0;
};
DS.chAuto = function (s, sc, out) { var n = DS.chDue(s, sc, out || { first: true }); return n ? DS.chSet(s, n, 'a', sc) : null; };      // 봇: 묻지 않고 a

DS.chAfter = function (n, k, got, s) {
  var T = DS.CHOICE_TXT[n], scene = s && DS.nightClass(s, n);
  var l = scene && scene.pick === k ? scene.lines : (T && T[k] && T[k].after || []).slice();
  if (got && got.txt) l.push(DS.say('memo', String(DS.CHOICE_TXT.got).replace('{r}', got.txt)));
  return l;
};

DS.chEgLines = function (s) {
  var scene = DS.nightClass(s, 29);
  if (scene) return scene.lines;
  var out = []; DS.CHOICE_IDS.forEach(function (n) { var k = DS.chPick(s, n), T = DS.CHOICE_TXT[n]; if (k && T && T[k] && T[k].eg) out.push(T[k].eg); });
  return out;
};
var es0 = DS.egScn;
if (es0) DS.egScn = function (n, g, save) {
  var sc = es0.apply(this, arguments);
  if (sc && save && n === 29) { var l = []; try { l = DS.chEgLines(save); } catch (x) { l = []; } if (l.length) sc.intro = (sc.intro || []).concat(l); }
  return sc;
};


if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, G = DS.G, esc = U.esc;
DS.chUi = false;      // 시험이 켜면 자동 시험(quiet)에서도 창을 띄운다
DS.chOpen = function (n, sc, cb) {
  var sv = G.save, T = DS.CHOICE_TXT[n], egc = !!(sc && sc.gen);
  if (!T || !sv) { if (cb) cb(); return null; }
  function after(k) {
    var got = DS.chSet(sv, n, k, sc); U.persist();
    if (!got) { if (cb) cb(); return; }
    var l = DS.chAfter(n, k, got, sv); try { l = DS.storyFit ? DS.storyFit(l, sv) : l; } catch (x) {}
    if (G.quiet && !DS.chUi) { U.toast(String(DS.CHOICE_TXT.got).replace('{r}', got.txt), 2400); if (cb) cb(); return; }

    var ownArt = !egc && l.some(function(line){return line && line.pic;});
    var night = !ownArt && DS.nightShot(sv, n, k);
    U.story(l, cb, T.who, { night: night || null, shot: { id: n, after: true } });      // 답은 그 화의 무대에서 잇는다 (창의 이름이 화의 이름과 달라도)
  }
  if (G.quiet && !DS.chUi) { after('a'); return null; }
  var old = egc ? DS.chOld(sv, n) : '', night = DS.nightAsk(n,old);
  var btn = function (k) { return '<button class="chb" data-ch="' + k + '">' + DS.nightIcon(n,k) + '<b>' + esc(T[k].l) + '</b>' + (T[k].sub ? '<i>' + esc(T[k].sub) + '</i>' : '') + '<small>보상: ' + esc(DS.chRwText(n, k)) + '</small></button>'; };
  var o = U.overlay('<div class="nc-view" aria-hidden="true">' + (DS.storyPic('choice_' + n) || DS.nightArt(n, old, 0, true)) + '</div>' +
    '<div class="story-box talk chbox"><div class="nc-head"><p class="who">' + esc(T.who) + '</p><span>' +
    (old ? '지난 대 · ' + esc(T[old].tag) : n + '화 · 이번 대의 선택') + '</span></div>' +
    '<p class="line">' + esc(night || (egc ? T.qg : T.q)) + '</p><div class="chs">' + btn('a') + btn('b') +
    '</div><p class="chn">이번 대에 한 번만 골라요. 뒷이야기가 달라져요.</p></div>', 'modal chov nc-ask');
  var picked = false;
  o.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-ch]'); if (!b || picked || !o.isConnected || G.save !== sv || performance.now() - o.born < 300) return;
    picked = true; U.A('ok'); o.close(); after(b.dataset.ch);
  });
  return o;
};


var ac0 = DS.applyClear;
if (ac0) DS.applyClear = function (save, s) {
  var out = ac0.apply(this, arguments);
  try { if (save && save === G.save && G.sim && G.scn === s && s && !s.pit && out && (out.first || s.gen) && DS.chDue(save, s, out)) { save.chPend = { n: s.id, k: key(save) }; if (s.gen) save.chPend.g = s.gen; } } catch (x) { if (DS.DEBUG) throw x; }      // 4.3.0: 다음 세대의 장에서도 적는다 (g = 그 세대)
  return out;
};
var pendBusy = false;
setInterval(function () {
  try {
    var sv = G.save, p = sv && sv.chPend; if (!p || pendBusy) return;
    if (typeof p !== 'object' || DS.CHOICE_IDS.indexOf(+p.n) < 0 || p.k !== key(sv) || DS.chPick(sv, +p.n)) { delete sv.chPend; return; }
    if (p.g && !(DS.egActive(sv) && sv.eg.gen === p.g) && !completed(sv,p.g)) { delete sv.chPend; return; }
    if (p.g ? !(sv.eg.c && sv.eg.c[+p.n]) : !(sv.cleared && sv.cleared[+p.n])) { delete sv.chPend; return; }      // 깨지 않은 판의 것은 받지 않는다 (손댄 저장)
    var sg = document.getElementById('s-game'); if (!sg || sg.hidden || G.scn || G.ending || !G.sim || G.sim.combat || document.querySelector('.ov, .story, .cine')) return;      // 들판에 서 있고 아무 창도 없을 때만
    pendBusy = true; DS.chOpen(+p.n, p.g ? DS.egScn(+p.n, p.g, sv) : DS.scn(+p.n), function () { pendBusy = false; });
    setTimeout(function () { if (pendBusy && !document.querySelector('.ov.chov, .story')) pendBusy = false; }, 4000);      // 고르지 않고 닫혔으면 다시 묻는다
  } catch (x) { pendBusy = false; if (DS.DEBUG) throw x; }
}, 1500);
var sr0 = DS.showResult;
if (sr0) DS.showResult = function (s, out, cb) {
  var self = this, args = arguments, n = 0; try { n = DS.chDue(G.save, s, out); } catch (x) { n = 0; }
  if (!n) return sr0.apply(self, args);
  DS.chOpen(n, s, function () { sr0.apply(self, args); });
  return null;
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function B(k, t) { return DS.say(k, t); }
function H(t) { return DS.say('hero', t); }
function W(w, t) { return { w: w, t: t }; }

var NIGHT = {
    titles: { 3: '억쇠와 억쇠', 13: '하룻밤 더', 24: '빵 반쪽', 29: '지난 대의 발자국' },
    questions: {
      3: {
        a: '지난 대의 억쇠는 어귀에서 등을 켰다. 저쪽 억쇠에게는 뭐라고 할까?',
        b: '지난 대의 억쇠는 우리와 걸었다. 저쪽 억쇠에게는 뭐라고 할까?'
      },
      13: {
        a: '지난 대에는 요리사가 첫 밤을 섰다. 저쪽 마루의 밤은 누가 설까?',
        b: '지난 대에는 우리가 하룻밤씩 들렀다. 저쪽 마루의 밤은 누가 설까?'
      },
      24: {
        a: '지난 대에는 다 괜찮다고 했다. 이번 보리에게는 뭐라고 할까?',
        b: '지난 대에는 화났다고 말했다. 이번 보리에게는 뭐라고 할까?'
      }
    },
    scripts: {
      3: {
        aa: ['어귀에 큰 등이 둘이 되었다. 억쇠와 억쇠가 마주 앉았다.', B('bargan', '형씨도 산 졌슈?'), B('bargan', '졌쥬. 형씨는 무슨 산 졌슈?')],
        ab: ['저쪽 억쇠가 지게를 지고 따라나섰다. 어귀의 억쇠가 손을 흔들었다.', B('bargan', '걷다가 힘들면 와유. 여기 앉을 자리 있슈.'), '앉은 자리가 연못만 하게 파여 있었다.'],
        ba: ['저쪽 억쇠가 우리 동네 어귀에 앉았다. 등에 불을 켜고 콧노래를 불렀다.', B('bargan', '나는 걷고, 형씨는 앉고. 그럼 됐쥬.'), '걷던 억쇠가 가끔 와서 옆에 앉았다. 땅이 두 번 울렸다.'],
        bb: ['억쇠 둘이 짐을 반씩 나눠 졌다. 너무 가벼워서 둘 다 웃었다.', B('bargan', '우리 저 배도 질까유?'), '통통배가 산을 두 개 넘었다. 물 한 방울 없이.']
      },
      13: {
        aa: ['저쪽 요리사도 국자를 들었다. 두 나라의 국자가 짠 부딪쳤다.', B('king', '저 나라는 국이 싱겁다더구나.'), '이튿날부터 불침번끼리 국을 바꿔 먹었다.'],
        ab: ['맹주가 저쪽 왕릉 벽에 이름을 적었다. 지난 대는 안 해 본 일이다.', B('king', '손이 떨리느냐? 짐도 첫 밤에는 떨었다.'), '마루는 말하다가 잠들었다. 첫 밤은 길었다. 별이 많았다.'],
        ba: ['저쪽 신하들이 차례를 정했다. 우리 차례는 없었다. 조금 서운했다.', B('king', '심심하면 놀러 오너라. 자는 짐을 구경시켜 주마.'), '구경은 재미있었다. 코 고는 소리가 두 나라 말이었다.'],
        bb: ['벽에 적을 자리가 모자라 이름을 작게 썼다. 지난 대 이름 옆이었다.', B('king', '이 이름, 아느냐? 하루도 안 빠졌느니라.'), '맹주는 그 이름을 손끝으로 한 번 짚었다.']
      },
      24: {
        aa: ['저쪽 보리가 울었다. 울면서 빵을 먹었다.', W('저쪽 보리', '왜 이렇게 쉽게 받아 줘요?'), H('저희 집안이 대대로 그렇습니다.'), '빵 부스러기가 바닥에 떨어졌다. 소가 와서 먹었다.'],
        ab: ['저쪽 보리가 눈을 동그랗게 떴다. 그리고 빵을 받았다.', W('저쪽 보리', '화난 거 맞아요? 빵이 큰 쪽인데요?'), H('화난 것과 배고픈 것은 다릅니다.'), '둘은 화난 얼굴로 나란히 앉아 먹었다. 먹다가 웃었다.'],
        ba: ['저쪽 보리는 혼날 준비를 하고 있었다. 어깨가 귀까지 올라갔다.', W('저쪽 보리', '…그게 다예요?'), H('네. 다입니다. 드십시오.'), '어깨가 천천히 내려왔다. 빵은 그다음에 먹었다.'],
        bb: ['저쪽 보리가 고개를 끄덕였다. 도망가지 않았다.', W('저쪽 보리', '언제쯤 괜찮아져요?'), H('지난번에는 사흘 걸렸다고 들었습니다.'), '사흘째 아침, 상에 수저가 하나 늘었다.']
      }
    },

    end29: {
      3: { a: '뒤를 돌아보았다. 전민동 어귀의 큰 등이 여기서도 보였다.', b: '길에 지게 자국이 깊게 남아 있었다. 그 자국만 따라 걸었다.' },
      13: { a: '왕릉 앞에 국자 하나가 꽂혀 있었다. 손잡이가 반질반질했다.', b: '왕릉 벽에 이름이 빽빽했다. 맨 윗줄은 지난 대의 글씨였다.' },
      24: {
        a: W('빵집 주인 보리', '나는 그때 그냥 받아 주더라. 그래서 나도 그냥 받아 줘.'),
        b: W('빵집 주인 보리', '나한테 화났다고 말해 줬어. 그래서 안 도망갔지. 참 고맙더라.')
      }
    }
  };

DS.nightAsk = function (n, old) { return old && NIGHT.questions[n] ? NIGHT.questions[n][old] : ''; };

DS.nightClass = function (s, n) {
  if (!s || !s.eg || s.eg.gen < 2 || !s.eg.c) return null;
  if (n === 29) {
    var picks = DS.CHOICE_IDS.map(function (id) { return DS.chPick(s, id); });
    if (picks.indexOf('') >= 0 || !DS.CHOICE_IDS.every(function (id) { return DS.chOld(s,id) && s.eg.c[id]; })) return null;
    var lines = DS.CHOICE_IDS.map(function (id, i) {
      var l = NIGHT.end29[id][picks[i]];
      l = typeof l === 'string' ? { t: l } : Object.assign(Object.create(Object.getPrototypeOf(l)), l);
      l.night = { n: 29, pick: picks.join(''), step: i, title: NIGHT.titles[29] };
      return l;
    });
    return { title: NIGHT.titles[29], lines: lines };
  }
  var old = DS.chOld(s, n), pick = DS.chPick(s, n), t = NIGHT.scripts[n];
  if (!s.eg.c[n] || !old || !pick || !t) return null;
  return { title: NIGHT.titles[n], pick: pick, lines: t[old + pick].slice() };
};
DS.nightShot = function (s,n,k) {
  return {n:n,pick:k,title:DS.chOld(s,n)?NIGHT.titles[n]:DS.CHOICE_TXT[n][k].tag};
};

if (typeof document === 'undefined') return;

var marks={
  3:['M12 2v3M7 6h10l2 13H5zM9 14l3-5 3 5-3 3zM8 22h8','M7 3l3 18M17 3L14 21M4 6h16M6 11h12M4 16h16'],
  13:['M4 11h11a5.5 5.5 0 0 1-11 0zM15 11l5-8M8 7q-2-2 0-4M12 7q-2-2 0-4','M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10zM15 4h5l-5 5h5'],
  24:['M12 20L4.5 12.5a4.7 4.7 0 0 1 7.5-6 4.7 4.7 0 0 1 7.5 6z','M4 4h16v11H11l-5 5v-5H4zM12 7v4M12 12.6v.4']
};
DS.nightIcon=function(n,k){
  return '<svg aria-hidden="true" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" d="'+marks[n][k==='b'?1:0]+'"/></svg>';
};
function path(d,c) {return '<path d="'+d+'" fill="'+c+'"/>';}
function line(d,c,w) {return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+(w||1)+'" stroke-linecap="round" stroke-linejoin="round"/>';}
function disk(x,y,r,c) {return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';}
function place(x,y,s,art) {return '<g transform="translate('+x+' '+y+') scale('+s+')">'+art+'</g>';}
function repeat(n,f){var out='';for(var i=0;i<n;i++)out+=f(i);return out;}
function text(x,y,t,c,size){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-size="'+size+'" font-weight="700">'+t+'</text>';}
var serial=0;
DS.nightArt=function(n,k,step,asking){
  var id='nc'+(++serial), sky='url(#'+id+'s)', glow='url(#'+id+'g)', ink='#16172a', gold='#ffde91', dark='#0b1121';
  var end=n===29, pack=n===3?k==='b':end&&k[0]==='b', song=n===13?k==='b':end&&k[1]==='b';
  var c=n===3?'#b76152':n===13?'#327f91':n===24?'#776598':'#525d8c';
  var a='<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+
    '<defs><linearGradient id="'+id+'s" x2="0" y2="1"><stop stop-color="#070d25"/><stop offset=".45" stop-color="'+c+'"/><stop offset=".68" stop-color="#ffbc84"/></linearGradient>'+
    '<radialGradient id="'+id+'g"><stop stop-color="#fff9b2"/><stop offset=".35" stop-color="#ffac45" stop-opacity=".68"/><stop offset="1" stop-color="#ff7c32" stop-opacity="0"/></radialGradient></defs>';
  function lamp(x,y,s) {
    return place(x,y,s,disk(0,0,90,glow)+line('M-9-28Q0-54 9-28','#f2bb78',3)+path('M-26-19L-14-31H14L26-19Z M-23 26H23L17 36H-17Z',ink)+
      path('M-21-18H21L18 24H-18Z','#ffb048')+path('M-13-18H13L11 24H-11Z','#ffeb9c')+
      line('M-21-18L-18 25M-11-18L-9 25M11-18L9 25M21-18L18 25','#8d4b2a',2)+
      '<g class="nc-light">'+disk(0,4,52,glow)+path('M0-9Q-13 12 0 15Q10 11 0-9','#fffbe4')+'</g>'+line('M-19-23H19M-15 30H15',gold,1.5));
  }
  function rack(x,y,s){
    return place(x,y,s,line('M-31-48L-19 52M31-48L18 52M-36-32H36M-34-8H34M-40 24H40','#46242a',8)+
      line('M-32-48L-20 50M30-48L17 52M-36-35H36M-40 21H40','#d4945f',2)+
      path('M-31 17L-26-13Q-19-40 0-25Q20-38 26-13L32 17Z','#315361')+
      path('M-30 9L-10-18Q10-19 30 13L30 17H-30Z','#253447')+
      line('M-25-15Q-1 8 26-14M-27 0Q0 20 29 1M-4-25L-8 16M3-25L9 16','#eeb96e',3)+
      path('M-2-25Q-36-41-12-41L0-30Q25-56 17-32L4-25L16-9L-1-20L-16-13Z','#df6247'));
  }
  function ladle(x,y,s) {      // 마루네 요리사의 국자
    return place(x,y,s,line('M8-6L46-74q7-9 13-1','#5d3a2c',8)+line('M8-6L46-74q7-9 13-1','#e0a866',3)+
      path('M-30-8H22Q22 24-4 24T-30-8Z','#c9d3dc')+path('M-30-8H22L18-2H-26Z','#f2c27a')+
      line('M-18-18q-7-9 0-17M-4-18q-7-9 0-17','#ffe9bf',2.4));
  }
  function board(x,y,s) {      // 차례를 적은 이름판
    return place(x,y,s,path('M-44-40H44V40H-44Z','#4a2f33')+path('M-39-35H39V35H-39Z','#f3dfb4')+
      repeat(5,function(i){return line('M-30 '+(-24+i*12)+'h'+(i?34-i*4:46),i?'#8d6a55':'#b8432f',i?3:5);})+
      place(26,20,.55,disk(0,0,14,'#5d6aa8')+disk(6,-5,12,'#f3dfb4')));
  }
  function bread(x,y,s,near) {      // 반으로 가른 튀김소보루
    function half(d){return '<g transform="translate('+(d*(near?17:34))+' '+(near?0:d*5)+') rotate('+(d*(near?6:16))+') scale('+d+' 1)">'+
      path('M0-40Q46-42 50-2Q48 34 0 34Z','#7c4423')+path('M3-35Q41-36 45-3Q43 28 3 29Z','#d98e3f')+path('M0-40L6-38L3-20L8-2L2 14L6 32L0 34Z','#ffe6b0')+
      repeat(9,function(i){return disk(14+(i*17)%28,-26+(i*13)%46,2.6+i%3,i%2?'#f5c26b':'#b4682c');})+'</g>';}
    return place(x,y,s,half(-1)+half(1));
  }

  a+=path('M0 0H400V400H0Z',sky)+repeat(49,function(i){return disk((i*59)%400,(i*i*7+13*i)%158,.4+(i%3)*.35,'#ffeacc');})+
    disk(258,129,88,glow)+disk(258,129,33,'#ffdf99')+
    path('M0 110L100 177L159 150L222 185L324 131L400 135V300H0Z','#5e4962')+
    path('M0 168L110 203L182 187L263 204L400 134V300H0Z','#333450')+
    path('M0 184L61 166L225 245L338 186L400 164V400H0Z','#1f243e')+
    repeat(18,function(i){return place(i*24,228-Math.abs(i-9)*4-(i%3)*8,.7+i%2*.3,path('M-19-12L0-24L19-12H15V19H-15V-12Z',ink)+path('M-8-8H-3V-3H-8Z M0-8H5V-3H0Z',i%3?gold:'#c4755e'));})+
    path('M0 215L130 245L263 232L400 216V400H0Z',dark);
  if(n!==3){
    a+=path('M0 0H400V45H0Z M0 0H75V300H0Z M325 0H400V300H325Z M100 0H113V280H100Z M287 0H300V280H287Z M0 94H400V103H0Z M0 201H400V209H0Z',ink)+
      line('M113 104V201H287M287 104V200','#be7752',2)+path('M0 320L69 248H331L400 320V400H0Z','#4f2b31')+
      line('M67 251H333M47 272H353M25 295H375M1 325H399M87 383L138 252M315 383L262 252','#281d2a',3);
  }
  if(n===3){
    a+=path('M0 315L112 254L238 231L400 279V400H0Z','#342131')+
      path('M109 248L166 231L226 232L199 260L226 300L177 350H141L175 302L164 267L206 237Z','#ba5041')+
      line('M151 232L206 237L175 265L193 303L155 345','#ffc772',3)+
      path('M0 280L109 265L170 286L246 250L400 227V400H0Z',ink)+
      line('M103 267L173 282L244 249L400 225','#c98052',3);
    if(!pack){
      a+=path('M185 288L188 129H201L198 288ZM169 145V137H251V145Z','#301f29')+
        line('M188 285L191 131M172 138H251','#f4b968',2)+line('M234 140V159',ink,2)+lamp(234,192,.91)+
        path('M117 198L137 181H205V213H137Z','#603535')+line('M119 198L138 182H205V211H138Z','#d6975d',2)+text(165,203,'전민동','#ffe7ad',14);
    } else a+=rack(205,218,1.18)+lamp(147,253,.67);
    if (!asking && !pack) a+=lamp(150,250,.57);
    a+=repeat(5,function(i){return lamp(312+i*15,211-i*4,.18);});
  }
  if(n===13){
    a+=path('M168 186L151 139L179 154L200 119L220 154L249 139L232 186Z','#ac6938')+
      path('M165 169L151 139L180 156L200 119L220 156L249 139L235 169Z',gold)+
      path('M190 156L200 138L210 156L200 169Z','#b83146')+line('M168 177H232','#ffebaa',4);
    if(k==='a') a+=ladle(196,232,1.25);
    else if(k==='b') a+=board(200,236,.95);
    else a+=path('M150 214H250V258H150Z','#5c2e31')+path('M150 216H250V252H150Z','#e9d2a5')+path('M158 208H214V232H158Z','#fff6de')+line('M150 230H250','#b98d5a',2);
    a+=lamp(108,240,.58)+lamp(294,240,.58);
  }
  if(n===24){
    a+=lamp(92,196,.62)+lamp(308,196,.62)+path('M96 268H304L326 296H74Z','#f0e2c4')+path('M96 268H304L308 273H92Z','#c9a877')+
      disk(200,238,82,glow)+bread(200,240,1.15,k==='a')+(k==='a'?'':repeat(6,function(i){return disk(170+i*12,276+i%3*3,1.8,'#d98e3f');}));
  }
  if(end){
    a+=pack?rack(119,208,.76):lamp(124,192,.82);
    a+=song?board(286,214,.62):ladle(276,232,.74);
    a+=path('M118 286H292L312 312H98Z','#f0e2c4')+disk(204,268,58,glow)+bread(204,272,.72,k[2]==='a');
  }
  return a+'<g class="nc-dust">'+repeat(20,function(i){return disk((i*73)%390,(i*101)%172+119,i%3*.53+.5,'#ffde99');})+'</g></svg>';
};
})();















var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function fill(t, o) { return String(t).replace(/\{(\w+)\}(\{(이가|은는|을를|과와|으로)\})?/g, function (all, k, j, pair) { var v = o && o[k] != null ? String(o[k]) : ''; return v + (pair ? jo(v, pair) : ''); }); }
function jo(w, pair) {      // 받침에 맞는 조사
  var c = String(w).charCodeAt(String(w).length - 1), han = c >= 0xac00 && c <= 0xd7a3, last = han ? (c - 0xac00) % 28 : 0;
  if (pair === '으로') return han && last > 0 && last !== 8 ? '으로' : '로';
  return han && last > 0 ? pair[0] : pair[1];
}
function mercOf(s, id) { var ms = (s && s.mercs) || []; for (var i = 0; i < ms.length; i++) if (ms[i].id === id) return ms[i]; return null; }
function calT(s) { return (s && s.cal && +s.cal.t) || 0; }
function gearName(id) { var g = id && DS.gear(id); return g ? (g.short || g.name) : ''; }


DS.GB_TXT = {
  line: '장비 {n}점이 가방으로 돌아왔다',
  eyeH: '새 맹주', eyeC: '새 가주', title: '장비가 없다',
  body: '선대의 장비는 가방으로 돌아왔다. 가장 좋은 것을 바로 입힐 수 있다.',
  w: '무기', a: '방어구',
  auto: '장비 자동 착용', later: '나중에', close: '닫기', done: '장비 {n}점을 입혔다'
};

function gearBack(s, ch) {
  var out = []; if (!s || !ch) return out;
  if (!s.gear || typeof s.gear !== 'object' || Array.isArray(s.gear)) s.gear = {};
  ['w', 'a'].forEach(function (sl) {
    var id = ch[sl]; if (!id) return;
    if (DS.gear(id)) { s.gear[id] = (s.gear[id] || 0) + 1; out.push(id); }
    ch[sl] = null;
  });
  return out;
}
DS.gearBack = gearBack;


var HOLD = { s: null, b: null, m: {} };      // { 가문 번호: { 식별자: 수 } } · b = 그 싸움터 (DS.G.sim)
function simNow() { return (DS.G && DS.G.sim) || null; }
function holdAdd(s, chId, ids) { if (!ids || !ids.length) return; if (HOLD.s !== s || HOLD.b !== simNow()) HOLD = { s: s, b: simNow(), m: {} }; var h = HOLD.m[chId] = HOLD.m[chId] || {}; ids.forEach(function (id) { h[id] = (h[id] || 0) + 1; }); }
DS.gbRelease = function (s, chId) { if (HOLD.s !== s) return; if (chId == null) HOLD.m = {}; else delete HOLD.m[chId]; };
DS.gbHeld = function (s) { var out = {}; if (HOLD.s !== s || HOLD.b !== simNow()) return out; for (var c in HOLD.m) for (var id in HOLD.m[c]) out[id] = (out[id] || 0) + HOLD.m[c][id]; return out; };
DS.gbHeldFor = function (s, chId) { return HOLD.s === s && HOLD.b === simNow() && HOLD.m[chId] ? Object.keys(HOLD.m[chId]) : []; };

DS.gbWithout = function (s, fn) {
  var held = DS.gbHeld(s), took = {}, id, r;
  for (id in held) { var n = Math.min(held[id], (s.gear && s.gear[id]) || 0); if (n > 0) { took[id] = n; s.gear[id] -= n; if (!(s.gear[id] > 0)) delete s.gear[id]; } }
  try { r = fn(); } finally { for (id in took) s.gear[id] = (s.gear[id] || 0) + took[id]; }
  return r;
};
DS.gbTxt = function (n) { return n > 0 ? fill(DS.GB_TXT.line, { n: n }) : ''; };
DS.gbOf = function (s, pid) { var p = s && s.lin && s.lin.P && s.lin.P[pid]; return p && p.d && +p.d.gb > 0 ? Math.round(+p.d.gb) : 0; };
var nkFlag = 0;      // 맹주 넘기기가 진행 중인 가문 번호 (DS.nkDo 가 세우고 내린다 — 죽음의 까닭을 바꾼다)
var md0 = DS.linMercDied;
if (md0) DS.linMercDied = function (s, m, at, why) {
  var fb = m && m.h && m.o && s && s.chars && s.chars[m.o] && +m.o !== +s.hero ? s.chars[m.o] : null;
  var evs = md0.apply(this, arguments);
  if (!fb) return evs;
  try {
    var back = gearBack(s, fb), n = back.length; holdAdd(s, fb.id, back);
    var d = (evs || []).filter(function (e) { return e && e.t === 'death'; })[0], p = d && s.lin && s.lin.P ? s.lin.P[d.a] : null;
    if (d) d.gb = n;
    if (p && p.d && n) p.d.gb = n;
    if (n && !d && typeof document !== 'undefined' && DS.ui && DS.ui.toast && DS.G && DS.G.save === s) {      // 가계도 밖의 가주: 이별 연출이 없다 — 유품 알림(heirloom.js, 1.6초 뒤)을 받아 한 줄로
      var hl = ''; try { var gh = s.gh || {}; for (var id in gh) { var h = DS.hlOf ? DS.hlOf(s, id) : null; if (h && h.hc === fb.id && h.n === (m.n || m.ttl) && (s.gear[id] > 0)) hl = DS.hlCineTxt(s, -1, id) || hl; } } catch (x) { hl = ''; }
      setTimeout(function () { DS.ui.toast((hl ? hl + '. ' : '') + DS.gbTxt(n), 3600); }, 1750);
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return evs;
};
var ls0 = DS.linSettle;
if (ls0) DS.linSettle = function (s, at) {
  var evs = ls0.apply(this, arguments);
  try { (evs || []).forEach(function (e) {
    if (!e || e.t !== 'death' || e.k !== 'c' || e.ch == null) return;
    var ch = s.chars[e.ch], p = s.lin && s.lin.P && s.lin.P[e.a]; if (!ch) return;
    if (nkFlag && nkFlag === ch.id && p && p.d) { p.d.why = DS.NK.why; p.d.nk = 1; e.nk = 1; if (e.ev) { e.ev.x = e.ev.x || {}; e.ev.x.why = DS.NK.why; } }
    var back = gearBack(s, ch), n = back.length; holdAdd(s, ch.id, back);
    e.gb = n; if (p && p.d && n) p.d.gb = n;
  }); } catch (x) { if (DS.DEBUG) throw x; }
  return evs;
};

var su0 = DS.linSucceed;
if (su0) DS.linSucceed = function (s) {
  var r = su0.apply(this, arguments);
  if (r) { try { var h = s.chars[s.hero], p = h && h.pid && s.lin.P[h.pid]; if (p) p.sat = Math.round(calT(s)); } catch (x) { if (DS.DEBUG) throw x; } }
  return r;
};


DS.gearPlan = function (s, chs) {
  var bag = {}, k, out = [];
  for (k in s.gear) if (own(s.gear, k)) bag[k] = s.gear[k];
  (chs || []).forEach(function (ch) {
    if (!ch) return; var o = { ch: ch, w: null, a: null };
    ['w', 'a'].forEach(function (sl) {
      var cur = DS.gear(ch[sl]), bs = DS.gearScore(cur, ch), best = null;
      for (var id in bag) { var g = DS.gear(id); if (g && g.slot === sl && bag[id] > 0 && DS.canEquip(ch, id)) { var sc = DS.gearScore(g, ch); if (sc > bs) { bs = sc; best = id; } } }
      if (best) { o[sl] = best; bag[best]--; if (cur) bag[cur.id] = (bag[cur.id] || 0) + 1; }
    });
    if (o.w || o.a) out.push(o);
  });
  return out;
};
DS.gearPlanDo = function (s, pl) { var n = 0; (pl || []).forEach(function (o) { ['w', 'a'].forEach(function (sl) { if (o[sl] && DS.equip(s, o.ch, o[sl])) n++; }); }); return n; };

function seated(s, ch) { return !!ch && !ch.vac && !ch.down && (ch.id === +s.hero || !!(DS.bearer && DS.bearer(s, ch, 1))); }
DS.gearBare = function (s) { return DS.charList(s).filter(function (ch) { return seated(s, ch) && (!ch.w || !ch.a); }); };


DS.NK = { wait: 1, hold: 1400, lock: 900, why: '맹주 자리를 넘김', tk: 10 };      // wait: 자리에 앉은 뒤 넘길 수 있을 때까지(해) · hold: 길게 누르는 시간(ms) · lock: 단추가 켜질 때까지(ms)
DS.NK_TXT = {
  will: ['「혼자 들지 마라. 나눠 들어라.」', '「나는 앞만 봤다. 너는 옆도 봐라.」', '「깃발이 가벼웠다. 같이 들어 줘서.」', '「밥은 꼭 다 같이 먹어라.」', '「무서우면 뒤를 봐라. 다 있다.」', '「네가 있어서 안심하고 간다.」'],
  btn: '맹주 물려주기', hint: '살아서 자리를 물려준다. 물려준 맹주는 눈을 감는다',
  no: {
    none: '맹주의 자리가 비어 있다', pass: '평화의 창에서는 넘기지 않는다', scn: '시나리오 중에는 넘길 수 없다', fight: '싸우는 동안에는 넘길 수 없다', end: '지금은 넘길 수 없다',
    wait: '자리에 앉은 지 한 해가 지나야 넘길 수 있다 ({n}계절 남음)', heir: '받을 사람이 없다. 어른 자식, 막사의 같은 병과, 다른 가문의 가주만 받는다'
  },
  why: {
    spouse: '맹주의 배우자는 잇지 못한다', hand: '깃대를 넘긴 선대는 잇지 못한다', back: '한 번 돌아온 이는 잇지 못한다', anc: '맹주의 윗대는 잇지 못한다', young: '아직 어리다',
    sb: '막사의 다른 병과. 맹주와 같은 병과만 잇는다', kin: '핏줄이 아닌 가문원', hx: '옛 맹주 가문 사람', cast: '제 가문의 가주가 아니다', etc: '후계 규칙에 들지 않는다'
  },
  eye: '맹주 물려주기', h2: '{a}, 자리를 물려준다',
  warn: '{a}{은는} 제 기운을 모두 후계에게 쏟고 죽는다. 영영 떠난다. 되돌릴 수 없다.',
  whoH: '누구에게 물려주나', g1: '자식', g2: '막사', g3: '다른 가문', noH: '넘길 수 없는 사람',
  say1: '맹주가 된다. 선대와의 레벨 차이 일부를 받는다', say2: '막사에서 나와 맹주가 된다. 제 레벨 그대로', say3: '맹주 자리가 이 가문으로 간다',
  thenH: '넘기면 이렇게 된다',
  c: {
    die: '{a}{은는} 죽는다. 되돌릴 수 없다',
    gear: '입고 있던 장비 {n}점은 가방으로 돌아온다 ({g})', gear0: '입고 있던 장비가 없다',
    hlW: '무기 {g}{은는} {a}의 유품이 된다', hlA: '방어구 {g}{은는} {a}의 유품이 된다', hlN: '유품 {g}{은는} 대를 한 번 더 넘긴다 (대를 넘긴 수 {N})', hl0: '유품은 남지 않는다',
    h1: '{b}{이가} 새 맹주가 된다. {l0} → {l1} (선대와의 레벨 차이 일부를 잇는다)', h1s: '{b}{이가} 새 맹주가 된다. {l1} 그대로',
    h2: '{b}{이가} 막사에서 나와 새 맹주가 된다. 제 레벨 {l1} 그대로',
    h3: '맹주 자리가 {house}{으로} 간다. {b}{은는} 제 장비와 공훈 그대로 맹주가 된다', h3o: '{old}{은는} 보통 가문이 된다. 어른 자식이나 막사의 같은 병과가 잇고, 없으면 빈 가문이 된다',
    bare: '새 맹주는 장비 없이 시작한다. 가방에서 다시 입힌다',
    x8: '합일한 {t}단은 잇지 않는다', x8d: '합일한 {t}단은 잇지 않는다. 大 가문이라 새 가주는 합일 없이 다시 8단에 오를 수 있다', tk: '남긴 뜻으로 영웅 모집권 {n}장을 받는다',
    sp: '배우자 {sp}{과와} 사별한다', mood: '가족은 비탄에 잠긴다 (공격, 마공 −10%, 두 판). 새 맹주는 유지를 잇는다 (공격, 마공 +10%, 두 판)',
    keep: '스무 해는 흐르지 않는다. 깬 시나리오와 금고는 그대로다', name: '이름은 깃대에 남는다. {a}{은는} 선대 단톡방에 들어간다'
  },
  hoH: '새 맹주의 호',
  next: '물려줄 준비를 한다', quit: '그만둔다',
  eye2: '마지막 확인', h22: '{a}{이가} 죽는다', ep2: '{b}에게 맹주 자리를 넘긴다.', warn2: '{a}{은는} 영영 떠난다. 되돌릴 수 없다.',
  hold: '길게 눌러 넘긴다', holdN: '누른 채 기다린다. 손을 떼면 멈춘다', holdTap: '길게 누르고 있어야 넘어간다', back: '← 다시 생각한다',
  fail: '넘길 수 없다. 다시 고른다',

  cT: '새 맹주, {b}', cS: '{a}{이가} 기운을 모두 넘기고 눈을 감았다', cLw: '「{lw}」',
  chat1: ['…살아서 넘긴 건 네가 처음이다.'],
  chatN: ['…또 살아서 넘겼다. 이 집은 그게 내력이 됐구나.', '…이번에도 제 손으로 넘겼다. 잘 배웠다.'],
  chatBy: '단톡방 · {n}', chatAll: '선대 단톡방',
  gift: '남긴 뜻: 다음 사람을 불러라. 모집권 {n}장',

  eyeE: '새 맹주', epE: '{a}의 이름은 깃대에 남았다.', buried: '{a}{을를} 전민동 뒷산에 묻었다.',
  log: '{a}{이가} 살아서 맹주 자리를 넘기고 눈을 감았다.'
};
function no(w) { return { ok: false, why: w }; }
function heroCh(s) { return s && s.chars && own(s.chars, s.hero) ? s.chars[s.hero] : null; }
function heroP(s) { var ch = heroCh(s), P = s && s.lin && s.lin.P; return ch && ch.pid && P ? P[ch.pid] || null : null; }

DS.nkWait = function (s) {
  var W = +DS.NK.wait || 0, p = heroP(s); if (!(W > 0) || !p || p.sat == null) return 0;
  var Y = (DS.AGE && DS.AGE.year) || 600;
  return Math.max(0, W - (calT(s) - p.sat) / Y);
};
DS.nkCan = function (s) {
  var T = DS.NK_TXT.no, ch = heroCh(s);
  if (!ch || ch.vac || ch.down || !s.lin) return no(T.none);
  if (DS.egPassOn && DS.egPassOn(s)) return no(T.pass);
  var G = DS.G;
  if (G && G.save === s) { if (G.ending) return no(T.end); if (G.scn) return no(T.scn); if (G.sim && G.sim.combat) return no(T.fight); }
  var left = DS.nkWait(s); if (left > 0) return no(fill(T.wait, { n: Math.max(1, Math.min(Math.ceil((+DS.NK.wait || 1) * 4), Math.ceil(left * 4 - 0.01))) }));
  if (!DS.nkList(s).ok.length) return no(T.heir);
  return { ok: true, why: '' };
};

DS.nkList = function (s) {
  var ch = heroCh(s), out = { ok: [], no: [], def: null }; if (!ch || ch.vac || !s.lin || !DS.linHeirs) return out;
  var all = DS.linHeirs(s, s.hero) || [], T = DS.NK_TXT.why, P = s.lin.P, dp = heroP(s), anc = dp && DS.linAncestors ? DS.linAncestors(s, dp.id) : {}, seen = {};
  out.ok = all.filter(function (h) { return h.opt && !h.young && h.mid != null; }).sort(function (a, b) { return a.opt - b.opt; });
  out.ok.forEach(function (h) { seen[h.mid] = 1; });
  var auto = DS.linAutoPick ? DS.linAutoPick(s, s.hero) : null;
  out.def = (auto && auto.mid != null && out.ok.filter(function (h) { return h.mid === auto.mid; })[0]) || out.ok[0] || null;
  (s.mercs || []).forEach(function (m) {
    if (seen[m.id]) return;
    var p = m.pid && P[m.pid] && P[m.pid].m === m.id ? P[m.pid] : null, why = '';
    if (p && dp && (p.id === dp.sp || p.id === dp.lsp)) why = T.spouse;
    else if (p && p.hand) why = T.hand;
    else if (p && (p.rv || p.ret)) why = T.back;
    else if (p && anc[p.id]) why = T.anc;
    else if (m.cast) why = T.cast;
    else if (DS.isSb && DS.isSb(m)) why = T.sb;
    else if (m.o === +s.hero && !m.h) why = p && p.hx ? T.hx : T.kin;
    else why = T.etc;
    out.no.push({ name: (DS.mercCall ? DS.mercCall(m) : '') || m.n || '', why: why, mid: m.id, pid: p ? p.id : 0 });
  });
  all.forEach(function (h) { if (h.young) out.no.push({ name: h.name || '', why: T.young + (h.inY ? ' (' + h.inY + '해 뒤)' : ''), mid: 0, pid: h.pid || 0 }); });
  return out;
};

function hlWould(s, ch, pid) {
  var r = { made: null, step: null }; if (!DS.hlOf) return r;
  ['w', 'a'].forEach(function (sl) { var h = DS.hlOf(s, ch[sl]); if (h && h.hc === ch.id && !(h.p && h.p === pid) && !r.step) r.step = { id: ch[sl], N: Math.min(99, (h.N || 1) + 1) }; });
  ['w', 'a'].some(function (sl) {
    var id = ch[sl], g = id && DS.gear(id); if (!g || DS.hlOf(s, id)) return false;
    var n = (s.gear && s.gear[id]) || 0; DS.charList(s).forEach(function (c) { if (c.w === id) n++; if (c.a === id) n++; });
    if (g.grade < 4 && n > 1) return false;
    r.made = { id: id, sl: sl }; return true;
  });
  return r;
}

DS.nkPreview = function (s, row) {
  var ch = heroCh(s), dp = heroP(s), P = (s.lin && s.lin.P) || {}; if (!ch || !row) return null;
  var ps = ch.ps || {}, L = ps.L != null ? DS.pL(ps) : ch.L, gear = ['w', 'a'].map(function (sl) { return ch[sl]; }).filter(function (id) { return id && DS.gear(id); });
  var hl = hlWould(s, ch, dp ? dp.id : 0), x8 = L > 70 || !!ps.fz, m = mercOf(s, row.mid);
  var sp = dp && dp.sp && P[dp.sp] ? DS.linName(s, dp.sp) : '', hf = row.move && (row.hf || row.h) ? s.chars[row.hf || row.h] : null;
  return { old: DS.charName(ch, s), oldL: L, gear: gear, hl: hl.made, step: hl.step, x8: x8, dae: !!(DS.houseDaeGen && DS.houseDaeGen(s, ch)), tk: x8 && !(dp && dp.tk10) ? (DS.FALLX_TK || DS.NK.tk) : 0,
    heir: row.name || '', l0: m ? DS.pL(m) : row.pL || 1, l1: row.opt === 1 ? row.nL || row.pL || 1 : m ? DS.pL(m) : row.pL || 1, opt: row.opt, move: !!hf, house: hf ? DS.flagName(hf.cls, s) : '', oldHouse: DS.flagName(ch.cls, s),
    spouse: sp };
};

function lastLine(s, dp, heir) {
  var name = dp ? DS.linName(s, dp.id) : '', L = DS.LORE && DS.LORE.lineage && DS.LORE.lineage.will, t = '';
  if (dp && dp.lw) return { say: fill(DS.NK_TXT.cLw, { lw: dp.lw }), lw: '' };
  if (DS.NK_TXT.will && DS.NK_TXT.will.length) L = DS.NK_TXT.will;      // 6.9.0: 물려주는 자리의 말은 따로 (가문 기록의 유언 줄은 웃음이 섞여 있다)
  if (L && L.length) t = fill(L[Math.floor(DS.hash2((dp ? dp.id : 1) | 0, 733, 11) * L.length) % L.length], { a: heir || '', b: name });
  var q = /「([^」]{1,24})」/.exec(t);
  return { say: t, lw: q ? q[1] : '' };
}
function restore(s, snap) { var o = JSON.parse(snap), k; for (k in s) if (own(s, k)) delete s[k]; for (k in o) s[k] = o[k]; }


DS.nkDo = function (s, pick, opt) {
  opt = opt || {};
  if (!s || !DS.nkCan(s).ok) return null;
  var ch = heroCh(s), mid = pick && typeof pick === 'object' ? pick.mid : pick, row = DS.nkList(s).ok.filter(function (h) { return h.mid === +mid; })[0];
  if (!row) return null;
  var snap = JSON.stringify(s), dp = DS.linOf ? DS.linOf(s, ch) : heroP(s), oldId = ch.id, old = DS.charName(ch, s), ll = lastLine(s, dp, row.name), tk0 = s.tickets || 0, hl0 = {}, id;
  for (id in s.gh || {}) if (DS.hlOf && DS.hlOf(s, id)) hl0[id] = 1;
  try {
    if (dp && !dp.lw && ll.lw) dp.lw = ll.lw;
    ch.down = true; nkFlag = ch.id;
    var evs = DS.linSettle(s, opt.at || '') || [], d = evs.filter(function (e) { return e && e.t === 'death' && e.k === 'c' && e.ch === oldId; })[0];
    if (!d || !ch.vac) throw new Error('nk settle');
    var pid = d.a;
    var r = DS.linSucceed(s, oldId, row, { ho: opt.ho || { k: 'new' } });
    if (!r) throw new Error('nk succeed');
    var nh = heroCh(s), made = '';
    for (id in s.gh || {}) if (!hl0[id] && DS.hlOf && DS.hlOf(s, id)) made = id;
    return { evs: evs.concat(r), dead: pid, heir: nh ? nh.pid : 0, old: old, name: nh ? DS.charName(nh, s) : row.name || '', gb: d.gb || 0, hl: made, tk: Math.max(0, (s.tickets || 0) - tk0), say: ll.say, move: !!row.move, from: oldId };
  } catch (x) {
    restore(s, snap);
    if (DS.DEBUG && !/^nk /.test(String(x && x.message))) throw x;
    return null;
  } finally { nkFlag = 0; }
};

var le0 = DS.linEvText;
if (le0) DS.linEvText = function (s, e) {
  if (e && e.t === 'death' && e.x && e.x.why === DS.NK.why) { try { return fill(DS.NK_TXT.log, { a: DS.linName(s, e.a) }); } catch (x) {} }
  return le0.apply(this, arguments);
};

DS.r26Fix = function (s, was) {
  if (!s) return s;
  var P = s.lin && s.lin.P;
  if (P) for (var k in P) {
    var p = P[k]; if (!p || typeof p !== 'object') continue;
    if (p.sat != null) { if (isFinite(+p.sat)) p.sat = Math.round(+p.sat); else delete p.sat; }
    if (p.d && typeof p.d === 'object') {
      if (p.d.gb != null) { var n = Math.round(+p.d.gb); if (n >= 1 && n <= 3) p.d.gb = n; else delete p.d.gb; }
      if (p.d.nk != null) { if (p.d.nk) p.d.nk = 1; else delete p.d.nk; }
    }
  }
  if (!was) {
    var off = 0;
    try { DS.charList(s).forEach(function (ch) { if (['w', 'a'].some(function (sl) { var g = DS.gear(ch[sl]); return g && !DS.gearFits(ch.cls, g); })) off++; }); } catch (x) { off = 0; }
    if (off && Array.isArray(s.news)) s.news.push('장비 규칙이 바뀌었습니다. 병과에 맞지 않는 장비는 이제 수치가 절반만 듭니다. 지금 ' + off + '개 가문이 그런 장비를 입고 있습니다. 가문 창의 붉은 「' + (DS.gearOffTxt ? DS.gearOffTxt() : '병과 안 맞음') + '」 표시를 확인해 주십시오.');
  }
  s.r26 = 1;
  return s;
};
var nw0 = DS.newSave;
if (nw0) DS.newSave = function () { var s = nw0.apply(this, arguments); if (s && typeof s === 'object') s.r26 = 1; return s; };


if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, G = DS.G, esc = U.esc, $ = U.$;
function A(k) { try { U.A(k); } catch (x) {} }
function mercSpr(m, px) { var M = DS.MERCS[m.type]; return M.big ? U.sprTag(M.sprite, M.pal, (px || 2) * 0.75) : U.sprTag(m.type + '_' + m.g + '_' + (m.v || 0), '', px || 2); }
function flip(spr) { return String(spr || '').replace(/( data-flip="1")?><\/i>$/, ' data-flip="1"></i>'); }
function lvT(L) { return DS.lvText ? DS.lvText(L) : 'Lv ' + L; }
function busy() { return !!(G.scn || G.ending || (G.sim && G.sim.combat)); }
function quiet() { return !busy() && !G.riteBusy && !document.querySelector('#app .ov:not(.ghost)') && !(DS.cineBusy && DS.cineBusy()) && !(DS.cineQ && DS.cineQ().length) && !(DS.egPassOn && G.save && DS.egPassOn(G.save)); }
function after() { try { if (DS.refreshUnits) DS.refreshUnits(); } catch (x) {} try { U.persist(); } catch (x) {} }
function planTxt(o) { var T = DS.GB_TXT; return ['w', 'a'].filter(function (sl) { return o[sl]; }).map(function (sl) { return T[sl] + ' ' + gearName(o[sl]); }).join(', '); }
function bearName(s, ch) { return ch.id === +s.hero ? DS.charName(ch, s) : (function (b) { return b ? (b.ttl || b.n || '') : ''; })(DS.bearer(s, ch, 1)); }


DS.gbHtml = function (s, pid) { var n = DS.gbOf(s, pid); return n ? '<p class="gbl"><i aria-hidden="true"></i>' + esc(DS.gbTxt(n)) + '</p>' : ''; };
DS.gbCineTxt = function (s, pids) { var n = 0; (pids || []).forEach(function (id) { n += DS.gbOf(s, id); }); return DS.gbTxt(n); };

DS.autoEqBtn = function (ch) {
  var s = G.save; if (!s || !ch || (ch.w && ch.a) || !seated(s, ch)) return '';
  var o = DS.gearPlan(s, [ch])[0]; if (!o || !((!ch.w && o.w) || (!ch.a && o.a))) return '';
  return '<button class="btn small gold wide geq" data-autoeq="' + ch.id + '"><b>' + esc(DS.GB_TXT.auto) + '</b><small>' + esc(planTxt(o)) + '</small></button>';
};
DS.autoEqClick = function (e, chId, o) {
  var b = e.target.closest && e.target.closest('[data-autoeq]'); if (!b) return false;
  var s = G.save, ch = s.chars[+b.dataset.autoeq], n = ch ? DS.gearPlanDo(s, DS.gearPlan(s, [ch])) : 0;
  if (n) { A('ok'); after(); U.toast(fill(DS.GB_TXT.done, { n: n }), 1800); } else A('cancel');
  if (o && o.isConnected && o.draw) o.draw();
  return true;
};

function bareDlg(ids, opt) {
  opt = opt || {};
  var s = G.save, T = DS.GB_TXT, chs = (ids || []).map(function (id) { return s.chars[id]; }).filter(function (ch) { return seated(s, ch) && (!ch.w || !ch.a); });
  var pl = DS.gearPlan(s, chs).filter(function (o) { return (!o.ch.w && o.w) || (!o.ch.a && o.a); });
  if (!pl.length && !opt.lines) { (ids || []).forEach(function (id) { DS.gbRelease(s, id); }); if (opt.done) opt.done(); return null; }
  var hero = pl.some(function (o) { return o.ch.id === +s.hero; }), h = '<div class="result lgrite gbd"><p class="eyebrow">' + esc(opt.eye || (hero ? T.eyeH : T.eyeC)) + '</p>' + (opt.spr ? '<div class="lgdead heir">' + opt.spr + '</div>' : '') + '<h2>' + esc(opt.title || T.title) + '</h2>';
  (opt.lines || []).forEach(function (l) { if (l) h += '<p class="' + (l.cls || 'gbn') + '">' + esc(l.t || l) + '</p>'; });
  if (pl.length) {
    if (!opt.lines) h += '<p class="rn">' + esc(T.body) + '</p>';
    pl.forEach(function (o) {
      var ch = o.ch, b = ch.id === +s.hero ? null : DS.bearer(s, ch, 1);
      h += '<div class="row gbr">' + (b ? mercSpr(b, 2) : U.charSpr(ch, 2)) + '<div class="tx"><b>' + esc(bearName(s, ch)) + ' <i class="own">' + esc(DS.flagName(ch.cls, s)) + '</i></b><small class="gbp">' + esc(planTxt(o)) + '</small></div></div>';
    });
    h += '<button class="btn gold wide" data-gbd="eq">' + esc(T.auto) + '</button>';
  }
  h += '<button class="btn wide" data-close>' + esc(pl.length ? T.later : T.close) + '</button></div>';
  var o = U.overlay(h, 'modal center rite');
  o.addEventListener('click', function (e) {
    if (!e.target.closest('[data-gbd]') || o.dataset.done) return; o.dataset.done = '1';
    var n = DS.gearPlanDo(s, DS.gearPlan(s, pl.map(function (x) { return x.ch; })));
    A('ok'); after(); if (n) U.toast(fill(T.done, { n: n }), 2200); o.close();
  });
  o.onclose = function () { (ids || []).forEach(function (id) { DS.gbRelease(s, id); }); if (opt.done) opt.done(); };      // 2.6.1: 물었으니 맡아 둔 장비를 푼다 (미뤘으면 누구든 입을 수 있다)
  return o;
}
DS.gearBareOpen = bareDlg;

var NQ = [], nqS = null;
function nudge(id) { if (nqS !== G.save) { NQ = []; nqS = G.save; } if (NQ.indexOf(id) < 0) NQ.push(id); }
setInterval(function () { if (!NQ.length || !G.save || nqS !== G.save || (G.quiet && !DS.gbUi)) { if (NQ.length && G.save && nqS === G.save) NQ.forEach(function (id) { DS.gbRelease(G.save, id); }); NQ = []; return; } if (!quiet() || G.hold > 0) return;      // 자동 시험(DS.G.quiet)에서는 묻지 않는다 — 시험이 이 창을 볼 때는 DS.gbUi = true (판의 선택지 DS.chUi 와 같은 약속)
   var ids = NQ; NQ = []; try { bareDlg(ids); } catch (x) { if (DS.DEBUG) throw x; } }, 800);
var sb0 = DS.sbTick;
if (sb0) DS.sbTick = function (s) {      // 막사의 사람이 빈 가문을 이었다
  var out = sb0.apply(this, arguments);
  if (s === G.save) (out || []).forEach(function (e) { if (e && e.t === 'sbSeat' && e.ch) nudge(e.ch); });
  try { if (HOLD.s === s) Object.keys(HOLD.m).forEach(function (id) { var ch = s.chars[+id]; if (+id !== +s.hero && (!ch || !(DS.bearer && DS.bearer(s, ch, 1)))) delete HOLD.m[id]; }); } catch (x) { if (DS.DEBUG) throw x; }      // 2.6.1: 잇는 이 없이 빈 가문으로 남았으면 맡아 둔 장비를 푼다
  return out;
};
var or0 = DS.openLineageRite;
if (or0) DS.openLineageRite = function (queue, done) {      // 맹주가 쓰러져 후계 의식을 치렀다
  var s = G.save, h0 = s && s.chars[s.hero], pid0 = h0 ? (h0.vac ? -1 : h0.pid) : 0;
  return or0.call(this, queue, function () {
    try { var h = s.chars[s.hero]; if (h && !h.vac && !h.down && h.pid !== pid0) nudge(h.id); } catch (x) {}
    if (done) done();
  });
};


DS.nkBtn = function (s) {
  s = s || G.save; var T = DS.NK_TXT, c = DS.nkCan(s);
  return '<div class="nkrow"><button class="btn wide nkb" data-nk="1"' + (c.ok ? '' : ' disabled aria-disabled="true"') + '>' + esc(T.btn) + '</button><small class="nkwhy' + (c.ok ? '' : ' no') + '">' + esc(c.ok ? T.hint : c.why) + '</small></div>';
};
DS.nkClick = function (e, parent) {
  var b = e.target.closest && e.target.closest('[data-nk]'); if (!b) return false;
  var c = DS.nkCan(G.save); if (!c.ok) { A('cancel'); U.toast(c.why, 2600); return true; }
  A('tap'); DS.nkOpen(parent); return true;
};
function realSpr(m, px) { return U.mercSpr ? U.mercSpr(m, px) : mercSpr(m, px); }      // 6.9.0: 위인은 제 모습으로 (전에는 병사 그림이 나왔다)
function heirSpr(s, row, px) { var m = mercOf(s, row.mid); return m ? realSpr(m, px) : ''; }
function heirRow(s, row, on) {
  var T = DS.NK_TXT, m = mercOf(s, row.mid), ch = heroCh(s), hf = row.opt === 3 && (row.hf || row.h) ? s.chars[row.hf || row.h] : null; if (!m || !ch) return '';
  var pw = 0; try { pw = DS.flagPower(s, hf || ch, m); } catch (x) { pw = 0; }
  var cls = hf ? hf.cls : ch.cls, sub = [row.opt === 1 ? (row.sx === 'f' ? '딸' : '아들') : '', DS.CLASSES[cls] ? (hf ? DS.flagName(hf.cls, s) + ' 가주' : DS.CLASSES[cls].name) : '', lvT(DS.pL(m)) + (row.opt === 1 && row.nL > DS.pL(m) ? ' → ' + lvT(row.nL) : '')].filter(Boolean);
  var gc = DS.GRADES[m.g] ? DS.GRADES[m.g].col : '';
  return '<button class="lgcb lgh nkh k-o' + row.opt + '" data-nkheir="' + row.mid + '" role="radio" aria-checked="' + !!on + '"' + (on ? ' aria-pressed="true"' : '') + '>' + realSpr(m, 2) + '<span><span class="lgnm"><b' + (gc ? ' style="color:' + gc + '"' : '') + '>' + esc(row.name || '') + '</b>' + (U.gbadge ? U.gbadge(m.g) : '') + '</span><small>' + esc(sub.join(', ')) + '</small><small class="lgsay">' + esc(T['say' + row.opt] || '') + '</small></span><em class="lgpw"><b class="pw num sm">' + (pw > 0 ? U.fmtN(pw) : '—') + '</b><small>전투력</small></em></button>';
}
function consq(s, row) {
  var T = DS.NK_TXT.c, v = DS.nkPreview(s, row), out = []; if (!v) return out;
  var a = v.old, b = v.heir, add = function (t, o, cls) { out.push('<li' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(fill(t, o)) + '</li>'); };
  add(T.die, { a: a }, 'lploss');
  if (v.gear.length) add(T.gear, { n: v.gear.length, g: v.gear.map(gearName).join(', ') }); else add(T.gear0, {});
  if (v.step) add(T.hlN, { g: gearName(v.step.id), N: v.step.N });
  if (v.hl) add(v.hl.sl === 'a' ? T.hlA : T.hlW, { g: gearName(v.hl.id), a: a }); else if (!v.step) add(T.hl0, {});
  if (v.opt === 3) { add(T.h3, { house: v.house, b: b }); add(T.h3o, { old: v.oldHouse }); }
  else if (v.opt === 2) add(T.h2, { b: b, l1: lvT(v.l1) });
  else add(v.l1 > v.l0 ? T.h1 : T.h1s, { b: b, l0: lvT(v.l0), l1: lvT(v.l1) });
  if (v.opt !== 3) add(T.bare, {});
  if (v.x8) add(v.dae ? T.x8d : T.x8, { t: DS.tierOfL(Math.max(71, v.oldL)) }, 'lploss');
  if (v.tk) add(T.tk, { n: v.tk });
  if (v.spouse) add(T.sp, { sp: v.spouse });
  add(T.mood, {});
  add(T.keep, {});
  add(T.name, { a: a });
  return out;
}
DS.nkOpen = function (parent) {
  var s = G.save, T = DS.NK_TXT, c0 = DS.nkCan(s); if (!c0.ok) { U.toast(c0.why, 2600); return null; }
  var ch = heroCh(s), L = DS.nkList(s), pick = L.def, step = 'pick', more = false, HO = { k: 'new' }, lockT = 0, holdRaf = 0, holdT0 = 0, fired = false;
  var old = DS.charName(ch, s), oldSpr = U.charSpr(ch, 4);
  var o = U.overlay('<div class="result lgrite nkd"></div>', 'modal center rite nkov');
  function draw() {
    var box = $('.nkd', o), h = '', pv = DS.nkPreview(s, pick);
    if (step === 'pick') {
      var g3 = { 1: [], 2: [], 3: [] }; L.ok.forEach(function (r) { (g3[r.opt] || g3[3]).push(r); });
      h = '<p class="eyebrow">' + esc(T.eye) + '</p><div class="lgdead heir nko">' + oldSpr + '</div><h2>' + esc(fill(T.h2, { a: old })) + '</h2>' +
        '<p class="lgwarn nkw" role="alert">' + esc(fill(T.warn, { a: old })) + '</p>' +
        '<h5 class="lghd">' + esc(T.whoH) + '</h5><div class="nkl" role="radiogroup">';
      [[1, T.g1], [2, T.g2], [3, T.g3]].forEach(function (x) { var l = g3[x[0]]; if (l.length) h += '<h5 class="lghd nkg">' + esc(x[1]) + ' <i>' + l.length + '</i></h5>' + l.map(function (r) { return heirRow(s, r, pick && r.mid === pick.mid); }).join(''); });
      h += '</div>';
      if (L.no.length) {
        h += '<button class="pfold nkf' + (more ? ' on' : '') + '" data-nkmore="1" aria-expanded="' + more + '"><b>' + esc(T.noH) + ' ' + L.no.length + '명</b><i aria-hidden="true">' + (more ? '▾' : '▸') + '</i></button>';
        if (more) { var by = {}, ks = []; L.no.forEach(function (n) { if (!by[n.why]) { by[n.why] = []; ks.push(n.why); } by[n.why].push(n.name); }); h += '<ul class="nkno">' + ks.map(function (w) { var ns = by[w]; return '<li><b>' + esc(ns.slice(0, 4).join(', ') + (ns.length > 4 ? ' 외 ' + (ns.length - 4) + '명' : '')) + '</b><small>' + esc(w) + '</small></li>'; }).join('') + '</ul>'; }
      }
      h += '<h5 class="lghd">' + esc(T.thenH) + '</h5><ul class="lgafter nkc">' + consq(s, pick).join('') + '</ul>';
      if (pick && pick.move) { var own0 = pick.name || ''; var dp = heroP(s), gen = dp ? dp.gen || 1 : 1; h += '<h5 class="lghd">' + esc(T.hoH) + '</h5><div class="seg2 lgho" role="group">' + [['new', own0 + ' 1세'], ['cont', own0 + ' ' + (gen + 1) + '세']].map(function (x) { return '<button data-nkho="' + x[0] + '"' + (HO.k === x[0] ? ' aria-pressed="true"' : '') + '><b>' + esc(x[1]) + '</b></button>'; }).join('') + '</div>'; }
      h += '<button class="btn red wide" id="nkNext" disabled>' + esc(T.next) + '</button><button class="btn wide" data-close>' + esc(T.quit) + '</button>';
    } else {
      h = '<p class="eyebrow">' + esc(T.eye2) + '</p><div class="nkpair" aria-hidden="true"><span class="lgdead heir nko">' + oldSpr + '</span><i class="nkar"></i><span class="lgdead heir">' + flip(heirSpr(s, pick, 4)) + '</span></div>' +
        '<h2 class="nkh2">' + esc(fill(T.h22, { a: old })) + '</h2><p class="ep">' + esc(fill(T.ep2, { b: pick.name || '' })) + '</p>' +
        '<p class="lgwarn nkw" role="alert">' + esc(fill(T.warn2, { a: old })) + '</p>' +
        '<button class="btn red wide nkhold" id="nkHold" disabled><i class="nkfill" aria-hidden="true"></i><b>' + esc(T.hold) + '</b></button><small class="nkhn">' + esc(T.holdN) + '</small>' +
        '<button class="btn wide" data-nkstep="pick">' + esc(T.back) + '</button>';
    }
    box.innerHTML = h; U.hydrate(box); box.scrollTop = 0;
    var bt = $(step === 'pick' ? '#nkNext' : '#nkHold', box); lockT = performance.now();
    if (bt) setTimeout(function () { if (bt.isConnected) bt.disabled = false; }, DS.NK.lock);      // 연타 · 앞 화면의 손이 그대로 넘어가지 않게 잠깐 잠근다
  }
  function holdStop() { cancelAnimationFrame(holdRaf); holdRaf = 0; holdT0 = 0; var b = $('#nkHold', o); if (b) { b.classList.remove('on'); b.style.setProperty('--p', '0'); } }
  function holdTick() {
    var b = $('#nkHold', o); if (!b || !holdT0 || fired) return;
    var p = Math.min(1, (performance.now() - holdT0) / DS.NK.hold); b.style.setProperty('--p', p.toFixed(3));
    if (p >= 1) { fired = true; go(); return; }
    holdRaf = requestAnimationFrame(holdTick);
  }
  function holdStart(e) {
    var b = e.target.closest && e.target.closest('#nkHold'); if (!b || b.disabled || fired || holdT0 || performance.now() - lockT < DS.NK.lock) return;
    if (e.type === 'keydown') { if (e.repeat || (e.key !== ' ' && e.key !== 'Enter')) return; }      // 글쇠로도: 누르고 있는 동안
    else { try { b.setPointerCapture(e.pointerId); } catch (x) {} }
    if (e.cancelable) e.preventDefault();
    holdT0 = performance.now(); b.classList.add('on'); A('swell'); holdTick();
  }
  function go() {
    var c = DS.nkCan(s), heir = pick, spr0 = oldSpr, was = flip(heirSpr(s, pick, 4)), at = (G.zone && G.zone.name) || '';
    var by = '', dead0 = []; try { dead0 = DS.storyDead ? DS.storyDead(s, 3) : []; } catch (x) { dead0 = []; }
    var nth = 0, P = s.lin.P; for (var k in P) if (P[k] && P[k].d && P[k].d.nk) nth++;
    var cls0 = DS.houseCls ? DS.houseCls(ch) : ch.cls, fc = DS.FLAG[ch.cls] || '';
    by = dead0.length ? fill(T.chatBy, { n: dead0[0].n }) : DS.CAST_NAME && DS.CAST_NAME[cls0] && DS.ancName ? fill(T.chatBy, { n: DS.ancName(cls0) }) : T.chatAll;
    var r = c.ok ? DS.nkDo(s, heir, { at: at, ho: HO }) : null;
    if (!r) { fired = false; holdStop(); A('cancel'); U.toast(c.ok ? T.fail : c.why, 2600); L = DS.nkList(s); pick = L.def; if (!pick) { o.close(); return; } step = 'pick'; draw(); return; }
    o.onclose = null; U.closeAll();
    var nh = heroCh(s);
    try { G.sel = 'c' + s.hero; if (DS.rebuildParty) DS.rebuildParty(); } catch (x) { if (DS.DEBUG) throw x; }
    try { if (DS.updateQuest) DS.updateQuest(); } catch (x) {}
    U.persist();
    var lines = nth ? T.chatN : T.chat1, chat = lines[nth ? (nth - 1) % lines.length : 0];
    var ev = { k: 'handover', old: spr0, por: [flip(U.charSpr(nh, 4)), was], fc: fc, names: [r.old, r.name], title: fill(T.cT, { b: r.name }), sub: fill(T.cS, { a: r.old }), say: r.say, chat: chat, by: by,
      hl: r.hl && DS.hlCineTxt ? DS.hlCineTxt(s, -1, r.hl) : '', gb: DS.gbTxt(r.gb), gift: r.tk ? fill(T.gift, { n: r.tk }) : '' };
    var end = function () { endDlg(r); };
    if (DS.passScene && DS.passOK()) {      // 6.9.0 계승식 (passing.js). 뒤에 서는 사람들: 우리 병과의 대표들
      var folk = []; try { DS.charList(s).forEach(function (c) { var b = c.id === +s.hero ? null : DS.bearer(s, c); if (b && folk.length < 7) folk.push(U.charSpr(c, 4)); }); } catch (x) { folk = []; }
      var wn = nh && nh.ps && DS.WI && DS.WI[nh.ps.wi] ? DS.WI[nh.ps.wi].n : ''; if (wn) ev.names = [r.old, wn];      // 새길 이름은 짧게
      if (nh && DS.FLAG[nh.cls]) ev.fc = DS.FLAG[nh.cls];      // 받은 깃발은 새 맹주의 병과 빛깔
      DS.passScene(ev, folk, end);
    } else if (DS.cine) DS.cine(ev, end); else end();
  }
  function endDlg(r) {
    var nh = heroCh(s), lines = [{ t: fill(T.epE, { a: r.old }), cls: 'ep' }, { t: fill(T.buried, { a: r.old }), cls: 'dim' }];
    if (r.hl && DS.hlCineTxt) lines.push({ t: DS.hlCineTxt(s, -1, r.hl), cls: 'gbn' });
    if (r.gb) lines.push({ t: DS.gbTxt(r.gb), cls: 'gbn gbl2' });
    if (r.tk) lines.push({ t: fill(T.gift, { n: r.tk }), cls: 'gbn' });
    bareDlg([s.hero], { eye: T.eyeE, title: r.name, spr: nh ? U.charSpr(nh, 4) : '', lines: lines, done: function () {
      if (DS.nfAsk) setTimeout(function () { if (!document.querySelector('#app .ov:not(.ghost)') && !busy()) DS.nfAsk({ k: 'c', id: s.hero }, null, '새 맹주, 처음 이름 정하기 (무료)'); }, 500);      // 새 대장의 이름을 값없이 (후계 의식과 같다)
    } });
  }
  o.addEventListener('click', function (e) {
    var hb = e.target.closest('[data-nkheir]');
    if (hb) { var r = L.ok.filter(function (x) { return x.mid === +hb.dataset.nkheir; })[0]; if (r) { pick = r; A('tap'); var st = $('.nkd', o).scrollTop; draw(); $('.nkd', o).scrollTop = st; } return; }
    if (e.target.closest('[data-nkmore]')) { more = !more; A('tap'); var st2 = $('.nkd', o).scrollTop; draw(); $('.nkd', o).scrollTop = st2; return; }
    var ho = e.target.closest('[data-nkho]'); if (ho) { HO = { k: ho.dataset.nkho }; A('tap'); var st4 = $('.nkd', o).scrollTop; draw(); $('.nkd', o).scrollTop = st4; return; }
    if (e.target.closest('#nkNext')) { if (performance.now() - lockT < DS.NK.lock || !pick) return; var c = DS.nkCan(s); if (!c.ok) { A('cancel'); U.toast(c.why, 2600); o.close(); return; } A('tap'); step = 'confirm'; draw(); return; }
    var sb = e.target.closest('[data-nkstep]'); if (sb) { holdStop(); A('tap'); step = sb.dataset.nkstep; draw(); return; }
    if (e.target.closest('#nkHold') && !fired && !holdT0) { var hn = $('.nkhn', o); if (hn) { hn.textContent = T.holdTap; hn.classList.add('on'); } }      // 짧게 누르기만 했다
  });
  o.addEventListener('pointerdown', holdStart);
  o.addEventListener('keydown', holdStart);
  o.addEventListener('keyup', function (e) { if (!fired && holdT0 && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); holdStop(); } });
  ['pointerup', 'pointercancel', 'pointerleave', 'lostpointercapture'].forEach(function (k) { o.addEventListener(k, function (e) { if (!fired && holdT0 && (k !== 'pointerleave' || (e.target.closest && e.target.closest('#nkHold')))) holdStop(); }, true); });
  o.addEventListener('contextmenu', function (e) { if (e.target.closest && e.target.closest('#nkHold')) e.preventDefault(); });
  o.onclose = function () { holdStop(); if (parent && parent.isConnected && parent.draw) parent.draw(); };
  draw();
  return o;
};
})();

;document.getElementById('firstLight').parts++;
