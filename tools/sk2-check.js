// 새로 지은 필살기(sk2)의 화면 시험 몸통. tools/t_sk2_w<k>.js 가 제 몫의 명단으로 부른다: 기본과 각성을 양쪽 편, 보통 · 가볍게 · 자동 절약 · 움직임 줄이기 · 도중에 쓰러짐 · 도중에 싸움 끝으로 돌린다.
//   오류가 없고, 저장을 건드리지 않고, 같은 씨앗이면 피해가 같고 (화면 설정과 상관없이), 끝나면 그림과 상태가 남지 않는지 본다. ID=이름,… 이면 그 영웅만
'use strict';
module.exports = roster => async (page, shot, L) => {
  await L.newGame(page, { cls: 'inf', name: '시험' }); await L.closeAll(page);
  const ids = process.env.ID ? process.env.ID.split(',') : roster; let n = 0;
  for (const id of ids) {
    const bad = await page.evaluate(id => {
      if (!DS.sk2.HERO[id]) return ['등록하지 않은 위인'];
      const out = [], save = JSON.stringify(DS.G.save), w = DS.WI[id]; DS.DEBUG = true;
      const opt = DS.G.save.opt, gfx = DS.gfxOpt;
      const errors = DS.skfx.stat.err;
      for (const aw of [false, true]) for (const right of [false, true]) { let base = null;
        for (const mode of ['full', 'lite', 'auto', 'calm', 'dead', 'clear']) {
          const sid = DS.wiUlt(id, aw), tag = sid + (right ? ' 적편 ' : ' ') + mode;
          const manual = mode === 'lite', auto = mode === 'auto', reduced = mode === 'calm';
          const settings = { ...opt, fxq: manual ? 'lite' : '' }, original = JSON.stringify(settings);
          const compare = manual || auto || reduced;
          try {
            // View.frame은 매번 설정을 다시 읽는다. 뷰에 직접 쓴 값은 첫 프레임에서 사라진다.
            DS.G.save.opt = settings;
            DS.gfxOpt = { ...gfx, calm: reduced };
            const s = DS.skillSample(w.cls, w, sid, true), m = s.sim, u = m.byId[m.heroId], cv = document.createElement('canvas'); if (right) m.units.forEach(o => { o.side = o.side === 'ally' ? 'enemy' : 'ally'; });
            const v = new DS.View(cv); v.setScene(m, { rows: s.rows, theme: 'grass', seed: 43, pois: [], decor: [] }); v.trans = null; v.W = cv.width = 300; v.H = cv.height = 220; v.k0 = v.kb = v.k = 1.4; v.sfx = () => {}; v.onScreen = () => true;
            // 긴 프레임이 누적된 상태로 시작해 실제 절약 전환을 거친다.
            if (auto) { v.time = 2.9; v.ema = 0.035; }
            for (let i = 0; i < 6; i++) { m.update(0.05); v.frame(0.05, m.drain()); }
            if (!!v.lite !== (manual || auto) || !!v.lowFx !== auto || !!v.calmN !== reduced || v.fxK !== (manual ? 0.55 : 1))
              out.push(tag + ' 시전 전 화면 설정 불일치');
            if (!s.cast()) { out.push(tag + ' 시전'); continue; }
            let sum = 0, big = 0; const T = mode === 'full' ? 17 : compare ? 6 : 4; let six = 0;
            for (let t = 0; t < T; t += 0.05) {
              if (mode === 'dead' && Math.abs(t - 0.5) < 0.03) m.kill(u, null);
              if (mode === 'clear' && Math.abs(t - 0.6) < 0.03) m.units.filter(o => o.side !== u.side).forEach(o => m.kill(o, null));
              m.update(0.05); const ev = m.drain(); ev.forEach(e => { if (e.t === 'hit' && e.v > 0) sum += e.v; }); if (t < 6) six = sum; v.frame(0.05, ev); big = Math.max(big, v.skfx.length);
            }
            if (mode === 'full') base = six; else if (compare && six !== base) out.push(tag + ' 화면 설정이 피해를 바꿨다 ' + base + '→' + six);
            if (big > 56) out.push(tag + ' 조각이 많다 ' + big);
            for (const o of m.units) { const q = v.vu[o.id]; if (q && !o.dead && !(isFinite(q.x) && isFinite(q.y))) { out.push(tag + ' 화면의 자리가 숫자가 아니다 ' + (o.name || o.id)); break; } }      // 자리를 옮기는 기술이 몸을 사라지게 하지 않는가
            if (mode === 'full') { const left = v.skfx.filter(p => p.k !== 'sk2_petring' && !/^sk2_/.test(p.k)); if (left.length && !m.units.some(o => !o.dead && o.pet)) out.push(tag + ' 남은 그림 ' + left.map(p => p.k).join()); if (m._sk2in) out.push(tag + ' 잠금이 남았다'); }
          } catch (e) { out.push(tag + ' ' + String(e.stack || e).slice(0, 260)); }
          finally {
            DS.G.save.opt = opt;
            DS.gfxOpt = gfx;
            if (JSON.stringify(settings) !== original) out.push(tag + ' 설정 변경');
          }
        } }
      if (DS.skfx.stat.err !== errors) out.push(id + ' 그림 오류');
      if (JSON.stringify(DS.G.save) !== save) out.push(id + ' 저장이 바뀌었다'); return out;
    }, id);
    n++; L.assert(!bad.length, id + ' 새 필살기 ' + bad.slice(0, 4).join(' | '));
  }
  if (!process.env.ID) console.log('sk2 ' + n + '명');
};
