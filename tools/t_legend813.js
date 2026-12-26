// 전설만 직접 일괄 선택. 같은 장비의 수량, 보호 대상, 확인 중 변경과 다시 읽기까지 검사한다.
'use strict';
module.exports = async (p,shot,L) => {
  const A=L.assert, ev=(f,a)=>p.evaluate(f,a);
  const tap=async q=>{
    const b=p.locator(q).first();
    await b.evaluate(e=>e.scrollIntoView({block:'center'}));
    await b.tap({timeout:8500}); await L.sleep(340);
  };
  await L.newGame(p,{cls:'inf',name:'시험'}); await L.closeAll(p);
  const ids=await ev(()=>{
    const s=DS.G.save;
    DS.ui.closeAll(); DS.G.quiet=true;
    s.gold=2000; s.lock={}; s.gh={}; s.gear={'lance.A':1};
    const ids=DS.legDex(s).filter(x=>x.kind==='zone').slice(0,16).map(x=>x.id);
    ids[1]+='+3';
    ids.forEach(id=>DS.lootPut(s,id)); DS.lootPut(s,ids[0]);
    s.lock[ids[14]]=1;
    s.gh[ids[15]]={hl:{n:'새벽',p:1,lw:'',y:1,at:'',hc:99,hn:'',k:'c',N:1,g:1}};
    DS.ui.persist(); DS.openMenu('bag'); return ids;
  });
  await L.sleep(510);
  const bulk='[data-loot-bulk]', grade='[data-loot-pg="5"]', sell='[data-loot-sellsel]', yes='[data-loot-yes]';
  const checked=()=>ev(()=>[...document.querySelectorAll('[data-loot-ck][aria-checked=true]')].map(b=>b.dataset.lootCk));
  const fit=()=>ev(()=>[...document.querySelectorAll('.menu .sb,.bpk button,.bpn,[data-loot-sellsel],.modal .ldet')].every(b=>b.scrollWidth<=b.clientWidth+1));
  A(ids.length===16&&await ev(()=>!DS.lootSpare(DS.G.save,5).length&&!document.querySelector('[data-loot-tidy="5"]')),'자동 정리에서 전설 제외');
  await tap(bulk); await tap(grade);
  const on=await checked();
  A(on.length===14&&ids.slice(0,14).every(id=>on.includes(id))&&/15점/.test(await p.locator(sell).innerText())&&await fit(),'강화·중복 포함 15점, 잠금과 유품 제외');
  A(/잠금·유품 2점 제외/.test(await p.locator('.bpn').innerText()),'빠진 수량 안내');
  await shot('picked');
  await tap('[data-loot-ck="'+ids[1]+'"]'); await tap('[data-loot-pg="1"]'); await tap(grade);
  A((await checked()).length===13&&!(await checked()).includes(ids[1]),'다른 등급을 보고 와도 손으로 뺀 장비 유지');
  await tap(grade);
  A((await checked()).join()==='lance.A','다시 누르면 전설 선택만 해제');
  await tap('[data-loot-pick=none]'); await tap(bulk); await tap('[data-bag-filter=leg]'); await tap(bulk);
  A(!(await checked()).length&&await fit(),'전설을 모아 본 뒤 판매를 열어도 아직 선택하지 않음');
  await shot('filtered'); await tap('[data-loot-pick=rest]');
  A((await checked()).length===14,'전설 모두 선택');
  await tap(sell); await L.sleep(900); await shot('confirm');
  const warning=await p.locator('.modal .mwarn').first().innerText();
  A(/전설 15점/.test(warning)&&/강화한 장비 1점/.test(warning)&&await p.locator('.modal .mlist li').count()===14&&await fit(),'확인 창에 14종 모두 표시, 강화 수량 별도');
  await tap('.ov.modal [data-close]');
  A(await ev(id=>DS.G.save.gold===2000&&DS.G.save.gear[id]===2,ids[0]),'취소하면 그대로');
  await tap(sell);
  await ev(id=>DS.lootPut(DS.G.save,id),ids[0]); await tap(yes);
  A(await ev(id=>DS.G.save.gold===2000&&DS.G.save.gear[id]===3,ids[0])&&!(await p.locator(yes).count()),'확인 중 수량이 바뀌면 판매 중단');
  if(process.env.TURN){
    const size=p.viewportSize();
    await p.setViewportSize({width:size.height,height:size.width});
    await p.evaluate(a=>DS.upright.fake(a),+process.env.TURN);await L.sleep(700);await shot('turned');
  }
  const gold=await ev(ids=>ids.slice(0,14).reduce((n,id)=>n+DS.G.save.gear[id]*DS.gear(id).sell,0),ids);
  await tap(sell);
  A((await p.locator(yes).innerText()).replace(/\D/g,'')===String(gold)&&/전설 16점/.test(await p.locator('.modal .mwarn').first().innerText()),'바뀐 16점 금액 재확인');
  await tap(yes); await shot('kept');
  A(await ev(({ids,gold})=>{
    const s=DS.Save.load();
    return ids.slice(0,14).every(id=>!s.gear[id])&&s.gear[ids[14]]===1&&s.lock[ids[14]]&&
      s.gear[ids[15]]===1&&DS.hlOf(s,ids[15])&&s.gear['lance.A']===1&&s.gold===2000+gold;
  },{ids,gold}),'다시 읽어도 선택한 것만 판매하고 잠금·유품·다른 등급 유지');
};
