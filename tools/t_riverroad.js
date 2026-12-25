// 지도의 땅과 화의 이름. 같은 장소를 지도, 소개, 전투 줄, 입구에서 찾을 수 있는지 본다.
'use strict';
module.exports=async (p,shot,L)=>{
  const ev=(f,x)=>p.evaluate(f,x),sleep=L.sleep,A=L.assert;
  await L.newGame(p,{cls:'inf',hero:'kimyusin'});await L.closeAll(p);
  await ev(()=>{
    const s=DS.G.save,h=s.chars[s.hero];h.ps.L=h.L=100;h.ps.fz=1;DS.pSync(s);DS.rebuildParty();
    s.opt.hunt=false;s.opt.cine='off';s.opt.speed=2;DS.G.quiet=true;
    DS.openMenu('map');
  });
  const zones={desert:'미호동 모래톱',mire:'아무도 안 온 전민동',spire:'대전역 시계탑',ash:'꺼진 세계들',end:'한빛탑 가는 길',beyond:'식장산 눈길',starfall:'대전시민천문대'};
  const names=['미호동 마른샘','대청댐 돌문','모래톱 왕릉','근린공원 벤치','거꾸로 선 한빛탑','갑천 갈대밭','원촌교 망루','소제동 뒷문','대전역 대합실','시계탑 꼭대기','유성온천 얼음숲','원동 불가마','중앙시장 골목','으능정이 하늘길','장태산 병실','목척교 모래밭','테미고개 표석','보문산 얼음 바다','보문산 불마루'];
  await sleep(600);
  const bad=await ev(([zs,ns])=>{
    const bad=[];
    for(const [key,name] of Object.entries(zs)){
      const z=DS.ZONES[key],node=document.querySelector('.mz[data-z="'+key+'"]'),b=node.querySelector('b');
      const r=node.getBoundingClientRect(),q=b.getBoundingClientRect(),text=document.createRange();
      text.selectNodeContents(b);
      const rr=text.getBoundingClientRect();
      if(z.name!==name||b.textContent!==name||!node.querySelector('.mz-sky')||DS.buildZone(key).name!==name||
        (DS.ORIGIN[key] && DS.ORIGIN[key].name!==name)||rr.left<r.left-1||rr.right>r.right+1||q.top<r.top-1||q.bottom>r.bottom+1)bad.push([key,b.textContent,r.width,q.height,rr.width]);
    }
    ns.forEach((n,i)=>{
      const sc=DS.scn(i+11),row=document.querySelector('.msl[data-scn="'+sc.id+'"]');
      if(sc.name!==n||!row.textContent.includes(n)||!DS.buildZone(sc.zone).pois.some(q=>q.t==='gate'&&q.ids.includes(sc.id)))bad.push(sc.id);
    });
    return bad;
  },[zones,names]);
  await p.locator('[data-z="starfall"]').last().scrollIntoViewIfNeeded();
  await shot('map');
  A(!bad.length,'일곱 들판과 열아홉 입구 '+JSON.stringify(bad));
  const tap=async sel=>{
    const el=p.locator(sel).last();
    await el.scrollIntoViewIfNeeded();
    if(await ev(()=>navigator.maxTouchPoints))await el.tap({timeout:8000});else await el.click({timeout:8000});
  };
  for(const id of [11,15,19,24,29]){
    if(id!==11) {await ev(()=>{DS.ui.closeAll();DS.openMenu('map');});await sleep(450);}
    await tap('.msl[data-scn="'+id+'"]');
    await p.waitForSelector('.gate-window #goScn',{timeout:8000});await sleep(300);
    A((await p.locator('.gate-window').last().innerText()).includes(names[id-11]),id+'화의 새 이름');
    if(id===19||id===24)await shot('gate'+id);
    await L.closeAll(p);
  }
  await ev(()=>{DS.G.quiet=true;DS.startScenario(DS.scn(15));DS.G.pause=true});
  await sleep(1100);await L.closeAll(p);
  A(await ev(()=>(() => { const b=document.getElementById('zName');return b.textContent===DS.scn(15).name && b.scrollWidth<=b.clientWidth+1; })() && !!document.querySelector('.xp-track')),'전투의 지명과 경험치');
  await shot('tower');
};
