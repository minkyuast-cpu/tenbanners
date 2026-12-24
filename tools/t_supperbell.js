// 열 병과의 첫 저녁과 옛 저장. 새 게임, 한 줄 뒤로, 1화의 대답과 이어 보기를 비교한다.
'use strict';
module.exports=async function(page,shot,L){
  const A=L.assert, ev=(fn,param)=>page.evaluate(fn,param), wait=L.sleep;
  const tap=sel=>page.locator(sel).first().tap({timeout:12000});
  const ways=process.env.SUPPER?[process.env.SUPPER]:['inf','sha'];
  await page.addInitScript(()=>localStorage.clear()); // 이전 판이 화면을 떠나며 자동 저장한 뒤, 새 문서에서 비운다.
  for(const way of ways){
    await page.reload();await page.waitForSelector('#btnNew');
    await ev(()=>{DS.prologueOff=true;DS.startDrawOff=true;});
    await tap('#btnNew');
    await tap('.ncard[data-c="'+way+'"]');
    await tap('#goNew');await page.waitForSelector('.stg-pro');
    A(await ev(()=>[DS.G.save,DS.Save.load()].map(s=>s.supperCls||'').join('/'))===way+'/'+way,'저장과 다시 읽기 '+way);
    const samples=await ev(()=>{
      const keep=DS.G.save;
      try {
        return Object.keys(DS.SUPPER).map(k=>{
          const save=DS.Save.read(JSON.stringify(DS.newSave('맹주',k)));
          DS.G.save=save;
          const call=DS.storyResolve(DS.LORE.prologue),reply=DS.storyResolve(DS.scn(1).outro);
          const back=DS.storyResolve(DS.LORE.prologueR);
          const actual=[call[8],call[9],reply[4],reply[5]];
          return {k,script:actual.map(l=>l.t),ok:save.supperCls===k&&back.length===10&&back[3].t===call[8].t&&back[4].t===call[9].t&&actual.every((line,i)=>
            line.t===DS.SUPPER[k][i]&&line.t.length<=60&&
            DS.parcelArt((i<2?'phone-':'bowl-')+k).includes('data-supper="'+k+'"'))};
        });
      }finally{DS.G.save=keep;}
    });
    A(samples.length===10&&samples.every(x=>x.ok)&&new Set(samples.flatMap(x=>x.script)).size===40,
      '병과별 네 줄과 그림 '+samples.filter(x=>!x.ok).map(x=>x.k));
    const script=samples.find(x=>x.k===way).script;
    const expected=await ev(()=>DS.storyResolve(DS.LORE.prologue).filter(l=>l.w!=='전장 메모').map(l=>l.t));
    A(expected.length===18&&expected[9]===script[1],'전화 대사와 조작 수 '+way);
    await wait(500);
    await ev(()=>{DS.G.quiet=true;});
    const see=()=>ev(()=>{
      const o=document.querySelector('.ov.story'), line=o.querySelector('.line'), r=line.getBoundingClientRect();
      const art=o.querySelector('[data-bakery]'), box=o.querySelector('.story-box'), y=box.getBoundingClientRect();
      const end=o.querySelector('.next').getBoundingClientRect(), skip=o.querySelector('.skip').getBoundingClientRect();
      const b=art?.querySelector('.receiver')?.getBoundingClientRect();
      return {t:line.textContent,mark:art?.querySelector('[data-supper]')?.dataset.supper,scene:art?.dataset.bakery,
        safe:r.left>=0 && r.right<=innerWidth+1 && y.top>=skip.bottom && r.bottom<=end.top+1 && (!b || b.right<=r.left || b.bottom<=y.top)};
    });
    for(let i=0;i<expected.length;i++){
      await page.waitForFunction(t=>document.querySelector('.stg-pro .line')?.textContent===t,expected[i]);
      const f=await see();
      if(i>=5&&i<=12)A(f.safe&&f.scene,'통화 중 본문과 단추 '+(i+1));
      if(i===5||i===9){await wait(390);await shot(way+'_'+i);}
      if(i===9)A(way===f.mark,'전화선 위의 불빛 '+way);
      if(i===10){
        await tap('.stg-pro .back');
        A((await see()).mark===way,'되감은 통화의 불빛');
        await tap('.stg-pro .line');
      }
      if(i===17)break;
      await tap('.stg-pro .line');
    }
    await tap('.stg-pro .line');await wait(950);await L.closeAll(page);
    const rows=await ev(()=>{
      const s=DS.G.save, first=DS.scn(1), lines=DS.storyResolve(first.outro);
      const old=JSON.parse(JSON.stringify(s));delete old.supperCls;
      const bad=DS.Save.read(JSON.stringify({...old,supperCls:'other'}));
      DS.G.save=DS.Save.read(JSON.stringify(old));
      const base=DS.storyResolve(first.outro);
      DS.G.save=s;
      return {a:lines.map(l=>l.t),b:base.map(l=>l.t),safe:bad&&!bad.supperCls&&lines.length===base.length};
    });
    A(rows.safe&&rows.b[4].includes('옆에 애가')&&rows.a[4]===script[2]&&rows.a[5]===script[3],'아이의 기억과 옛 저장 '+way);
    A(rows.a.some(t=>t.includes('전화하기 직전'))&&rows.a.some(t=>t.includes('스물여덟이 됐어요')),'젖은 아이를 포함한 인원수');
    await ev(()=>{const a=DS.scn(1);DS.ui.story(a.outro,null,a.name);});await wait(400);
    for(let i=0;i<4;i++)await tap('.drama .line');
    const child=await see();
    A(child.scene?.startsWith('bowl')&&child.mark===way&&child.t===rows.a[4],'밥그릇에 비친 불빛과 대사 '+way);
    await shot(way+'_child');
    await ev(()=>{DS.ui.closeAll();DS.runDrama(DS.G.save,document.body);});await wait(400);
    await ev(()=>{const o=document.querySelector('.drama');for(let i=0;i<9;i++)o.click();});
    const again=await see();
    A(again.t===expected[9]&&again.mark===way&&again.scene?.startsWith('phone'),'이야기 이어 보기에서도 같은 통화');
    await shot(way+'_again');
    const pool=await ev(()=>{
      DS.ui.closeAll();
      const sc=DS.scn(2),out=[];
      for(const lines of [sc.intro,sc.outro]){
        DS.ui.story(lines,null,sc.name);
        const o=document.querySelector('.drama');
        o.born=0;
        for(let i=0;i<9;i++){
          const key=o.querySelector('.dr-view').dataset.cut;
          if(key.startsWith('bakery/pool')&&out[out.length-1]!==key)out.push(key);
          o.click();
        }
        DS.ui.closeAll();
      }
      return out.map(k=>k.slice(7));
    });
    A(pool.join('/')==='poolLit/poolFoot/poolToes/poolBack','늑대골의 불과 운동화, 발가락의 대답, 희미한 불빛');
  }
};
