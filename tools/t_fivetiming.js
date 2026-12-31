// 돌격대 812. 진형과 상대 작전을 두고 첫 지휘만 바꿔 본다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert, {ev,tap,start,parry,end,cue}=require('./fiveplay')(p);
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'trial',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-fv=wide]');await tap('[data-fv=tactics]');
  const battle='[data-fv=test]';
  const places=await start(battle);
  const phases=await ev(()=>new Promise(resolve=>{
    const pad=document.querySelector('.fv-fight:not(.ghost) .fv-pad'), note=pad.querySelector('p'), seen=[];
    function sample(){
      if(b.tick>=80){resolve(seen);return;}
      if(b.tick>=44)seen[b.tick-44]=[note.textContent,pad.querySelectorAll('button.hit').length,
        pad.classList.contains('fv-miss'),note.offsetHeight<=Math.ceil(parseFloat(getComputedStyle(note).lineHeight))];
      requestAnimationFrame(sample);
    }
    sample();
  }));
  const found=new Set();
  phases.forEach((s,i)=>{
    if(!s)return;
    const gold=i>=22 && i<30, miss=i<13 || i>=35;
    const expected=gold?'지금 지휘!':!miss?'지금은 한 번 방어':i<13?'금빛까지 기다려요':'늦었어요';
    found.add(expected);
    check(s[0]===expected+' · 상대 돌파 예정' && s[1]===(gold?3:0) && s[2]===miss && s[3],i+'칸 '+s);
  });
  for(const action of ['금빛까지 기다려요','지금은 한 번 방어','지금 지휘!'])check(found.has(action),action);
  await p.waitForFunction(()=>b.tick>=103);
  check((await cue())[3].includes('상대 돌파 · 우리 926 막음'),'자동 방어 실적의 주체');
  const lost=await end();
  check(lost.includes('결정타 · 상대 1대') && lost.includes('상대 맹주 3명 · 최다 피해 3대 6,673'),lost);
  await tap('[data-edit]');
  const info=await ev(()=>[...document.querySelectorAll('.fv-home:not(.ghost) .fv-scout span')].map(el=>
    [parseInt(el.textContent),el.dataset.hit||'-',el.classList.contains('fv-finisher')]).sort((a,b)=>a[0]-b[0]));
  check(info.map(r=>r[1]).join('/')==='3,047/-/6,673/4,700/-' &&
    info.filter(r=>r[2]).map(r=>r[0]).join()==='1','4초 피격과 22.9초 결정타 분리 '+JSON.stringify(info));
  await shot('attackers');
  check(await start(battle)===places,'같은 자리');
  await parry();
  const won=await end();
  check(won.includes('패배 → 승리 · 같은 진형') && won.includes('이번 판　패링 21,908 막음') &&
    won.includes('2대 생존 시간 · 1.8초 더 버팀') &&
    won.includes('2대 받은 피해 14,420 → 4,326') && won.includes('공격한 맹주 3명 → 3명'),won);
  check(await ev(()=>!DS.G.save.five && !Object.keys(db.docs).length),'화면에만 남긴 복기');
  await shot('compare');
  // 금빛을 지나 푸른 구간에서 엇박을 누르면 한 번 방어만 예약된다.
  await tap('[data-edit]');await start(battle);
  await p.waitForFunction(()=>{
    if(b.tick<74)return false;
    document.querySelector('.fv-fight:not(.ghost) [data-order="4"]').click();
    return true;
  });
  check((await cue())[3]==='한 번 방어 준비 · 금빛보다 늦었어요','금빛을 지난 푸른 구간');
  await p.waitForFunction(()=>b.tick>80);
  check(await ev(()=>b.stats.ally.perfect===0 && !b.queued('ally')),'엇박 돌파 예약 없음');
};
