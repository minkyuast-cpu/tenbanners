// 서로 다른 저장 두 개. 전당은 공개한 문서만 주고받고 초대와 방어 신호는 상대 창으로 전한다.
'use strict';
const path=require('path');
module.exports=async function(page,shot,L,{OUT,W,H,errs}){
  const check=L.assert, ctx=await page.context().browser().newContext({viewport:{width:W,height:H},deviceScaleFactor:1,isMobile:true,hasTouch:true});
  const second=await ctx.newPage(), pages=[page,second], ids=['fiveSun','fiveMoon'];
  const both=fn=>Promise.all(pages.map(fn));
  const get=(p,sel)=>p.locator('.ov:not(.ghost) '+sel).first();
  const seeds=[];
  let dropped=false,cut=false;
  try {
    second.on('pageerror',e=>errs.push(String(e)));
    await second.goto(page.url());
    await both(async(p,i)=>{
      await p.exposeFunction('moveFive',msg=>{
        const o=JSON.parse(msg);
        if(!o||cut)return;
        if(o.x.kind==='ask')seeds[i]=o.x.seed;
        if(i===0 && !dropped && o.x.kind==='play' && o.x.acts){dropped=true;return;}
        setTimeout(()=>{if(!pages[1-i].isClosed())pages[1-i].evaluate(([from,msg])=>DS.liveIn(from,msg),[ids[i],msg]).catch(e=>{if(!cut)errs.push(String(e));});},i?140:85);
      });
      await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
      await p.evaluate(([id,i])=>{
        const D=DS,s=D.G.save;
        D.G.quiet=true;D.hallMock(window.db5={me:id,docs:{}});
        D.liveMock({me:id,kind:'db',send:j=>window.moveFive(j)});
        D.liveListen();
        s.eg.gen=7;
        const book=(i?['pike','fly','mar','mon','sha','cav']:['inf','arc','mag','cav','cle','mon']).map((cls,j)=>{
          const v=D.newSave('연습',cls);D.wiStart(v,cls,()=>i ? .44 : .13);
          const h=v.chars[v.hero];h.L=h.ps.L=80;D.stdGear(h,8);
          return {g:j+1,c:D.hallSnap(v,'h')};
        });
        s.five={v:1,book,team:[]};D.hallOpen();
      },[ids[i],i]);
      await get(p,'[data-hl=five]').click();
      await get(p,'[data-fv=auto]').click();
      await p.waitForFunction(()=>DS.fiveTeam(DS.G.save).length===5);
      await get(p,'[data-fv=publish]').click();
      await p.waitForFunction(()=>window.db5.docs[db5.me]?.lv?.five?.team.length===5);
    });
    const docs=await both(p=>p.evaluate(()=>db5.docs[db5.me]));
    await both(async(p,i)=>{
      await p.evaluate(([id,doc])=>{db5.docs[id]=doc;},[ids[1-i],docs[1-i]]);
      await get(p,'[data-fv=refresh]').click();
      await get(p,'[data-fv=live-0]').waitFor({timeout:5000});
    });
    await shot('rivals');
    const request=async()=>{
      await get(page,'[data-fv=live-0]').click();
      await get(second,'[data-fv-yes]').click({timeout:7500});
      await both(p=>p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost)')?.five?.view.vu.fiveA0,null,{timeout:8000}));
    };
    // 두 브라우저가 전장 준비를 마친 시각은 다르다. 첫 이동 전에 각자 그린 0틱 배치를 복사한다.
    await both(p=>p.evaluate(()=>{
      const start=new MutationObserver(()=>{
        const f=document.querySelector('.fv-fight:not(.ghost)')?.five;
        if(!f?.view.sim)return;
        start.disconnect();
        const m=f.view.sim;
        window.firstView={tick:f.battle.tick,positions:[m.w,m.h,...m.units.map(u=>[u.id,u.x,u.y,u.side])]};
      });
      start.observe(document.querySelector('#app'),{childList:true,subtree:true});
    }));
    await request();
    // fiveSun은 fiveMoon보다 뒤다. 짝수면 위에서, 홀수면 아래에서 출발한다.
    check(Number.isInteger(seeds[0]),'도전에서 경기 시드 확인');
    const upper=seeds[0]%2===0;
    const pos=await both(p=>p.evaluate(top=>{
      const first=top?'enemy':'ally',second=top?'ally':'enemy';
      const f=document.querySelector('.fv-fight:not(.ghost)').five;
      window.ft=f.battle;
      // 한 창이 상대의 판정을 기다리는 사이 다른 창의 돌파가 끝날 수 있다.
      // 두 화면의 진행 속도와 관계없이 같은 틱에서 실제 상태와 해시를 남긴다.
      const step=ft.step;
      window.phases={};
      // 상대와 지휘를 맞춘 뒤에만 두 칸을 연다. 서로 다른 프레임 속도로 보더라도 전환을 놓치지 않게 기록한다.
      const pad=document.querySelector('.fv-fight:not(.ghost) .fv-pad');
      window.reveals=[];
      window.marks=[];
      new MutationObserver(records=>{
        for(const el of new Set(records.map(r=>r.target))){
          if(!el.dataset.best)continue;
          const id=el.closest('[data-fighter]').dataset.fighter, u=ft.sim.byId[id], g=ft.active(u.side);
          const n=g && g.by[id];
          const ok=n && !u.dead && n===Math.max(...Object.values(g.by)) &&
            el.dataset.best===(g.grade===2?'막음 ':'추가 ')+n.toLocaleString('ko-KR') &&
            el.closest('.fv-strip').classList.contains('foe')===(f.view.sim.byId[id].side==='enemy');
          marks.push([ft.tick,id,!!ok]);
        }
      }).observe(pad.parentNode,{subtree:true,attributes:true,attributeFilter:['data-best']});
      new MutationObserver(()=>{
        if(!pad.classList.contains('fv-show'))return;
        const labels=[...pad.querySelectorAll('.fv-clash b')].map(x=>x.textContent).join('/');
        if(!reveals.length||reveals[reveals.length-1][1]!==labels)reveals.push([ft.tick,labels]);
      }).observe(pad,{childList:true,subtree:true});
      ft.step=function(){
        const events=step.call(this);
        if([84,282,330,331,333].includes(this.tick))phases[this.tick]=[
          !!this.queued(first),this.active(first)?.grade||0,this.active(second)?.grade||0,this.hash()
        ];
        return events;
      };
      if(firstView.tick!==0)throw Error('첫 배치 시점 '+firstView.tick);
      // 한 창에서 먼저 이동했더라도 현재 화면과 그 창의 같은 틱 전투 좌표는 일치해야 한다.
      const m=f.view.sim;
      for(const v of m.units){
        const u=ft.sim.byId[v.id], flip=m!==ft.sim;
        if(v.x!==(flip?m.w-1-u.x:u.x) || v.y!==(flip?m.h-1-u.y:u.y) || (v.side!==u.side)!==flip)
          throw Error('현재 전장 좌표 '+v.id+' '+ft.tick);
      }
      return firstView.positions;
    },upper));
    check(pos[0].length===12 && pos[0][1]>pos[0][0], '맹주 10명과 세로 전장');
    for(let i=2;i<pos[0].length;i++){
      const [id,x,y,side]=pos[0][i],r=pos[1][i];
      if(!(r[0]===id && x+r[1]===pos[0][0]-1 && y+r[2]===pos[0][1]-1 && r[3]!==side && (y>10)===(side==='ally')))throw Error('시점 '+JSON.stringify(pos));
    }
    const assigned=async firstAbove=>both((p,i)=>p.evaluate(top=>{
      const b=document.querySelector('.fv-fight:not(.ghost)').five.battle;
      const own=DS.fiveTeam(DS.G.save);
      return (top?b.B:b.A).every(u=>own.some(m=>m.g===u.generation && m.c.name===u.name && m.p===u.slot));
    },i?!firstAbove:firstAbove));
    check((await assigned(upper)).every(Boolean),'양쪽 진형을 시드에 맞춰 배정');
    const labels=await both((p,i)=>p.evaluate(guest=>{
      const cells=[...document.querySelectorAll('.fv-fight:not(.ghost) [data-fighter]')];
      return !document.querySelector('.fv-exchange,.fv-resume,.fv-safe') && cells.length===10 && cells.every(el=>{
        const u=ft.sim.byId[el.dataset.fighter];
        return (u.side===(guest?'ally':'enemy'))===el.closest('.fv-strip').classList.contains('foe') &&
          el.querySelector('b').textContent===u.generation+'대' &&
          el.getAttribute('aria-label').split(' · ')[0]===u.generation+'대 '+u.name;
      });
    },i?!upper:upper));
    check(labels.every(Boolean),'양쪽의 대수와 이름이 자기 시점의 맹주와 일치');
    await Promise.all([shot('host'),second.screenshot({path:path.join(OUT,'guest.png')})]);
    check(true,'양쪽 모두 자기 진형이 아래, 같은 인물과 위치를 반대로 본다');
    // 화면에 보이는 금빛 구간에서 한 번. 그 다음 연타는 앞선 판정을 바꾸지 않는다.
    await both(async (p,i)=>{
      await p.waitForFunction(order=>{
        const b=document.querySelector('.fv-pad button.hit[data-order="'+order+'"]');
        if(!b)return false;
        b.click();document.querySelector('.fv-pad button:not(.chosen)').click();return true;
      },i?3:2,{timeout:15000});
      check(await p.evaluate(()=>document.querySelector('.fv-pad p').textContent.includes('정확')),i?'금빛 돌파 입력':'금빛 패링 입력');
    });
    await both(p=>p.waitForFunction(()=>ft.tick>83,null,{timeout:16000}));
    const aligned=async(tick,queued,a,b)=>{
      const states=await both(p=>p.evaluate(t=>phases[t],tick));
      console.log('양쪽 지휘',tick,JSON.stringify(states));
      return states.every(v=>v&&v[0]===queued&&v[1]===a&&v[2]===b&&v[3]===states[0][3]);
    };
    check(await aligned(84,false,2,3),'두 기기에서 패링과 돌파를 같은 진영에 적용');
    check(dropped,'첫 방어 신호 유실 후 복구');
    await shot('clash');
    await both((p,i)=>p.waitForFunction(order=>{
      const key=document.querySelector('.fv-pad button.hit[data-order="'+order+'"]');
      if(!key)return false;
      key.click();return true;
    },i?2:4,{timeout:26000}));
    await both(p=>p.waitForFunction(()=>ft.tick>=282));
    check(await aligned(282,true,0,2),'양쪽에서 엇박 대기와 패링');
    const clocks=await both(p=>p.evaluate(()=>{
      const field=document.querySelector('.fv-fight:not(.ghost)');
      const sec=18-Math.floor(ft.tick/20);
      return !field.querySelector('.fv-mark') && field.querySelector('.fv-heat strong').textContent==='양쪽 피해 1배' &&
        field.querySelector('.fv-heat em').textContent===sec+'초 뒤 2배';
    }));
    check(clocks.every(Boolean),'양쪽 모두 자기 전투 시각에 맞는 피해 배율 예고만 표시');
    await both(p=>p.waitForFunction(()=>ft.tick>=333));
    check(await aligned(330,true,0,2)&&await aligned(331,false,3,0),'양쪽에서 패링 마지막 틱과 엇박 첫 틱이 일치');
    check(await aligned(333,false,3,0),'양쪽에서 패링이 끝난 뒤 돌파');
    await both(p=>p.waitForFunction(()=>document.querySelector('.fv-report'),null,{timeout:145000}));
    const res=await both(p=>p.evaluate(()=>[ft.hash(),ft.win,ft.tick,ft.ults,ft.guards,DS.liveNet.busy(),DS.G.save.hall.pt,
      document.querySelector('.fv-report h2').textContent]));
    console.log('결과',JSON.stringify(res));
    check(res[0][0]===res[1][0]&&res[0][1]===res[1][1]&&res[0][2]===res[1][2]&&
      (res[0][1]==='draw'?res[0][7]===res[1][7]:res[0][7]!==res[1][7]),'결과와 진영별 승패 일치');
    const panels=await both((p,i)=>p.evaluate(guest=>{
      const expected=guest?['우리 돌파/상대 패링','우리 패링/상대 엇박 대기','우리 패링 종료/상대 엇박 돌파']:
        ['우리 패링/상대 돌파','우리 엇박 대기/상대 패링','우리 엇박 돌파/상대 패링 종료'];
      return [[81,130],[281,330],[331,380]].every(([a,b],j)=>reveals.some(([t,l])=>t>=a&&t<=b&&l===expected[j])) &&
        reveals.every(([t])=>t>80 && (t-81)%200<100);
    },i));
    check(panels.every(Boolean),'양쪽이 같은 판정 뒤에 자기 기준으로 대기와 돌파를 표시');
    const leaders=await both(p=>p.evaluate(()=>marks.length>0 && marks.every(([t,id,ok])=>ok && t>80 && (t-81)%200<100)));
    check(leaders.every(Boolean),'양쪽 모두 지휘가 적용된 맹주의 실적을 자기 시점에 표시');
    check(!res[0][5]&&!res[1][5]&&res[0][6]===1000&&res[1][6]===1000,'통신 종료, 개인전 점수 유지');
    check(Object.values(res[0][3]).some(x=>x>0)&&Object.values(res[0][4]).some(x=>x>0),'자동 필살기와 실제 방어 발동');
    check((await both(p=>p.evaluate(()=>!document.querySelector('.fv-fight [data-rescue],.fv-fight .fv-survivors,.fv-fight [data-trial],.fv-fight .fv-trials,.fv-fight [data-back],.fv-fight [data-rewind],.fv-fight [data-return],.fv-fight [data-lineup],.fv-fight .fv-slip,.fv-fight .fv-branch')))).every(Boolean),'실시간 양쪽에 되돌리기 없음');
    await shot('result');
    await both(p=>p.evaluate(()=>document.querySelector('.fv-fight:not(.ghost)').close()));
    await L.sleep(550);
    await both(p=>p.evaluate(()=>document.querySelector('.fv-home:not(.ghost) [data-fv=live-0]').click()));
    await both(p=>p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost)')?.five?.battle,null,{timeout:8000}));
    // 동시 요청은 ID가 앞선 fiveMoon의 초대를 쓴다. 신청자가 달라져도 같은 배정 규칙이다.
    const swapped=await assigned(seeds[1]%2===0);
    check(Number.isInteger(seeds[1]) && swapped.every(Boolean),'동시 도전을 한 판으로 합치고 시드에 맞춰 배정');
    // 재대전에서 한쪽만 일찍 누른다. 판정이 공개된 뒤에도 누른 버튼과 시차는 본인만 본다.
    await second.waitForFunction(()=>{
      const key=document.querySelector('.fv-fight:not(.ghost) .fv-pad.open.fv-miss button[data-order="3"]');
      if(!key)return false;
      key.click();return true;
    },null,{timeout:15000});
    await both(p=>p.waitForFunction(()=>document.querySelector('.fv-fight:not(.ghost)')?.five?.battle.tick>=82,null,{timeout:16000}));
    const privateHint=await both(p=>p.evaluate(()=>document.querySelector('.fv-fight:not(.ghost) .fv-offset')?.innerText||''));
    check(!privateHint[0] && privateHint[1].includes('빠름'),'지휘 시차는 입력한 화면에만 남음');
    await second.evaluate(()=>document.querySelector('.fv-fight:not(.ghost)').close());
    await both(p=>p.waitForFunction(()=>!DS.liveNet.busy()&&!document.querySelector('.fv-fight:not(.ghost)'),null,{timeout:6000}));
    check(true,'재대전과 중도 이탈 정리');
  } finally {cut=true;await ctx.close();}
};
