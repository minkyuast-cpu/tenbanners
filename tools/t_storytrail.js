// 새 판에서 지도 → 다시 보기, 3화의 답 → 4화 입구 → 다리 전투를 같은 저장으로 확인한다.
'use strict';
module.exports=async (p,shot,L)=>{
  const A=L.assert,ev=(fn,arg)=>p.evaluate(fn,arg),wait=L.sleep;
  async function tap(q){await p.locator(q).last().tap({timeout:12000});await wait(420);}
  await L.newGame(p,{cls:'arc',hero:'jumong'});await L.closeAll(p);
  const keep=()=>ev(()=>{const s=DS.G.save;return JSON.stringify([s.chs,s.party,s.cleared,s.gold,s.tickets,s.wtk,s.bag]);});
  const draw=async name=>{await wait(300);await shot(name);};
  await ev(()=>{
    const s=DS.G.save;
    DS.recruitHero(s,null,{wi:'kimyusin'});DS.recruitHero(s,null,{wi:'sejong'});
    for(let i=1;i<=3;i++)DS.applyClear(s,DS.scn(i));
    s.opt.cine='off';s.opt.hunt=false;s.news=[];s.cineQ=[];s.sortieNews=[];
    DS.mercTidy(s);DS.pSync(s);DS.charList(s).forEach(ch=>ch.hx=120);DS.rebuildParty();DS.G.quiet=true;
    s.chs={k:DS.cycKey(s),3:'a'};
  });
  await L.closeAll(p);await ev(()=>DS.openMenu('map'));await wait(450);
  const saved=await keep();
  await tap('.menu:not(.ghost) [data-storybook]');
  const book=await ev(()=>{
    const root=document.querySelector('.jr-book'), wrap=root.querySelector('.sb');
    return [root.querySelector('.trail-now')?.textContent,Array.from(root.querySelectorAll('.trail-found'),e=>e.textContent),wrap.scrollWidth<=wrap.clientWidth+1];
  });
  A(book[0]?.includes('해준')&&book[0].includes('마지막 배에 탄 사람')&&book[1].length===3&&book[1][2].includes('밧줄')&&!book[1].join('').includes('나루')&&book[2],'깬 세 화의 단서만 나옴');
  const retell=await ev(()=>{
    const s=JSON.parse(JSON.stringify(DS.G.save));s.cleared={};s.founder='다온';
    return DS.SCENARIOS.map((sc,i)=>{s.cleared[i+1]=1;return DS.storySoFar(s);});
  });
  const keys={1:'한빛탑',10:'옛 전민동',11:'내 목소리',17:'나루',18:'다온',20:'큰물',21:'대답',22:'기사단',25:'물컵',28:'해준',29:'성심당',30:'어린 해준',31:'다온',32:'내일'};
  A(Object.entries(keys).every(([n,key])=>retell[n-1].includes(key)) &&
    retell.slice(0,21).every(s=>!s.includes('기사단')) &&
    retell.slice(0,21).every(s=>!s.includes('성심당')) && retell.slice(0,28).every(s=>!s.includes('봉인을 풀려')),'현재 화에 맞는 마중과 방송, 첫 맹주 이름, 밝혀지지 않은 음모는 숨긴다');
  await draw('recap');
  await tap('.jr-book [data-recall="1"]');
  const speaker=await ev(()=>{
    const o=document.querySelector('.ov.story.drama');
    for(let i=0;i<15&&o.isConnected;i++){
      if(o.querySelector('.line').textContent.includes('제 동생 해준'))return [o.querySelector('.who').dataset.role,o.querySelector('.line').textContent];
      o.click();
    }
  });
  A(speaker && speaker[0]==='전민동 방송실' && speaker[1].includes('일곱 살'),'윤슬이 거짓 방송을 한 이유를 1화에 알 수 있다');
  await draw('reason');await tap('.drama .back');
  A(await ev(()=>!document.querySelector('.drama .who').dataset.role),'되짚을 때 앞 화자의 관계가 지워짐');
  await tap('.drama .skip');A(saved===await keep(),'다시 보기에 재화와 진행이 그대로');
  await L.closeAll(p);
  for(const k of ['b','a']){
    await ev(k=>{const s=DS.G.save;s.chs[3]=k;DS.openGate(DS.scn(4),null);},k);
    await wait(490);
    const prev=await p.locator('.gate .trail-before').innerText();
    A(prev.includes(k==='b'?'짐꾼':'길 안내')&&!prev.includes('나루'),'3화 선택을 잇는 입구 '+k);
    if(k==='b'){await tap('.gate-window [data-close]');continue;}
    await draw('gate');await tap('#goScn');
  }
  const check=await ev(()=>{
    const o=document.querySelector('.ov.story.drama'),q=o.querySelector('.trail-ask'),b=q.getBoundingClientRect();
    const r=o.querySelector('.line').getBoundingClientRect(),skip=o.querySelector('.skip').getBoundingClientRect();
    return {text:q.textContent,first:o.querySelector('.line').textContent,
      safe:b.left>=0&&b.right<=innerWidth&&b.right<=skip.left+1&&(b.bottom<r.top||b.right<r.left)};
  });
  A(check.text.includes('해준')&&check.first.includes('팻말')&&check.safe,'다리의 목적과 배경이 보인다 '+JSON.stringify(check));
  await draw('bridge');await tap('.drama .skip');await wait(600);
  await ev(()=>{DS.G.pause=true;});await L.closeAll(p);await wait(500);
  const boxes=()=>ev(()=>Array.from(document.querySelectorAll('#chips .chip'),c=>{
    const face=c.querySelector('.por'),slats=getComputedStyle(face,'::after'),hp=c.querySelector('.hp .v');
    return {name:c.title,grade:face.className,clear:slats.display==='none'&&slats.content==='none',
      hp:hp.parentElement.getBoundingClientRect().width>=15&&hp.getBoundingClientRect().width>0&&hp.style.width,live:!!face.querySelector('canvas, img')&&!!c.querySelector('.mp u')&&!!c.querySelector('.tk u')};
  }));
  const portrait=await boxes();
  A(await ev(()=>Array.from(document.querySelectorAll('#chips .chip')).every(c=>{
    const mark=c.querySelector('.vet'),name=c.querySelector('.cn b');
    const box=name.getBoundingClientRect(),bars=c.querySelector('.bars').getBoundingClientRect();
    return !mark.hidden && box.width>12 && mark.getBoundingClientRect().right<=box.left+1 && box.bottom<=bars.top+1;
  })),'공훈 표시와 이름, 막대가 겹치지 않는다');
  A(portrait.length===3&&portrait.every(x=>x.live&&x.clear&&x.hp&&x.grade.includes('g5')),'얼굴에 등급 칸이 없고 세 막대가 남는다 '+JSON.stringify(portrait));
  await draw('hud');
  await tap('#chips .chip:nth-child(2)');
  A(await ev(()=>DS.G.sel===document.querySelector('#chips .chip:nth-child(2)').dataset.u),'동료 선택 유지');
  await ev(()=>{const g=DS.G,u=g.sim.byId[g.sel];u.hp=Math.floor(u.mhp*.63);g.hudT=0;});
  await wait(540);
  const hp=parseFloat((await boxes())[1].hp);
  A(hp>57&&hp<67,'체력이 줄어드는 모습 유지 '+hp);
  await draw('health');
  // 긴 이름이 두 줄로 꺾일 때 두 번째 줄이 체력과 겹치던 작은 가로 화면.
  A(await ev(()=>{
    const c=document.querySelector('#chips .chip'),label=c.querySelector('.cn'),b=label.querySelector('b');
    const old=[label.className,b.textContent];
    label.className='cn two tiny';b.textContent='서해안 길잡이';
    const box=b.getBoundingClientRect(),safe=box.height>0 && box.bottom<=c.querySelector('.bars').getBoundingClientRect().top+1;
    label.className=old[0];b.textContent=old[1];
    return safe;
  }),'긴 이름의 둘째 줄 아래에 체력 표시');
};
