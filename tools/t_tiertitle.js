// 이름 밑의 병과 이름 (파이터, 카이저 같은 것): 위인마다 제 이름이 생긴 뒤로 지금 무슨 단인지 알기 어려웠다
//   ① 위 초상 칩: 이름 밑에 작은 한 줄. 마을에서도 싸움에서도, 390 에서도 320 에서도 칩 안에 있고 막대 · 단 표 · 나이와 겹치지 않는다
//   ② 들판과 싸움터의 이름 판: 고른 사람의 판에 작은 아랫줄
//   ③ 가문 창 머리: 큰 이름 바로 밑에 「7단 그레이트 엠퍼러」 한 번만 (꼬리표로 또 적지 않는다)
const L = require('./lib.js');
module.exports = async (page, shot) => {
  const ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const A = (ok, msg) => { if (!ok) throw new Error('ASSERT ' + msg); console.log('  ok ' + msg); };
  const size = async (w, h) => { await page.setViewportSize({ width: w, height: h }); await sleep(500); };
  const town = async () => { await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.enterZone('haemil'); }); await sleep(1000); await L.closeAll(page); await ev(() => document.fonts.ready.then(() => 1)); await sleep(300); };
  // 칩마다: 적힌 글 · 바라는 글 · 자리
  const chips = () => ev(() => {
    const s = DS.G.save, box = document.querySelector('#chips'), eps = 0.6;
    const rows = Array.from(box.querySelectorAll('.chip[data-u]')).map(c => {
      const ch = s.chars[+c.dataset.u.slice(1)], r = c.getBoundingClientRect(), q = k => { const e = c.querySelector(k); return e ? e.getBoundingClientRect() : null; };
      const t = c.querySelector('.cn .ctt'), tr = q('.cn .ctt'), nm = q('.cn b'), bars = q('.bars'), ag = q('.agc'), lv = q('em.lv'), tk = q('.bars .tk'), hp = q('.bars .hp'), mp = q('.bars .mp');
      const cs = t ? getComputedStyle(t) : null, ns = getComputedStyle(c.querySelector('.cn b'));
      return {
        got: t ? t.textContent : null, want: DS.tierName(ch.cls, DS.tierOfL(ch.L), ch.tk), lvT: (c.querySelector('em.lv') || { textContent: '' }).textContent.replace(/\s+/g, ' '), lvWant: DS.tierOfL(ch.L) + '단 Lv' + DS.lvOfL(ch.L),
        w: r.width, h: r.height, shown: !!tr && tr.width > 8 && tr.height >= 8,
        inside: !!tr && tr.left >= r.left - eps && tr.right <= r.right + eps && tr.top >= r.top - eps && tr.bottom <= r.bottom + eps,
        order: !!tr && nm.bottom <= tr.top + eps && tr.bottom <= bars.top + eps && (!ag || bars.bottom <= ag.top + eps) && (!ag || ag.bottom <= r.bottom + eps),
        bars: !!hp && hp.height >= 3 && mp.height >= 3 && tk.height >= 3 && hp.bottom <= mp.top + eps && mp.bottom <= tk.top + eps && bars.width >= 20,
        ageLv: !ag || !lv || ag.left + 1 >= lv.right, age: !!ag,
        small: cs ? parseFloat(cs.fontSize) <= 9 && parseFloat(cs.fontSize) <= parseFloat(ns.fontSize) && +cs.fontWeight < +ns.fontWeight : false,      // 아주 긴 이름은 이름도 9px 이다: 그때는 굵기와 빛깔로 갈린다
        oneLine: !!tr && tr.height <= 11, cut: t ? t.scrollWidth > t.clientWidth : false, nameCut: (function (b) { return b.scrollWidth > b.clientWidth + 0.5 || b.scrollHeight > b.clientHeight + 1.5; })(c.querySelector('.cn b')),
        two: nm.height > 16
      };
    });
    const br = box.getBoundingClientRect();
    return { rows: rows, sw: document.documentElement.scrollWidth, iw: innerWidth, rowFit: br.left >= 0 && br.right <= innerWidth + 0.5 && rows.every((x, i, a) => Math.abs(x.w - a[0].w) < 1) };
  });
  const checkChips = async (tag, n, o) => {
    o = o || {};
    const c = await chips();
    A(c.rows.length === n && c.rows.every(r => r.got === r.want && r.shown && r.small), tag + ': every chip says its rank title under the name in small, lighter text (' + c.rows.map(r => r.got).join(', ') + ')');
    A(c.rows.every(r => r.inside && r.order && r.oneLine), tag + ': the title sits between the name and the bars, inside the chip, on one line ' + JSON.stringify(c.rows.map(r => [Math.round(r.w), Math.round(r.h)])));
    A(c.rows.every(r => r.bars && r.ageLv && r.age && r.lvT === r.lvWant && !r.nameCut), tag + ': three bars, 「' + c.rows[0].lvT + '」, the age and the whole name are still there');
    A(c.sw <= c.iw && c.rowFit, tag + ': nothing is pushed sideways (page ' + c.sw + ' of ' + c.iw + ', chips equally wide)');
    if (o.two) A(c.rows.some(r => r.two), tag + ': a long name takes two lines and the title still fits under it');
    return c;
  };

  await L.newGame(page, { cls: 'inf' });
  await L.closeAll(page);
  await ev(() => { const s = DS.G.save; s.opt.cine = 'off'; ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(k => { s.seen[k] = 1; }); });
  // ① 마을, 한 사람, 짧은 병과 이름
  await size(390, 844); await town();
  let c = await checkChips('town 390, one chip', 1);
  A(c.rows[0].got === '파이터' && !c.rows[0].cut, 'a new 보병 lord is 「파이터」, written in full');
  const w1 = c.rows[0].w;
  await shot('town_one_short');
  // 긴 병과 이름은 칩을 넓히지 않는다
  await L.edit(page, function (s) { s.chars[s.hero].ps.L = 65; DS.pSync(s); });
  await town();
  c = await checkChips('town 390, longest title', 1);
  A(c.rows[0].got === '그레이트 엠퍼러' && Math.abs(c.rows[0].w - w1) < 1, 'at 7단 it reads 「그레이트 엠퍼러」 and the chip is as wide as before (' + Math.round(c.rows[0].w) + 'px)');
  await shot('town_one_long');
  // 세 사람
  await L.edit(page, function (s) {
    for (var i = 1; i <= 13; i++) DS.applyClear(s, DS.scn(i));
    DS.houseOpenN(s, 3); DS.mercTidy(s);
    DS.charList(s).forEach(function (c, i) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) b.L = c.id === s.hero ? 65 : i === 1 ? 15 : 45; });
    DS.pSync(s);
  });
  await town();
  c = await checkChips('town 390, three chips', 3);
  const fit = await ev(() => { const el = document.querySelector('#chips .chip'), t = el.querySelector('.ctt').getBoundingClientRect(), r = el.getBoundingClientRect(); return { t: el.querySelector('.ctt').textContent, over: t.right - r.right, w: r.width }; });
  A(!c.rows[0].cut && fit.t === '그레이트 엠퍼러' && fit.over <= 0.5, 'in a narrow chip the longest title is squeezed to fit, not cut, and the chip stays ' + Math.round(fit.w) + 'px wide');
  await shot('town_three');
  await size(320, 640); await town();
  await checkChips('town 320, three chips', 3);
  await shot('town_three_320');
  // 긴 이름 (두 줄)
  await L.edit(page, function (s) { var k = 0; DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (!b) return; var nn = ['나폴레옹', '미야모토 무사시', '율리우스 카이사르'][k++]; if (c.id === s.hero) { s.name = nn; c.name = nn; } b.n = nn; if (b.ttl) b.ttl = nn; }); });
  await town();
  await checkChips('town 320, long names', 3, { two: true });
  await shot('town_longnames_320');
  await size(390, 844); await town();
  await checkChips('town 390, long names', 3, { two: true });

  // ③ 가문 창 머리
  const sheet = async (pick, tag) => {
    await ev((pick) => { const s = DS.G.save; DS.charSheetOpen(pick === 'lord' ? s.hero : s.party.filter(id => id !== s.hero)[0]); }, pick); await sleep(500);
    const r = await ev((pick) => {
      const s = DS.G.save, id = pick === 'lord' ? s.hero : s.party.filter(id => id !== s.hero)[0], ch = s.chars[id], bw = DS.bearer(s, ch), t = DS.tierOfL(DS.pL(bw)), ttl = DS.tierName(ch.cls, t, bw.tk);
      const o = Array.from(document.querySelectorAll('.ov:not(.ghost)')).pop(), hd = o.querySelector('.ph2'), p = hd.querySelector('.ptn'), h2 = hd.querySelector('h2'), tg = hd.querySelector('.ptg'), txt = hd.innerText, hr = hd.getBoundingClientRect(), pr = p ? p.getBoundingClientRect() : null;
      return { got: p ? p.textContent : null, want: t + '단 ' + ttl, times: txt.split(ttl).length - 1, tag: !!hd.querySelector('.ctag.tn'), pill: (hd.querySelector('.plv') || {}).innerText || '', lvWant: t + '단 Lv' + DS.lvOfL(DS.pL(bw)),
        under: !!pr && h2.getBoundingClientRect().bottom <= pr.top + 4 && pr.bottom <= tg.getBoundingClientRect().top + 0.6, fit: !!pr && pr.left >= hr.left - 0.6 && pr.right <= hr.right + 0.6 && p.scrollWidth <= p.clientWidth + 0.5,
        small: p ? parseFloat(getComputedStyle(p).fontSize) < parseFloat(getComputedStyle(h2).fontSize) : false, sw: document.documentElement.scrollWidth, iw: innerWidth, bw: hr.left >= 0 && hr.right <= innerWidth + 0.5 && Array.from(hd.querySelectorAll('h2, .ptn, .ptg > *, .plv, .ppw')).every(e => { const q = e.getBoundingClientRect(); return q.left >= hr.left - 0.6 && q.right <= hr.right + 0.6; }) };
    }, pick);
    A(r.got === r.want && r.under && r.small, tag + ': 「' + r.got + '」 in small text right under the name');
    A(r.times === 1 && !r.tag, tag + ': the title is said once in the header (' + r.times + ')');
    A(r.pill.replace(/\s+/g, ' ').trim() === r.lvWant, tag + ': it agrees with the level badge 「' + r.lvWant + '」');
    A(r.fit && r.sw <= r.iw && r.bw, tag + ': nothing runs off the side (' + r.sw + ' of ' + r.iw + ')');
  };
  await sheet('lord', 'lord sheet 390'); await shot('sheet_lord');
  await L.closeAll(page);
  await sheet('house', 'house sheet 390'); await shot('sheet_house');
  await L.closeAll(page);
  await size(320, 640); await town();
  await sheet('lord', 'lord sheet 320'); await shot('sheet_lord_320');
  await L.closeAll(page);

  // ② 이름 판: 들판에서는 고른 사람의 판에만 아랫줄
  const texts = () => ev(async () => {
    const got = []; let on = true;
    DS.txLog = function (t, x, y, w, h) { if (on) got.push({ t: String(t), x: x, y: y, w: w, h: h }); };
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); on = false; DS.txLog = null;
    const seen = {}; return got.filter(q => { const k = q.t + '|' + Math.round(q.x / 3) + '|' + Math.round(q.y / 3); if (seen[k]) return false; seen[k] = 1; return true; });
  });
  const tagCheck = async (tag) => {
    const who = await ev(() => { const s = DS.G.save, v = DS.G.view, u = DS.G.sim.byId[v.sel], ch = s.chars[u.ch]; return { name: u.name, ttl: DS.tierName(ch.cls, DS.tierOfL(ch.L), ch.tk), W: v.W, H: v.H, others: DS.G.sim.units.filter(x => x.side === 'ally' && x.role === 'cmd' && x.id !== v.sel && x.hp > 0).map(x => { const c = s.chars[x.ch]; return DS.tierName(c.cls, DS.tierOfL(c.L), c.tk); }) }; });
    let nm = null, tt = null, all = [];
    for (let i = 0; i < 12 && !(nm && tt); i++) { all = await texts(); nm = all.filter(q => q.t === who.name)[0]; tt = nm ? all.filter(q => q.t === who.ttl && Math.abs(q.x - nm.x) < 1)[0] : null; if (!(nm && tt)) await sleep(250); }
    A(nm && tt, tag + ': the chosen one\'s name tag has a second line 「' + who.ttl + '」');
    A(tt.y - nm.y >= 10 && tt.y - nm.y <= 14 && tt.x - tt.w / 2 >= 0 && tt.x + tt.w / 2 <= who.W && tt.y + 6 <= who.H, tag + ': it is right under the name (' + Math.round(tt.y - nm.y) + 'px lower) and on the screen');
    return { who: who, all: all };
  };
  await size(390, 844); await town();
  c = await tagCheck('field');
  A(c.who.others.length === 2 && c.who.others.every(t => !c.all.some(q => q.t === t)), 'the other two keep a one line tag (no ' + c.who.others.join(', ') + ' on the field)');
  // 싸움: 칩과 이름 판
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.startScenario(DS.scn(14)); });
  await sleep(1500); await L.skipStory(page); await L.closeAll(page); await sleep(1500);
  await checkChips('battle 390, long names', 3, { two: true });
  await tagCheck('battle');
  await shot('battle');
  await size(320, 640);
  await checkChips('battle 320, long names', 3, { two: true });
  await shot('battle_320');
  // 싸우다 단이 오르면 칩의 글도 따라 바뀐다 (레벨 표와 같은 길)
  const before = await ev(() => { const s = DS.G.save; return s.party.map(id => { const ch = s.chars[id]; return { id: id, L: ch.L, t: DS.tierOfL(ch.L), ttl: DS.G.chipEls['c' + id].tt.textContent }; }); });
  for (let i = 0; i < 6; i++) { await ev(() => { const sim = DS.G.sim, u = sim.byId[DS.G.view.sel]; sim.emit({ t: 'reward', exp: 400000, gold: 0, L: 99, x: u.x, y: u.y, type: 'amb' }); }); await sleep(400); }
  const after = await ev(() => { const s = DS.G.save; return s.party.map(id => { const ch = s.chars[id], el = DS.G.chipEls['c' + id]; return { id: id, L: ch.L, t: DS.tierOfL(ch.L), ttl: el.el.querySelector('.ctt').textContent, want: DS.tierName(ch.cls, DS.tierOfL(ch.L), ch.tk), lv: el.el.querySelector('em.lv').textContent.replace(/\s+/g, ' '), lvWant: DS.tierOfL(ch.L) + '단 Lv' + DS.lvOfL(ch.L) }; }); });
  const rose = after.filter((a, i) => a.t > before[i].t);
  A(rose.length >= 1 && rose.every(a => a.ttl !== before.filter(b => b.id === a.id)[0].ttl), 'a rank gained in the middle of a fight changes the title on the chip (' + rose.map(a => before.filter(b => b.id === a.id)[0].ttl + ' → ' + a.ttl).join(', ') + ')');
  A(after.every(a => a.ttl === a.want && a.lv === a.lvWant), 'title and level badge agree on every chip afterwards (' + after.map(a => a.lv + ' ' + a.ttl).join(', ') + ')');
  await sleep(1200); await checkChips('battle 320, after the rank up', 3);
  await shot('battle_320_rankup');
  console.log('PASS t_tiertitle');
};
