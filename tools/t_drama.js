// 5.57.0 저녁 먹고 가세요. 전투 전후와 다시 보기에서 같은 줄, 되감기, 자동, 갈림길, 옛 저장.
'use strict';
module.exports = async function(page, shot, L) {
  const A=L.assert, ev=(f,a)=>page.evaluate(f,a), wait=L.sleep;
  const tap=async s=>{await page.locator(s).first().tap({timeout:14000}); await wait(370);};
  const line=()=>ev(()=>{
    const o=document.querySelector('.ov.story.drama'), q=s=>o.querySelector(s);
    if(!o)return null;
    const r=s=>q(s).getBoundingClientRect(), box=r('.line'), frame=o.getBoundingClientRect();
    return {cut:q('.dr-view').dataset.cut,t:q('.line').textContent, art:!!q('svg,s6-pic .s6'), who:q('.who').textContent,
      auto:q('.dr-read').getAttribute('aria-pressed'),safe:box.top>r('.skip').bottom&&box.bottom<r('.dr-meter').top&&box.left>=frame.left&&box.right<=frame.right+1};
  });
  const state=()=>ev(()=>{const s=DS.G.save;return JSON.stringify([s.chs,s.gold,s.tickets,s.wtk,s.gear,s.cleared,s.party,s.ferry,s.fallen]);});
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
  const initial=await open(1);await shot('mill');
  await tap('.drama .line');await shot('mourner');await tap('.drama .back');
  A((await line()).t===initial.t,'앞줄로 돌아간다');
  await ev(()=>{DS.G.quiet=true;});
  for(let i=0;i<2;i++) await ev(()=>document.querySelector('.drama').click());
  A((await line()).cut.startsWith('mill/'),'쌀가마가 떠오른 방앗간');await shot('flower');
  for(let i=2;i<5;i++) await ev(()=>document.querySelector('.drama').click());
  const frame=await line();
  A(frame.cut.startsWith('below/')&&frame.safe,'문 안에서 온 목소리');await shot('time');
  await tap('.drama .back');
  A((await line()).cut.startsWith('mill/'),'대사를 되짚으면 이전 장면도 돌아온다');
  await open(2,true);
  await ev(()=>{for(let i=0;i<5;i++)document.querySelector('.drama').click();});
  A((await line()).cut.startsWith('reel/'),'초소의 녹음을 다시 튼다');await shot('recording');
  const original=await ev(()=>{DS.ui.closeAll();DS.chUi=true;return JSON.stringify(DS.G.save);});
  for(const k of ['a','b']){
    await ev(x=>{DS.G.save=JSON.parse(x);DS.chOpen(3,DS.scn(3),()=>{});},original);
    await wait(500);await tap('.chov [data-ch="'+k+'"]');
    A(await ev(x=>DS.chPick(DS.G.save,3)===x,k),'고개의 답을 직접 고른다 '+k);
    await ev(()=>DS.ui.closeAll());
    const scenes=await ev(x=>{
      const s=DS.G.save;s.chs[13]=x;s.chs[24]=x;
      const text=a=>DS.storyResolve(a).map(l=>l.t).join('\n');
      return [text(DS.scn(6).outro),text(DS.scn(32).outro),text(DS.LORE.ending)];
    },k);
    const hits=k==='a'?[/부엌 창에 불/,/「나루\. 마루\./,/표지판.*\n.*그대 글씨.*\n.*막내 올림/]:
      [/휘파람 두 번/,/임금님은 꼭 자기 차례에 노래/,/빈손.*\n.*화음을.*\n.*열두 장/];
    A(hits.every((re,i)=>re.test(scenes[i])),'여섯째와 마지막, 후일담까지 갈린다 '+k);
  }
  await ev(()=>{DS.chUi=false;});
  for(const x of ['a','b']){
    await ev(x=>{DS.G.save.chs[3]=x;},x);
    await open(6,true);
    const cut=await ev(()=>{
      const o=document.querySelector('.drama');
      for(let i=0;i<24&&o.isConnected;i++){
        if(/부엌 창에 불|휘파람 두 번/.test(o.querySelector('.line').textContent))return o.querySelector('.dr-view').dataset.cut;
        o.click();
      }
    });
    A(cut&&cut.startsWith(x==='a'?'window/':'birds/'),'약속에 맞는 장면 '+x);await shot('signal_'+x);
  }
  await open(8);await shot('boat');
  await open(19);await shot('room');
  await open(32,true);await shot('gate');
  const go=async t=>ev(t=>{
    const o=document.querySelector('.drama');
    for(let i=0;i<45&&o.isConnected;i++){ if(o.querySelector('.line').textContent===t) return true;o.click(); }
    return false;
  },t);
  A(await go('하나.')&&(await line()).cut.startsWith('clock/'),'마지막 시계');await shot('clock');
  A(await go('셋.')&&(await line()).cut==='sky/5/1','아이 차례에 동이 튼다');await shot('sky');
  await tap('.drama .back');A((await line()).cut!=='sky/5/1','되짚으면 다시 어둡다');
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
  const start=await line();A(start.auto==='true'&&/한가람 님, 회관에 밥이/.test(start.t),'저장된 이름으로 첫 방송');await shot('radio');
  await page.waitForFunction(t=>document.querySelector('.drama .line').textContent!==t,start.t,{timeout:15000});
  await tap('.drama .line');A((await line()).auto==='false','직접 넘기면 자동 읽기가 멎는다');
  const chapters=await ev(()=>{
    const keys=[];
    for(let n=0;n<3;n++){
      const o=document.querySelector('.drama');o.born=0;
      let advance=false;
      for(let j=0;o.isConnected&&j<45;j++){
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
