// 현재는 약한 첫 칼이 같은 단계에서는 앞선다. 비교만으로 장비나 유품 기록이 바뀌면 안 된다.
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = f => page.evaluate(f);
  async function tap(sel) { await page.locator(sel).last().tap({timeout:10000}); await L.sleep(400); }
  await L.newGame(page, {cls:'inf'});
  await L.closeAll(page);
  const errors = await ev(() => {
    const s = DS.G.save, h = s.chars[s.hero], bad = [];
    DS.G.quiet = true; s.opt.hunt = false; s.opt.cine = 'off';
    h.w = 'sword.A+6';
    s.gear = {'sword.first':1, 'sword.A+9':1, 'staff.A+6':1, 'sword.A~keen9~fang4':1};
    DS.rebuildParty();
    const gh = s.gh;
    // +6 첫 칼과 +6 롱소드는 제 가문의 유품이다. 다른 단계의 같은 물건까지 덤이 붙지 않는다.
    s.gh = {'sword.first+6':{hl:{hc:h.id}}, 'sword.A+6':{hl:{hc:h.id}}};
    const before = JSON.stringify(s);
    const ch = {id:h.id, cls:'inf', L:28, w:'sword.A+6', a:'heavy.A+20'};
    const plain = {...ch, id:-1}, value = id => DS.gearValue(DS.gear(id), plain);
    const heir = id => Math.round(value(id) * DS.HL.prefer * 10) / 10;
    function check(c, id, level, now, next) {
      const g = DS.gear(id), snapshot = JSON.stringify([c,g]), r = DS.gearEqualValue(g,c);
      if (!r || r.level !== level || r.now !== now || r.next !== next || r.diff !== Math.round((next-now)*10)/10)
        bad.push({id, level, now, next, result:r});
      if (JSON.stringify([c,DS.gear(id)]) !== snapshot) bad.push('장비 변경 ' + id);
    }
    const now = heir('sword.A+6');
    check(ch, 'sword.A+9', 6, now, value('sword.A+6'));
    check(ch, 'sword.first', 6, now, value('sword.first+6'));
    check(ch, 'sword.A~keen9~fang4', 6, now, value('sword.A~keen9~fang4+6'));
    check(ch, 'staff.A+6', 6, now, value('staff.A+6'));
    check({...ch,w:'sword.B'}, 'sword.A+6', 0, value('sword.B'), heir('sword.A'));
    check({...plain,w:'sword.A+20'}, 'sword.A', 20, value('sword.A+20'), value('sword.A+20'));
    check(ch, 'light.A~hard4~dew5', 20, value('heavy.A+20'), value('light.A~hard4~dew5+20'));
    for (const id of [DS.bellGift.id,DS.bellGift.trueId]) check(ch, id, 8, value('heavy.A+8'), value(id+'+8'));
    const empty = {...ch,w:null}, blade = DS.gear('sword.first');
    if (DS.gearEqualValue(blade,empty) !== null || DS.valueChip(blade,empty,true).includes('gequal')) bad.push('빈칸과 비교');
    if (JSON.stringify(s) !== before) bad.push('저장 변경');
    s.gh = gh;
    return bad;
  });
  A(!errors.length, '같은 강화 단계에서 옵션, 병과, 유품, 복주머니 한도와 저장 상태 확인 ' + JSON.stringify(errors));

  await ev(() => DS.openMenu('bag'));
  await tap('[data-loot-open="sword.first"] .gvalue');
  const detail = await ev(() => {
    const s = DS.G.save, h = s.chars[s.hero];
    const row = document.querySelector('.lcmp [data-loot-wear="'+h.id+'"]').closest('.row');
    const real = row.querySelector('.gvalue'), equal = row.querySelector('.gvalue + .gequal');
    const d = Math.round((DS.gearValue(DS.gear('sword.first+6'),h)-DS.gearValue(DS.gear(h.w),h))*10)/10;
    return real.textContent.startsWith('가치 '+DS.gearValue(DS.gear('sword.first'),h)) && !!real.querySelector('.loss') &&
      equal && equal.innerText.includes('+6') && equal.innerText.includes(d+' 높음') && !!equal.querySelector('.gain');
  });
  A(detail, '가방에서 지금은 낮지만 둘 다 +6이면 높은 가치');
  await shot('bag');
  await L.closeAll(page);
  await ev(() => DS.openMenu('bag'));
  await tap('[data-wearpick="sword.first"]');
  A(await ev(() => {
    const s = DS.G.save, row = document.querySelector('[data-wear="'+s.hero+'"]').closest('.row');
    return row.querySelector('.gvalue .loss') && row.querySelector('.gvalue + .gequal .gain').innerText.includes('높음') &&
      s.chars[s.hero].w === 'sword.A+6' && s.gear['sword.first'] === 1;
  }), '가방에서 바로 장착할 사람을 고를 때도 같은 단계의 가치 표시');
  await shot('wear');
  await L.closeAll(page);
  await ev(() => DS.heroInfo());
  await tap('[data-gslot="w"]');
  A(await ev(() => {
    const rows = [...document.querySelectorAll('.gpk-r[data-on]')];
    const find = id => rows.find(r => r.dataset.on === id);
    return rows.length === 4 && rows.every(row => {
      const equal = row.querySelector('.gvalue + .gequal');
      if (!equal || !equal.innerText.includes('+6')) return false;
      const box = equal.getBoundingClientRect();
      return box.width > 0 && box.left >= -1 && box.right <= innerWidth+1 && equal.scrollWidth <= equal.clientWidth+1;
    }) && !document.querySelector('.gpk-cur .gequal') &&
      find('sword.first').querySelector('.gvalue .loss') && find('sword.first').querySelector('.gequal .gain') &&
      find('sword.A+9').querySelector('.gvalue .gain') && find('sword.A+9').querySelector('.gequal').innerText.includes('같음') &&
      find('staff.A+6').querySelector('.gequal').innerText.includes('낮음');
  }), '장비 교체 창에서 실제 변화와 같은 단계의 높음, 낮음, 같음을 따로 표시');
  await shot('slot');
  await tap('[data-on="sword.first"] .gequal');
  A(await ev(() => {
    const s = DS.G.save;
    return s.chars[s.hero].w === 'sword.first' && s.gear['sword.A+6'] === 1 && !s.gear['sword.first'];
  }), '비교 줄을 눌러도 실제 단계 그대로 장착');
};
