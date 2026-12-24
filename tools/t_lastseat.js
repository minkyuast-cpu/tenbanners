// MOBILE=1 W=320 H=568 node tools/shot.js tools/t_lastseat.js
// 수문부터 아침까지. 5.61.2에서 같은 인원으로 읽던 줄 수를 지킨다.
'use strict';
module.exports=async function(p,shot,L){
  const ev=(fn,arg)=>p.evaluate(fn,arg),A=L.assert;
  await L.newGame(p,{cls:'arc',hero:'jumong'});await L.closeAll(p);
  const base=await ev(()=>{
    const s=DS.G.save;DS.G.quiet=true;s.founder='다온';
    for(let i=1;i<=32;i++)DS.applyClear(s,DS.scn(i));
    return JSON.stringify(s);
  });
  const seen=new Set();
  for(const route of ['aaaaa','bbbbb','-----','aba-b','baaba','old','loss']){
    const d=await ev(([base,route])=>{
      const s=DS.G.save=JSON.parse(base),old=route==='old',lost=route==='loss';
      const k=old?'old':DS.cycKey(s),r=old?'aaaaa':lost?'-----':route;
      s.chs={k};
      [3,13,24].forEach((n,i)=>{if(r[i]!=='-')s.chs[n]=r[i];});
      if(r[3]!=='-')s.gapcheon={k,way:r[3]==='a'?'arch':'river'};
      if(r[4]!=='-')s.redBoat={k,way:r[4]==='a'?'tow':'cut'};
      if(lost){s.chars[s.hero].down=true;DS.linSettle(s,'한빛탑');}
      const record=()=>JSON.stringify([s.gold,s.gear,s.tickets,s.cleared,s.bestTenths,s.chs,s.gapcheon,s.redBoat,s.fallen]);
      const before=record(),text=[],sizes=[],errors=[],tags=[],full=['aaaaa','bbbbb','-----','loss'].includes(route);
      const str=ls=>DS.storyResolve(ls).map(l=>l.t);
      function read(id,after,stage){
        const sc=id<33?DS.scn(id):null,ls=sc?(after?sc.outro:sc.intro):DS.LORE.ending,lines=str(ls);
        if(!stage){sizes.push(lines.length);text.push(lines.join(' '));}
        if(!full)return;
        DS.ui.closeAll();DS.stageClear(true);
        const visible=stage?ls.filter(line=>str([line]).length):[];
        if(stage)DS.stageEnding(ls,null);
        else DS.ui.story(ls,null,sc?sc.name:'엔딩',{shot:{id,after}});
        const o=document.querySelector('.ov.story:not(.ghost)');o.born=0;
        const q=v=>o.querySelector(v),rect=v=>q(v).getBoundingClientRect();
        for(let i=0;i<lines.length;i++){
          if(i)o.click();
          const el=q('.line'),b=rect('.line'),limit=stage?rect('.next').top:rect('.dr-meter').top;
          if(!el.textContent.trim()||b.left<-.5||b.right>innerWidth+1||b.top<rect('.skip').bottom||
             b.bottom>limit+1||el.scrollHeight>el.clientHeight+2||el.scrollWidth>el.clientWidth+2)
            errors.push([id,i,lines[i],b.top,b.bottom,limit]);
          const art=stage?document.querySelector('#stgkeep .stg-laces [data-bakery]'):q('.dr-view [data-bakery]');
          const tag=art?.dataset.bakery;
          if(stage&&tag!==visible[i]?.parcel)errors.push([id,i,tag,visible[i]?.parcel]);
          if(!tag?.startsWith('seat'))continue;
          if(!stage&&q('.dr-view').dataset.cut!=='bakery/'+tag)errors.push([id,i,tag]);
          if(tags.includes(tag))continue;
          tags.push(tag);
          const doc=new DOMParser().parseFromString(DS.parcelArt(tag),'image/svg+xml');
          if(doc.querySelector('parsererror')||doc.querySelectorAll('path,circle,rect').length<12)errors.push(tag);
        }
      }
      for(let id=29;id<=32;id++){
        read(id,false,false);read(id,true,false);
        const page=DS.storyTrail(s,id).found,now=JSON.parse(base);
        for(let j=id+1;j<=32;j++)delete now.cleared[j];
        if(!page||!DS.storySoFar(now).includes(DS.storyTrail(now,id).found)||
           (id<32&&DS.storyTrail(s,id+1).before!==page))errors.push([id,page]);
      }
      read(33,false,false);read(33,false,true);DS.ui.closeAll();DS.stageClear(true);
      if(lost){
        DS.showRecord(null,true);
        const t=document.querySelector('.ov:not(.ghost)').textContent;
        if(!t.includes('가계도에 남았다')||t.includes('한 사람도 잃지 않았다'))errors.push('기록');
        DS.ui.closeAll();
      }
      const sim={fin:{gen:1},result:'win',byId:[{name:'동료'},{name:'맹주',hp:1,ch:s.hero}]};
      const gift=str(DS.airRoll(s,sim,{from:0,to:1},DS.scn(32).outro,false)).join(' ');
      const save=DS.Save.read(JSON.stringify(s)),page=DS.storyTrail(s,30).found;
      return {tags,sizes,errors:errors.slice(0,4),out:text.join(' '),page,
        gift:gift.includes('동료,')&&gift.includes('스물일곱'),
        kept:before===record()&&save&&DS.storyTrail(save,30).found===page&&DS.firstCrossing(save)===DS.firstCrossing(s)};
    },[base,route]);
    A(d.kept&&d.gift,route+' 저장과 점호');
    A(!d.errors.length,route+' 그림과 글 '+JSON.stringify(d.errors));
    d.tags.forEach(tag=>seen.add(tag));
    const t=d.out,r=['loss','old'].includes(route)?'-----':route;
    const counts=route==='loss'?[12,9,11,13,13,14,15,22,43]:r==='-----'?[14,10,13,13,16,15,19,24,46]:[15,12,13,13,16,15,19,r[1]==='a'?24:26,49];
    A(counts.join()===d.sizes.join(),route+' 줄 수 '+d.sizes.join());
    A(/열네 해 전 배.*스물넷.*28번.*스물여덟.*작은 종.*페달.*브레이크.*아빠 손.*손가락 걸어.*파 뺀 거.*의자 다리.*생일 초.*저녁을 기다려/.test(t),'번호와 약속');
    A(t.includes('막내 올림')===(r[2]==='a')&&t.includes('편지 열두 장')===(r[2]==='b')&&
      t.includes('그때 내 배')===(r[4]==='a')&&t.includes('그물 밟아요')===(r[4]==='b')&&
      d.page.includes('그물')===(r[4]==='b')&&t.includes('발꿈치만')===(r[3]==='a')&&t.includes('슬리퍼')===(r[3]==='b'),'답장과 두 건넘');
    if(route==='loss')A(/맹주님 자리 비워.*맹주님 자리야.*한밭수목원.*저랑 누나/.test(t)&&!/저희 둘|한 사람도 잃지|맹주가 문 앞/.test(t),'빈 의자');
    else A(/한 그릇 더요.*한밭수목원.*저희 둘/.test(t)&&!t.includes('맹주님 자리야'),'다 함께 먹는 아침');
  }
  A(seen.size===39,'수문부터 등잔까지 '+seen.size+'장');
  await ev(base=>{DS.G.save=JSON.parse(base);DS.storybook();},base);
  const touch=await ev(()=>navigator.maxTouchPoints>0);
  const tap=sel=>touch?p.locator(sel).tap():p.locator(sel).click();
  await tap('.jr-book [data-act="2"]');
  await tap('.jr-book [data-endstory]');
  await p.waitForSelector('.ov.drama .line');
  await ev(()=>{const o=document.querySelector('.ov.drama');o.born=0;for(let i=0;i<7;i++)o.click();});
  await p.waitForSelector('.dr-view [data-bakery="seatChair"]');await shot('chair');
  await tap('.ov.drama .back');
  await p.waitForSelector('.dr-view [data-bakery="seatPot"]');await shot('pot');
  for(const [choice,tag] of [['a','steps'],['b','mail']]){
    const line=await ev(([choice,tag])=>{
      DS.ui.closeAll();
      const s=DS.G.save;s.chs={k:DS.cycKey(s),24:choice};
      const ls=DS.LORE.ending;DS.stageEnding(ls,null);
      const o=document.querySelector('.ov.stg-end:not(.ghost)');o.born=0;
      for(let i=0;i<ls.findIndex(l=>l.parcel===tag);i++)o.click();
      return o.querySelector('.line').textContent;
    },[choice,tag]);
    A(line.includes(choice==='a'?'막내 올림':'열두 장'),tag+' 첫 저녁상');
    await p.waitForSelector('#stgkeep [data-bakery="'+tag+'"]');await shot(tag);
  }
  const motion=()=>ev(()=>{
    DS.ui.closeAll();DS.stageClear(true);DS.G.quiet=false;
    const sc=DS.scn(31);DS.ui.story(sc.outro,null,sc.name,{shot:{id:31,after:true}});
    return getComputedStyle(document.querySelector('.dr-view .seat-pedal')).animationName;
  });
  await p.emulateMedia({reducedMotion:'no-preference'});
  A(await motion()==='seatPedal','보리가 페달을 밟는다');
  await p.emulateMedia({reducedMotion:'reduce'});
  A(await motion()==='none','동작 줄이기');
};
