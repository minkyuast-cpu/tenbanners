// 오른쪽 위와 아래에서 같은 창만 닫는다. 좁은 화면, 긴 금액과 창 안의 창도 확인한다.
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, x) => page.evaluate(f, x), A = L.assert, wait = () => L.sleep(400);
  const layer = page.locator('#app .ov:not(.ghost)'), top = layer.last();
  const tap = async b => { await b.tap({timeout:8000}); await wait(); };
  const hit = sel => tap(top.locator(sel).first());
  const check = async name => {
    const metrics = await top.evaluate(o => {
      const b = o.querySelector('.nav-exit'), head = b.parentElement, t = head.querySelector('h3');
      const r = b.getBoundingClientRect(), h = head.getBoundingClientRect();
      return [b.offsetWidth, b.offsetHeight, h.right-r.right, r.top-h.top,
        head.scrollWidth-head.clientWidth, t ? t.scrollWidth-t.clientWidth : 0,
        document.elementFromPoint(r.x+r.width/2, r.y+r.height/2)===b, b.getAttribute('aria-label')];
    });
    const [w,h,end,y,extra,clip,active,label] = metrics;
    A(w>=44 && h>=44 && end>=-1 && end<=24 && y>=-1 && extra<=1 && clip<=1 && active && label,
      name+' '+JSON.stringify(metrics));
  };
  const close = async (sel='.nav-exit') => {
    const n = await layer.count();
    await hit(sel);
    A(await layer.count()===n-1, '한 창만 닫기 '+n);
  };
  await L.newGame(page,{cls:'arc',hero:'jumong'}); await L.closeAll(page);
  await ev(()=>{
    const s=DS.G.save; DS.G.quiet=true; s.opt.cine='off';
    s.gear['bow.A+2']=1; s.gold=22345678999; s.tickets=120;
  });
  await wait();
  await tap(page.locator('#bMenu')); await check('부대'); await shot('party');
  await hit('.hgh[data-ch]'); await check('가문'); await close();
  await hit('.findgo'); await check('메뉴 찾기'); await close();
  await hit('[data-tab=bag]'); await hit('[data-loot-open="bow.A+2"] .tx');
  await check('장비'); await hit('[data-loot-lock]'); await check('잠금 뒤 다시 그린 장비'); await close();
  A(await top.locator('[data-tab=bag][aria-current]').count()===1,'가방 탭 유지');
  await close('.sfoot [data-close]');
  for (const shop of ['merc','item','forge','church']) {
    await ev(k=>{DS.openShop(k);},shop); await wait(); await check(shop);
    if(shop==='merc') await shot('tickets');
    await close();
  }
  await ev(()=>{DS.openGate(DS.scn(2),null);}); await wait(); await check('작전 카드'); await close();
  await ev(()=>{DS.openTownWork();}); await wait(); await hit('[data-tw=exp]');
  await check('다섯 고개'); await close(); await check('마을 일'); await hit('[data-tw=exp]'); await close('.xe-back'); await close();
  await ev(()=>{DS.wiDexOpen();}); await wait(); await hit('[data-wiid=jumong]');
  await hit('.widet [data-show-wi]'); await check('기술 구경'); await hit('[data-sr=find]');
  await check('위인 찾기'); await top.locator('.sg-query input').fill('주몽');
  await hit('[data-person=jumong]'); await check('나란히 보기'); await shot('compare'); await close();
  A(await top.locator('.sg-query input').inputValue()==='주몽','비교를 닫으면 검색어 유지');
  await close(); await close(); await check('위인 도감');
  A(await top.locator('[data-wiback]').evaluate(b=>b.parentElement.getBoundingClientRect().right-b.getBoundingClientRect().right<4),'오른쪽 목록');
  await hit('.widet [data-show-wi]'); await close('.sr-end');
  await hit('[data-wiback]'); await shot('book'); await close();
  await ev(()=>{
    const s=DS.G.save; s.gotMail=[]; s.pmail=[{id:DS.GIFT_MAIL[0].id}]; DS.showGiftMail();
  });
  await wait(); await check('선물 우편');
  const later=top.locator('.sfoot [data-close]');
  await later.evaluate(b=>{b.disabled=true;}); await hit('.nav-exit');
  A(await layer.count()===1,'수령 중 닫기 잠금');
  await later.evaluate(b=>{b.disabled=false;}); await close();
  A(await ev(()=>DS.giftInbox(DS.G.save).length===1),'나중에 받기 유지');
  if (process.env.TURN) {
    const {width,height}=page.viewportSize();
    await tap(page.locator('#bMenu')); await hit('.hgh[data-ch]');
    await page.setViewportSize({width:height,height:width});
    await ev(a=>DS.upright.fake(a), Number(process.env.TURN)); await L.sleep(800);
    await shot('side'); await close();
    await page.setViewportSize({width,height}); await ev(()=>DS.upright.fake(null)); await L.sleep(800);
    await check('회전 후 부대'); await close();
  }
};
