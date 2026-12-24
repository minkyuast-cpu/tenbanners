// W=390 H=844 MOBILE=1 node tools/shot.js tools/t_market.js
// 21~25화. 세 갈림길을 섞어도 줄 수와 물건이 맞고, 지난 세대의 선택은 가져오지 않는다.
'use strict';
module.exports=async function(p,shot,L){
  const ev=(fn,arg)=>p.evaluate(fn,arg),A=L.assert;
  await L.newGame(p,{cls:'arc',hero:'jumong'});await L.closeAll(p);
  await ev(()=>{
    const s=DS.G.save;
    DS.G.quiet=true;
    for(let i=1;i<=25;i++)DS.applyClear(s,DS.scn(i));
    s.founder='다온';
  });
  const tags=new Set();
  for(const route of ['aaa','bbb','aba','bab','aab','baa','abb','bba','---','old']){
    const data=await ev(route=>{
      const s=DS.G.save,old=route==='old',empty=route==='---',k=DS.cycKey(s);
      s.chs=old?{k:'old',3:'b',13:'b',24:'a'}:empty?{k}:{k,3:route[0],13:route[1],24:route[2]};
      const record=()=>JSON.stringify([s.gold,s.cleared,s.gear,s.tickets,s.chs,s.bestTenths,s.naruInk,s.lakeStep]);
      const start=record(),tags=[],errors=[],text=[],pages=[];
      const pick=DS.chPick(s,24),a=DS.chPick(s,3),b=DS.chPick(s,13);
      const full=['aaa','bbb','---'].includes(route);
      for(const [id,before,end] of [[21,15,14],[22,15,13],[23,13,13],[24,14,13],[25,13,12]]){
        const sc=DS.scn(id);
        for(const after of [false,true]){
          const part=after?sc.outro:sc.intro;
          const lines=part.slice();
          if(lines.length!==(after?end:before))errors.push([id,after,lines.length]);
          if(id===24 && after && pick){
            const reply=DS.chAfter(24,pick,{txt:'확인'},s);
            if(reply.length!==5)errors.push('선택 뒤 '+reply.length);
            lines.push(...reply);
          }
          if(id===23 && !after && lines[9].parcel!=='marketInk')errors.push('궁병의 경고');
          if(id===22 && after && lines[3].parcel!=='marketTongs')errors.push('화덕지기의 그림자');
          text.push(DS.storyResolve(lines).map(l=>l.t).join(' '));
          if(!full)continue;
          DS.ui.closeAll();DS.ui.story(lines,null,sc.name,{shot:{id,after}});
          const o=document.querySelector('.ov.drama:not(.ghost)');o.born=0;
          const q=v=>o.querySelector(v),rect=v=>q(v).getBoundingClientRect();
          for(let i=0;i<lines.length;i++){
            const el=q('.line'),box=rect('.line'),t=el.textContent;
            if(!t.trim()||box.left<-.5||box.right>innerWidth+1||box.top<rect('.skip').bottom||
              box.bottom>rect('.dr-meter').top+1||el.scrollHeight>el.clientHeight+2||el.scrollWidth>el.clientWidth+2)
              errors.push([id,i,t,box.bottom,el.scrollHeight]);
            const name=lines[i].parcel;
            if(name && name.startsWith('market')){
              if(q('.dr-view').dataset.cut!=='bakery/'+name||!q('[data-bakery="'+name+'"]')||
                !q('.dr-view svg')||!o.classList.contains('dr-still'))errors.push([id,i,name]);
              const cap=rect('.dr-caption');
              for(const label of o.querySelectorAll('.dr-view text')){
                const box=label.getBoundingClientRect();
                if(box.right>cap.left && box.left<cap.right && box.bottom>cap.top && box.top<cap.bottom)
                  errors.push([id,i,name,label.textContent,cap.bottom,box.top]);
              }
              if(!tags.includes(name)){
                tags.push(name);
                const doc=new DOMParser().parseFromString(DS.parcelArt(name),'image/svg+xml');
                if(doc.querySelector('parsererror')||doc.querySelectorAll('path,rect,circle').length<12)errors.push(name);
              }
            }
            if(i+1<lines.length)o.click();
          }
        }
        pages.push(DS.storyTrail(s,id).found);
      }
      DS.ui.closeAll();
      const read=DS.Save.read(JSON.stringify(s));
      const map=DS.buildScenario(DS.scn(23),3,'arc'),initial=JSON.stringify([map.units,map.map,map.posts]);
      DS.marketFronts(map,s);
      const g=document.createElement('canvas').getContext('2d');
      const view={time:3,sim:{units:map.units},calmN:true};
      for(const d of map.decor){
        const units=map.units.filter(u=>u.grp===d.shopGuard);
        if(!units.length||d.pack!==(a==='b'))errors.push('가게 앞 초소');
        const draw=()=>DS.View.prototype.drawStall.call(view,g,d);
        draw();
        if(d.openAt!=null)errors.push('먼저 열린 가게');
        view.sim.units=map.units.filter(u=>u.grp!==d.shopGuard);
        draw();
        if(d.openAt!==3)errors.push('열리지 않은 가게');
        view.sim.units=map.units;
      }
      if(map.decor.length!==2||initial!==JSON.stringify([map.units,map.map,map.posts]))errors.push('시장 배치');
      return {errors:errors.slice(0,4),tags,t:text.join(' '),pages,kept:start===record(),
        saved:read&&DS.chPick(read,24)===pick&&DS.chPick(read,3)===a&&DS.chPick(read,13)===b&&
          [21,22,23,24,25].every((n,i)=>DS.storyTrail(read,n).found===pages[i])};
    },route);
    A(!data.errors.length,route+' 줄 수와 화면, 가게 두 곳 '+JSON.stringify(data.errors));
    A(data.kept&&data.saved,route+' 보상과 선택, 다시 읽은 다섯 화');
    for(const tag of data.tags)tags.add(tag);
    const t=data.t,missing=route==='---'||route==='old';
    A(/종을 녹인댔어요.*해준.*기사단.*시장 가게 문.*추가 물속.*솥에서 딸려.*추를 씻어.*세 번째 종.*이쪽 열쇠/.test(t),'물건과 이동 순서');
    A(t.includes('지게를 셔터')===(route[0]==='b')&&t.includes('지도에 가게')===(route[0]!=='b'),'3화의 일');
    A(t.includes('마루 옆에')===(route[1]==='a')&&t.includes('마루의 노래')===(route[1]==='b'),'13화의 부름');
    A(t.includes('막내가 다시 발판')===(route[2]==='a')&&t.includes('형제들이 창을')===(route[2]==='b')&&
      t.includes('누나, 뒷칸 끈 풀게.')!==missing&&!t.includes('막내가 보낸 발판'),'24화의 답');
    A(data.pages[2].includes('영업 중')===(route[1]==='a')&&data.pages[2].includes('노래')===(route[1]==='b')&&
      data.pages[3].includes('막내')===(route[2]==='a')&&data.pages[3].includes('누나')===(route[2]==='b'),'선택과 줄거리');
  }
  A(tags.size===37,'시장 그림 '+tags.size);
  for(const pick of ['a','b']){
    await ev(()=>{
      DS.ui.closeAll();DS.chUi=true;
      const s=DS.G.save;s.chs={k:DS.cycKey(s)};
      DS.chOpen(24,DS.scn(24),()=>{});
    });
    await p.locator('.chov [data-ch="'+pick+'"]').tap();
    await p.waitForSelector('.ov.drama:not(.ghost)');
    const cuts=await ev(()=>{
      const o=document.querySelector('.ov.drama:not(.ghost)');o.born=0;
      const get=()=>o.querySelector('.dr-view').dataset.cut;
      const a=get();o.click();o.click();return [a,get()];
    });
    A(cuts.join(' ')===(pick==='a'?'bakery/marketSolo bakery/marketTrace':'bakery/marketRelay bakery/marketLetters'),'직접 선택과 다시 보기 '+cuts);
    await L.sleep(320);await shot('door'+pick);
  }
  const sample=()=>ev(()=>{
    DS.G.quiet=false;DS.ui.closeAll();
    const sc=DS.scn(23);DS.ui.story(sc.intro.filter(l=>l.parcel==='marketKnock'),null,sc.name,{shot:{id:23,after:false}});
    const o=document.querySelector('.ov.drama:not(.ghost)');
    return getComputedStyle(o.querySelector('.mk-reply')).animationName;
  });
  await p.emulateMedia({reducedMotion:'no-preference'});
  A(await sample()==='mkKnock','두 번째 대답');
  await L.sleep(390);await shot('knock');
  await p.emulateMedia({reducedMotion:'reduce'});
  A(await sample()==='none','동작 줄이기');
};
