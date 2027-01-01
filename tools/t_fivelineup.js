// 포격대 1016. 직전 배치를 실제로 다시 적용해서 같은 전투가 나오는지 검사한다.
'use strict';
module.exports=async function(p,shot,L){
  const {ev,tap,start,until,parry}=require('./fiveplay')(p),check=L.assert;
  const end=async()=>{await until(1800);await p.waitForSelector('.fv-fight:not(.ghost) .fv-report');};
  const slot=i=>tap('[data-slot="'+i+'"]');
  const layout=()=>ev(()=>Array.from(document.querySelectorAll('.fv-home:not(.ghost) [data-slot].fv-taken'),el=>
    [parseInt(el.textContent),+el.dataset.slot]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join());
  const play='[data-fv=test]', a='1,4,5,12,9', b0='1,3,5,12,9';
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'sample',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-drill="2"]');await slot(3);await slot(4);
  check(await start(play)===a,'2대를 앞줄 오른쪽 끝에 배치');
  const sweep=await ev(()=>new Promise(resolve=>{
    const pad=document.querySelector('.fv-fight:not(.ghost) .fv-pad'),track=pad.querySelector('.fv-track'),bar=track.querySelector('i');
    let prev=-1,ok=true,lead=false,open=false,gold=false;
    function sample(){
      const t=b.tick, tip=bar.querySelector('em').getBoundingClientRect(), band=track.getBoundingClientRect();
      if(t>=80){resolve(ok&&lead&&open&&gold);return;}
      const point=(tip.x+tip.width/2-band.x)/band.width;
      const expected=t<44?t/44/4:.25+(t-44)/36*.75;
      ok=ok && Math.abs(point-expected)<.01 && point>=prev && point<1 &&
        pad.classList.contains('open')===(t>=44) && !!pad.querySelector('.hit')===(t>=66 && t<74);
      if(t<44)lead=true;
      else if(t<66)open=true;
      else if(t<74)gold=true;
      prev=point;requestAnimationFrame(sample);
    }
    requestAnimationFrame(sample);
  }));
  check(sweep,'준비부터 36칸 끝까지 바늘이 후퇴하지 않고 66~73틱에만 금빛');
  await end();
  check(await ev(()=>b.win==='ally' && b.hash()===2706139389 && !document.querySelector('[data-lineup]')),'첫 승리에는 과거 진형 없음');
  await tap('[data-edit]');await slot(4);await slot(3);
  check(await start(play)===b0,'한 칸 안쪽으로 옮긴 뒤 지휘는 그대로');
  await end();
  check(await ev(()=>b.win==='enemy' && b.hash()===257115574 && document.querySelector('.fv-target')?.innerText===
    '상대 1대에게 받은 피해\n우리 1대 8,405 → 2대 8,355'),'같은 상대의 직접 공격을 받은 두 맹주와 실제 피해');
  for(const [w,h] of [[390,844],[844,390],[320,640]]){
    await p.setViewportSize({width:w,height:h});await L.sleep(300);
    check(await ev(()=>{
      const k=document.querySelector('.fv-fight:not(.ghost) [data-lineup]'), r=k.getBoundingClientRect(),map=k.querySelectorAll('i');
      return k.textContent.includes('이긴 배치로 돌아가기') && map.length===15 && map[4].classList.contains('moved') &&
        k.querySelectorAll('.fixed').length===4 && k.clientWidth>=k.scrollWidth && r.height>=44 &&
        k.contains(document.elementFromPoint(r.left+20,r.top+22));
    }),w+'폭에서 이긴 배치와 옮긴 자리, 누르는 영역');
  }
  await shot('compare');
  await tap('[data-lineup]');
  check(await layout()===a && await ev(()=>!document.querySelector('.fv-home:not(.ghost) .sr-scroll').scrollTop &&
    document.querySelector('[data-slot="3"]').dataset.was==='2'),'이긴 진형을 불러와도 방금 진 자리 보존');
  await shot('undo');
  await tap('[data-fv=restore]');check(await layout()===b0,'복원한 뒤 방금 진 배치로도 되돌릴 수 있음');
  await slot(3);await slot(4);await start(play);
  await until(160);
  check(!await p.locator('.fv-fight:not(.ghost) .fv-exchange').count(),'다른 배치의 지휘 수치는 숨김');
  await end();
  check(await ev(()=>b.hash()===2706139389 && !document.querySelector('[data-lineup]') &&
    !DS.G.save.five && !Object.keys(db.docs).length),'같은 배치의 같은 승리, 시험용 편성은 남기지 않음');
  // 같은 배치로 돌아와도 첫 지휘를 다르게 쓰면 다음 안내는 끊겨야 한다.
  await tap('[data-edit]');await slot(4);await slot(3);await start(play);await end();
  await tap('[data-lineup]');await start(play);
  await until(15);
  check(await ev(()=>document.querySelector('.fv-fight:not(.ghost) .fv-pad p').textContent.includes('이긴 판 4초 방어')),'이긴 진형의 첫 수');
  await until(44);await parry();await until(205);
  check(await ev(()=>!document.querySelector('.fv-fight:not(.ghost) .fv-pad p').textContent.includes('이긴 판')),'첫 수를 바꾸면 이긴 판 안내 중단');
  await end();check(await ev(()=>b.hash()===710280692),'지휘를 다르게 해도 실제 전투만 반영');
};
