// 7.0.0 도전 결투의 기세 싸움 (주인의 말: 「속도를 절반으로, 체력 30퍼센트마다 가위바위보를 넣어 기세 ±20퍼센트씩 쌓이게」)
//   · 도전 결투(전당 · 현황의 도전 · 실시간)에만 붙는다. 연무장의 집안 대결과 무술대회는 그대로다.
//   · 둘 가운데 한 사람의 체력이 70% · 40% · 10% 아래로 내려가는 첫 순간마다 싸움이 멈추고 가위바위보를 한다 (한 판에 많아야 세 번).
//     이긴 쪽은 기세 +20%, 진 쪽은 -20%. 쌓인다 (세 번 다 이기면 +60%). 7.2.0 (주인의 말): 기세만큼 행동력과 마나가 빨리 차고, 피해는 그 절반만큼 오르내린다.
//     이기는 순간 행동력 +30 · 마나 15%, 지는 쪽은 행동력 -20. 비기면 다시 한다 (두 번까지, 그래도 비기면 그대로 간다).
//   · 시간이 다 되면 저절로 낸다. 실시간에서는 「무엇을 냈나」도 명령 하나(r)로 오간다: 두 기기가 같은 틱에 같은 결과를 본다. 엔진의 난수만 쓴다.
//   · 결투의 속도(DS.DUEL_PACE)는 전의 절반이다. 엔진의 셈은 그대로고 흐르는 빠르기만 다르다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.DUEL_PACE = 0.5;
var R = DS.RPS = { at: [0.7, 0.4, 0.1], step: 0.2, dmg: 0.1, gain: 30, loss: 20, mp: 0.15, wait: 6, foe: 0.9, show: 2.3, showDraw: 1.7, gap: 2.5, again: 2, names: ['가위', '바위', '보'] };
// 7.1.1 (주인의 말: 「도전에서 체력을 10배는 늘려야, 너무 금방 끝나 박진감이 없다」): 체력 10배. 대신 싸움이 늘어지지 않게 every 초(엔진)마다 두 사람의 피해가 한 배씩 커진다 (열기)
var HT = DS.DUEL_HP = { mul: 10, every: 12, max: 20, tmax: 150 };
// 7.1.1 (주인의 말: 「10단도 11단에 비벼질 만하게」): 전투력이 모자란 쪽의 「패기」. 단이 하나 차이까지면 모자란 만큼의 pull 몫을 체력과 피해로 메워 준다. 둘 차이면 절반, 셋부터는 없다 (단을 올린 보람은 남긴다)
var GR = DS.DUEL_GRIT = { pull: [0.7, 0.7, 0.35], cap: 1.6 };
DS.duelGrit = function (a, b) {
  var p = [0, 0]; try { p = [Math.max(1, Math.round(DS.power(a))), Math.max(1, Math.round(DS.power(b)))]; } catch (x) { return [1, 1]; }
  var gap = Math.abs((a.tier || DS.tierOfL(a.L)) - (b.tier || DS.tierOfL(b.L))), e = GR.pull[gap] || 0, lo = p[0] < p[1] ? 0 : 1, F = Math.round(100 * Math.min(GR.cap, Math.pow(p[1 - lo] / p[lo], e))) / 100;
  return F < 1.03 ? [1, 1] : lo ? [1, F] : [F, 1];
};
// 7.2.0 (주인의 말: 「각자 가진 기술을 쓰고, 움직이면서 싸우게」)
//   regen: 엔진 1초에 차는 마나의 몫 (두 편이 같다. 전에는 오른쪽 사람의 마나가 싸우는 동안 전혀 차지 않았다) · again: 같은 기술을 다시 쓰기까지 (여러 기술을 돌려 쓰게)
//   foot: 발놀림의 틈 (엔진 초). 붙어 싸우는 이는 상대 둘레를 돌거나 물러났다 다시 붙고, 멀리 싸우는 이는 거리를 벌린다. 걸음 값은 돌려준다
var MV = DS.DUEL_MOVE = { regen: 0.012, again: 7, foot: [2.2, 3.8], back: 0.35, refund: 14,
  turn: 5, give: 4.5 };      // turn: 이 틈마다 아직 안 쓴 기술을 하나 골라 꺼낸다 (큰 기술부터 돌아가며) · give: 이만큼 기다려도 못 쓰면 거둔다
// a 가 b 를 이기면 1, 지면 -1, 비기면 0 (0 가위 · 1 바위 · 2 보)
DS.rpsWin = function (a, b) { return a === b ? 0 : (a - b + 3) % 3 === 1 ? 1 : -1; };
DS.moPct = function (n) { var p = Math.round(n * R.step * 100); return (p > 0 ? '+' : p < 0 ? '-' : '') + Math.abs(p) + '%'; };
// D = DS.arenaDuel 의 한 판. o = { me: 'arA' } (화면 앞의 사람. 다른 쪽은 스스로 낸다) 또는 { live: 1 }
DS.rpsAttach = function (D, o) {
  var sim = D.sim, step0 = D.step, run0 = D.run, hurt0 = sim.hurt, hash0 = D.hash, cmd0 = D.cmd;
  [D.A, D.B].forEach(function (u) { u.mhp = u.hp = Math.round(u.mhp * HT.mul); u.hpK = HT.mul; }); D.tmax = HT.tmax;
  var gr = o.ab ? DS.duelGrit(o.ab[0], o.ab[1]) : [1, 1]; D.grit = { arA: gr[0], arB: gr[1] }; [D.A, D.B].forEach(function (u) { var f = D.grit[u.id]; if (f > 1) u.mhp = u.hp = Math.round(u.mhp * f); });
  D.heat = function () { return Math.min(HT.max, 1 + Math.floor(sim.t / HT.every)); };
  D.mo = { arA: 0, arB: 0 }; D.rn = 0; D.rps = null; D.wt = 0; D.rnAt = 0;
  // 결투 속도에 맞춘 전투 시간으로 센다. 선택창과 결과를 보는 시간은 제외한다.
  D.promptAt = 0;
  D.restPrompt = function () { D.promptAt = sim.t + 3 * DS.DUEL_PACE; }; D.rlog = [];
  function side(u) { return !u ? null : u === D.A || u === D.B ? u.id : u.owner === 'arA' || u.owner === 'arB' ? u.owner : null; }
  sim.hurt = function (v, dmg, src, ho) {
    var w = side(src), n = w && w !== side(v) ? D.mo[w] : 0;
    if (w && w !== side(v) && dmg > 0) dmg = Math.max(1, Math.round(dmg * (1 + R.dmg * n) * D.heat() * D.grit[w]));
    return hurt0.call(this, v, dmg, src, ho);
  };
  // 기세가 한 칸 움직인다: 행동력이 차는 빠르기가 그만큼 바뀌고, 그 자리에서 행동력과 마나도 오간다
  function shift(u, d) {
    var n = D.mo[u.id]; u.spd = u.spd / (1 + R.step * n) * (1 + R.step * (n + d)); D.mo[u.id] = n + d;
    u.gauge = Math.max(0, Math.min(100, u.gauge + (d > 0 ? R.gain : -R.loss))); if (d > 0 && u.mmp) u.mp = Math.min(u.mmp, u.mp + Math.round(u.mmp * R.mp));
  }
  sim.vs = true;      // 고유기를 두 편이 저마다 쓴다 (second.js)
  var foot = { arA: 1.5, arB: 2.2 }, think0 = sim.think;
  function dist(x, y, f) { return Math.abs(x - f.x) + Math.abs(y - f.y); }
  function step(u) {      // 발놀림 하나. true = 이번 생각은 걸음에 썼다
    if (u.order && u.order.foot) { if (sim.runOrder(u)) return true; u.order = null; u.holdT = 0; }
    if (sim.t < foot[u.id] || u.order || (u.rsv && u.gauge > 40) || u.saving || u.gauge < 24 || (D.live && D.live[u.id].man && u.holdT > sim.t)) return false;      // 직접 고를 때도 발놀림은 스스로 한다 (찍은 자리에 막 섰으면 지킨다)
    var f = u === D.A ? D.B : D.A, far = sim.reach(u), d = dist(u.x, u.y, f), dz = sim.dz && sim.dz[u.side], list, i, x, y, k, C = [], want;
    foot[u.id] = sim.t + MV.foot[0] + sim.rand() * (MV.foot[1] - MV.foot[0]);
    if (d > far + 1) return false;      // 아직 다가가는 중이다
    var back = far > 1 || sim.rand() < MV.back; list = sim.flood(u, 4);
    for (i = 0; i < list.length; i++) {
      k = list[i]; x = k % sim.w; y = (k - x) / sim.w; if (sim.occ[k] || (dz && dz[k]) || (x === u.x && y === u.y)) continue; want = dist(x, y, f);
      if (far > 1 ? want >= Math.max(2, far - 1) && want <= far && want >= d : back ? want >= 2 && want <= 3 : want === 1) C.push([x, y]);
    }
    if (!C.length) return false;
    C = C[Math.min(C.length - 1, Math.floor(sim.rand() * C.length))]; u.order = { t: 'move', x: C[0], y: C[1], foot: 1 }; u.gauge = Math.min(100, u.gauge + MV.refund);
    if (sim.runOrder(u)) return true; u.order = null; return false;
  }
  var show = { arA: { t: 3, n: {}, k: null, at: 0 }, arB: { t: 4.5, n: {}, k: null, at: 0 } };
  function turn(u) {      // 가진 기술을 돌아가며 꺼낸다: 덜 쓴 것 먼저, 같으면 앞의 것(높은 단의 큰 기술)
    var w = show[u.id], pk = D.picked; if (pk && pk[u.id] && u.rsv !== pk[u.id]) pk[u.id] = null;      // 고른 기술을 썼다
    if (pk && pk[u.id] && w.k === pk[u.id]) w.k = null;
    if (D.live && D.live[u.id].man) return;
    if (w.k && (u.rsv !== w.k || sim.t - w.at > MV.give)) { if (u.rsv === w.k) { sim.reserve(u.id, null); w.n[w.k] = (w.n[w.k] || 0) + 1; } w.k = null; w.t = sim.t + MV.turn * 0.5; }
    if (w.k || u.rsv || sim.t < w.t) return;
    var best = null; (u.skills || []).forEach(function (id) { var K = DS.SKILLS[id]; if (!K || K.ult || u.cd[id] > 0 || (u.mp || 0) < DS.skMpU(u, K)) return; if (best == null || (w.n[id] || 0) < (w.n[best] || 0)) best = id; });
    if (best == null) { w.t = sim.t + 1; return; }
    w.k = best; w.at = sim.t; w.t = sim.t + MV.turn; sim.reserve(u.id, best);
  }
  sim.think = function (u) { if ((u === D.A || u === D.B) && !D.done) { turn(u); if (step(u)) return; } return think0.call(this, u); };
  function open(k) { D.rps = { n: D.rn, k: k, id: D.rn * 10 + k, t: 0, pick: { arA: null, arB: null }, res: null, wait: R.wait }; }
  function limit(s) { if (D.fast) return 0; if (o.live) return R.wait;      // 7.4.0: 자동으로 싸워도 손은 사람이 고른다. 신호가 오가는 시간까지 넉넉히 (전에는 자동이면 3초였다)
    return s === o.me ? R.wait : R.foe; }
  function tick(w) {
    var q = D.rps; q.t += w;
    if (q.res == null) {
      ['arA', 'arB'].forEach(function (s) { if (q.pick[s] == null && q.t >= limit(s) - 1e-6) { q.pick[s] = Math.min(2, Math.floor(sim.rand() * 3)); q.self = q.self || {}; q.self[s] = 1; } });
      if (q.pick.arA == null || q.pick.arB == null) return;
      q.res = DS.rpsWin(q.pick.arA, q.pick.arB); q.t = 0; D.rlog.push([q.n, q.pick.arA, q.pick.arB, q.res]);
      if (q.res) { shift(D.A, q.res * (D.rpsK || 1)); shift(D.B, -q.res * (D.rpsK || 1)); }
      return;
    }
    if (!D.fast && q.t < (q.res ? R.show : R.showDraw) - 1e-6) return;
    if (!q.res && q.k < R.again) open(q.k + 1); else { D.rps = null; D.rnAt = sim.t + R.gap; D.restPrompt(); }
  }
  // wall: 실제로 흐른 초 (결투의 시계와 가위바위보의 시계는 배속과 상관없다)
  D.step = function (dt, one, wall) {
    if (wall == null) wall = (one ? 0.05 : dt) / DS.DUEL_PACE;
    if (D.rps && !D.done) { tick(wall); return sim.drain(); }
    if (!D.done) D.wt += wall;
    var was = sim.t, ev = step0(dt, one), el = sim.t - was;
    if (el > 0) [D.A, D.B].forEach(function (u) { if (u.mmp && u.mp < u.mmp && !D.ko) u.mp = Math.min(u.mmp, u.mp + u.mmp * MV.regen * (1 + R.step * D.mo[u.id]) * el); });
    ev.forEach(function (e) { var u = e.t === 'skill' && !e.item && (e.id === 'arA' ? D.A : e.id === 'arB' ? D.B : null), K = u && DS.SKILLS[e.sk]; if (K && !K.ult) { show[u.id].n[e.sk] = (show[u.id].n[e.sk] || 0) + 1; u.cd[e.sk] = Math.max(u.cd[e.sk] || 0, MV.again); } });
    if (!D.done && !D.ko && !D.clash && sim.t >= D.promptAt && D.rn < R.at.length && sim.t >= D.rnAt && Math.min(D.A.hp / D.A.mhp, D.B.hp / D.B.mhp) <= R.at[D.rn]) { D.rn++; open(0); }
    return ev;
  };
  D.run = function (max) { D.fast = 1; return run0(max); };
  // 낸다. id = 몇 번째 판인지 (늦게 온 것이 다음 판에 들어가지 않게)
  D.rpsPick = function (s, a, id) {
    var q = D.rps; a |= 0; if (!q || q.res != null || q.pick[s] != null || a < 0 || a > 2 || (id | 0) !== q.id) return false;
    q.pick[s] = a; return true;
  };
  if (cmd0) D.cmd = function (s, op, a, b) { return op === 'r' ? !D.done && D.rpsPick(s === 'arB' ? 'arB' : 'arA', a, b) : cmd0(s, op, a, b); };
  if (hash0) D.hash = function () {
    var h = hash0(), q = D.rps;
    [D.rn, Math.round(D.promptAt * 1000), D.mo.arA, q ? q.id : -1, q ? Math.round(q.t * 20) : 0, q && q.pick.arA != null ? q.pick.arA : 7, q && q.pick.arB != null ? q.pick.arB : 7].forEach(function (n) { h = Math.imul(h ^ (n | 0), 16777619) >>> 0; });
    return h;
  };
  if (DS.duelFun) DS.duelFun(D, o);      // 8.1.0 필살 대결 · 싸움터 뽑기 · 한마디 (duelfun.js)
  return D;
};

if (typeof document === 'undefined' || !DS.ui) return;
// ───────── 화면 ─────────
var U = DS.ui, esc = U.esc, T = { head: '가위바위보!', sub: '이기면 행동력과 마나가 빨리 찬다', wait: '상대가 고르는 중', win: '이겼다!', lose: '졌다!', draw: '비겼다! 한 번 더!', drawEnd: '비겼다! 그대로 싸운다!', mo: '기세' };
function A(k) { try { U.A(k); } catch (x) {} }
// 손 그림 (0 가위 · 1 바위 · 2 보): 장갑 낀 손을 큰 덩어리로만 그린다
function hand(i) {
  var O = 'stroke="#2a1a10" stroke-width="4" stroke-linejoin="round"', S = 'fill="#ffd9a8"', D2 = 'fill="#f0b676"', cuff = '<path d="M30 78h40v14H30z" fill="#b8324a" ' + O + '/><path d="M30 84h40" stroke="#ffd75e" stroke-width="4"/>', f = function (x, y, h, r) { return '<rect x="' + x + '" y="' + y + '" width="14" height="' + h + '" rx="7" ' + S + ' ' + O + (r ? ' transform="rotate(' + r + ' ' + (x + 7) + ' ' + (y + h) + ')"' : '') + '/>'; };
  var palm = '<rect x="24" y="42" width="52" height="40" rx="15" ' + S + ' ' + O + '/>', fing = '';
  if (i === 2) fing = f(22, 12, 42, -8) + f(36, 4, 46, -2) + f(51, 5, 46, 3) + f(65, 14, 40, 10) + palm + '<rect x="70" y="42" width="14" height="32" rx="7" ' + S + ' ' + O + ' transform="rotate(38 77 74)"/>';
  else if (i === 0) fing = f(30, 5, 48, -14) + f(54, 5, 48, 14) + palm + '<rect x="28" y="52" width="24" height="15" rx="7" ' + D2 + ' ' + O + '/><rect x="50" y="52" width="24" height="15" rx="7" ' + D2 + ' ' + O + '/>';
  else fing = palm + '<rect x="21" y="32" width="16" height="30" rx="8" ' + S + ' ' + O + '/><rect x="35" y="28" width="16" height="32" rx="8" ' + S + ' ' + O + '/><rect x="49" y="28" width="16" height="32" rx="8" ' + S + ' ' + O + '/><rect x="63" y="32" width="16" height="29" rx="8" ' + S + ' ' + O + '/><rect x="26" y="56" width="38" height="15" rx="7.5" ' + D2 + ' ' + O + '/>';
  return '<svg viewBox="0 0 100 96" aria-hidden="true">' + fing + cuff + '</svg>';
}
DS.rpsHand = hand;
// 매 프레임 (arena.js 의 hud 에서). st = { D, me: 내 쪽, root, say(글), view, name(쪽) }
DS.rpsView = function (st) {
  var D = st.D, root = st.root, me = st.me, th = me === 'arA' ? 'arB' : 'arA', q = D.done ? null : D.rps, el = root.querySelector('.ar-rps'), stage = root.querySelector('.ar-stage'); if (!stage || !D.mo) return;
  ['arA', 'arB'].forEach(function (s) {
    var c = stage.querySelector('.ar-mo.' + (s === 'arA' ? 'L' : 'R')); if (!c) { c = document.createElement('em'); c.className = 'ar-mo ' + (s === 'arA' ? 'L' : 'R'); c.hidden = true; stage.appendChild(c); }
    var n = q && q.res && q.t < 0.8 ? c._n || 0 : D.mo[s]; if (c._n === n) return; c._n = n; c.hidden = !n; c.classList.toggle('up', n > 0); c.textContent = T.mo + ' ' + DS.moPct(n);
    c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');
    if (n && st.view) { var u = s === 'arA' ? D.A : D.B; try { st.view.float(u.x, u.y, T.mo + ' ' + DS.moPct(n), n > 0 ? '#ffd75e' : '#8fb4e8', { dy: -22, life: 1.8, s: 1.2 }); } catch (x) {} }
  });
  heatView(st, stage);
  if (!q) { if (el) el.remove(); return; }
  if (!el) { el = document.createElement('div'); el.className = 'ar-rps' + (U.calm && U.calm() ? ' calm' : ''); stage.appendChild(el); }
  var mine = q.pick[me], pend = st.pend && st.pend.id === q.id ? st.pend.a : null, sig = q.id + ':' + (q.res == null ? 'c' : 'r');
  if (el._sig !== sig) {
    el._sig = sig; el._shown = 0; el.classList.toggle('res', q.res != null);
    if (q.res == null) {
      if (st.fresh) st.fresh();
      el.innerHTML = '<div class="rp-c"><small class="rp-n">' + T.mo + ' 싸움 ' + q.n + '/' + R.at.length + '</small><h3>' + (q.k ? '다시 ' : '') + T.head + '</h3><p>' + T.sub + '</p><i class="rp-bar"><u></u></i><div class="rp-b">' +
        R.names.map(function (n, i) { return '<button data-ar="rps" data-p="' + i + '" data-id="' + q.id + '" aria-label="' + n + '">' + hand(i) + '<b>' + n + '</b></button>'; }).join('') + '</div><p class="rp-w" hidden>' + T.wait + '</p></div>';
      A(q.k ? 'tap' : 'slam'); try { U.haptic(25); } catch (x) {}
    } else {
      var r = me === 'arA' ? q.res : -q.res, L = q.pick.arA, Rr = q.pick.arB;
      el.innerHTML = '<div class="rp-c"><div class="rp-v"><span class="rp-h L"><i class="rp-f">' + hand(1) + '</i><i class="rp-o">' + hand(L) + '</i><b>' + esc(st.name('arA')) + '</b><small>' + R.names[L] + '</small></span><i class="rp-x">VS</i><span class="rp-h R"><i class="rp-f">' + hand(1) + '</i><i class="rp-o">' + hand(Rr) + '</i><b>' + esc(st.name('arB')) + '</b><small>' + R.names[Rr] + '</small></span></div>' +
        '<h3 class="rp-r ' + (r > 0 ? 'w' : r < 0 ? 'l' : 'd') + '">' + (r > 0 ? T.win : r < 0 ? T.lose : q.k < R.again ? T.draw : T.drawEnd) + '</h3>' + (r ? '<p class="rp-g ' + (r > 0 ? 'w' : 'l') + '">내 기세 ' + DS.moPct(r * (D.rpsK || 1)) + '<small>' + (r > 0 ? '행동력 +' + R.gain + ', 마나 +' + Math.round(R.mp * 100) + '%' : '행동력 -' + R.loss) + ' · 지금 기세 ' + (DS.moPct(D.mo[me]) || '0%') + '</small></p>' : '') + '</div>';
      el.dataset.r = r; A('tap');
    }
  }
  if (q.res == null) {
    var b = el.querySelector('.rp-bar u'), m = mine != null ? mine : pend; if (b) b.style.width = Math.max(0, 100 - q.t / q.wait * 100).toFixed(1) + '%';
    if (el._m !== q.id + ':' + m) { el._m = q.id + ':' + m; el.querySelectorAll('[data-p]').forEach(function (x) { x.classList.toggle('on', m != null && +x.dataset.p === m); x.classList.toggle('off', m != null && +x.dataset.p !== m); }); var w = el.querySelector('.rp-w'); if (w) w.hidden = m == null; }
  } else if (!el._shown && q.t > (el.classList.contains('calm') ? 0 : 0.72)) {
    el._shown = 1; el.classList.add('hit'); var r2 = +el.dataset.r; A(r2 > 0 ? 'win' : r2 < 0 ? 'deny' : 'tap'); try { U.haptic(r2 ? 45 : 15); } catch (x) {}
    if (st.view && r2) { st.view.shake = Math.max(st.view.shake || 0, 0.3); }
    if (st.say) st.say(r2 ? st.name(r2 > 0 ? me : th) + ' 쪽이 가위바위보를 이겼습니다. 기세가 넘어갑니다.' : '비겼습니다. 숨 막히는 눈치 싸움입니다.');
  } else if (q.res != null && q.t <= 0.05 && el._shown) { el._shown = 0; el.classList.remove('hit'); }
};
// 열기: 한 배 오를 때마다 가운데에 크게 한 번, 시계 아래에 늘. 싸움터 가장자리가 점점 붉어진다
function heatView(st, stage) {
  var D = st.D, h = D.heat ? D.heat() : 1, c = stage.querySelector('.ar-heat'); if (c && c._h === h) return;
  if (!c) { c = document.createElement('div'); c.className = 'ar-heat'; c.innerHTML = '<i></i><em hidden></em><b></b>'; stage.appendChild(c); }
  var was = c._h || 1; c._h = h; var e = c.querySelector('em'), b = c.querySelector('b'); e.hidden = h < 2; e.textContent = '열기 ' + h + '배';
  c.style.setProperty('--h', Math.min(1, (h - 1) / 7).toFixed(2)); if (h <= was || D.done) return;
  b.textContent = '열기 ' + h + '배!'; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); e.classList.remove('on'); void e.offsetWidth; e.classList.add('on');
  A(h > 4 ? 'crit' : 'slam'); try { U.haptic(20); } catch (x) {} if (st.view && !(U.calm && U.calm())) st.view.shake = Math.max(st.view.shake || 0, 0.18 + Math.min(0.25, h * 0.03));
  if (st.say) st.say(h === 2 ? '싸움이 달아오릅니다! 이제부터 서로 두 배로 아픕니다!' : h < 5 ? '열기 ' + h + '배! 한 대 한 대가 무거워집니다!' : '열기 ' + h + '배! 이제 한 방이면 뒤집힙니다!');
}
var css = document.createElement('style'); css.id = 'rpCss';
css.textContent = '.ar-mo{position:absolute;top:8px;z-index:3;padding:3px 10px;border-radius:13px;font:700 14px/20px var(--f-ui);font-style:normal;color:#cfe0ff;background:rgba(24,36,66,.88);box-shadow:inset 0 0 0 2px #5f7fb8}.ar-mo.L{left:8px}.ar-mo.R{right:8px}#app .ar-stage .ar-mo.up{color:#2a1a05;background:linear-gradient(#ffe48a,#f2a93b);box-shadow:0 0 14px rgba(255,190,70,.75),inset 0 0 0 2px #fff3c4}.ar-mo.pop{animation:rpPop .45s cubic-bezier(.3,1.7,.5,1)}@keyframes rpPop{from{transform:scale(1.9)}to{transform:none}}' +
  '.ar-rps{position:absolute;inset:0;z-index:6;display:grid;place-items:center;padding:12px;background:radial-gradient(circle at 50% 45%,rgba(60,24,70,.72),rgba(8,6,16,.9));animation:rpIn .18s ease-out;font-family:var(--f-ui)}@keyframes rpIn{from{opacity:0}to{opacity:1}}' +
  '.rp-c{width:100%;max-width:420px;display:grid;justify-items:center;gap:8px;text-align:center;color:var(--bone)}.rp-c h3{margin:0;border:0;padding:0;font-size:32px;line-height:40px;color:#ffd75e;text-shadow:0 3px 0 #2a1c05,0 0 18px rgba(255,215,94,.5);animation:rpPop .35s cubic-bezier(.3,1.6,.5,1)}.rp-c h3::before,.rp-c h3::after{display:none}.rp-n{padding:2px 12px;border-radius:12px;background:#7a2438;color:#ffe9c0;font-size:14px;line-height:22px;font-weight:700}.rp-c p{margin:0;font-size:15px;line-height:21px;color:#e8e0f2}' +
  '.rp-bar{display:block;width:min(100%,300px);height:10px;border-radius:5px;overflow:hidden;background:rgba(0,0,0,.5);box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)}.rp-bar u{display:block;height:100%;background:linear-gradient(90deg,#ff7a4a,#ffd75e)}' +
  '.rp-b{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.rp-b button{min-height:128px;display:grid;justify-items:center;align-content:center;gap:4px;padding:8px 4px;border-radius:14px;border:2px solid #d9a94a;background:linear-gradient(180deg,#4a2f63,#291a3e);color:var(--bone);transition:transform .12s,opacity .15s}.rp-b button:active{transform:scale(.95)}.rp-b svg{width:min(78px,100%);height:auto}.rp-b b{font-size:18px;line-height:24px}.rp-b .on{transform:translateY(-6px) scale(1.04);border-color:#fff3c4;box-shadow:0 0 20px rgba(255,215,94,.7)}.rp-b .off{opacity:.35}' +
  '.rp-v{width:100%;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:6px}.rp-h{position:relative;min-width:0;display:grid;justify-items:center;gap:2px}.rp-h i{display:block;width:min(120px,34vw)}.rp-h svg{width:100%;height:auto;display:block}.rp-h b{max-width:100%;font-size:15px;line-height:20px;word-break:keep-all;overflow-wrap:anywhere}.rp-h small{font-size:15px;line-height:20px;font-weight:700;color:#ffd75e;visibility:hidden}.rp-o{display:none!important}.rp-x{font-style:normal;font-weight:700;font-size:20px;color:#ff8f7a}.rp-h.R svg{transform:scaleX(-1)}' +
  '.ar-rps.res .rp-f{animation:rpShake .24s ease-in-out 3 alternate}@keyframes rpShake{from{transform:translateY(6px)}to{transform:translateY(-22px)}}.ar-rps.hit .rp-f{display:none}.ar-rps.hit .rp-o{display:block!important;animation:rpPop .3s cubic-bezier(.3,1.7,.5,1)}.ar-rps.hit .rp-h small{visibility:visible}.rp-r,.rp-g{visibility:hidden}.ar-rps.hit .rp-r,.ar-rps.hit .rp-g{visibility:visible;animation:rpPop .35s cubic-bezier(.3,1.7,.5,1)}.rp-c .rp-r.l{color:#9fc0f2;text-shadow:0 3px 0 #0a1430}.rp-c .rp-r.d{color:#fff}.rp-c .rp-g{font-size:20px;line-height:26px;font-weight:700;color:#ffe48a}.rp-c .rp-g.l{color:#b9d0f5}.rp-g small{display:block;font-size:14px;line-height:20px;color:#d8d0e6;font-weight:400}' +
  '#app .ar-ic .ar-grit{margin:2px 0 0;padding:1px 10px;border-radius:11px;font:700 14px/20px var(--f-ui);color:#0c3a26;background:linear-gradient(#b8ffdc,#5fd6a0)}.ar-heat{position:absolute;inset:0;z-index:2;pointer-events:none;--h:0}.ar-heat i{position:absolute;inset:0;box-shadow:inset 0 0 90px 24px rgba(255,64,24,.75);opacity:var(--h);transition:opacity .6s}.ar-heat em{position:absolute;left:50%;top:8px;transform:translateX(-50%);padding:3px 10px;border-radius:13px;font:700 14px/20px var(--f-ui);font-style:normal;white-space:nowrap;color:#fff2d8;background:linear-gradient(#ff7a3c,#c22a1c);box-shadow:0 0 14px rgba(255,90,40,.7)}.ar-heat em.on{animation:htPop .5s cubic-bezier(.3,1.7,.5,1)}@keyframes htPop{from{transform:translateX(-50%) scale(1.8)}to{transform:translateX(-50%)}}.ar-heat b{position:absolute;left:0;right:0;top:24%;text-align:center;font:700 38px/46px var(--f-ui);color:#ffcf5a;text-shadow:0 3px 0 #5a0f08,0 0 22px rgba(255,90,30,.9);opacity:0}.ar-heat b.on{animation:htBig 1.3s ease-out}@keyframes htBig{0%{opacity:0;transform:scale(2.2)}18%{opacity:1;transform:none}70%{opacity:1}100%{opacity:0;transform:translateY(-14px)}}' +
  '.ar-rps.calm,.ar-rps.calm *{animation:none!important}@media (prefers-reduced-motion:reduce){.ar-heat em.on{animation:none!important}.ar-rps,.ar-rps *,.ar-mo.pop{animation:none!important}}@media (max-height:640px){.rp-b button{min-height:96px}.rp-b svg{width:54px}.rp-h i{width:84px}}';
(document.head || document.documentElement).appendChild(css);
})();
