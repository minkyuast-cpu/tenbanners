// 8.1.0 도전 결투의 재미 셋 (duelfun.js): 필살 대결 · 싸움터 뽑기 · 한마디. node tools/h_duelfun.js → 마지막 줄 ALL OK
const DS = require('./load.js')(), F = DS.DUELFUN; let fail = 0; const A = (c, m) => { if (!c) { fail++; console.log('FAIL ' + m); } else console.log('  ok ' + m); };
DS.DUELPICK.on = false;      // 8.4.0 비책은 h_duelpick.js 가 본다
const U = { inf: 'w_musashi', mag: 'w_merlin', arc: 'w_jumong', cav: 'w_guanyu', mar: 'w_yisunsin' };
const SP = {}; for (const c in U) { const s = DS.newSave('시험', c); s.chars[s.hero].L = 60; DS.pSync(s); SP[c] = DS.arenaSpec(s, 'h'); SP[c].ult = U[c]; SP[c].ultP = SP[c].ultR = 1; }
const mk = (a, b, seed, o) => DS.arenaDuel(JSON.parse(JSON.stringify(SP[a])), JSON.parse(JSON.stringify(SP[b])), Object.assign({ seed, ctl: 1, rps: { me: 'arA' } }, o));
const seedOf = k => { for (let i = 1; i < 500; i++) if (DS.duelFieldOf(i).k === k) return i; };
// ① 싸움터: 고르게 나오고, 씨앗이 같으면 같다
{ const n = {}; for (let i = 1; i <= 5000; i++) { const k = DS.duelFieldOf(i * 13 + 5).k; n[k] = (n[k] || 0) + 1; } A(Object.keys(n).length === 5 && Object.values(n).every(x => x > 800 && x < 1200), '싸움터 다섯이 고르게 ' + JSON.stringify(n)); A(mk('inf', 'mag', 77).field === mk('arc', 'cav', 77).field, '씨앗이 같으면 같은 싸움터'); }
// ② 필살 대결: 싸움이 멈추고, 결과대로 피해가 오르내린다
const drive = (D, pa, pb, max) => { let paused = 0, froze = true; for (let i = 0; i < (max || 60000) && !D.done; i++) { const q = D.clash, t = D.sim.t; if (q && !D.rps) { paused++; if (q.res == null && q.t > 0.3) { if (pa != null) D.clashPick('arA', pa, q.id); if (pb != null) D.clashPick('arB', pb, q.id); } } if (D.rps && D.rps.res == null && D.rps.t > 0.2) { D.rpsPick('arA', 0, D.rps.id); D.rpsPick('arB', 0, D.rps.id); } D.step(0.0125, false, 0.025); if (q && !D.rps && D.clash === q && D.sim.t !== t) froze = false; } return { paused, froze }; };
// 5번에서 첫 대결 뒤 상대가 6초 안에 필살기를 쓴다. 그 뒤에도 싸움이 이어져 다시 대결할 수 있다.
{
  const D = mk('inf', 'cav', 5), step = D.step, casts = [], hits = { arA: 0, arB: 0 };
  D.step = (...args) => {
    const events = step(...args);
    for (const e of events) {
      if (e.t === 'ult') casts.push({ id: e.id, at: D.wt, n: D.cl.log.length });
      if (e.t === 'hit' && e.by in hits && e.by !== e.id && e.id in hits) hits[e.by] += e.v;
    }
    return events;
  };
  const r = drive(D, 2, 0), [a,b] = casts;
  A(D.done && r.paused && r.froze && a && b && a.n === 1 && b.n === 1 && a.id !== b.id && b.at - a.at < 6,
    '첫 대결 뒤 6초 안에는 바늘 없이 상대 필살기가 나간다');
  A(['arA','arB'].every(id => D.ults[id] > 0 && D.ults[id] === casts.filter(e => e.id === id).length && D.dmg[id] === hits[id]),
    '대결 직후의 시전과 첫 피해를 포함해 양쪽 기록이 실제 타격과 일치한다');
}
// sk2: 무사시의 필살기가 바뀌어 씨앗 1에서는 한쪽만 대결을 연다. 두 사람 모두 대결을 여는 씨앗 3으로 본다
{ const D = mk('inf', 'cav', 3), r = drive(D, 2, 0); A(D.done && r.paused > 0 && r.froze && D.cl.log.length >= 2 && [D.cl.n.arA, D.cl.n.arB].every(n => n > 0 && n <= F.max), '양쪽 필살 대결에서 멈춘다, 한 사람 세 번까지 ' + JSON.stringify([D.cl.n, D.cl.log.length]));
  A(D.cl.log.every(e => e[4] === (e[1] === 'arA' ? 1.3 : 0.5)), '완벽하게 쏘면 1.3배, 완벽하게 막으면 절반'); }
{ const one = p => { const D = mk('inf', 'mag', seedOf('gamble')); D.A.uc = 100; D.A.gauge = 100; let out = null, id = 0; for (let i = 0; i < 60000 && !D.done && out == null; i++) { const q = D.clash; if (q && q.by === 'arA') id = q.id; if (q && q.res == null && q.t > 0.2) { const A1 = q.by === 'arA'; D.clashPick('arA', A1 ? p[0] : 0, q.id); D.clashPick('arB', A1 ? p[1] : 0, q.id); } if (D.rps && D.rps.res == null) { D.rpsPick('arA', 0, D.rps.id); D.rpsPick('arB', 0, D.rps.id); } D.step(0.0125, false, 0.025); if (id && !D.clash) { const v0 = D.B.hp = D.B.mhp; D.B.buffs = {}; D.sim.hurt(D.B, 1000, D.A, {}); out = (v0 - D.B.hp) / D.heat() / (1 + 0.1 * D.mo.arA); } } return out; };
  const n = one([0, 0]), up = one([2, 0]), dn = one([0, 2]); A(n > 0 && Math.abs(up / n - 1.3) < 0.03 && Math.abs(dn / n - 0.5) < 0.03, '필살기 뒤의 피해 ' + [n, up, dn].map(x => x && x.toFixed(0))); }
A((() => { const D = mk('inf', 'mag', 3); let q; for (let i = 0; i < 60000 && !D.clash; i++) { if (D.rps && D.rps.res == null) { D.rpsPick('arA', 0, D.rps.id); D.rpsPick('arB', 0, D.rps.id); } D.step(0.0125, false, 0.025); } q = D.clash; return q && !D.clashPick('arA', 3, q.id) && !D.clashPick('arA', 1, q.id + 1) && D.clashPick('arA', 1, q.id) && !D.clashPick('arA', 2, q.id); })(), '엉뚱한 값, 지난 판의 값, 두 번 누르기는 받지 않는다');
// ③ 싸움터마다 규칙이 실제로 다르다
{ const run = (k, f) => { const D = mk('inf', 'mag', seedOf(k)); D.A.uc = D.B.uc = 0; D.A.mp = 0; for (let i = 0; i < 100; i++) D.step(0.05); return f(D); };
  const moon = run('moon', D => D.A.uc), base = run('gamble', D => D.A.uc), sp = run('spring', D => D.A.mp / Math.max(1, D.A.mmp)), sb = run('gamble', D => D.A.mp / Math.max(1, D.A.mmp)); A(moon > base * 1.3 && sp > sb, '보름달은 필살기가, 샘은 마나가 빨리 찬다 ' + [moon.toFixed(0), base.toFixed(0), sp.toFixed(2), sb.toFixed(2)]);
  const D = mk('inf', 'mag', seedOf('ember')); D.sim.t = 24; A(D.heat() === 5, '달궈진 마당은 열기가 두 배 빠르다 ' + D.heat()); A(mk('inf', 'mag', seedOf('gamble')).rpsK === 2, '승부사의 마당은 기세가 두 배');
  const T = mk('inf', 'mag', seedOf('thunder')); T.B.hp = T.B.mhp * 0.5; let z = []; for (let i = 0; i < 2000 && z.length < 2 && !T.done; i++) { if (T.rps && T.rps.res == null) { T.rpsPick('arA', 0, T.rps.id); T.rpsPick('arB', 0, T.rps.id); } z = z.concat(T.step(0.05).filter(e => e.t === 'duelzap')); } A(z.length && z[0].id === 'arA' && z[0].v > 0, '벼락은 체력이 많은 쪽에 ' + JSON.stringify(z)); }
// ④ 두 사람에게 공평하다 · 판의 길이가 크게 늘지 않는다 (멈춘 시간까지 실제 초)
{ const K = Object.keys(U), S = {}; let w = 0, n = 0, wt = [], cl = 0; for (const a of K) for (const b of K) for (let s = 1; s <= 6; s++) { const D = mk(a, b, s * 101 + n, { }); D.run(20000); n++; if (a === b) { S.n = (S.n || 0) + 1; if (D.win === 'arA') S.w = (S.w || 0) + 1; } wt.push(D.sim.t / DS.DUEL_PACE); cl += D.cl.log.length; if (!D.done) A(false, '끝나지 않는 판'); } wt.sort((x, y) => x - y);
  A(S.w / S.n > 0.25 && S.w / S.n < 0.75, '같은 병과끼리는 어느 쪽도 치우치지 않는다 ' + S.w + '/' + S.n); console.log('     싸움 시간(실제 초) 중간 ' + wt[n >> 1].toFixed(0) + ' · 한 판에 필살 대결 ' + (cl / n).toFixed(1)); A(cl / n >= 1.2 && cl / n <= 6, '한 판에 필살 대결이 한 번에서 여섯 번'); }
// ⑤ 바늘: 금빛 칸은 늘 바 안에 있고, 맞춘 자리만 완벽이다
{ let ok = true; for (let i = 1; i < 60; i++) for (const s of ['arA', 'arB']) { const z = DS.duelZone(i, s); if (z - F.good / 2 < 0 || z + F.good / 2 > 1 || DS.duelGrade(z, z) !== 2 || DS.duelGrade(z + F.good, z) !== 0) ok = false; } A(ok && DS.duelNeedle(0) === 0 && Math.abs(DS.duelNeedle(F.sweep) - 1) < 1e-9 && F.run < F.me, '바늘과 칸'); console.log('     금빛 위에 머무는 때 ' + Math.round(F.gold * F.sweep * 1000) + 'ms, 초록 ' + Math.round(F.good * F.sweep * 1000) + 'ms'); }
// ⑥ 연무장 집안 대결과 무술대회에는 붙지 않는다
A(!DS.arenaDuel(SP.inf, SP.mag, { seed: 5 }).field, '집안 대결은 그대로다');
// 두 종류가 겹치거나 막 닫힌 창 위에 다음 선택이 뜨지 않는다. 무승부 재대결은 같은 판이다.
// 기록 상대와 싸울 때의 1배속과 실시간 결투의 고정 틱을 각각 넣고, 엔진 시각과 별개로 전투 시간을 잰다.
for (const live of [false, true]) {
  const wall = live ? DS.LIVE.tick / 1000 : .025;
  const dt = live ? 0 : wall * DS.DUEL_PACE;
  let overlap = 0, shortest = Infinity, afterHand = 0, afterClash = 0;
  for (let seed = 1; seed <= 16; seed++) {
    const D = mk('inf','cav',seed,{live});
    let last = '', elapsed = 0;
    for (let i = 0; i < 20000 && !D.done; i++) {
      const kind = () => D.rps ? 'hand' : D.clash ? 'clash' : '';
      const before = kind();
      if (D.rps && D.rps.res == null) {
        D.rpsPick('arA',1,D.rps.id); D.rpsPick('arB',0,D.rps.id);
      }
      if (!before) elapsed += wall;
      D.step(dt, live, wall);
      const now = kind();
      if (D.rps && D.clash) overlap++;
      if (before && !now) { last = before; elapsed = 0; }
      if (now && !before && last && now !== last) {
        shortest = Math.min(shortest, elapsed);
        if (last === 'hand') afterHand++; else afterClash++;
      }
    }
  }
  A(!overlap && afterHand && afterClash && shortest >= 6-1e-6, (live ? '실시간 ' : '기록 ')+'두 방향 전환 '+afterHand+'/'+afterClash+', 겹침 '+overlap+', 가장 짧은 전투 '+shortest.toFixed(2)+'초');
}
console.log(fail ? 'FAILED ' + fail : 'ALL OK'); process.exit(fail ? 1 : 0);
