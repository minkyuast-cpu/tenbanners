// W=390 H=844 MOBILE=1 node tools/shot.js tools/t_thirdbell.js
// 17화의 실제 조작은 t_returnstage. 여기서는 그 결과와 이전 두 선택이 다시 보기에도 함께 남는지 확인한다.
'use strict';
module.exports=async function(p,shot,L){
  const ev=(fn,arg)=>p.evaluate(fn,arg),A=L.assert;
  await L.newGame(p,{cls:'arc',hero:'jumong'});await L.closeAll(p);
  await ev(()=>{
    const s=DS.G.save;
    DS.G.quiet=true;
    for(let i=1;i<=20;i++)DS.applyClear(s,DS.scn(i));
    s.founder='다온';
  });
  for(const [side,choice,cls] of [[0,'b','arc'],[1,'a','inf'],[2,'a','arc'],[-1,'','']]){
    const data=await ev(([side,choice,cls])=>{
      const s=DS.G.save,k=DS.cycKey(s);
      s.chs=choice?{k,3:choice,13:choice}:{k};
      delete s.naruInk;delete s.lakeStep;
      if(side!==-1)s.naruInk={k,i:side};
      if(cls)s.lakeStep={k,cls,sk:cls==='arc'?'arc_mark':'inf_wall'};
      const record=()=>JSON.stringify([s.gold,s.cleared,s.tickets,s.chs,s.bestTenths,s.naruInk,s.lakeStep]);
      const start=record(),tags=[],errors=[],text=[],lines=[],pages=[];
      for(const [id,before,afterN] of [[17,14,14],[18,16,14],[19,14,13],[20,14,20]]){
        const sc=DS.scn(id);
        for(const after of [false,true]){
          const part=after?sc.outro:sc.intro,a=DS.storyResolve(part);
          DS.ui.closeAll();DS.ui.story(part,null,sc.name,{shot:{id,after}});
          const o=document.querySelector('.ov.drama:not(.ghost)');o.born=0;
          const q=v=>o.querySelector(v),rect=v=>q(v).getBoundingClientRect();
          if(a.length!==(after?afterN:before))errors.push([id,after,a.length]);
          for(let i=0;i<a.length;i++){
            if(id===18)DS.founderSweep();
            const el=q('.line'),box=rect('.line'),t=el.textContent;
            if(!t.trim()||box.left<-.5||box.right>innerWidth+1||box.top<rect('.skip').bottom||
              box.bottom>rect('.dr-meter').top+1||el.scrollHeight>el.clientHeight+2||el.scrollWidth>el.clientWidth+2)
              errors.push([id,i,t,box.bottom,el.scrollHeight]);
            text.push(t);
            const tag=q('.dr-view').dataset.cut;
            if(tag.startsWith('bakery/rail')){
              const name=tag.slice(7);
              if(!q('[data-bakery="'+name+'"]')||!q('.dr-view svg')||!o.classList.contains('dr-still'))errors.push([id,i,tag]);
              if(!tags.includes(name)){
                tags.push(name);
                const doc=new DOMParser().parseFromString(DS.parcelArt(name),'image/svg+xml');
                if(doc.querySelector('parsererror')||doc.querySelectorAll('path,rect,circle').length<12)errors.push(name);
              }
            }
            if(i+1<a.length)o.click();
          }
          lines.push(a.length);
        }
        pages.push(DS.storyTrail(s,id).found);
      }
      DS.ui.closeAll();
      const read=DS.Save.read(JSON.stringify(s));
      return {errors:errors.slice(0,4),tags,lines,t:text.join(' '),pages,kept:start===record(),
        saved:read&&DS.watchInk(read)===(side<0?null:side)&&DS.storyTrail(read,20).found===pages[3]&&
          (!cls||read.lakeStep?.cls===cls)};
    },[side,choice,cls]);
    A(!data.errors.length,'줄 수와 화면, 정지 화면 '+side+' '+data.lines+' '+JSON.stringify(data.errors));
    A(data.saved&&data.kept,'저장 복구와 다시 보기에서 선택, 기록, 재화 보존');
    A(/피핀 아저씨가 나루한테.*열쇠.*문 안에 남은 옛 맹주 \[다온\].*마당에 앉은.*부추빵.*달못.*밀가루/.test(data.t),'서막과 편지, 달못의 단서');
    A(/스물다섯.*짧은 숟가락.*추를 놓으면.*한빛탑 안쪽.*와락 안았다.*조금만이라고 했잖아.*맨 뒤 칸으로.*앞에 스물넷, 뒤에 나 하나/.test(data.t),'탑승, 종, 재회, 뒷칸');
    A((choice==='a'?/열한 번이나요.*열한 번 깜빡였지/:choice==='b'?/볼을 살짝 눌러.*길게 휘파람이 돌아왔다/:/마중 나오는 사람.*내일 깎아 준다고/).test(data.t),'나루의 신호 '+choice);
    A((cls==='arc'?/달못에서 본 화살깃/:cls==='inf'?/달못에서 본 방패/:/달못에서 기억나죠/).test(data.t),'달못의 첫 기술 '+cls);
    const plan=['Window','Pin','Pull','Plan'],end=['WindowDone','PinDone','PullDone','Still'];
    const which=side<0?3:side;
    A(plan.every((name,i)=>data.tags.includes('rail'+name)===(i===which)&&data.tags.includes('rail'+end[i])===(i===which))&&
      data.tags.includes('railOpen')&&data.tags.includes('railClose')&&data.tags.includes('railHome')&&data.tags.indexOf('railHome')<data.tags.indexOf('railTower')&&
      ['불빛','분침','실을 당겨','이불로 추'].some((t,i)=>i===which&&data.pages[3].includes(t)),'시계탑과 지도의 구조 방법 '+data.pages[3]);
    await ev(side=>{
      const c=DS.scn(20);DS.ui.story(c.outro,null,c.name,{shot:{id:20,after:true}});
      const o=document.querySelector('.ov.drama:not(.ghost)');o.born=0;
      if(side<0)for(let i=0;i<4;i++)o.click();
    },side);
    await L.sleep(320);await shot('clock'+side);await ev(()=>DS.ui.closeAll());
  }
  const sample=async()=>ev(()=>{
    DS.G.quiet=false;
    const sc=DS.scn(20);DS.ui.story(sc.outro.filter(l=>l.parcel==='railClose'),null,sc.name,{shot:{id:20,after:true}});
    const o=document.querySelector('.ov.drama:not(.ghost)');o.born=0;
    const name=getComputedStyle(o.querySelector('.rail-hug')).animationName;
    DS.ui.closeAll();return name;
  });
  await p.emulateMedia({reducedMotion:'no-preference'});
  A(await sample()==='railHug','나루가 팔을 다시 끌어당긴다');
  await p.emulateMedia({reducedMotion:'reduce'});
  A(await sample()==='none','동작 줄이기는 안긴 자세로 남는다');
};
