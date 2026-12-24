// 돌아올 길. 전체 자동 없이 첫 교전 한 번, 다음 길에서 기다리기, 전체 자동으로 전환.
'use strict';
module.exports=async function(page,shot,L) {
  const ev=f=>page.evaluate(f), until=f=>page.waitForFunction(f,null,{timeout:45000});
  await L.newGame(page,{name:'한가람',cls:'arc'}); await L.closeAll(page);
  await ev(()=>{
    const g=DS.G,s=g.save;
    g.quiet=true; s.opt.cine='off'; s.opt.hunt=false; s.opt.bark=true; s.opt.speed=2;
    s.chars[s.hero].ps.L=13; DS.pSync(s); DS.rebuildParty();
    DS.startScenario(DS.scn(1)); DS.ui.closeAll(); g.pause=false;
  });
  const go='#lampGo:not([hidden])';
  await page.waitForSelector(go);
  const check=async n=>{
    const box=await ev(()=>{
      const q=s=>document.querySelector(s), el=q('#lampGo'), b=el.getBoundingClientRect();
      const ok=[.1,.5,.9].every(x=>el.contains(document.elementFromPoint(b.left+x*b.width,b.top+b.height/2)));
      // 5.56.1: 2단 고유기 줄(#acts .second-strip)은 아래 띠의 폭을 다 쓰는 한 줄이라 상자가 아니라 보이는 글(표시 · 시계 · ⓘ)이 안내에 가리지 않는지 본다.
      //   비키기와 같은 약속이다 (t_sidestep2): 안내가 뜬 동안 이름과 조건 글은 접고 양쪽에 표시와 시계를 남긴다.
      const parts=a=>a.classList.contains('second-strip')?Array.from(a.children):[a];
      const clear=['#info .tick','#acts button','#info button:not(#lampGo)'].every(k=>Array.from(document.querySelectorAll(k)).every(a=>parts(a).every(e=>{
        const r=e.getBoundingClientRect();
        return !r.width||!r.height||Math.min(b.right,r.right)-Math.max(b.left,r.left)<=.1||Math.min(b.bottom,r.bottom)-Math.max(b.top,r.top)<=.1;
      })));
      const bar=q('#acts .second-strip'), W=k=>bar.querySelector(k).getBoundingClientRect().width;
      const strip=!bar||!bar.offsetWidth||(W('span')>0&&W('strong')>0&&!W('b')&&!W('small')&&bar.scrollWidth<=bar.clientWidth+1);
      return {ok,clear,strip,h:b.height,w:b.width,fits:el.scrollWidth<=el.clientWidth+1,txt:el.innerText,lit:q('#foes').getAttribute('aria-label'),count:document.querySelectorAll('#foes .lamps i').length};
    });
    L.assert(box.ok&&box.clear&&box.strip&&box.h>=43&&box.w>=76&&box.fits,'엄지 자리와 안내 '+JSON.stringify(box));
    L.assert(box.count===3&&box.lit.includes(n+'/3')&&box.txt.includes((n+1)+'번 초소로')&&box.txt.includes('적 2'),'지나온 불과 맞을 적 '+box.lit);
  };
  await check(0); await shot('scout');
  const before=await ev(()=>DS.G.sim.byId[DS.G.sel].auto);
  await page.tap(go);
  await until(()=>DS.G.sim.lamps.lit===1&&!DS.G.sim.combat&&document.querySelector('#lampGo:not([hidden])'));
  await check(1); await shot('lantern');
  const start=await ev(()=>{const m=DS.G.sim,u=m.byId[m.leader];return [m.t,u.x,u.y];});
  await page.waitForFunction(t=>DS.G.sim.t>t+3,start[0]);
  const rest=await ev(()=>{const m=DS.G.sim,u=m.byId[m.leader];return [u.x,u.y,u.auto,!!m.hunt,!!u.order,!!DS.G.save.opt.hunt];});
  L.assert(JSON.stringify(rest)===JSON.stringify([...start.slice(1),before,false,false,false]),'다음 무리를 찾아 떠나지 않고 수동·자동 설정 유지');
  await page.tap('#bHunt');
  await until(()=>DS.G.sim.hunt&&DS.G.sim.lamps.lit>=2);
  L.assert(await ev(()=>!document.querySelector('#lampGo:not([hidden])')&&DS.G.save.opt.hunt),'전체 자동이면 길 안내는 물러나고 지난 초소는 계속 센다');
  await shot('auto');
};
