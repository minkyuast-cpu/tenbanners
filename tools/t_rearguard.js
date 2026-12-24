// 2대째 왕의 무덤 앞. 새 저장에 두 번째 길을 열고, 실제 버튼과 전투로 기습 전과 뒤를 잇는다.
'use strict';
module.exports=async function (page,shot,L) {
  const A=L.assert,wait=L.sleep,ev=f=>page.evaluate(f);
  await L.newGame(page,{cls:'inf'});await L.closeAll(page);
  await ev(()=>{
    const g=DS.G,s=g.save;g.quiet=true;
    for(let i=1;i<=30;i++)s.cleared[i]=1;
    s.eg={gen:2,on:1,c:{},hist:[]};s.r2={ask:2,c:{},g:0,hist:[]};
    DS.egFix(s);DS.r2Pick(s,true);
    for(const cls of ['cle','arc'])DS.houseOpen(s,cls,null,3);
    DS.mercTidy(s);DS.pSync(s);
    const team=DS.charList(s);
    team.forEach(ch=>{const b=ch.id===s.hero?ch.ps:DS.bearer(s,ch);if(b){b.L=65;b.exp=0;}});
    DS.pSync(s);DS.sortieSet(s,team.filter(c=>['cle','arc'].includes(c.cls)).map(c=>c.id));
    s.opt.speed=2;s.opt.hunt=true;s.seen.gen2_12=1;
    s.cineQ=[];s.news=[];s.sortieNews=[];DS.rebuildParty();DS.ui.persist();
    DS.startScenario(DS.egScn(12,2,s));
    const m=window.raid=g.sim;
    // 기습 직전과 도착 직후에 잠깐 멈춰 거리와 겹침을 잰다.
    m.t=12;const step=m.update;
    const stops=[15,21];m.update=function(dt){
      step.call(this,dt);
      if(this.t>=stops[0]){stops.shift();g.pause=true;}
    };
  });
  const btn=page.locator('#r2Hud .rear-call');
  const box=()=>ev(()=>{
    const b=document.querySelector('.rear-call'),r=b.getBoundingClientRect();
    return [r.width,r.height,b.scrollWidth<=b.clientWidth+1 && r.left>=0 && r.right<=innerWidth+1 &&
      r.bottom<=innerHeight && b.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)) &&
      ['foes','msn','quest','streak'].every(id=>{
        const a=document.getElementById(id);if(!a || a.hidden)return true;
        const q=a.getBoundingClientRect();return !q.width || !q.height || r.right<=q.left || q.right<=r.left || r.top>=q.bottom || q.top>=r.bottom;
      })];
  });
  const read=()=>ev(()=>JSON.stringify(raid.cmds().map(u=>[u.x,u.y,u.hp,u.mp,u.gauge,u.order,u.auto,u.rsv,u.rsvU])));
  await page.waitForFunction(()=>DS.G.pause&&raid.t>=15,null,{timeout:50000});
  await btn.waitFor();await wait(800);
  const dims=await box(),was=await read();
  A(dims[0]>=44&&dims[1]>=44&&dims[2],'후방 예고와 누를 자리 '+JSON.stringify(dims));
  A((await btn.innerText()).includes('초 뒤'),'실제 시계로 기습 예고');
  await shot('approach');
  await btn.tap();await wait(140);
  A((await btn.innerText()).includes('예약 취소')&&await read()===was,'대기 중 미리 눌러도 지금 명령과 자원이 그대로');
  await btn.tap();await wait(140);
  A(!await ev(()=>raid.rear.queued)&&await read()===was,'두 번째 터치로 취소');
  await btn.tap();await ev(()=>{DS.G.pause=false;});
  await page.waitForFunction(()=>DS.G.pause&&raid.t>=21,null,{timeout:50000});await wait(880);
  const wave=await ev(()=>{
    const p=DS.rearRead(raid);
    return {n:p&&p.n,range:p&&p.range,left:p&&p.left,txt:document.querySelector('#r2Hud').innerText};
  });
  A(wave.n>0 && wave.left>0 && wave.txt.includes(wave.range+'칸') && (await box())[2],'등장 후 실제 거리와 대형 '+JSON.stringify(wave));
  await shot('line');
  await ev(()=>{DS.G.pause=false;});
  await page.waitForFunction(()=>raid.result,null,{timeout:160000});
  const end=await ev(()=>[raid.result,raid.rear.first,raid.rear.second,raid.t]);
  A(end[0]==='win'&&end[1],'후방의 적과 직접 싸우고 승리 '+JSON.stringify(end));
  const note=page.locator('.rear-talk');await note.waitFor({timeout:25000});await wait(1600);
  await note.scrollIntoViewIfNeeded();await wait(400);await shot('talk');
  const line=await note.innerText();
  A(line.includes(end[1].name)&&(!end[2]||line.includes(end[2].name))&&await note.evaluate(n=>n.scrollWidth<=n.clientWidth+1),'실제 동료 대화 '+line);
  A(await ev(()=>!document.querySelector('#r2Hud') && !JSON.parse(localStorage.getItem(DS.Save.KEY)).rear),'전투가 끝나면 표지와 대형은 남지 않는다');
};
