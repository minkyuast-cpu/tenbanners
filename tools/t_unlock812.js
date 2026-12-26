// 격리한 새 저장을 8.1.1의 잠긴 가방으로 바꿔 실제 저장소로 읽는다.
'use strict';
module.exports = async (p, shot, L) => {
  const A=L.assert, ev=f=>p.evaluate(f), tap=async q=>{await p.locator(q).first().tap();await L.sleep(360);};
  await L.newGame(p,{cls:'arc',hero:'jumong'});await L.closeAll(p);
  const moved = await ev(()=>{
    DS.ui.closeAll();
    const s=DS.G.save, k=DS.Save.KEY;
    s.v=15;s.ver='8.1.1';s.opt.speed=1.5;s.gold=777;
    s.gear={'lance.A':2,'lance.A~hex':1,'bow.gale':1};
    s.lock={'lance.A':1,'lance.A~hex':1,'bow.gale':1};
    const raw=JSON.stringify(s);
    localStorage.setItem(k,raw);
    const x=DS.G.save=DS.Save.load();
    DS.lootPut(x,'sword.oath'); DS.ui.persist(); DS.openMenu('bag');
    return x.opt.speed===1 && x.gold===777 && x.v===DS.SAVE_V && !Object.keys(x.lock).length &&
        x.gear['lance.A']===2 && x.gear['lance.A~hex']===1 && x.gear['bow.gale']===1 && x.gear['sword.oath']===1 &&
        localStorage.getItem(k+'_bak')===raw;
  });
  A(moved,'이전 저장 보관, 1배속, 옛 잠금 해제, 새 전설도 기본 해제');
  await L.sleep(500);await tap('[data-bag-filter=leg]');await shot('open');
  const lock='[data-bag-lock="bow.gale"]';
  A(await p.locator(lock).innerText()==='잠그기','전설은 잠그기부터');
  await tap(lock);
  A(await ev(()=>{const s=DS.Save.load();return s.lock['bow.gale']&&!s.lock['sword.oath']&&s.hist.filter(h=>h.to===16).length===1;}),'직접 잠그면 다음에 읽어도 유지');
  await tap('[data-loot-bulk]');
  A(await p.locator('[data-loot-ck="bow.gale"]').isDisabled() &&
    await p.locator('[data-loot-ck="sword.oath"]').isEnabled() &&
    !await p.locator('[data-loot-sellsel]').count(),'자동 선택 없이 잠그지 않은 전설만 판매 가능');
  await tap('[data-loot-ck="sword.oath"]');await shot('chosen');
  A(/1점 판매/.test(await p.locator('[data-loot-sellsel]').innerText()),'첫 선택으로 판매 준비');
  if(process.env.TURN) {
    const size=p.viewportSize();
    await p.setViewportSize({width:size.height,height:size.width});
    await p.evaluate(a=>DS.upright.fake(a),+process.env.TURN);await L.sleep(700);await shot('turned');
    await tap('[data-loot-sellsel]');await tap('[data-loot-yes]');
    A(await ev(()=>{const s=DS.Save.load();return s.lock['bow.gale']&&s.gear['bow.gale']===1&&!s.gear['sword.oath']&&s.gold===777+DS.gear('sword.oath').sell;}),'돌린 뒤에도 선택한 한 점만 판매');
  }
};
