// 5.28.1 나루와 한 약속. 3번에서 하던 선택이 이어지고, 5.28.0 때 보낸 답장은 지킨다.
'use strict';
module.exports = async function(page, shot, L) {
  const A=L.assert, ev=(f,a)=>page.evaluate(f,a), wait=L.sleep;
  const tap=async sel=>{ await page.locator(sel).first().tap({timeout:12000}); await wait(380); };
  const scenes=()=>ev(()=>[6,17,32].map(n=>DS.scn(n).outro.map(l=>l.t||l)));
  const state=()=>ev(()=>{
    const s=DS.G.save;
    return JSON.stringify([s.chs,s.gold,s.tickets,s.wtk,s.gear,s.cleared,s.party,s.ferry]);
  });
  const light = [/부엌 창에 불/,/열한 번이나요/,/부엌 창문, 이제 불/];
  const whistle = [/휘파람 두 번/,/볼을 살짝 눌러/,/이번엔 끝까지 돼요/];
  const only=(lines,yes,no)=>lines.every((a,i)=>yes[i].test(a.join(' ')) && !no[i].test(a.join(' ')));
  await L.newGame(page,{name:'한가람',cls:'cav'}); await L.closeAll(page);
  const original=await ev(()=>JSON.stringify(DS.G.save)), neutral=await scenes();
  A(neutral[0].join(' ').includes('필요한 만큼') && neutral[1].join(' ').includes('마중 나오는 사람') &&
    !/부엌 창문, 이제 불|이번엔 끝까지 돼요/.test(neutral[2].join(' ')),'선택이 없는 옛 판은 원래 대화');
  await tap('#bMap'); await shot('map');
  A(await page.locator('.msl').count()>0 && !await page.locator('[data-ferry]').count(),'지도에서 바로 시나리오를 고른다');
  await tap('.menu:not(.ghost) .findgo');
  A(await page.locator('[data-place=map]').count()===1 && !await page.locator('[data-place=ferry]').count(),'메뉴 찾기에 옛 퍼즐이 없다');
  await L.closeAll(page); await ev(()=>DS.openMenu('party')); await wait(450); await tap('[data-twopen]');
  A(await page.locator('[data-tw]').count()>3 && !await page.locator('[data-tw=ferry]').count() &&
    await ev(()=>!DS.Ferry && !DS.ferryOpen && !DS.ferryLink),'마을에도 입구와 실행 기능이 없다');
  await L.closeAll(page);
  for(const k of ['a','b']) {
    await ev(raw=>{
      const s=DS.G.save=JSON.parse(raw);
      DS.G.quiet=true; DS.chUi=true; s.opt.cine='off';
      DS.chOpen(3,DS.scn(3),()=>{});
    }, original);
    await wait(420);
    A(await page.locator('.chov [data-ch]').count()===2,'3번에서 두 가지 중 한 번만 선택');
    await tap('.chov [data-ch='+k+']'); await tap('.story .line');
    const promise=await page.innerText('.story .line');
    A((k==='a'?/부엌 불/:/휘파람 두 번/).test(promise),'바르간이 신호를 정한다 '+k);
    await shot('promise-'+k); await L.closeAll(page);
    const lines=await scenes();
    A(k==='a'?only(lines,light,whistle):only(lines,whistle,light), '6·17·32번 한 갈래만 나온다 '+k);
    A(lines.every((l,i)=>l.length===neutral[i].length),'세 장면 모두 넘기는 횟수가 같다 '+k);
    A(await ev(k=>DS.chPick(DS.G.save,3)===k && !DS.G.save.ferry && !DS.chSet(DS.G.save,3,k),k), '새 기록이나 중복 보상 없음 '+k);
    await ev(()=>{for(let i=1;i<=32;i++) DS.G.save.cleared[i]=1; DS.openMenu('map');});
    const before=await state();
    await wait(430); await tap('[data-storybook]');
    A(!/어제의 배 기록/.test(await page.innerText('.jr-book')),'기록 없는 판에는 따로 할 일이 생기지 않는다');
    for(const [i,n] of [6,17,32].entries()) {
      await tap('[data-act="'+i+'"]'); await tap('[data-recall="'+n+'"]');
      const line=await ev(target=>{
        const o=document.querySelector('.ov.story:not(.ghost)');
        for(let j=0;j<90 && o && o.isConnected;j++) {
          const l=o.querySelector('.line');
          if(l.textContent.includes(target)) {
            const r=l.getBoundingClientRect();
            return r.left>=-1 && r.top>=-1 && r.right<=innerWidth+1 && r.bottom<=innerHeight+1 &&
              l.scrollWidth<=l.clientWidth+1 && l.scrollHeight<=l.clientHeight+1;
          }
          o.click();
        }
        return false;
      },(k==='a'?light:whistle)[i].source);
      A(line,n+'번 이야기 다시 보기에서 대사를 읽을 수 있다 '+k);
      await shot('reply-'+n+k); await tap('.ov.story .skip');
    }
    A(await state()===before,'다시 읽어도 선택과 보상은 그대로다 '+k);
    await L.closeAll(page);
  }
  const old=await ev(()=>{
    const s=DS.G.save;
    s.ferry={l1:'LLUU.RRUU',l2:'SLLUUURU.RRUUSSUU',l3:'SSLLUUUSSRU.RRUUSUULDLD',
      r1:'RRUU.LLUU',r2:'SSLLUUUU.RUUUSSLU',r3:'SSSLSSRRRUUL.RRUULUULLSSL',route:'r',end:'l'};
    const f=DS.Save.read(JSON.stringify(s)).ferry;
    if (!f || Object.keys(s.ferry).some(key=>s.ferry[key]!==f[key])) return false;
    s.ferry=f; return DS.chPick(s,3)==='b';
  });
  A(old && only(await scenes(),light,whistle),'예전에 끝까지 부친 답장은 나중에 시작한 길과 3번 선택에 앞선다');
  await ev(()=>DS.storybook()); await wait(380);
  const book=await page.innerText('.jr-book');
  A(book.includes('불빛 4수 · 8수 · 11수') && book.includes('휘파람 4수 · 8수 · 12수'),'지나온 두 길의 최단 기록은 남는다');
  await L.closeAll(page);
  await ev(()=>{const s=DS.G.save; s.chs[3]='a'; s.ferry={r1:'RRUU.LLUU',route:'r',r2:'UUU.UUU',r3:'x',end:'r'}; DS.ferryFix(s);});
  A(await ev(()=>Object.keys(DS.G.save.ferry).length===2 && DS.G.save.ferry.r1==='RRUU.LLUU') &&
    only(await scenes(),whistle,light),'한 통만 부친 답장도 기억하고 손상된 뒷길은 버린다');
  await ev(()=>{const s=DS.G.save; delete s.ferry; s.chs.k='old';});
  A(JSON.stringify(await scenes())===JSON.stringify(neutral),'이전 세대의 선택이 새 세대에 섞이지 않는다');
};
