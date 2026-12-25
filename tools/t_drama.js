// 전투 전후와 다시 보기에서 같은 줄, 되감기, 자동, 갈림길, 옛 저장.
'use strict';
module.exports = async function(page, shot, L) {
  const A=L.assert, ev=(f,a)=>page.evaluate(f,a), wait=L.sleep;
  const tap=async s=>{await page.locator(s).first().tap({timeout:14000}); await wait(370);};
  const line=()=>ev(()=>{
    const o=document.querySelector('.ov.story.drama'), q=s=>o.querySelector(s);
    if(!o)return null;
    const r=s=>q(s).getBoundingClientRect(), box=r('.line'), frame=o.getBoundingClientRect();
    return {cut:q('.dr-view').dataset.cut,t:q('.line').textContent, art:!!q('.dr-view').firstElementChild, who:q('.who').textContent,
      auto:q('.dr-read').getAttribute('aria-pressed'),safe:box.top>r('.skip').bottom&&box.bottom<r('.dr-meter').top&&box.left>=frame.left&&box.right<=frame.right+1};
  });
  const state=()=>ev(()=>{const s=DS.G.save;return JSON.stringify([s.chs,s.gold,s.tickets,s.wtk,s.gear,s.cleared,s.party,s.fallen]);});
  await L.newGame(page,{name:'한가람',cls:'arc'});await L.closeAll(page);
  const open=async(id,after=false)=>{
    await ev(([id,after])=>{
      DS.ui.closeAll();const sc=DS.scn(id);
      DS.ui.story(after?sc.outro:sc.intro,null,sc.name);
    },[id,after]);await wait(600);
    const a=await line();A(a&&a.safe&&a.art,'그림과 대사 '+id+' '+a?.t);return a;
  };
  const sound=await ev(async()=>{
    const peaks=[];
    for(const fx of ['airCall','airTap','airReply','airSplice','airLamp','airWhistle','airChorus']) {
      const clip=await DS.Audio.probe(fx,{secs:2.2});
      const samples=clip.getChannelData(0);
      let peak=0;
      for(const y of samples)peak=Math.max(peak,Math.abs(y));
      peaks.push(peak);
    }
    return peaks;
  });
  A(sound.every(v=>v>.001&&v<1),'방송 효과음 일곱 개가 음량 범위 안에서 들린다');
  const initial=await open(1);await shot('open');
  await tap('.drama .line');await shot('second');await tap('.drama .back');
  A((await line()).t===initial.t,'앞줄로 돌아간다');
  await ev(()=>{DS.G.quiet=true;});
  // 그림이 바뀌는 자리를 원고에서 찾는다: 넘기면 바뀌고 되짚으면 이전 장면도 돌아온다
  const turn=await ev(()=>{
    const o=document.querySelector('.drama'),cut=()=>o.querySelector('.dr-view').dataset.cut;
    for(let i=0;i<60&&o.isConnected;i++){const a=cut();o.click();const b=cut();if(a!==b){o.querySelector('.back').click();return {a,b,back:cut()};}}
  });
  A(turn&&turn.back===turn.a,'대사를 되짚으면 이전 장면도 돌아온다 '+JSON.stringify(turn));await shot('turn');
  const original=await ev(()=>{DS.ui.closeAll();DS.chUi=true;return JSON.stringify(DS.G.save);});
  const seen={};
  for(const k of ['a','b']){
    await ev(x=>{DS.G.save=JSON.parse(x);DS.chOpen(3,DS.scn(3),()=>{});},original);
    await wait(500);await tap('.chov [data-ch="'+k+'"]');
    A(await ev(x=>DS.chPick(DS.G.save,3)===x,k),'고개의 답을 직접 고른다 '+k);
    await ev(()=>DS.ui.closeAll());
    const scenes=await ev(x=>{
      const s=DS.G.save;s.chs[13]=x;s.chs[24]=x;
      const text=a=>DS.storyResolve(a).map(l=>l.t).join('\n');
      return DS.SCENARIOS.map(sc=>text(sc.intro)+text(sc.outro)).concat(text(DS.LORE.ending));
    },k);
    seen[k]=scenes;
  }
  const split=seen.a.map((t,i)=>t!==seen.b[i]?i+1:0).filter(Boolean);
  A(split.length>=3&&split.includes(33),'고른 대로 뒤의 화와 후일담이 갈린다 '+split);
  await ev(()=>{DS.chUi=false;});
  for(const [id,after] of [[8,false],[19,false],[20,true],[32,true]]){await open(id,after);await shot('s'+id);}
  const scan=await ev(()=>{
    DS.ui.closeAll();const s=DS.G.save;
    const titles=new Set(DS.DRAMA_TITLES), faults=[];let total=0;
    for(const sc of DS.SCENARIOS) {
      for(const lines of [sc.intro,sc.outro]){
        const resolved=DS.storyResolve(lines);
        if(resolved.length<9||resolved.some(l=>!l.t||/\{[^}]*\}|undefined/.test(l.w+l.t))) faults.push(sc.id);
        total+=resolved.length;
      }
    }
    s.cleared[1]=1;s.cleared[3]=1;DS.storybook();
    return {n:titles.size,total,faults};
  });
  A(scan.n===32&&!scan.faults.length&&scan.total>750,'서른두 화 '+JSON.stringify(scan));
  const before=await state();
  await wait(600);await shot('book');
  await tap('[data-run-drama]');
  A((await page.locator('.drama .skip').textContent())==='그만 보기','연속 재생을 멈추는 단추');
  const start=await line();A(start.auto==='true'&&start.t===await ev(()=>DS.storyResolve(DS.LORE.prologue)[0].t),'여는 장면의 첫 줄부터');await shot('radio');
  await page.waitForFunction(t=>document.querySelector('.drama .line').textContent!==t,start.t,{timeout:15000});
  await tap('.drama .line');A((await line()).auto==='false','직접 넘기면 자동 읽기가 멎는다');
  const chapters=await ev(()=>{
    const keys=[];
    for(let n=0;n<3;n++){
      const o=document.querySelector('.drama');o.born=0;
      let advance=false;
      for(let j=0;o.isConnected&&j<90;j++){
        advance=o.querySelector('.next').textContent.includes('다음 장면');o.click();
      }
      if(!advance)throw Error('다음 장면의 넘김 안내가 없다');
      keys.push(document.querySelector('.drama .dr-caption').innerText);
    }
    return keys;
  });
  A(/01화.*전투 전/.test(chapters[0])&&/01화.*전투 후/.test(chapters[1])&&/03화/.test(chapters[2]),'본 장면만 순서대로 이어진다');
  await wait(400);await tap('.drama .skip');
  A(!await line()&&before===await state()&&await page.locator('.jr-book').count()===1,'닫으면 책으로, 보상과 저장과 선택 그대로');
};
