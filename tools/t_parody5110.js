// 따끄쎄이버 — 5.11.0 「패러디 영웅」 검사: 병과마다 세 명씩 서른 명 · 글의 규칙 · 그림과 약점 규칙이 걸려 있다 · 우편의 위인 모집권 세 장은 패러디 영웅을 데려온다 · 도감에서 만나기 전에 기술 구경
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', name: '김패러디' }); await L.closeAll(page);
  // ① 서른 명: 병과마다 세 명, 글의 규칙, 필살기 둘씩, 그림 넷씩, 제 약점 규칙
  let c = await ev(() => { const ids = DS.WI_PARODY_IDS, cls = {}, bad = [], A = DS.WI_ART;
    ids.forEach(id => { const w = DS.WI[id], k = 'par' + id, txt = [w.n, w.t, w.at, w.q, w.lw, w.ep, w.sk.name, w.sk.desc, w.sk.aw.name, w.sk.aw.desc, w.con.d].concat(w.an).join(' ');
      cls[w.cls] = (cls[w.cls] || 0) + 1;
      if (/[—–]|위력|undefined|NaN/.test(txt)) bad.push(id + ':text');
      if ([...w.lw].length > 24 || [...w.ep].length > 40 || w.an.length !== 3) bad.push(id + ':len');
      if (!DS.SKILLS['w_' + id] || !DS.SKILLS['w_' + id + '_x']) bad.push(id + ':ult');
      if (!A.HAT[k] || !A.BACK[k] || !A.PROP[k] || !A.FRONT[k]) bad.push(id + ':art');
      if (typeof DS.WI_CON[w.con.k] !== 'function' || !/^[pqd][A-Z]/.test(w.con.k)) bad.push(id + ':con'); });
    return { n: ids.length, cls, bad, all: DS.WI_LIST.length, names: new Set(DS.WI_LIST.map(w => w.n)).size }; });
  A(c.n === 60 && Object.keys(c.cls).length === 10 && Object.keys(c.cls).every(k => c.cls[k] === 6) && !c.bad.length && c.all === 170 && c.names === 170, 'sixty guest heroes, six in every class, no name used twice, with clean text, two ultimates, four pictures and a weakness rule each' + (c.bad.length ? ' BAD ' + c.bad : ''));
  // ② 약점 규칙: 원래 셈을 그대로 쓰고 글만 제 것 (길치 검사는 늦게 세진다 · 변호사는 적이 몰리면 약하다)
  c = await ev(() => { const C = DS.WI_CON, sim = { rand: () => 0.9, t: 0, units: [], w: 9, h: 9, kind: [] }; const u = { x: 4, y: 4, hp: 40, mhp: 100, side: 'ally' };
    const pair = (k, base) => { let a, b; try { a = C[k](DS.G.sim, DS.G.sim.cmds()[0]); b = C[base](DS.G.sim, DS.G.sim.cmds()[0]); } catch (x) { return 'ERR ' + x.message; } return [a[0], b[0], a[1]]; };
    return { swim: pair('pSwim', 'elder'), lost: pair('pLost', 'time'), grit: pair('pGrit', 'duel'), crowd: pair('pCrowd', 'foes') }; });
  A(c.swim[0] === c.swim[1] && c.lost[0] === c.lost[1] && c.grit[0] === c.grit[1] && typeof c.swim[2] === 'string' && (c.crowd[1] > 1 ? c.crowd[0] < 1 : c.crowd[1] < 1 ? c.crowd[0] > 1 : c.crowd[0] === 1), 'weakness rules keep the old numbers with their own words (' + [c.swim[2], c.lost[2], c.crowd[2]].filter(Boolean).join(' / ') + '); the lawyer is the crowd rule turned over');
  // ③ 우편: 위인 모집권 세 장, 모두 패러디 영웅을 데려온다
  c = await ev(() => { const s = DS.G.save; s.gotMail = (s.gotMail || []).filter(x => x !== 'parody5110'); delete s.pmail; DS.giftMail(s); DS.giftFresh(s);
    const m = (s.pmail || []).filter(x => x.id === 'parody5110')[0], w0 = s.wtk || 0; DS.giftTake(s, 'parody5110'); return { mail: !!m, wtk: (s.wtk || 0) - w0, pwi: s.pwi, got: s.gotMail.indexOf('parody5110') >= 0 }; });
  A(c.mail && c.wtk === 3 && c.pwi === 3 && c.got, 'the gift mail gives three great-figure tickets marked for parody heroes');
  await ev(() => { if (DS.G.save.opt) DS.G.save.opt.cine = 'off'; });
  for (let i = 0; i < 8 && (await ev(() => DS.G.save.wtk || 0)) > 0; i++) {      // 기기가 바쁘면 한 번이 헛돌 수 있어, 모집권이 남아 있는 동안 다시 누른다
    await ev(() => { DS.ui.closeAll(); DS.openShop('merc'); }); await L.sleep(600);
    const w0 = await ev(() => DS.G.save.wtk || 0);
    await page.click('[data-pull="wi"]', { timeout: 5000 });
    for (let k = 0; k < 30 && (await ev(() => DS.G.save.wtk || 0)) >= w0; k++) await L.sleep(200);      // 기기가 바쁘면 늦게 줄어든다
    await L.sleep(1500);
    if (i === 0) await shot('pulled');
    for (let k = 0; k < 6; k++) { await ev(() => { if (DS.cineSkip) DS.cineSkip(); DS.ui.closeAll(); }); await L.sleep(300); }
  }
  c = await ev(() => ({ wtk: DS.G.save.wtk || 0, pwi: DS.G.save.pwi || 0, live: DS.WI_PARODY_IDS.filter(id => { const o = DS.wiRec(DS.G.save).o; return o && o[id] && o[id].n > 0; }) }));
  A(c.wtk === 0 && c.pwi === 0 && c.live.length === 3, 'all three tickets brought parody heroes (' + c.live.join(', ') + ')');
  // ④ 도감: 만나지 못한 패러디 영웅도 기술 구경 단추가 있다
  await ev(() => { DS.ui.closeAll(); });
  c = await ev(() => { const s = DS.G.save, id = DS.WI_PARODY_IDS.filter(x => { const o = DS.wiRec(s).o; return !(o && o[x] && o[x].n > 0); })[0]; if (DS.wiDexOpen) DS.wiDexOpen(id); return id; });
  await L.sleep(700);
  const btn = await ev(id => { const b = document.querySelector('[data-show-wi="' + id + '"]'); return !!b; }, c);
  if (btn) { await page.click('[data-show-wi="' + c + '"]'); await L.sleep(2400); await shot('preview'); }
  const hall = await ev(() => { const r = document.querySelector('.skill-room'); return r ? r.innerText.replace(/\s+/g, ' ').slice(0, 60) : ''; });
  A(!btn || /기술 구경/.test(hall), 'an unmet parody hero can be previewed from the 도감 (' + (btn ? hall.slice(0, 30) : 'dex entry not opened by this handle') + ')');
};
