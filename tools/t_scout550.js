// 들판 정찰. 지도와 목록은 둘러보기만, 걸어가기는 명시적으로 눌러야 한다.
module.exports = async function (p, shot, L) {
  await L.newGame(p, {cls:'inf', name:'김가람'});
  await L.closeAll(p);
  await p.evaluate(() => {
    DS.enterZone('dawn');
    const G = DS.G;
    G.quiet = G.pause = true;
    G.sim.hunt = false;
  });
  await L.sleep(400);
  await L.closeAll(p);
  async function open() {
    await p.evaluate(() => { DS.miniTick(); document.querySelector('#mini').click(); });
    await p.waitForSelector('[data-scout-walk]', {timeout:3500});
    await L.sleep(440);
  }
  await open();
  const a = await p.evaluate(() => {
    const G = DS.G, s = G.sim, me = s.byId[G.sel], z = G.zone;
    const groups = s.groups.filter(g => g.alive > 0);
    const d = g => Math.abs(g.x-me.x) + Math.abs(g.y-me.y);
    groups.sort((a,b) => d(a)-d(b));
    const i = groups.findIndex((g,k) => k > 2 && g.lair), g = groups[i], c = document.querySelector('.fmapcv');
    const panel = document.querySelector('.scout55');
    return {
      x:me.x, y:me.y, i, spot:g, count:groups.length, list:panel.querySelectorAll('[data-scout]').length,
      members:s.units.filter(u => u.grp === g.id && !u.dead && !u.gone).map(u=>u.name),
      dx:c.clientLeft + (g.x+.5)*c.clientWidth/z.w, dy:c.clientTop + (g.y+.5)*c.clientHeight/z.h,
      exits:document.querySelectorAll('.fchips .chipbtn').length,
      fit:panel.scrollWidth <= panel.clientWidth+1,
      first:panel.querySelector('[aria-pressed=true]').dataset.scout
    };
  });
  L.assert(a.count===a.list && a.first==='0' && a.fit && a.exits===4, '살아 있는 무리와 입구, 출구');
  await p.click('[data-scout="1"]');
  L.assert(await p.evaluate(() => document.querySelector('[data-scout="1"]').getAttribute('aria-pressed')==='true' && !DS.G.goal), '목록만 선택');
  await p.evaluate(a => {
    const c=document.querySelector('.fmapcv'), r=c.getBoundingClientRect();
    c.dispatchEvent(new MouseEvent('click',{clientX:r.left+a.dx,clientY:r.top+a.dy}));
  }, a);
  L.assert(await p.evaluate(a => {
    const panel=document.querySelector('.scout55'), t=panel.querySelector('.sc-info').innerText;
    return +panel.querySelector('[aria-pressed=true]').dataset.scout===a.i &&
      a.members.every(n => t.includes(n)) && t.includes(a.members.length+'마리') && !DS.G.goal;
  },a), '점으로 소굴을 고르고 실제 편성 확인');
  await shot('scout');
  L.assert(await p.evaluate(a => {
    const G=DS.G, g=G.sim.groups.find(g=>g.id===a.spot.id), b=document.querySelector('[data-scout-walk]');
    const n=g.alive; g.alive=0; b.click(); g.alive=n;
    if (G.goal) return false;
    G.sim.combat=true; b.click(); G.sim.combat=false;
    return !G.goal && b.isConnected;
  },a), '사라진 무리나 전투 중에는 이동 차단');
  await p.click('[data-scout-walk]');
  await L.sleep(360);
  L.assert(await p.evaluate(a => {
    const G=DS.G, me=G.sim.byId[G.sel], o=me.order;
    return G.goal && G.goal.scout===a.spot.id && o && o.t==='move' && o.x===a.spot.x && o.y===a.spot.y &&
      me.x===a.x && me.y===a.y && G.pause && !G.sim.hunt;
  },a), '걸어가기 명령만 내리고 일시 정지와 사냥 설정 유지');
  await p.evaluate(() => { DS.G.sim.combat=true; });
  await open();
  L.assert(await p.isDisabled('[data-scout-walk]'), '싸우는 중에는 버튼도 비활성');
};
