// MOBILE=1 W=320 H=568 node tools/shot.js tools/t_windowreply.js
// 25~28화. 4화와 8화에서 실제로 디딘 길은 선택 세 곳과 따로 남는다.
'use strict';
module.exports=async function(p,shot,L){
  const ev=(fn,arg)=>p.evaluate(fn,arg),A=L.assert;
  await L.newGame(p,{cls:'arc',hero:'jumong'});await L.closeAll(p);
  await ev(()=>{
    DS.G.quiet=true;
    const s=DS.G.save;
    for(let i=1;i<=28;i++)DS.applyClear(s,DS.scn(i));
  });
  const tags=new Set();
  for(const route of ['aaaaa','bbbbb','aabab','bbaba','baabb','abbba','---ab','aaa--','-----','old']){
    const data=await ev(route=>{
      const s=DS.G.save,old=route==='old',k=old?'old':DS.cycKey(s);
      s.chs={k};
      [3,13,24].forEach((n,i)=>{if(route[i]!=='-')s.chs[n]=old?'a':route[i];});
      if(route[3]==='-')delete s.gapcheon;
      else s.gapcheon={k,way:route[3]==='a'?'arch':'river'};
      if(route[4]==='-')delete s.redBoat;
      else s.redBoat={k,way:route[4]==='a'?'tow':'cut'};
      const record=()=>JSON.stringify([s.gold,s.cleared,s.gear,s.tickets,s.chs,s.bestTenths,s.gapcheon,s.redBoat]);
      const start=record(),tags=[],errors=[],pages=[],text=[];
      const full=['aaaaa','bbbbb','-----'].includes(route);
      for(const [id,before,end] of [[25,13,12],[26,13,13],[27,13,12],[28,15,14]]){
        const sc=DS.scn(id);
        for(const after of [false,true]){
          const lines=(after?sc.outro:sc.intro).slice();
          if(lines.length!==(after?end:before))errors.push([id,after,lines.length]);
          text.push(DS.storyResolve(lines).map(l=>l.t).join(' '));
          if(!full)continue;
          DS.ui.closeAll();DS.ui.story(lines,null,sc.name,{shot:{id,after}});
          const o=document.querySelector('.ov.drama:not(.ghost)');o.born=0;
          const q=v=>o.querySelector(v),rect=v=>q(v).getBoundingClientRect();
          for(let i=0;i<lines.length;i++){
            const el=q('.line'),box=rect('.line'),name=lines[i].parcel;
            if(!el.textContent.trim()||box.left<-.5||box.right>innerWidth+1||box.top<rect('.skip').bottom||
              box.bottom>rect('.dr-meter').top+1||el.scrollHeight>el.clientHeight+2||el.scrollWidth>el.clientWidth+2)
              errors.push([id,i,el.textContent,box.bottom]);
            if(name && name.startsWith('reply')){
              const art=q('[data-bakery="'+name+'"]'),cap=rect('.dr-caption');
              if(!art||q('.dr-view').dataset.cut!=='bakery/'+name||!o.classList.contains('dr-still'))errors.push([id,i,name]);
              for(const label of o.querySelectorAll('.dr-view text')){
                const b=label.getBoundingClientRect();
                if(b.right>cap.left && b.left<cap.right && b.bottom>cap.top && b.top<cap.bottom)
                  errors.push([id,i,name,label.textContent,cap.bottom,b.top]);
              }
              if(!tags.includes(name)){
                tags.push(name);
                const doc=new DOMParser().parseFromString(DS.parcelArt(name),'image/svg+xml');
                if(doc.querySelector('parsererror')||doc.querySelectorAll('path,rect,circle').length<12||
                   [...doc.querySelectorAll('rect')].some(x=>['width','height'].some(z=>!(Number(x.getAttribute(z))>=0))))errors.push(name);
              }
            }
            if(i+1<lines.length)o.click();
          }
        }
        const page=DS.storyTrail(s,id).found;pages.push(page);
        const recent=JSON.parse(JSON.stringify(s));
        for(let i=id+1;i<=28;i++)delete recent.cleared[i];
        const now=DS.storySoFar(recent);
        if(!now.includes(page)||!now.includes(['목척교','테미고개','방송실','불마루'][id-25])||
          now.includes('회관에 내리는 아이들')||DS.storyTrail(recent,id+1).before!==page)errors.push([id,now]);
      }
      DS.ui.closeAll();
      const read=DS.Save.read(JSON.stringify(s));
      return {errors:errors.slice(0,4),tags,t:text.join(' '),pages,kept:start===record(),
        saved:read&&DS.dockRescue(read)===DS.dockRescue(s)&&DS.firstCrossing(read)===DS.firstCrossing(s)&&
          [25,26,27,28].every((n,i)=>DS.storyTrail(read,n).found===pages[i])};
    },route);
    A(!data.errors.length,route+' 대사와 그림 '+JSON.stringify(data.errors));
    A(data.kept&&data.saved,route+' 저장과 지도');
    for(const tag of data.tags)tags.add(tag);
    const t=data.t,r=route==='old'?'-----':route;
    A(/이불.*회관 창.*스물넷.*목척교.*돌멩이.*둘로 보여.*갑천 수문.*발가락 쪽.*왕을.*방송실 유리.*손바닥.*조용히.*해준아/.test(t),'사건 순서');
    A(t.includes('새긴 화살표')===(r[0]==='a')&&t.includes('방송 장비')===(r[0]==='b')&&
      t.includes('깃대에 「해」')===(r[1]==='a')&&t.includes('해준아, 밥 먹자아')===(r[1]==='b')&&
      t.includes('발판 위에서')===(r[2]==='a')&&t.includes('창에 입김 불어 봐')===(r[2]==='b'),'세 번의 선택');
    A(t.includes('이번엔 내가 줄을')===(r[4]==='a')&&t.includes('끊어 주신 그물')===(r[4]==='b')&&
      t.includes('삿대')===(r[4]==='-')&&data.pages[1].includes('그물')===(r[4]==='b'),'선장의 답');
    A(t.includes('누나도 발꿈치')===(r[3]==='a')&&t.includes('슬리퍼')===(r[3]==='b')&&
      t.includes('구멍 낸 애')===(r[3]==='-')&&data.pages[3].includes('슬리퍼')===(r[3]==='b'),'이웃의 답');
  }
  A(tags.size===36,'병실부터 방송실까지 '+tags.size+'장');
  const sample=()=>ev(()=>{
    DS.G.quiet=false;DS.ui.closeAll();
    const sc=DS.scn(28);DS.ui.story(sc.outro.filter(l=>l.parcel==='replyAnswer'),null,sc.name,{shot:{id:28,after:true}});
    const o=document.querySelector('.ov.drama:not(.ghost)');
    return getComputedStyle(o.querySelector('.rp-far')).animationName;
  });
  await p.emulateMedia({reducedMotion:'no-preference'});
  A(await sample()==='replyVoice','골목의 대답');
  await L.sleep(600);await shot('answer');
  await p.emulateMedia({reducedMotion:'reduce'});
  A(await sample()==='none','동작 줄이기');
};
