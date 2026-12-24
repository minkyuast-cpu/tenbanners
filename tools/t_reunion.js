// MOBILE=1 W=320 H=568 node tools/shot.js tools/t_reunion.js
// 3화의 신호와 원촌교에서 실제로 보낸 기본 공격은 서로 독립이다. 전투 조작 자체는 t_returnstage에서 검사한다.
'use strict';
module.exports=async function(p,shot,L){
  const A=L.assert, ev=(f,a)=>p.evaluate(f,a);
  await L.newGame(p,{cls:'arc',hero:'jumong'});await L.closeAll(p);
  const base=await ev(()=>{
    const s=DS.G.save;DS.G.quiet=true;s.founder='다온';
    for(let id=1;id<=32;id++)DS.applyClear(s,DS.scn(id));
    return JSON.stringify(s);
  });
  const routes=await ev(raw=>{
    const errors=[];
    for(const pick of ['a','b','-','letter','old','loss']){
      for(const side of [-1,0,1,2]){
        const s=DS.G.save=JSON.parse(raw),k=pick==='old'?'old':DS.cycKey(s);
        s.chs={k,3:pick==='-'?undefined:pick==='b'||pick==='loss'?'b':'a'};
        if(side>=0)s.naruInk={k,i:side};
        if(pick==='letter')s.ferry={r1:'RRUU.LLUU',r2:'SSLLUUUU.RUUUSSLU',r3:'SSSLSSRRRUUL.RRUULUULLSSL',end:'r',route:'r'};
        if(pick==='loss'){s.chars[s.hero].down=true;DS.linSettle(s,'원촌교');}
        const record=()=>JSON.stringify([s.chs,s.naruInk,s.ferry,s.gold,s.cleared,s.gear,s.tickets,s.fallen,s.bestTenths]);
        const start=record(),signal=pick==='old'||pick==='-'?'-':pick==='a'?'l':'r',i=pick==='old'?-1:side;
        const parts=[DS.scn(6).outro,DS.scn(17).outro,DS.scn(20).intro,DS.scn(20).outro,DS.scn(32).outro,DS.LORE.ending];
        const sizes=parts.map(ls=>DS.storyResolve(ls).length).join();
        const text=parts.map(ls=>DS.storyResolve(ls).map(l=>l.t).join(' ')).join(' ');
        const test=(ok,x)=>{if(!ok)errors.push([pick,side,x]);};
        test(DS.naruSignal(s)===signal&&DS.watchInk(s)===(i<0?null:i),'약속과 길');
        if(pick!=='loss')test(sizes==='13,14,14,20,24,'+(signal==='-'?46:47),sizes);
        const signalLines={l:/부엌 창에 불.*열한 번이나요.*시계 유리에 네 손.*부엌 창문 보여/,
          r:/휘파람 두 번.*볼을 살짝 눌러.*코로도 소리.*길게 휘파람이 돌아왔다.*이번엔 끝까지 돼요/,
          '-':/필요한 만큼.*마중 나오는 사람.*내일 깎아 준다고.*역에서 여기까지/};
        test(signalLines[signal].test(text),'신호');
        test(/와락 안았다.*등을 톡톡.*조금만이라고.*너 먼저 가.*대전역에서 달려온 벨마르.*회관 문밖.*돌쇠. 벨마르.*짧은 숟가락.*나무 숟가락은요.*교문까지/.test(text),'시계탑에서 회관까지');
        const meal=parts[5].filter(l=>l.parcel==='seatSpoons'||l.parcel==='seatThird');
        test(meal.map(l=>l.parcel).join()==='seatSpoons,seatSpoons,seatThird,seatThird'&&
          meal[1].t.includes('나무 숟가락은요')&&meal[2].t.includes('여기 있지'),'피핀의 차례에 놓는다');
        const roll=parts[4].find(l=>l.roll&&l.t.includes('돌쇠'));
        test(roll&&DS.storyRoll(roll,roll.t)?.parts.map(v=>v.n).join()==='나루,마루,돌쇠,벨마르','점호');
        const end=parts[4].filter(l=>l.parcel?.startsWith('porch'));
        const name=['Home','Pane','Bridge','Thread'][i+1];
        test(end.length===2&&end[1].parcel==='porch'+name&&[/발등|코앞|이어 불었다/,/그려 넣었다/,/아홉 시부터 세 시/,/새끼손가락에 매고/][i+1].test(end[1].t),name);
        const saved=DS.Save.read(JSON.stringify(s)),pages=[6,17,20,32].map(n=>DS.storyTrail(s,n).found);
        if(signal!=='-')test(pages.every(t=>(signal==='l'?/부엌|불빛/:/휘파람/).test(t)),pages);
        test(saved&&DS.watchInk(saved)===DS.watchInk(s)&&[6,17,20,32].every((n,j)=>DS.storyTrail(saved,n).found===pages[j]),'저장 복구');
        test(start===record(),'저장 불변');
      }
    }
    return errors;
  },base);
  A(!routes.length,'24가지 조합과 저장 복구, 전사, 옛 편지, 이전 세대 '+JSON.stringify(routes.slice(0,16)));
  const seen=new Set();
  for(const [choice,side,id,after,tag] of [
    ['a',0,17,true,'porchCount'],['b',2,17,true,'porchCall'],['b',2,17,true,'porchEcho'],
    ['a',0,20,false,'porchGlass'],['b',2,20,false,'porchClock'],
    ['a',0,32,true,'porchLamp'],['b',2,32,true,'porchTune'],['',-1,32,true,'porchDoor'],
    ['a',0,32,true,'porchPane'],['b',1,32,true,'porchBridge'],['b',2,32,true,'porchThread'],['',-1,32,true,'porchHome'],
    ['a',0,33,true,'seatSpoons'],['b',2,33,true,'seatThird']
  ]){
    const d=await ev(([raw,choice,side,id,after,tag])=>{
      DS.ui.closeAll();
      const s=DS.G.save=JSON.parse(raw),k=DS.cycKey(s);
      if(choice)s.chs={k,3:choice};
      if(side>=0)s.naruInk={k,i:side};
      const sc=id===33?null:DS.scn(id);
      const lines=sc?(after?sc.outro:sc.intro):DS.LORE.ending;
      DS.ui.story(lines,null,sc?sc.name:'엔딩',{shot:{id,after}});
      const o=document.querySelector('.ov.story:not(.ghost)');o.born=0;
      const n=DS.storyResolve(lines).length;
      for(let i=0;i<n;i++){
        if(i)o.click();
        const q=v=>o.querySelector(v),art=q('.dr-view [data-bakery]');
        if(art?.dataset.bakery!==tag)continue;
        if(tag==='seatSpoons'&&!q('.line').textContent.includes('나무 숟가락은요'))continue;
        const el=q('.line'),b=el.getBoundingClientRect(),t=el.textContent;
        const xml=new DOMParser().parseFromString(DS.parcelArt(tag),'image/svg+xml');
        return {t,svg:!xml.querySelector('parsererror')&&art.querySelectorAll('path,rect,circle').length>10,
          safe:b.left>=-.5&&b.right<=innerWidth+1&&b.top>=q('.skip').getBoundingClientRect().bottom&&
          b.bottom<=q('.dr-meter').getBoundingClientRect().top+1&&el.scrollHeight<=el.clientHeight+2&&el.scrollWidth<=el.clientWidth+2,
          spoons:[...art.querySelectorAll('[data-utensil]')].map(x=>x.dataset.utensil).join(),
          still:!art.getAnimations({subtree:true}).length};
      }
    },[base,choice,side,id,after,tag]);
    A(d&&d.svg&&d.safe&&d.still,tag+' '+JSON.stringify(d));
    if(id===33)A(d.spoons===(tag==='seatThird'?'silver,silver,wood':'silver,silver'),'두 남매와 피핀의 숟가락');
    seen.add(tag);await L.sleep(170);await shot(tag);
  }
  A(seen.size===14,'마중과 식탁 14장');
  await L.closeAll(p);
};
