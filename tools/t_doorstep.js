// 「문 앞 식당」. 지난 대와 이번 대의 같은 답, 엇갈린 답, 기록이 없는 판과 실제 무대.
'use strict';
module.exports=async function(p,shot,L){
  const A=L.assert, ev=(f,x)=>p.evaluate(f,x), wait=L.sleep;
  const tap=async sel=>{await p.locator(sel).first().click({timeout:10000});await wait(360);};
  await L.newGame(p,{cls:'arc'});await L.closeAll(p);
  const bad=await ev(()=>{
    const D=DS,s=D.newSave('가람','arc'),bad=[];
    for(let i=1;i<=32;i++)s.cleared[i]=1;
    Object.assign(s.eg,{gen:4,on:1,c:{}});
    if(D.springChapter(s,1))bad.push('첫 승리 전');
    s.eg.c[32]=1;
    if(!D.springChapter(s,1)||D.springChapter(s,5))bad.push('32화부터 승리');
    s.eg.c={...s.cleared};
    s.chs={k:D.cycKey(s).replace('g4','g2'),3:'a',13:'b',24:'b'};
    if(D.springChapter(s,5).prop!=='runner')bad.push('두 대 전');
    for(const prev of ['a','b',''])for(const now of ['a','b',''])for(const table of ['knot','bag','']){
      s.chs={k:D.cycKey(s),back:prev.repeat(3),3:now,13:now,24:now};
      s.eg.table=table;
      const before=JSON.stringify(s),books=[1,5,10,15,20,25,32].map(n=>D.springChapter(s,n));
      const [,road,cart,,king,rest,end]=books,txt=b=>JSON.stringify(b.lines);
      if(books.map(b=>b.lines.length).join()!=='8,7,7,8,8,8,12'||books.some(b=>!b.recap))bad.push('호흡');
      if(road.prop!==({a:'guide',b:'lift'}[prev]||'runner')||cart.prop!==({a:'guide',b:'lift'}[now]||'runner')||
        king.prop!==({a:'pole',b:'tune'}[now]||'plain')||end.prop!==({a:'stool',b:'many'}[now]||'child'))bad.push('소품');
      if(!txt(rest).includes(({a:'발판',b:'당번표'})[prev]||'빈 의자'))bad.push('지난 당번');
      if(!end.recap.includes(({a:'막내',b:'열두 형제'})[now]||'전령')||
        !txt(end).includes(({knot:'네가 같이 먹어',bag:'꼭 앉혀서 먹일 것'})[table]||'네 무릎'))bad.push('결말');
      if(JSON.stringify(s)!==before)bad.push('기록 변동');
    }
    return bad;
  });
  A(!bad.length,'27갈래와 옛 기록, 일곱 편의 길이 및 요약 '+bad.join());
  for(const k of ['a','b']){
    await ev(k=>{
      const g=DS.G,s=g.save,old=k==='a'?'b':'a';g.quiet=true;DS.chUi=true;
      for(let i=1;i<=32;i++)s.cleared[i]=1;
      Object.assign(s.eg,{gen:2,on:1,c:{...s.cleared},table:k==='a'?'knot':'bag',roll:[{g:2,y:13}]});
      s.chs={k:DS.cycKey(s).replace(/^g2/,'g1'),3:old,13:old,24:old};
      s.news=[];s.cineQ=[];
    },k);
    await ev(k=>{
      const s=DS.G.save,sc=DS.egScn(k==='a'?1:2,2,s);
      const line=k==='a'?sc.intro[0]:DS.R2_TXT.scn[2];
      DS.ui.story([line],null,sc.name,{shot:{id:sc.id,gen:sc.gen,after:false}});
    },k);
    await wait(430);
    A(await ev(()=>document.querySelector('.story .dr-caption').textContent.includes('전투 전')&&!document.querySelector('.story .trail-ask')),'다음 대의 전투 전 표지 '+k);
    await L.skipStory(p,2);
    A(!await p.locator('.ov.story:not(.ghost)').count(),'한 줄 도입에서 전투로 '+k);
    for(const n of [3,13,24]){
      await ev(n=>{DS.chOpen(n,DS.egScn(n,2,DS.G.save),()=>{});},n);
      await wait(450);await tap('.chov [data-ch="'+k+'"]');await L.skipStory(p,10);await L.closeAll(p);
      A(await ev(([n,k])=>DS.chPick(DS.G.save,n)===k&&DS.chOld(DS.G.save,n)===(k==='a'?'b':'a'),[n,k]),n+'화 '+k);
    }
    const record=()=>ev(()=>{const s=DS.G.save;return JSON.stringify([s.chs,s.gear,s.eg,s.gold]);});
    const before=await record();
    await ev(()=>{DS.storybook();});await wait(440);
    A(await ev(k=>document.querySelector('.jr-book .hw-recap').textContent.includes(k==='a'?'막내':'열두 형제'),k),'다시 보기 요약 '+k);
    for(const [n,count] of [[1,8],[5,7],[10,7],[15,8],[20,8],[25,8],[32,12]]){
      await tap('.jr-book [data-meal="'+n+'"]');
      for(let i=0;i<count;i++){
        const fault=await ev(([n,i])=>{
          const o=document.querySelector('.hw-story:not(.ghost)');o.born=0;
          if(i)o.click();
          const line=o.querySelector('.line'), r=line.getBoundingClientRect(), next=o.querySelector('.next').getBoundingClientRect();
          if(o.querySelector('.hw-play').dataset.beat!==n+'-'+i)return '장면';
          if(line.scrollHeight>line.clientHeight+1||r.bottom>next.top+1||r.left<0||r.right>innerWidth||r.top<0)return '본문 '+[line.scrollHeight,line.clientHeight,r.bottom,next.top];
          if(n===1&&!i&&!o.querySelector('.hw-place').textContent.includes(DS.standYW(13)))return '지난 세월';
          if(!o.querySelector('.hw-tag').hidden){
            const face=o.querySelector('.hw-sol').getBoundingClientRect();
            if(o.querySelector('.hw-tag').getBoundingClientRect().bottom>face.top+.45*face.height)return '얼굴 가림';
          }
          if(n===32&&i===4&&(!o.querySelector('.hw-guest')||!o.querySelector('.hw-guard')))return '모자 교대';
          if(n===32&&i===3&&!o.querySelector('.hw-tag.turned'))return '나무패';
          if(n===32&&i>=8&&!!o.querySelector('.hw-cold')!==(i<11))return '다시 데운 국';
          return '';
        },[n,i]);
        if(fault)throw Error([k,n,i,fault].join(' '));
        if(({1:2,10:3,15:7,20:3,32:4})[n]===i||n===32&&[3,7,11].includes(i)){
          await wait(180);await shot(k+'_'+n+'_'+i);
        }
      }
      await tap('.hw-story .skip');
    }
    A(await record()===before,'58장면과 다시 보기 전후 기록 '+k);
    await L.closeAll(p);
  }
};
