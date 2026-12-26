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
  // 앞 화를 옛 이야기로 깬 저장: 입구 창의 같은 칸에서 여기까지의 이야기를 한 번 듣고, 들어가고 나면 평소의 지난 이야기로 돌아온다
  A(await ev(()=>DS.G.save.seen.tale===DS.TALE.rev),'새로 시작한 판에는 여기까지의 이야기가 필요 없다');
  await L.closeAll(p);await ev(()=>{delete DS.G.save.seen.tale;DS.openGate(DS.scn(4),null);});await wait(490);
  const tale=await ev(()=>{const e=document.querySelector('.gate .trail-before'),w=e.closest('.sb');return [e.innerText.replace(/\s+/g,' '),DS.taleText(DS.G.save,4),w.scrollWidth<=w.clientWidth+1,document.querySelectorAll('.gate .trail-before').length];});
  A(tale[0].startsWith('여기까지의 이야기')&&tale[0].includes(tale[1])&&tale[2]&&tale[3]===1,'옛 저장의 입구: '+tale[0]);await draw('tale');
  await tap('.gate-window [data-close]');await ev(()=>DS.openGate(DS.scn(4),null));await wait(300);
  A(await ev(()=>/여기까지의 이야기/.test(document.querySelector('.gate').innerText)),'닫기만 하면 다시 볼 수 있다');
  await ev(()=>{DS.ui.closeAll();DS.taleSeen(DS.G.save);DS.openGate(DS.scn(4),null);});await wait(490);
  A(await ev(()=>/지난 이야기/.test([...document.querySelectorAll('.gate .trail-before')].pop().innerText)),'한 번 들은 뒤에는 지난 이야기');      // 닫히는 앞 창이 아직 남아 있을 수 있다
  await L.closeAll(p);await ev(()=>DS.openMenu('map'));await wait(450);
  const saved=await keep();
  await tap('.menu:not(.ghost) [data-storybook]');
  const book=await ev(()=>{
    const root=document.querySelector('.jr-book'), wrap=root.querySelector('.sb');
    return [root.querySelector('.trail-now')?.textContent,Array.from(root.querySelectorAll('.trail-found'),e=>e.textContent),wrap.scrollWidth<=wrap.clientWidth+1];
  });
  const want=await ev(()=>({now:DS.storySoFar(DS.G.save),found:[1,2,3].map(n=>DS.founderText(DS.EP[n].ans,DS.G.save)),next:DS.EP[4].ans}));
  A(book[0]?.includes(want.now)&&want.now&&book[1].length===3&&want.found.every((t,i)=>book[1][i].includes(t))&&!book[1].join('').includes(want.next)&&book[2],'깬 세 화의 답만 나옴');
  await draw('recap');
  await tap('.jr-book [data-recall="1"]');
  // 이름표에 관계가 붙은 이를 만난 뒤 되짚으면, 앞 화자의 관계는 지워진다
  const roles=await ev(()=>{
    const o=document.querySelector('.ov.story.drama'),out=[];o.born=0;
    for(let i=0;i<60&&o.isConnected;i++){
      const w=o.querySelector('.who');out.push([w.textContent,w.dataset.role||'']);
      if(out.length>1&&out[out.length-1][1]&&!out[out.length-2][1])return out;
      o.click();
    }
  });
  A(roles&&roles.at(-1)[0],'말하는 이의 관계가 이름 곁에 보인다 '+JSON.stringify(roles&&roles.at(-1)));
  await draw('reason');await tap('.drama .back');
  A(await ev(()=>!document.querySelector('.drama .who').dataset.role),'되짚을 때 앞 화자의 관계가 지워짐');
  await tap('.drama .skip');A(saved===await keep(),'다시 보기에 재화와 진행이 그대로');
  await L.closeAll(p);
  let before3='';
  for(const k of ['b','a']){
    await ev(k=>{const s=DS.G.save;s.chs[3]=k;DS.openGate(DS.scn(4),null);},k);
    await wait(490);
    const prev=await p.locator('.gate .trail-before').innerText();
    A(prev.replace(/\s+/g,' ').includes(await ev(()=>DS.storyTrail(DS.G.save,4).before))&&prev!==before3,'3화 선택을 잇는 입구 '+k);
    before3=prev;
    if(k==='b'){await tap('.gate-window [data-close]');continue;}
    await draw('gate');await tap('#goScn');
  }
  const check=await ev(()=>{
    const o=document.querySelector('.ov.story.drama'),q=o.querySelector('.trail-ask'),b=q.getBoundingClientRect();
    const r=o.querySelector('.line').getBoundingClientRect(),skip=o.querySelector('.skip').getBoundingClientRect();
    return {text:q.textContent,first:o.querySelector('.line').textContent,
      safe:b.left>=0&&b.right<=innerWidth&&b.right<=skip.left+1&&(b.bottom<r.top||b.right<r.left)};
  });
  A(check.text.includes(await ev(()=>DS.EP[4].ask))&&check.first===await ev(()=>DS.storyResolve(DS.scn(4).intro)[0].t)&&check.safe,'다리의 목적과 배경이 보인다 '+JSON.stringify(check));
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
