// 스무 해 뒤, 입구의 두 벌과 나무패 앞뒷면. 전투 규칙과 저장 검사는 h_homeward.js도 참조.
'use strict';
module.exports = async function (p,shot,L) {
  const A=L.assert, ev=(fn,v)=>p.evaluate(fn,v), wait=L.sleep;
  const tap=async sel=>{await p.locator(sel).first().tap({timeout:12000}); await wait(360);};
  const see=async name=>{await wait(360);await shot(name);};
  await L.newGame(p,{cls:'inf',plain:true,name:'한가람'}); await L.closeAll(p);
  await L.edit(p,function () {
    for(let i=1;i<=30;i++)s.cleared[i]=1;
    const h=s.chars[s.hero],hp=DS.linOf(s,h);
    h.ps.L=76; h.w='sword.A~hex'; h.a='heavy.B';
    s.gear={'sword.B+5':1,'heavy.B+4':1}; s.opt.cine='off';
    const m=DS.addMerc(s,'m_sword',3,s.hero);m.kn=1;m.L=22;m.n='새봄';m.by=s.cal.t-20*600;m.ls=84;
    m.pid=DS.linMkP(s,{k:'m',sn:s.lin.sur,n:m.n,sx:'f',gen:hp.gen+1,pa:[hp.id],type:m.type,g:m.g,m:m.id,gv:1,hb:1}).id;
    DS.mercTidy(s);DS.pSync(s);h.ls=DS.ageOf(s,h)+1;
    DS.egStart(s);s.eg.pass.years=20;DS.egRunAuto(s,{keep:'none',hand:false,call:'none'});
    s.news=[];s.cineQ=[];DS.r2Pick(s,false);
  });
  await L.closeAll(p);
  const open=()=>ev(()=>{DS.G.quiet=true;DS.openGate(DS.nextScn(DS.G.save));});
  await open();await see('gate');
  const fits=()=>ev(()=>[...document.querySelectorAll('.home-kit,.hw-pair button,.hw-gear,.hw-same,.gate.sb')].every(b=>b.scrollWidth<=b.clientWidth+1));
  A(await fits() && await p.locator('[data-homekit]').count()===2,'스무 해 뒤, 빈 두 칸을 채우는 두 가지 차림');
  await tap('.gate-window [data-close]');
  A(await ev(()=>{const s=DS.G.save,h=s.chars[s.hero];return !h.w && !h.a && s.gear['sword.A~hex'];}),'그냥 닫아도 입지 않는다');
  await open();await wait(480);
  const state=()=>ev(()=>{
    const s=DS.G.save,h=s.chars[s.hero],u=DS.partySpecs(s)[0];
    const on=document.querySelector('.hw-pair [aria-pressed=true]'),text=on?.innerText||'';
    return [u.atk,u.def,u.skills.includes('slow'),h.w,h.a,s.gear['sword.A~hex']||0,
      text.includes('공격 '+u.atk+' · 방어 '+u.def),s.lock['sword.A~hex'],!!u.fx.firstHit];
  });
  await tap('[data-homekit="0"]');await see('knot');
  const left=await state();
  A(await fits() && left[2] && !left[5] && left[6] && left[7] && !left[8],'유품 착용과 실제 둔화 '+JSON.stringify(left));
  await tap('[data-homekit="1"]');await see('bag');
  const right=await state();
  A(await fits() && !right[2] && right[4]===left[4] && right[5]===1 && right[6] && right[7] && right[8] && right[0]>left[0],'첫 칼과 가방에 남긴 유품 '+JSON.stringify(right));
  await tap('[data-tactics]');await wait(360);
  A(await ev(()=>{const r=document.querySelector('.tacrow').getBoundingClientRect();return r.top>=0 && r.top<innerHeight;}),'작전으로 바로 이동');
  await tap('[data-homekit="0"]');
  A(JSON.stringify(await state())===JSON.stringify(left),'다시 입어도 같은 능력');
  await L.closeAll(p);
  const stock=()=>ev(()=>{const s=DS.G.save;return JSON.stringify([s.gear,s.gold,s.eg.c,s.lock,s.tickets,s.chs]);});
  for (const choice of ['knot','bag']) {
    await ev(k=>{
      const s=DS.G.save,h=s.chars[s.hero];DS.G.quiet=true;
      if(k==='bag') DS.equip(s,h,'sword.B+5');
      s.eg.c={1:1}; DS.homeWin(s,{eg:{g:s.eg.gen,n:1,fresh:true}});
      for(let i=2;i<=30;i++)s.eg.c[i]=1;
      s.news=[];s.cineQ=[];DS.storybook();
    },choice);
    const before=await stock();
    await tap('[data-meal="1"]');await see(choice+'-table');
    A(await ev(k=>document.querySelector('.hw-tag span')?.textContent===(k==='bag'?'싸 갈 것':'두 분 자리'),choice),'첫 식사 '+choice);
    await tap('.hw-story .dr-read'); A(await ev(()=>document.querySelector('.hw-story .dr-read').getAttribute('aria-pressed')==='true'),'자동 읽기');
    await tap('.hw-story .skip');await tap('[data-meal="30"]');
    for(let i=0;i<3;i++)await tap('.hw-story .line');
    await see(choice+'-turn');
    const valid=await ev(k=>{
      const line=document.querySelector('.hw-story .line'),card=document.querySelector('.hw-tag.turned'),r=line.getBoundingClientRect(),a=card?.getBoundingClientRect();
      const next=document.querySelector('.hw-story .next').getBoundingClientRect();
      return a && card.innerText.includes(k==='bag'?'꼭 앉혀서':'네가 같이') && a.left>=0 && a.right<=innerWidth &&
        (a.bottom<=r.top||a.right<=r.left) && r.bottom<=next.top && r.right<=innerWidth && r.top>0;
    },choice);
    A(valid,'나무패, 대사와 넘김이 겹치지 않는다 '+choice);
    await tap('.hw-story .back');A(!await p.locator('.hw-tag.turned').count(),'돌아가면 앞면');
    await tap('.hw-story .skip');await L.closeAll(p);
    A(await stock()===before,'다시보기는 장비와 보상을 바꾸지 않는다');
  }
};
