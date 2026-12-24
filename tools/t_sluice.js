// 전투용 새 저장 두 개. 24화에서 갈라져 30·31화 입장, 자동 전투 및 32화 회상까지.
'use strict';
const A=require('node:assert/strict');
module.exports=async(p,shot,L)=>{
  const ev=(f,x)=>p.evaluate(f,x),wait=L.sleep;
  const tap=async sel=>{
    const el=p.locator(sel).last();
    if(await ev(()=>navigator.maxTouchPoints)) await el.tap({timeout:8000});
    else await el.click({timeout:8000});
    await wait(460);
  };
  const seek=async(key,tag)=>{
    const info=await ev(key=>{
      const o=document.querySelector('.ov.drama:not(.ghost)');if(!o)return null;
      o.born=0;
      for(let i=0;i<40&&o.isConnected;i++){
        const line=o.querySelector('.line'),text=line.textContent,b=line.getBoundingClientRect();
        if(text.includes(key)){
          const view=o.querySelector('.dr-view');
          return {text,cut:view.dataset.cut,art:!!view.querySelector('svg'),
            safe:b.left>=-1&&b.right<=innerWidth+1&&b.bottom<=innerHeight+1&&b.top>=o.querySelector('.skip').getBoundingClientRect().bottom-1};
        }
        o.click();
      }
      return null;
    },key);
    console.log(tag,JSON.stringify(info));A.ok(info?.safe&&info.art,tag);
    await wait(460);await shot(tag);
    return info;
  };
  for(const [id,route,cls] of [[30,'a','inf'],[31,'b','arc']]){
    await L.newGame(p,{cls});await L.closeAll(p);
    await L.edit(p,function(){
      DS.houseOpenN(s,9);DS.mercTidy(s);s.crest=true;
      DS.charList(s).forEach(c=>{const h=c.id===s.hero?c.ps:DS.bearer(s,c);if(h){h.L=95;h.exp=0;}});
      DS.mercTidy(s);DS.pSync(s);s.opt.cine='full';s.opt.speed=2;s.opt.hunt=true;s.items.herb=20;
    });
    await ev(n=>{
      const s=DS.G.save;
      for(let i=1;i<n;i++)s.cleared[i]=1;
      DS.G.quiet=true;DS.ui.closeAll();DS.chUi=true;DS.chOpen(24,DS.scn(24),()=>{});
    },id);
    await wait(520);await tap('[data-ch="'+route+'"]');await L.skipStory(p,10);await L.closeAll(p);
    A.equal(await ev(()=>DS.chPick(DS.G.save,24)),route);
    await ev(()=>{DS.ui.closeAll();DS.ui.story(DS.scn(30).outro,null,DS.scn(30).name);});
    await wait(600);
    await seek('여기 한 명 더요','reply'+route);
    const witness=await seek(route==='a'?'막내가 발판을 딛고':'열두 창','choice'+route);
    A.equal(witness.cut,route==='a'?'bakery/seatOne':'bakery/seatAll');
    A.match(witness.text,/빨간 소매/);
    await L.closeAll(p);
    const gate=await ev(()=>{DS.ui.closeAll();const sc=DS.nextScn(DS.G.save);DS.openGate(sc);return sc.id;});
    A.equal(gate,id);await wait(600);await shot('gate'+id);
    await tap('.gate-window [data-gbm="0"]');
    A.match(await p.locator('.gate-window .gbdetail').last().innerText(),id===30?/2칸 끌기/:/게이지 -30/);
    await shot('skill'+id);
    await tap('#goScn');await wait(480);
    await seek(id===30?'돌문 아래로 뒷칸':'한빛탑 전망대','intro'+id);
    await tap('.drama .skip');await wait(1700);
    const meta=await ev(()=>{
      const g=DS.G,m=g.sim;g.quiet=true;g.pause=true;m.hunt=true;
      return {id:g.scn?.id,boss:m.units.find(u=>u.role==='boss')?.name,h:m.h,fin:!!m.fin,auto:m.hunt};
    });
    console.log(id,meta);A.equal(meta.id,id);A.equal(meta.h,36);A.ok(!meta.fin);
    // 화면 틱만 앞당긴다. 이동과 전투, 사망, 승패는 게임 엔진이 정한다.
    const advance=()=>ev(()=>{
      const m=DS.G.sim,casts=[];
      for(let i=0;i<4000&&!m.result;i++){
        m.update(.05);
        for(const u of m.live('enemy'))if(u.role==='boss'&&u.casting){
          casts.push(u.casting.sk||u.casting.id||u.name);break;
        }
        if(casts.length || m.result)break;
      }
      return {t:m.t,result:m.result,casts};
    });
    let run=await advance();console.log('조우',JSON.stringify(run));await wait(350);await shot('field'+id);
    run=await ev(()=>{const m=DS.G.sim;for(let i=0;i<5000&&!m.result;i++)m.update(.05);return [m.result,Math.round(m.t)]});
    console.log('자동 전투',id,run);A.equal(run[0],'win');
    await p.waitForSelector('.ov.drama:not(.ghost)',{timeout:20000});
    A.equal(await ev(n=>!!DS.G.save.cleared[n],id),true);
    await wait(600);await seek(id===30?'가짜 종이에요':'밀가루 두 포대','outro'+id);
    await L.closeAll(p);
  }
  // 전투 뒤 가주 승계 등 대기 중인 연출과 분리해, 완주한 저장의 다시 보기를 연다.
  await L.newGame(p,{cls:'inf'});await L.closeAll(p);
  await ev(()=>{const s=DS.G.save;DS.ui.closeAll();for(let i=1;i<=32;i++)s.cleared[i]=1;DS.storybook();});
  await wait(550);await tap('[data-act="2"]');await shot('shelf');
  for(const id of [30,31,32])A.ok(await p.locator('[data-recall="'+id+'"]').count());
  await tap('[data-read="32"]');await seek('어스름의 문','door');
  await L.closeAll(p);
  for(const n of [30,31,32]){
    await ev(()=>{DS.G.quiet=true;DS.ui.closeAll();DS.openMenu('map');});
    await wait(480);await tap('.msl[data-scn="'+n+'"]');
    await p.waitForSelector('.gate-window #goScn',{timeout:8000});
    const gate=await p.locator('.gate-window').last().innerText();
    A.ok(gate.includes(['갑천 수문','한빛탑 전망대','어스름의 문'][n-30]),'지도에서 '+n+'번 입구');
    await L.closeAll(p);
  }
  console.log('PASS 두 위임 · 두 던전 · 마지막 문');
};
