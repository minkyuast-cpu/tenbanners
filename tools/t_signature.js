// 5.44.1 첫 모집. 병과와 인물이 바뀌어도 도감, 저장, 모집 결과에 같은 내용이 남는다.
'use strict';
module.exports=async(page,shot,L)=>{
  const A=L.assert, ev=(f,a)=>page.evaluate(f,a);
  const tap=async s=>{
    const e=page.locator(s).first();
    await e.scrollIntoViewIfNeeded({timeout:7000}); await L.sleep(170);
    if(await ev(()=>navigator.maxTouchPoints)) await e.tap({timeout:7500}); else await e.click({timeout:7500});
    await L.sleep(400);
  };
  await L.newGame(page,{cls:'inf'});await L.closeAll(page);
  A(await ev(()=>{
    const s=DS.G.save,h=s.chars[s.hero];
    return !s.tickets&&h.w&&h.a&&DS.scnTickets(DS.scn(2))===1&&!DS.ticketLabel(s);
  }),'no welcome tickets, armed leader and normal stage two reward');
  const data=await ev(()=>{
    const ws=Object.values(DS.WI), all=ws.map(DS.wiMoment), bad=[];
    for(const w of ws){
      const markup=DS.wiPortrait(w,'',w.t,w.n)+DS.wiDeltas(w);
      if(!DS.wiMoment(w)||!w.sk.name||/undefined|NaN|\[object/.test(markup)||markup.split('<i style=').length!==6) bad.push(w.id);
    }
    return {n:ws.length, unique:new Set(all).size, written:ws.filter(w=>DS.wiMoment(w)!==w.sk.fl).length, bad};
  });
  A(!data.bad.length&&data.unique===data.n&&data.n>=390&&data.written>=40,JSON.stringify(data));
  await ev(()=>{
    const s=DS.G.save; s.opt.cine='off'; DS.G.quiet=true;
    s.tickets=2; DS.wiForce='yisunsin'; DS.openShop('merc');
  });
  const fits=sel=>ev(sel=>[...document.querySelectorAll(sel)].every(e=>{
    const r=e.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&e.scrollWidth<=e.clientWidth+2&&
      (e.tagName!=='BUTTON'||(r.width>=44&&r.height>=44&&r.bottom<=innerHeight+1));
  }),sel);
  for(const id of ['yisunsin','heojun']){
    await ev(id=>{DS.wiForce=id;},id);
    await tap('[data-pull="1"]');
    A(await ev(id=>{
      const s=DS.G.save, o=document.querySelector('.ink-join'), w=DS.WI[id], c=DS.wiLive(s,id).ch;
      return o&&o.querySelector('.ink-face b').textContent===w.n&&o.querySelector('.ink-moment').textContent===DS.wiMoment(w)&&
        o.querySelectorAll('.ink-bars i').length===5&&o.innerText.includes(DS.SKILLS[DS.wiUlt(id,false)].name)&&o.innerText.includes('장비 없음')&&!c.w&&!c.a;
    },id)&&await fits('.ink-join,.ink-body,.ink-face,.ink-bars,.ink-join footer button'),id+' draws unarmed with the right portrait, story and ultimate');
    await shot(id);
    await tap('.ink-join [data-widex]');
    A(await ev(id=>document.querySelector('.widet .ink-moment').textContent===DS.wiMoment(DS.WI[id]),id)&&
      await fits('.widet,.widet .ink-face,.widet .ink-bars'),'dex keeps the same hero and layout');
    await shot('dex');
    await tap('.ov:not(.ghost):has(.widet) .sfoot [data-close]');
    await tap('.ink-join [data-close]');
  }
  A(await ev(()=>{
    DS.wiForce=null;const s=DS.G.save, saved=DS.Save.read(DS.Save.raw());
    return [s,saved].every(v=>!v.tickets&&!Object.keys(v.gear).length&&['heojun','yisunsin'].every(id=>{
      const c=DS.wiLive(v,id).ch;return !c.w&&!c.a;
    }));
  }),'two new classes, no bag debris or replacement gear after restore');
};
