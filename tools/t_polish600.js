// 화면에 실제로 올라온 그림과 단추를 잰다. 안쪽으로 긴 목록은 세로로 밀 수 있으므로 가로만 잰다.
'use strict';
module.exports = async function (page, shot, L, env) {
  var A = L.assert;
  async function visible(sel) {
    await page.waitForSelector(sel, { state: 'visible', timeout: 10000 });
    await page.evaluate(function () { return document.fonts.ready.then(function () {}); });
    await page.evaluate(function () { return Promise.all(Array.from(document.querySelectorAll(".ov:not(.ghost) .sheet")).map(function (el) { return Promise.all(el.getAnimations().map(function (a) { return a.finished.catch(function () {}); })); })); });
    var bad = await page.evaluate(function (q) {
      var el = document.querySelector(q), r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.right <= innerWidth + 1 && r.left >= -1 &&
        r.top < innerHeight && r.bottom > 0 && document.documentElement.scrollWidth <= innerWidth + 1 &&
        el.scrollWidth <= el.clientWidth + 1 && !/undefined|NaN|\[object Object\]/.test(el.innerText) ? '' :
        JSON.stringify([r.left, r.top, r.width, r.height, el.scrollWidth, el.clientWidth]);
    }, sel);
    A(!bad, sel + ' 화면 안에 표시 ' + bad);
  }
  function sky() {
    return page.evaluate(function () {
      var a = getComputedStyle(document.querySelector('#s-title .tsc-bg'), '::before');
      var b = getComputedStyle(document.querySelector('#s-title .title-art'), '::before');
      return [a.animationName, b.animationName, /data:image\/svg/.test(a.backgroundImage)].join('/');
    });
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await visible('#btnNew');
  A(await sky() === 'dawn-veil/dawn-comet/true', '첫 화면 별빛과 혜성');
  await shot('title');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  A(await sky() === 'none/none/true', '기기 설정을 따라 그림은 남기고 움직임을 멈춘다');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await L.newGame(page, { cls: 'inf', name: '김한울' });
  await L.closeAll(page);
  await page.evaluate(function () { DS.enterZone('haemil'); });
  await page.waitForFunction(function () {
    var v = DS.G.view;
    return v && v._festival && v._festival.width > 0 && document.querySelector('.twt[data-twd]');
  }, null, { timeout: 10000 });
  await visible('#cv');
  await shot('town_world');
  await page.evaluate(function () { DS.openTownWork(); });
  await visible('.ov.twork .sheet .sb');
  A(await page.evaluate(function () {
    var picks = document.querySelectorAll('.ov.twork .twrow[data-tw],.twt[data-twd]');
    return picks.length >= 6 && Array.prototype.every.call(picks, function (el) {
      var pic = el.querySelector('.twic,.sock'), r = el.getBoundingClientRect();
      return pic && /data:image\/(png|webp)/.test(getComputedStyle(pic, '::before').backgroundImage) &&
        r.width > 0 && r.left >= -1 && r.right <= innerWidth + 1;
    });
  }), '가게와 마을 일의 간판');
  await shot('town_menu');
  await L.closeAll(page);
  await page.evaluate(function () { DS.openMenu('map'); });
  await visible('.ov.menu .sheet .sb');
  await page.waitForSelector('.ov.menu .mz svg.mz-sky');
  A(await page.evaluate(function () {
    var skies = document.querySelectorAll('.ov.menu .mz svg.mz-sky');
    return skies.length === 13 && Array.prototype.every.call(skies, function (el) {
      var r = el.getBoundingClientRect(), p = el.closest('.mz').getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.left >= p.left - 1 && r.right <= p.right + 1 &&
        r.left >= -1 && r.right <= innerWidth + 1 && el.querySelector('path');
    });
  }), '지도 열세 곳의 그림이 칸 안에 들어간다');
  await shot('map');
  await L.closeAll(page);
  await page.evaluate(function () {
    DS.G.save.gear['bow.gale'] = 1;
    DS.openMenu('bag');
  });
  await visible('.ov.menu .sheet .sb');
  A(await page.evaluate(function () {
    var row = document.querySelector('#app .lootbag .lrow:has(>.gi.g5)');
    return row && /linear-gradient/.test(getComputedStyle(row).backgroundImage);
  }), '전설 장비의 가방 줄에 금빛 배경');
  await page.click('[data-loot-open="bow.gale"]');
  await visible('.result.ldet');
  A(await page.evaluate(function () {
    var pic = document.querySelector('.result.ldet h2');
    return pic && /data:image\/svg/.test(getComputedStyle(pic, '::before').backgroundImage);
  }), '가방 장비에 문장');
  await shot('inventory');
  await L.closeAll(page);
  await page.evaluate(function () {
    DS.G.save.opt.calm = true; DS.applyCalm();
    DS.lootCall([{ kind: 'gear', grade: 5, id: 'bow.gale' }]);
  });
  await visible('.lootcall.lg .lccard');
  A(await page.evaluate(function () {
    var pic = document.querySelector('.lootcall.lg .lcic');
    return DS.ui.calm() && /data:image\/svg/.test(getComputedStyle(pic).backgroundImage) &&
      getComputedStyle(pic, '::before').animationName === 'none';
  }), '움직임 줄이기에서 전설 장비 문장은 보이고 별은 멈춘다');
  await shot('reward');
  await page.evaluate(function () { DS.lootCallClear(); DS.G.save.opt.calm = false; DS.applyCalm(); });
  await page.waitForSelector('.lootcall', { state: 'detached' });

  // 그림이 만들어진 바로 그 순간에 멈춰, 느린 기기에서도 첫 공격 전에 두 설정을 같은 조건으로 비교한다.
  var marks = await page.evaluate(function () {
    var proto = DS.View.prototype, original = proto.drawGround, v;
    proto.drawGround = function () {
      var out = original.apply(this, arguments);
      if (this.sim && this.sim.expRound) v = this;
      return out;
    };
    try {
      DS.expOpen();
      document.querySelector('[data-xe="easy"]').click();
      document.querySelector('[data-ev="pause"]').click();
    } finally { proto.drawGround = original; }
    if (!v || !v.passArt || v.passNo !== 1 || !v.passArt.width || v.trans) return null;
    var a = v.sim.live('ally')[0], b = v.sim.live('enemy')[0];
    var hit = { t: 'hit', id: a.id, by: b.id, v: 1, type: 'phys' };
    v.calmN = true; v.handle1(hit, v.sim);
    var quiet = (v.cutMarks || []).length;
    v.calmN = false; v.handle1(hit, v.sim);
    return [quiet, (v.cutMarks || []).length];
  });
  A(marks && marks.join('/') === '0/1', '고개별 전투 배경과 움직임 설정에 따른 불꽃 ' + JSON.stringify(marks));
  await visible('.ev-map canvas');
  await shot('combat');
  A(!env.errs.length, '스크립트 오류 없음');
};
