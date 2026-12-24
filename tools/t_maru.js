// W=390 H=844 MOBILE=1 node tools/shot.js tools/t_maru.js
// 연달아 읽어도 손에 든 물건과 13화의 선택이 뒤섞이지 않는지 본다.
'use strict';
module.exports=async function(p,shot,L){
  const ev=(fn,arg)=>p.evaluate(fn,arg),A=L.assert;
  await L.newGame(p,{cls:'inf',hero:'kimyusin'});await L.closeAll(p);
  await ev(()=>{
    DS.G.quiet=true;
    const s=DS.G.save;
    for(let i=1;i<=19;i++)DS.applyClear(s,DS.scn(i));
    s.founder='다온';
  });
  for(const pick of ['a','b','']){
    const report=await ev(pick=>{
      const s=DS.G.save;
      s.chs={k:DS.cycKey(s),3:'a'};
      if(pick)s.chs[13]=pick;
      const prev=JSON.stringify([s.gold,s.cleared,s.tickets,s.chs,s.ember,s.bestTenths]);
      const cuts=[],seen=[],errors=[],pages=[];
      for(const [id,intro,outro] of [[13,13,14],[14,15,15],[15,21,16],[16,13,11],[17,14,14],[19,14,13]]){
        const sc=DS.scn(id);
        for(const after of [false,true]){
          const lines=after?sc.outro:sc.intro,story=DS.storyResolve(lines);
          DS.ui.closeAll();DS.ui.story(lines,null,sc.name,{shot:{id,after}});
          const o=document.querySelector('.ov.drama:not(.ghost)');o.born=0;
          const q=x=>o.querySelector(x),rect=x=>q(x).getBoundingClientRect();
          if(story.length!==(after?outro:intro))errors.push([id,after,story.length]);
          for(let j=0;j<story.length;j++){
            if(id===14 && after && j===5)DS.founderSweep();
            const line=q('.line'),r=rect('.line'),cut=q('.dr-view').dataset.cut;
            if(r.left<-.1 || r.right>innerWidth+1 || r.bottom>rect('.dr-meter').top+1 ||
              r.top<rect('.skip').bottom || line.scrollHeight>line.clientHeight+2 || !line.textContent.trim())
              errors.push([id,j,line.textContent,r.height,line.scrollHeight]);
            if(cut.startsWith('bakery/maru')){
              const prop=cut.slice(7);
              if(!cuts.includes(prop)){
                if(new DOMParser().parseFromString(DS.parcelArt(prop),'image/svg+xml').querySelector('parsererror')||
                  !o.querySelector('[data-bakery="'+prop+'"]'))errors.push([id,j,prop]);
                cuts.push(prop);
              }
            }
            if(q('.who').textContent==='봄이'&&id<16&&/하겐/.test(q('.who').dataset.role))errors.push('아빠를 미리 밝힘');
            seen.push(line.textContent);
            if(j+1<story.length)o.click();
          }
        }
        pages.push(DS.storyTrail(s,id).found);
      }
      DS.ui.closeAll();
      const kept=JSON.stringify([s.gold,s.cleared,s.tickets,s.chs,s.ember,s.bestTenths])===prev;
      const load=DS.Save.read(JSON.stringify(s));
      return {cuts,n:seen.length,pages:pages.join(' '),all:seen.join(' '),errors:errors.slice(0,4),kept,
        loaded:load && DS.chPick(load,13)===pick && DS.storyTrail(load,16).found===DS.storyTrail(s,16).found};
    },pick);
    A(!report.errors.length,'글줄 수와 화면, 소품 '+report.n+' '+JSON.stringify(report.errors));
    A(report.kept&&report.loaded,'다시 읽기와 저장 복구 뒤 선택, 재화, 기록 유지');
    A(/귀는 제가 하나.*마흔 번.*\[다온\] 아저씨.*두 장씩.*열네 해.*한쪽 귀.*회관 부엌 창.*먼저 타기로/.test(report.all),'사과, 첫 맹주, 보리의 편지와 뒷자리');
    const route=pick==='a'?['maruTag','maruSign','maruReply','maruTrain']:pick==='b'?['maruCall','maruAnswer','maruChorus']:[];
    const unique=['maruTag','maruSign','maruReply','maruTrain','maruCall','maruAnswer','maruChorus'];
    A(unique.every(c=>report.cuts.includes(c)===route.includes(c))&&report.cuts.length===14+route.length,
      '고른 길과 같은 소품 '+report.cuts.join(' '));
    A(pick==='a'?/받침을.*아빠.*꼭 갖다줘요.*두 글자에 볼/.test(report.all)&&/깃대.*천에.*글씨를 받았다/.test(report.pages):
      pick==='b'?/토끼 사과도 줘요.*끝이 곱게.*맨날 거기서 삑.*아빠처럼 삑/.test(report.all)&&/노래.*한 소절.*노래를 따라/.test(report.pages):
      /이번엔 아빠가 그려 줘/.test(report.all)&&!/노래 한 소절|봄이의 천/.test(report.pages),'왕릉에서 갈대밭과 대전역까지 '+(pick||'옛 저장'));
    await ev(()=>{
      const sc=DS.scn(16);DS.ui.story(sc.outro,null,sc.name,{shot:{id:16,after:true}});
      const o=document.querySelector('.ov.drama:not(.ghost)');o.born=0;
      for(let i=0;i<4;i++)o.click();
    });
    await L.sleep(940);await shot('answer-'+(pick||'old'));
    const answer=await ev(()=>document.querySelector('.drama .line').textContent);
    await p.locator('.drama .back').click();await L.sleep(300);
    A(await ev(()=>document.querySelector('.drama .line').textContent)!==answer,'앞줄');
    await p.locator('.drama .line').click();await L.sleep(480);
    A(await ev(()=>document.querySelector('.drama .line').textContent)===answer,'다시 같은 대답');
    await L.closeAll(p);
  }
};
