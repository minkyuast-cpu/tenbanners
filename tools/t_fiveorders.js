// 포격대에서 같은 14초만 네 번 시험한다. 다음 수를 두기 직전까지의 생존만 비교한다.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert,{ev,tap,start,until,end}=require('./fiveplay')(p);
  const fight='.fv-fight:not(.ghost)', panel=fight+' .fv-trials';
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'drill',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-drill="2"]');
  const saved=()=>ev(()=>JSON.stringify([DS.G.save.five,DS.G.save.eg,DS.G.save.hall.pt,db.docs]));
  const initial=await saved();
  const hashes=[257115574,4112830302,1491218599,3288640031];
  const records=['2 : 4','3 : 4','2 : 3','5 : 2'];
  for(let i=0;i<4;i++){
    const point=await p.$(fight+' [data-return="14"]')?'[data-return="14"]':'[data-rewind]';
    check(await start(i?point:'[data-fv=test]')==='1,3,5,12,9','같은 다섯 자리');
    if(i){
      await until(245);
      await p.waitForFunction(order=>{
        const k=document.querySelector('.fv-fight:not(.ghost) button.hit[data-order="'+order+'"]');
        if(!k)return false;
        k.click();return true;
      },i+1);
    }
    await end();
    check(await ev(h=>b.hash()===h,hashes[i]),'14초 지휘 '+(i+1)+'의 판정');
    if(!i){check(!await p.$(panel),'첫 판에 비교 없음');continue;}
    const row=await p.$eval(panel,e=>[e.firstElementChild.innerText,
      ...Array.from(e.children).slice(1).map(k=>k.lastElementChild.innerText),
      ...Array.from(e.children).map((k,j)=>k.hasAttribute('aria-current')?j:0).filter(Boolean)]);
    const expected=records.map((s,j)=>j<=i?s:'미기록');
    check(row[0].includes('14초 지휘 → 24초 생존') && row.slice(1).join()===expected.concat(i+1).join(),'실제 생존과 이번 수 '+row);
  }
  for(const [width,height] of [[320,640],[390,844],[844,390]]){
    await p.setViewportSize({width,height});await L.sleep(300);
    check(await p.$eval(panel,e=>{
      const box=e.getBoundingClientRect(), row=Array.from(e.children).slice(1);
      return box.left>=0 && box.top>=0 && box.right<=innerWidth+1 && box.bottom<=innerHeight+1 &&
        row.every(k=>k.scrollWidth<=k.clientWidth && k.lastElementChild.offsetTop===row[0].lastElementChild.offsetTop);
    }),'지휘 네 칸을 한 줄에 표시 '+width);
    await shot('orders'+width);
  }
  await p.setViewportSize({width:320,height:640});await L.sleep(300);
  await tap('[data-edit]');await tap('[data-slot="3"]');await tap('[data-slot="4"]');
  check(await start('[data-fv=test]')==='1,4,5,12,9','2대 이동');
  await end();
  check(!await p.$(panel) && await ev(()=>b.hash()===2706139389),'옮긴 진형에 지난 기록이 섞이지 않음');
  check(await saved()===initial,'등록 진형, 세대, 점수와 모의 명단 유지');
};
