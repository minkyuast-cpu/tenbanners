// 지도에서 여는 도전과 이야기, 전투 뒤의 기록. 실제 이동과 다시 읽기를 거쳐 보상이 늘지 않는지 확인한다.
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a);
  const tap = sel => page.locator(sel).first().click({timeout:10000});
  const see = async name => { await L.sleep(420); await shot(name); };
  const map = async () => { await ev(()=>DS.openMenu('map')); await L.sleep(360); };
  const close = async () => { await L.closeAll(page); await L.sleep(250); };
  await L.newGame(page,{name:'김한울',cls:'arc'}); await close();
  const r = await ev(() => {
    const g=DS.G, s=g.save, sc=DS.scn(8), out={};
    g.quiet=true; s.opt.cine='off'; s.news=[]; s.cineQ=[];
    const fresh=!DS.journeyLink(s);
    DS.houseOpenN(s,9); DS.mercTidy(s); s.crest=true;
    for(let i=1;i<=20;i++)s.cleared[i]=1;
    s.visited.spire=s.visited.windy=s.visited.dawn=true;
    s.bestTenths={1:'5',2:-100,3:65.2,4:1e9,8:652,21:700,100:1}; DS.journeyFix(s);
    const clean=JSON.stringify(s.bestTenths)==='{"8":652}';
    function win(n,x,mode,res){DS.journeyWin(s,x||sc,{mode:mode||'scn',result:res||'win',t:n},out);}
    win(10,sc,'field'); win(9,sc,'scn','lose'); win(7,{id:8,gen:2}); win(8,{id:8,pit:2}); win(NaN); win(0);
    const ignored=!out.race; win(68);
    const slower=out.race.time===680 && s.bestTenths[8]===652;
    win(59.34);const faster=out.race.prev===652 && s.bestTenths[8]===593 && DS.journeyMark(out.race).includes('5.9초 단축');
    const load=DS.Save.read(JSON.stringify(s));
    const saved=load && DS.journeyTime(load,sc)==='59.3초';
    const lost=DS.battleLoss({lost:[{}]}) && DS.battleLoss({sim:{units:[{role:'cmd',side:'ally',dead:true}]}}) &&
      !DS.battleLoss({sim:{units:[{role:'cmd',side:'enemy',dead:true}]}}) && DS.lossLines(20).length>=3;
    const branch=(choice)=>{
      s.chs={k:DS.cycKey(s),3:choice,13:choice,24:choice};
      return [8,20,25].map(n=>DS.storyResolve(DS.scn(n).outro).map(l=>l.t).join(' ')).join(' ');
    };
    const b=branch('b'),a=branch('a');
    // 글이 바뀌는 화를 모두 훑는다: 갈래마다 다르고, 고르지 않은 판과도 다르다
    const whole=c=>{branch(c);return DS.SCENARIOS.map(x=>DS.storyResolve(x.intro.concat(x.outro)).map(l=>l.t).join(' '));};
    const A3=whole('a'),B3=whole('b'),qa=A3.filter((t,i)=>t!==B3[i]).length>=3,qb=a.length>0&&b.length>0;branch('a');
    window.resources=()=>JSON.stringify([s.chs,s.cleared,s.tickets,s.gold,s.bestTenths]);
    window.preRead=window.resources();
    return {fresh,clean,ignored,slower,faster,saved,lost,qa,qb};
  });
  A(Object.values(r).every(Boolean),'기록 정리, 승리와 패배, 저장, 전사와 선택 여섯 갈래 '+JSON.stringify(r));
  await map(); await see('map');
  await tap('.menu:not(.ghost) [data-storybook]'); await see('book');
  A(await ev(()=>document.querySelectorAll('.jr-book [data-read]').length===20 && !document.querySelector('[data-read="21"],[data-endstory]')), '깬 이야기만 연다');
  await tap('[data-act="1"]'); await tap('[data-recall="14"]'); await see('story');
  A(await ev(()=>document.querySelector('.story .line').textContent===DS.storyResolve(DS.scn(14).outro)[0].t), '14번 맺음');
  await tap('.story .skip'); await L.sleep(240); await tap('[data-recall="13"]'); await L.sleep(320); await tap('.story .skip'); await L.sleep(240);      // 이야기가 뜨자마자 누른 넘김은 먹지 않는다 (빠른 기계에서 늘 걸렸다)
  A(await ev(()=>window.preRead===window.resources()&&!document.querySelector('.chov')), '보상과 갈림을 그대로 둔다');
  await tap('.jr-book [data-close]'); await L.sleep(260); await tap('.menu:not(.ghost) [data-journey]'); await see('goals');
  A(await ev(()=>{const o=document.querySelector('.journey:not(.ghost)');return !!o.querySelector('[data-jsc="21"]') && !!o.querySelector('.jr-grow') && !!o.querySelector('[data-jhunt]') && !/undefined|NaN/.test(o.innerText)&&o.querySelector('.sb').scrollWidth<=o.querySelector('.sb').clientWidth+1;}), '21번과 합일 준비, 수배가 보이고 가로로 넘치지 않는다');
  const top=()=>ev(()=>document.querySelector('.journey .jr-retry [data-jsc]').dataset.jsc), first=await top();
  await tap('[data-jflip="1"]'); A(await top()!==first,'남은 판을 넘긴다');
  await tap('[data-jflip="-1"]'); A(await top()===first,'넘겨 본 판에서 돌아온다'); await see('retry');
  await tap('.journey .jr-retry [data-jsc]'); await page.waitForSelector('.gate-window [data-tactics]'); await see('gate');
  A(await ev(()=>document.querySelector('.gate-window h3').innerText.includes('시나리오') && !!document.querySelector('.so-cls')), '입구의 병과와 작전');
  const cardsVisible=()=>ev(()=>{
    const row=document.querySelector('.gate-window .tacc'), view=row.closest('.sb').getBoundingClientRect(), rect=row.getBoundingClientRect();
    return rect.top>=view.top-1 && rect.top<view.bottom-24;
  });
  await tap('[data-tactics]'); await L.sleep(200);
  A(await cardsVisible(),'작전 바로가기는 카드가 보이는 자리로 이동한다');
  await tap('[data-tac]'); await see('tactic');
  A(await cardsVisible(),'작전을 바꿔도 카드가 보인다');
  A(await ev(()=>document.querySelector('[data-tactics].on').innerText.includes(document.querySelector('[data-tac].on b').innerText)), '고른 작전이 위쪽에 남는다');
  await close();
  await ev(()=>{let s=DS.G.save;for(let i=21;i<=32;i++)s.cleared[i]=1;DS.storybook();});
  await tap('[data-act="2"]'); await tap('[data-endstory]'); await see('ending');
  A(await ev(()=>document.querySelector('.story .line').textContent===DS.storyResolve(DS.LORE.ending)[0].t), '본편을 끝내면 엔딩을 다시 읽는다');
  await tap('.story .skip'); await close();
  await ev(()=>{let g=DS.G;g.gain={exp:1200,gold:23,loot:[]};g.lost=[];g.stats={kills:{}};
    delete g.save.cleared[32];window.routeOut={gold:1200,items:{},joins:[],drops:[],race:{time:593,prev:652}};
    DS.showResult(DS.scn(20),window.routeOut,()=>{window.choice=window.routeOut.travel;});DS.xbSkip();});
  await see('result');
  A(await ev(()=>{const b=document.querySelector('.jr-foot [data-nextgate]');return b&&b.getBoundingClientRect().right<=innerWidth && b.getBoundingClientRect().height>=40 && /단축/.test(document.querySelector('.pace-value').textContent);}), '다음 입구와 단축 기록');
  await tap('.jr-foot [data-journey]'); await tap('.journey [data-close]'); await L.sleep(240);
  await tap('.jr-foot [data-nextgate]');
  A(await ev(()=>window.choice && window.choice.id===32), '도전 보기 취소 뒤 목표 입구를 선택해 결과를 닫는다');
};
