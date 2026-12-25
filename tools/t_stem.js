// 줄기 (stem.js): 화마다 졸개의 이름과 그림이 표를 따른다 · 입구 창 · 시작 띠 · 목표 줄이 같은 말을 한다 · 픽셀 그림 모드 · 도감 · 15화에서 배경만 반 바퀴 돈다
//   W=390 H=844 DSF=2 OUT=<폴더> PAGE=../dist/test.html node tools/shot.js tools/t_stem.js
module.exports = async (page, shot, L) => {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a);
  await L.newGame(page, { cls: 'inf', name: '가람' });
  await L.edit(page, function () { DS.houseOpenN(s, 3, 4); s.opt.cine = 'off'; s.opt.hunt = false; DS.pSync(s); });
  let c = await ev(() => { const bad = []; [DS.STEM.scn, DS.STEM.zone].forEach(T => { for (const k in T) for (const t in T[k]) { const w = T[k][t]; if (!DS.mon6.MON6[w[1]]) bad.push('그림 없음 ' + w[1]); if (!DS.SPR[w[1]]) bad.push('격자 없음 ' + w[1]); } }); return bad; });
  A(!c.length, '겉옷의 그림이 모두 있다 ' + c.join(' | '));
  for (const id of [1, 14, 16, 17, 20, 28]) {
    await ev(i => { DS.G.quiet = false; DS.ui.closeAll(); for (let k = 1; k < 33; k++) if (k < i) DS.G.save.cleared[k] = 1; else delete DS.G.save.cleared[k]; DS.openGate(DS.scn(i)); }, id); await L.sleep(300);
    const g = await ev(i => { const s = DS.scn(i), o = document.querySelector('.ov.gate-window'), w = o.querySelector('.foewho'); return { goal: o.querySelector('.gogo').textContent, who: w.textContent, foes: o.querySelectorAll('.foes .px, .foes canvas, .foes img').length, go: DS.stemGo(s, DS.G.save), wide: o.querySelector('.sb').scrollWidth - o.querySelector('.sb').clientWidth }; }, id);
    if (id === 16) await shot('gate16');
    const r = await ev(i => new Promise(res => { const s = DS.scn(i); DS.ui.closeAll(); DS.startScenario(s); const seen = [], t0 = performance.now(), iv = setInterval(() => { const b = document.querySelector('#banner'); if (b.classList.contains('on') && b.innerText.indexOf('시나리오 ' + i) === 0) seen.push(b.innerText.replace(/\n/g, ' ')); if (performance.now() - t0 > 2500 || seen.length > 3) { clearInterval(iv); res({ ban: seen[0] || '', quest: document.querySelector('#quest span').textContent, say: DS.stemSay(s, DS.G.save), names: Array.from(new Set(DS.G.sim.units.filter(u => u.side === 'enemy' && u.role === 'mob' && u.type !== 'mimic').map(u => u.name))), want: s.mobs.map(m => DS.foeLook(m, s).n), wrong: DS.G.sim.units.filter(u => u.side === 'enemy' && u.role === 'mob' && u.type !== 'mimic' && u.sprite !== DS.foeLook(u.type, s).s).length }); } }, 30); }), id);
    A(g.goal === g.go && r.quest.replace(/\s+/g, ' ') === '목표: ' + g.go && r.ban.indexOf(r.say) >= 0 && g.who.length > 8 && g.wide <= 0, id + '화 입구 · 띠 · 목표 줄이 같은 말: ' + r.ban + ' / ' + r.quest);
    A(!r.wrong && r.names.every(n => r.want.indexOf(n) >= 0), id + '화 졸개: ' + r.names.join(', '));
  }
  // 15화: 배경만 돈다
  await ev(() => { DS.G.quiet = false; DS.ui.closeAll(); const s = DS.scn(15); DS.ui.story(s.intro, null, s.name); }); await L.sleep(500);
  const at = await ev(() => { const ls = DS.storyResolve(DS.scn(15).intro).map(l => String(l.t || l)); return [ls.findIndex(t => /위아래가 뒤집혔다/.test(t)), ls.findIndex(t => /^맨 위 문 앞에/.test(t))]; });
  let turn = [], ang = () => ev(() => { const v = document.querySelector('.ov.story .dr-view'); return [v.style.getPropertyValue('--turn'), getComputedStyle(v).rotate, getComputedStyle(document.querySelector('.ov.story .dr-soul')).rotate]; });
  for (let i = 0; i < at[1] * 3; i++) { await ev(() => { const n = document.querySelector('.ov.story .next'); n.click(); if (/dr-typing|typing/.test(n.closest('.ov').className)) n.click(); }); await L.sleep(120); const a = await ang(); turn.push(a[0]); if (a[0] === '180deg' && !turn.shot) { turn.shot = 1; await L.sleep(900); await shot('turn_half'); await L.sleep(2200); turn.mid = await ang(); await shot('turn_done'); } if (a[0] === '360deg') break; }
  A(at[0] > 0 && turn.indexOf('180deg') > 0 && turn.mid && turn.mid[1] === '180deg' && turn.mid[2] === 'none', '15화: 배경이 반 바퀴 돌고 얼굴 자리는 안 돈다 ' + JSON.stringify([at, turn.mid]));
  console.log('PASS stem');
};
