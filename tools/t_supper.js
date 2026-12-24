// 5.31.1 돌아오면 한 상. 부대와 작전을 바꾼 쪽지, 실전 기록의 두 갈래, 다음 대의 식당
'use strict';
module.exports = async function (page, shot, L) {
  const A=L.assert, ev=f=>page.evaluate(f);
  async function tap(sel) {
    const e=page.locator(sel).first(), opt={timeout:12000};
    if(await ev(()=>navigator.maxTouchPoints>0)) await e.tap(opt); else await e.click(opt);
    await L.sleep(420);
  }
  await L.newGame(page,{name:'한가람',cls:'arc'}); await L.closeAll(page);
  const news=await ev(()=>{
    const s=DS.G.save;
    const rs=['seongdol','dalma','bitna','dalma'].map(id=>DS.recruitHero(s,null,{wi:id}));
    const n=s.sortieNews.map(x=>x.in);
    DS.wiSync(s); DS.rebuildParty(); DS.wiTenShow(rs);
    return [n,s.sortie.map(x=>x.n),s.party.length];
  });
  await L.sleep(650);
  A(news[0].join()==='성돌,달마루' && news[1].join()===news[0].join() && news[2]===3,'출전 소식에 실제 가주 두 명');
  A(await ev(()=>[...document.querySelectorAll('.tenov .ten-on')].map(x=>x.dataset.widex).join()==='seongdol,dalma' &&
     !!document.querySelector('.tenov .k-up:not(.ten-on)')),'각성으로 겹쳐도 출전 표시는 한 번');
  await shot('team'); await tap('.tenov [data-close]');
  await ev(()=>{
    const s=DS.G.save,sc=DS.scn(1);
    let n=0;
    while(n<1000 && !DS.tacOffer(s,sc,n).includes('swift')) n++;
    s.tac={n:{1:n},bw:0}; DS.openGate(sc);
  });
  await L.sleep(650); await tap('[data-tactics]');
  const note=()=>page.locator('.tacg .supper').innerText();
  const fits=()=>ev(()=>{
    const box=document.querySelector('.sb.gate').getBoundingClientRect(), msg=document.querySelector('#toast.on');
    return !(msg && /출전|쉼/.test(msg.textContent)) && document.documentElement.scrollWidth<=innerWidth+1 &&
      [...document.querySelectorAll('.tacg .supper,.tacc')].every(x=>{
        const r=x.getBoundingClientRect();
        return x.scrollWidth<=x.clientWidth+1 && r.right<=innerWidth+1 && r.top>=box.top-1 && r.bottom<=box.bottom+1;
      });
  });
  A(/달마루 · 당근전/.test(await note()) && await fits(),'기병은 말과 나눌 당근전');
  await tap('[data-tac=swift]'); await shot('swift');
  A(/잔치국수/.test(await note()) && await fits() && await page.locator('.tacc.on').count()===1,'같은 입구에서 카드 한 장으로 잔치국수');
  await tap('[data-tac=swift]');
  A(/당근전/.test(await note()),'작전을 거두면 원래 쪽지');
  await tap('.sof.in[data-sotg="3"]'); await tap('.sof.rest[data-sotg="4"]'); await tap('[data-tactics]');
  A(/빛나 · 잣죽/.test(await note()) && await fits(),'동료만 바꾸면 잣죽');
  await shot('healer'); await L.closeAll(page);
  const tests=await ev(()=>{
    const d=DS,s=d.G.save,sc=d.scn(1),bad=[];
    function win(key,hit,alter,n=1) {
      const p=d.mealOrder(s,d.scn(n),key),id=p.id,u={side:'ally',role:'cmd',ultN:hit?1:0};
      const g={save:s,stats:{supper:p},sim:{byId:{[id]:u},units:[u],mode:'scn',result:'win',t:hit?29.9:30}};
      if(hit) {
        for(const k of ['taken','kills','healed'])g.stats[k]={[id]:1,['c'+s.hero]:1};
        g.sim.units.push({id:'m1',side:'ally',role:'merc'}); g.stats.dmg={m1:1};
      }
      if(alter)alter(g);
      const out={}; d.mealWin(g,out); return out.supper;
    }
    const before=JSON.stringify(s);
    for(const f of [g=>g.sim.result='lose',g=>g.sim.mode='zone',g=>g.lost=[1],
      g=>g.lineageQ=[{t:'death'}],g=>g.sim.units[0].dead=true,g=>g.sim.byId={}]) {
      if(win('swift',true,f) || s.firstMeal)bad.push('loss');
    }
    if(before!==JSON.stringify(s) || d.mealOrder(s,{pit:true,id:1},'swift'))bad.push('changed');
    const a=win('swift',true),b=win('swift',false),m=JSON.stringify(s.firstMeal);
    if(!a.first || b.first || !a.reply.includes('숨부터') || !b.reply.includes('너희 보이길래'))bad.push('time');
    const keys=Object.keys(d.TAC), dishes=new Set();
    for(const k of keys) {
      const x=win(k,true),y=win(k,false);
      if(x.dish!==y.dish || !x.reply || !y.reply || x.reply===y.reply)bad.push(k);
      dishes.add(x.dish);
    }
    if(dishes.size!==12 || s.firstMeal.wi!=='bitna' || JSON.stringify(s.firstMeal)!==m)bad.push('first');
    function share(harm) {
      return win('',false,g=>{
        const id=g.stats.supper.mate;
        g.sim.byId[id]={side:'ally',role:'cmd'}; g.stats.taken={[id]:harm};
      },2);
    }
    const more=share(10),safe=share(0);
    if(more.from!=='성돌' || !more.reply.includes('다친 데') || !safe.reply.includes('둘이') ||
       win('',false,null,2) || JSON.stringify(s.firstMeal)!==m)bad.push('mate');
    const opts=s.opt.bark; s.opt.bark=false;
    if(d.mealGate(s,sc,'swift') || win('swift',true))bad.push('bark');
    s.opt.bark=opts;
    for(const k of ['__proto__','constructor','<a>']){
      const z={firstMeal:{g:1,k,c:'inf'}};d.mealFix(z);if(z.firstMeal)bad.push(k);
    }
    const clean={firstMeal:{g:1,k:'arc',c:'arc',wi:'<a>',name:'<b>'}};d.mealFix(clean);
    if(clean.firstMeal.wi || clean.firstMeal.name)bad.push('escape');
    const saved=d.Save.read(JSON.stringify(s));
    if(JSON.stringify(saved.firstMeal)!==m || d.mealMemory(saved))bad.push('read');
    for(const pick of ['a','b']) {
      s.chs={k:d.cycKey(s),3:pick,13:pick,24:pick};
      const story=[6,18,32].map(n=>win('',false,null,n).reply).join();
      if(!(pick==='a' ? /부엌 불.*마루.*발판/ : /휘파람.*흥얼.*당번표/).test(story))bad.push('choice'+pick);
    }
    for(let i=1;i<=32;i++)s.cleared[i]=1;
    Object.assign(s.eg,{on:1,gen:2,c:{}});s.news=[];s.cineQ=[];
    if(d.springChapter(s,1) || !d.mealOrder(s,sc,'').ask.includes('첫 주문'))bad.push('early');
    const old=JSON.parse(JSON.stringify(s)); delete old.firstMeal;
    for(let i=1;i<=32;i++) {
      s.eg.c[i]=old.eg.c[i]=1;
      if([1,20,32].includes(i)) {
        const x=d.springChapter(s,i),y=d.springChapter(old,i);
        if(!JSON.stringify(x).includes('빛나의 잔치국수') || JSON.stringify(y).includes('잔치국수') || x.lines.length!==y.lines.length)bad.push('read'+i);
      }
    }
    d.openMenu('map');
    return bad;
  });
  A(!tests.length,'작전 12장 양쪽 답, 전사·패배·말풍선 끔, 저장 복원과 세 갈림, 다음 대의 첫 주문 '+tests.join());
  await L.sleep(1200); await tap('.menu [data-storybook]');
  await tap('.jr-book [data-meal="1"]');
  for(let i=0;i<3 && !await ev(()=>document.querySelector('.story').innerText.includes('잔치국수'));i++)await tap('.story .line');
  await L.sleep(500); await shot('memory');
  A(await ev(()=>document.querySelector('.story').innerText.includes('빛나의 잔치국수') &&
    document.documentElement.scrollWidth<=innerWidth+1),'다음 대 문 앞 식당에서 이름과 음식 다시 읽기');
  await L.closeAll(page);
};
