// 멈춘 상태로 기기를 돌려도 시간이 흐르지 않고 새 해상도로 다시 보인다.
module.exports = async function (p,shot,L) {
  var A = L.assert;
  function key(k) { return p.tap('[data-sr="'+k+'"]',{timeout:5000}); }
  async function rotate(width,height) {
    await p.setViewportSize({width:width,height:height});
    await p.waitForFunction(function () {
      var c = document.querySelector('.sr-cv'), ratio = Math.min(3,devicePixelRatio);
      return c.width===Math.round(c.clientWidth*ratio) && c.height===Math.round(c.clientHeight*ratio);
    },null,{timeout:5000});
  }
  function fit(sel) {
    return p.evaluate(function (s) {
      return Array.from(document.querySelectorAll(s)).every(function (el) {
        var r = el.getBoundingClientRect();
        return r.top>=0 && r.bottom<=innerHeight && r.left>=0 && r.right<=innerWidth;
      });
    },sel);
  }
  await p.evaluate(() => { DS.skillHall(); });
  // 브라우저가 단추만 보이도록 스크롤한 상황. 자동 스크롤 없이 같은 클릭 처리기를 부른다.
  const shift = await p.evaluate(() => {
    const box=document.querySelector('.skill-room'),field=box.querySelector('.sr-field'),hold=box.querySelector('.sr-hold');
    const gap=()=>field.getBoundingClientRect().top-box.getBoundingClientRect().top;
    box.scrollTop+=Math.floor(gap())+4;
    const before=gap();
    hold.click();
    const after=gap();
    hold.click();box.scrollTop=0;
    return [before,after];
  });
  A(shift[0]<0&&shift[1]>=0&&shift[1]<1,'멈춤 단추 위 전장까지 복원 '+shift);
  await p.tap('.sr-hold');
  var bar = p.locator('.sr-track i'), frozen = await bar.getAttribute('style');
  await rotate(844,390);
  A(frozen===await bar.getAttribute('style'),'멈춘 기술의 시간 유지');
  await shot('wide');
  A(await fit('.sr-hold,.sr-field,.sr-keys button,.sr-vs button'),'가로 화면에서 시연과 조작이 모두 보인다');
  await key('play');
  await p.waitForSelector('.sr-hold[data-mode=wait]',{timeout:3000});
  await p.tap('[data-sr=group][data-i="1"]');
  await p.tap('[data-sr=who][data-i=muyeong]');
  await key('vs'); await key('freeze');
  var clock = p.locator('.sr-duel time'), at = await clock.textContent();
  await p.tap('.sr-cv',{position:{x:3,y:3}});
  A(await p.locator('.sr-mark.blocked').isVisible(),'벽은 이동 불가 표시');
  await p.tap('.sr-cv');
  A(await p.locator('.sr-mark:not(.blocked)').isVisible(),'열린 칸에 이동 예약');
  await key('ult'); await key('order');
  A(await p.locator('.sr-orders button[aria-pressed=true]').count()===1,'멈춘 결투에서 예약');
  await rotate(320,568);
  A(await fit('.sr-orders button,[data-sr=freeze]'),'세로 화면에서 기술 다섯 개가 보인다');
  await shot('orders');
  await rotate(568,320);
  await L.sleep(1100);
  A(at===await clock.textContent(),'기기 회전 중 결투 시간 유지');
  A(await fit('.sr-orders button,.sr-keys button,.sr-cv'),'작은 가로 화면에서 결투 조작이 보인다');
  await shot('compact');
  await key('auto');
  A(await p.locator('.sr-orders [aria-pressed=true],[data-sr=ult][aria-pressed=true]').count()===0,'자동으로 예약 해제');
  await key('fast');
  await p.waitForSelector('.sr-score',{timeout:4000});
  A(await p.locator('.sr-score strong').count()===2,'결과에 양쪽 이름이 보인다');
  await rotate(390,844);
  await shot('result');
  await key('vs'); await key('freeze'); await key('freeze');
  A(await p.locator('[data-sr=freeze]').getAttribute('aria-pressed')==='false','다시 겨루고 멈췄다가 계속');
  await key('back'); await key('close');
};
