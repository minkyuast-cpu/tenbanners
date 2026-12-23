// 따끄쎄이버 — 5.29.0 「위인만 온다」 검사: 영웅관의 모든 모집이 위인 · 등급 확률표가 없다 · 각성 전 위인은 능력 × raw, 각성하면 그대로 · 옛 저장의 위인과 보통 사람은 그대로 · 적은 약해지지 않는다
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  const vp = page.viewportSize();
  await L.newGame(page, { cls: 'inf', name: '김위인' }); await L.closeAll(page);
  await ev(() => { const s = DS.G.save; s.gotMail = (s.gotMail || []).concat((DS.GIFT_MAIL || []).map(g => g.id)); delete s.pmail; DS.G.quiet = true; s.gold = 9999999; });
  // ① 골드 · 영웅 모집권 · 전설 영웅 모집권: 어느 쪽으로 불러도 위인이 온다 (보통 등급의 사람은 오지 않는다)
  let c = await ev(() => { const base = JSON.stringify(DS.G.save); let n = 0, wi = 0, g5 = 0, kinds = {};
    for (let i = 0; i < 120; i++) { const s = DS.Save.read(base); s.wi = s.wi || {}; const R = DS.wiRec(s); R.s = 31 + i * 13; R.t = i; const r = DS.recruitHero(s, Math.random, i % 3 === 2 ? { minG: 5 } : {}); if (!r) continue; n++; if (r.wi && r.m && r.m.wi === r.wi.id) wi++; if (r.g === 5 && r.m.g === 5) g5++; kinds[r.wi ? r.wi.k : 'none'] = 1; }
    return { n, wi, g5, kinds: Object.keys(kinds).join(), only: DS.WI_P.only, raw: DS.WI_P.raw }; });
  A(c.only === true && c.n === 120 && c.wi === 120 && c.g5 === 120 && c.kinds === 'new', 'every one of ' + c.n + ' pulls brings a 위인 (' + c.wi + '), never an ordinary grade');
  A(c.raw > 0.7 && c.raw < 0.9, 'heroes who have not awakened fight at ×' + c.raw);
  const RAW = c.raw, GAIN = Math.round((1 / RAW - 1) * 100);
  // ② 영웅관 화면: 등급 확률표와 「위인까지 n번」이 없다. 위인만 온다는 한 줄
  await ev(() => { DS.G.quiet = false; DS.ui.closeAll(); const s = DS.G.save; s.tickets = 2; DS.openShop('merc'); }); await L.sleep(800);
  c = await ev(() => { const o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), t = o ? o.innerText.replace(/\s+/g, ' ') : ''; return { t, rates: !!(o && o.querySelector('[data-pfold="rates"], .rates')), only: o && o.querySelector('.wionly') ? o.querySelector('.wionly').textContent : '', wide: o ? o.scrollWidth > o.clientWidth + 1 : true }; });
  A(c.t && !c.rates && !/등급 확률|전설까지|위인까지 \d+번|전설 등급이 꼭/.test(c.t), 'the hall no longer shows grade odds or 「위인까지 n번」');
  A(/영웅관에는 위인만 온다\. 같은 위인이 또 오면 각성한다\./.test(c.only) && /한 번에 위인 한 사람/.test(c.t) && /영웅 모집권/.test(c.t) && !/전설 영웅 모집권|위인 모집권/.test(c.t) && !c.wide && !/[—–]|위력|undefined/.test(c.t), 'it says so in one line: 「' + c.only + '」');
  await shot('wionly_hall');
  await ev(() => DS.ui.closeAll()); await L.sleep(300);
  // ③ 능력: 새로 온 위인은 각성 전 × raw, 각성하면 그대로. 가주로도 가문원으로도 같다. 보통 사람과 옛 위인은 그대로
  c = await ev(() => { const s = DS.G.save; DS.G.quiet = true; DS.wiForce = 'mihawk'; const r = DS.recruitHero(s, Math.random, {}); DS.wiForce = null; const m = r.m, ch = r.ch || s.chars[s.hero];
    const spec = who => { const u = DS.cmdSpec(ch, false, who); return [u.mhp, u.atk, u.def, u.res, u.mag, Math.round(u.spd * 1000)]; }, kin = who => { const u = DS.mercSpec(ch, who); return [u.mhp, u.atk, u.def, u.res]; };
    const base = JSON.parse(JSON.stringify(m)), aw = Object.assign({}, base, { wa: 1 }), old = Object.assign({}, base, { wo: 1 }), plain = Object.assign({}, base); delete plain.wi; delete plain.wa;
    const plain2 = JSON.parse(JSON.stringify(plain));
    return { k: r.wi.k, wo: m.wo, v2: s.wi.v2, a: spec(base), b: spec(aw), o: spec(old), ka: kin(base), kb: kin(aw), p1: spec(plain), p2: spec(plain2), kRaw: DS.wiRawK(base), kAw: DS.wiRawK(aw), kOld: DS.wiRawK(old), kNone: DS.wiRawK(plain), gain: DS.wiAwGain() }; });
  const near = (x, y, k) => Math.abs(x - y * k) <= 1;      // 낮은 레벨의 작은 수는 반올림 한 칸까지
  A(c.k === 'new' && c.wo === undefined && c.v2 === 1 && c.kRaw === RAW && c.kAw === 1 && c.kOld === 1 && c.kNone === 1, 'a hero who arrives now is not marked as an old one; the factor is ' + c.kRaw + ' before awakening and 1 after');
  A([0, 1, 2, 3].every(i => near(c.a[i], c.b[i], RAW)) && c.a[5] === c.b[5], 'as a 가주: health, attack, defence and resistance are ×' + RAW + ' of the awakened self (' + c.a.slice(0, 4).join('/') + ' vs ' + c.b.slice(0, 4).join('/') + '), speed is the same');
  A([0, 1, 2, 3].every(i => near(c.ka[i], c.kb[i], RAW)), 'as a 가문원 too (' + c.ka.join('/') + ' vs ' + c.kb.join('/') + ')');
  A(JSON.stringify(c.o) === JSON.stringify(c.b.slice(0, 6)) || [0, 1, 2, 3].every(i => c.o[i] === c.b[i]), 'a hero marked as from before this version keeps full strength');
  A(JSON.stringify(c.p1) === JSON.stringify(c.p2) && c.gain === GAIN, 'ordinary people are untouched; awakening gives +' + c.gain + '%');
  // ④ 옛 저장: 이 판 전에 온 위인은 한 번 「옛 위인」으로 매겨져 능력이 그대로다. 그 뒤에 오는 위인은 새 규칙
  c = await ev(() => { const t = JSON.parse(JSON.stringify(DS.G.save)); delete t.wi.v2; const m0 = t.mercs.filter(m => m.wi === 'mihawk')[0]; delete m0.wo; const s = DS.Save.read(JSON.stringify(t)); const m = s.mercs.filter(x => x.wi === 'mihawk')[0];
    const again = DS.Save.read(JSON.stringify(s)); DS.wiForce = 'soro'; const r = DS.recruitHero(again, Math.random, {}); DS.wiForce = null;
    return { wo: m.wo, v2: s.wi.v2, k: DS.wiRawK(m), newWo: r.m.wo, newK: DS.wiRawK(r.m), keep: again.mercs.filter(x => x.wi === 'mihawk')[0].wo }; });
  A(c.wo === 1 && c.v2 === 1 && c.k === 1 && c.keep === 1 && c.newWo === undefined && c.newK === RAW, 'an old save: the hero already there keeps full strength, the next one to arrive follows the new rule');
  // ⑤ 각성: 같은 위인이 또 오면 능력이 오른다고 알린다. 도감에도 적힌다
  c = await ev(() => { const s = DS.G.save; DS.wiForce = 'mihawk'; const r = DS.recruitHero(s, Math.random, {}); DS.wiForce = null; const m = s.mercs.filter(x => x.wi === 'mihawk')[0]; return { k: r.wi.k, gain: r.wi.gain, wa: m.wa, kNow: DS.wiRawK(m) }; });
  A(c.k === 'up' && c.gain === GAIN && c.wa === 1 && c.kNow === 1, 'meeting the same hero again awakens them: +' + c.gain + '%');
  await ev(() => { const s = DS.G.save; DS.wiForce = 'soro'; DS.recruitHero(s, Math.random, {}); DS.wiForce = null; DS.G.quiet = false; DS.ui.closeAll(); DS.wiDexOpen('soro'); }); await L.sleep(700);
  c = await ev(() => { const o = document.querySelector('.widex'), a = o.querySelector('.wisk.aw'), g = a && a.querySelector('.wiawg'); return { t: g ? g.textContent : '', fs: g ? parseFloat(getComputedStyle(g).fontSize) : 0, hint: o.querySelector('.widex') ? '' : '' }; });
  A(new RegExp('능력 체력, 공격, 방어, 저항 \\+' + GAIN + '%').test(c.t) && c.fs >= 11, 'the dex says what awakening gives: 「' + c.t + '」');
  await shot('wionly_dex');
  await ev(() => { DS.ui.closeAll(); DS.wiDexOpen('mihawk'); }); await L.sleep(600);
  c = await ev(() => ({ n: document.querySelectorAll('.widex .wiawg').length }));
  A(c.n === 0, 'an awakened hero shows no such line');
  await ev(() => DS.ui.closeAll()); await L.sleep(300);
  // ⑥ 적으로 나오는 위인은 약해지지 않는다 (갱도 · 기술 구경의 몸은 사람 기록 없이 짓는다)
  c = await ev(() => { const u = { hp: 1000, mhp: 1000, atk: 100, mag: 100, def: 100, res: 100, spd: 1 }; DS.wiStatApply(u, 'mihawk'); const st = DS.wiStat('mihawk'); return { hp: u.mhp, want: Math.round(1000 * st.hp), raw: u.wiRaw }; });
  A(c.hp === c.want && c.raw === undefined, 'a hero built as a foe gets the stat spread only, not the factor (' + c.hp + ')');
  // ⑦ 좁은 화면 (320): 영웅관
  await page.setViewportSize({ width: 320, height: 640 }); await L.sleep(300);
  await ev(() => { DS.ui.closeAll(); DS.G.save.wi.w = ['ichigo']; DS.openShop('merc'); }); await L.sleep(800);
  c = await ev(() => { const o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), p = o && o.querySelector('.wipity'), r = p && p.getBoundingClientRect(); return { t: p ? p.innerText.replace(/\s+/g, ' ') : '', fit: !!r && r.right <= innerWidth + 0.5 && document.documentElement.scrollWidth <= innerWidth + 1 }; });
  A(/찜한 위인까지 \d+번/.test(c.t) && c.fit, 'at 320 wide the hall line fits: 「' + c.t + '」');
  await shot('wionly_hall_320');
  await page.setViewportSize(vp); await L.sleep(300);
  console.log('PASS t_wionly');
};
