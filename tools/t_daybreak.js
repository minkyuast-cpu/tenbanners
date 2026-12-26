// 한 장을 미리 채워 3화 결정과 마지막 결과를 실제 단추로 넘긴다. TURN=90 또는 270이면 그 사이에 기기를 돌린다.
'use strict';
module.exports=async function(p,shot,L){
  const ev=(f,a)=>p.evaluate(f,a), A=L.assert, wait=L.sleep, size=p.viewportSize();
  const k=process.env.WALK==='2'?'b':'a', angle=+process.env.TURN||0;
  const ov='.ov.story:not(.ghost)';
  const tap=async q=>{await p.locator(q).last().tap({timeout:13000});await wait(480);};
  await L.newGame(p,{cls:'arc',hero:'jumong'});await L.closeAll(p);
  await L.edit(p,function(){
    s.opt.cine='off';s.news=[];s.cineQ=[];
    for(let i=1;i<=DS.EG.last;i++)s.cleared[i]=1;
    DS.chSet(s,3,'a');DS.chSet(s,13,'b');DS.chSet(s,24,'a');
    s.chars[s.hero].ls=DS.ageOf(s,s.chars[s.hero])+55;
    DS.egStart(s);DS.egRunAuto(s,{keep:'none',hand:false,call:'none'});
    if(s.lg){s.lg.pend=[];s.lg.oweLater=true;}
    s.news=[];s.cineQ=[];DS.G.quiet=true;DS.chUi=true;
  });
  A(await ev(k=>{const s=DS.G.save;DS.ui.closeAll();return DS.r2Pick(s,k==='b')&&!DS.egDawn(s);},k),'이전 대의 아침을 미리 열지 않는다');
  await ev(()=>{DS.journeyOpen();});await wait(650);
  A((await p.locator('.journey .sb').last().innerText()).includes('대전역'),'길잡이에 멈춘 기차가 보인다');
  await shot('guide');
  await ev(()=>{const s=DS.G.save;DS.ui.closeAll();const sc=DS.egScn(3,2,s);DS.applyClear(s,sc);DS.chOpen(3,sc,()=>{});});
  await wait(590);await tap('.chb[data-ch="'+k+'"]');await L.skipStory(p);
  await ev(()=>DS.journeyOpen()&&true);await wait(540);
  const hint=k==='a'?'역 쪽으로':'승강장';
  A((await p.locator('.journey .sb').last().innerText()).includes(hint),'길잡이에 약속의 다음 장면이 보인다');
  await shot('hint');
  const result=await ev(k=>{
    DS.ui.closeAll();const s=DS.G.save;
    for(const id of [13,24])DS.chSet(s,id,'b');
    const last=k==='b'?32:1;
    for(const b of DS.SCENARIOS)if(b.id!==last){s.eg.c[b.id]=1;if(k==='b')s.r2.c[b.id]=1;}
    const sc=DS.egScn(last,2,s),out=DS.applyClear(s,sc);
    const lines=DS.egCloseLines(2,s);
    window.__closed=0;DS.showResult(sc,out,()=>window.__closed++);
    return {done:out.eg.done,first:lines[0].t,n:lines.length,story:DS.egDawn(s),choice:s.eg.dawn.k};
  },k);
  A(result.done&&result.choice===k&&result.story.count===3&&result.story.road===+(k==='b'),'선택과 완주한 길을 함께 남긴다 '+k);
  await wait(1100);await tap('.res2 .rfoot [data-close]');
  if(await ev(()=>!document.querySelector('.story.drama:not(.ghost)')))await L.skipStory(p,1);
  await p.waitForSelector(ov+'.drama',{timeout:12000});
  await wait(430);await shot('before');
  A(await ev(()=>document.querySelector('.story.drama:not(.ghost) .dr-caption').textContent.includes('2 / 10')),'공을 받은 뒤의 별 둘');
  await ev(n=>{const o=document.querySelector('.story.drama:not(.ghost)');o.born=0;for(let i=0;i<n-3;i++)o.click();},result.n);
  const inspect=()=>ev(()=>{
    const o=document.querySelector('.story.drama:not(.ghost)'), line=o.querySelector('.line'),box=line.getBoundingClientRect();
    return {txt:line.textContent,title:o.querySelector('.dr-caption').textContent,stars:o.querySelectorAll('.eg-lit').length,
      fits:line.scrollWidth<=line.clientWidth+1&&box.top>=0&&box.bottom<=innerHeight+1&&box.left>=0&&box.right<=innerWidth+1};
  });
  for(let i=0;i<3;i++){
    if(i)await tap(ov+' .line');
    const a=await inspect();A(a.fits&&a.stars===3&&a.title.includes('대전역')&&a.txt===result.story.lines[i].t,'기차 '+JSON.stringify(a));
    await shot('train'+i);
  }
  A(result.story.lines[2].t.includes(k==='a'?'등을':'책가방'),'선택한 방식으로 아이를 배웅한다');
  await tap(ov+' .line');await L.skipStory(p);
  A(await ev(()=>window.__closed===1),'맺음 뒤 한 번만 돌아간다');
  const read=()=>ev(()=>{const s=DS.G.save;return JSON.stringify([s.eg.dawn,s.eg.c,s.chs,s.tickets,s.gold,s.gear,s.r2]);});
  const before=await read();
  await ev(()=>{DS.ui.closeAll();DS.G.save=DS.Save.read(JSON.stringify(DS.G.save));DS.openMenu('map');});
  await wait(540);await tap('[data-storybook]');await shot('book');await tap('[data-dawn]');
  A((await inspect()).txt===result.story.lines[0].t,'다시 읽어도 같은 아침');
  if(angle){
    await p.setViewportSize({width:size.height,height:size.width});await ev(a=>DS.upright.fake(a),angle);await wait(750);
    A(await ev(a=>DS.upright.on()===a,angle),'가로에서도 세로 유지');
    await shot('turned');
    const r=await p.locator(ov+' .line').boundingBox();await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await wait(520);
    A((await inspect()).txt===result.story.lines[1].t,'돌린 채 한 줄 넘김');
    await p.setViewportSize(size);await ev(()=>DS.upright.fake(0));await wait(650);
  }else await tap(ov+' .line');
  await tap(ov+' .back');
  A((await inspect()).txt===result.story.lines[0].t,'한 줄 뒤로');
  await tap(ov+' .skip');
  A(await read()===before,'다시 보기로 선택, 장비, 보상, 완주 기록을 바꾸지 않는다');
  // 긴 대사와 열 번째 별, 열 개를 모두 켠 다음까지 같은 크기에서 확인한다.
  const failures=await ev(()=>{
    const s=DS.G.save,bad=[];
    DS.ui.closeAll();s.eg.gen=10;
    for(let n=1;n<=9;n++)for(const k of ['a','b','']){
      s.eg.dawn={g:10,n,k,r:0};
      const scene=DS.egDawn(s);
      DS.ui.story(scene.lines,null,scene.title,{shot:{id:33,gen:10,dawn:scene}});
      const o=document.querySelector('.story.drama:not(.ghost)');o.born=0;
      for(let j=0;j<3;j++){
        if(j)o.click();
        const l=o.querySelector('.line'), b=l.getBoundingClientRect(), h=o.querySelector('.dr-caption').getBoundingClientRect();
        if(l.textContent!==scene.lines[j].t||l.scrollWidth>l.clientWidth+1||b.bottom>innerHeight+1||b.top<h.bottom||
           o.querySelectorAll('.eg-lit').length!==Math.min(10,n+2))bad.push([n,k,j,l.textContent]);
      }
      DS.ui.closeAll();
    }
    return bad;
  });
  A(!failures.length,'아침 27벌의 글과 별 '+JSON.stringify(failures));
};
