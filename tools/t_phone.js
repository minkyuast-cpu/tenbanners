// 웹판을 /tenbanners/에서 열고 Chromium의 전체화면을 직접 전환한다.
// OS 설치는 하지 않는다. 설치 동의·거절은 별도 이벤트로, iOS와 앱 안은 지원 조건을 바꿔 검사한다.
'use strict';
module.exports=async(p,shot,L)=>{
  const A=L.assert, ev=(fn,v)=>p.evaluate(fn,v), wait=L.sleep;
  const home='#s-title [data-phone=home]', full='#s-title [data-phone=size]';
  const tap=async s=>{await p.locator(s).last().tap({timeout:7500});await wait(360);};
  const fit=()=>ev(()=>[...document.querySelectorAll('#s-title .phone-tools button,#btnCont,#btnNew')].every(b=>{
    const r=b.getBoundingClientRect();
    return r.height>=44 && r.top>=0 && r.bottom<=innerHeight+1 && r.left>=0 && r.right<=innerWidth+1 && (!b.dataset.phone || b.scrollWidth<=b.clientWidth+1);
  }));
  await p.waitForSelector('#btnNew');await wait(2450);
  if(!await p.locator(home).count()){
    A(!await p.locator('link[rel=manifest]').count(),'단독판에는 웹 설치 단추가 없다');return;
  }
  console.log(await ev(()=>DS.VERSION));
  A(await fit(),'첫 화면의 두 단추');await shot('start');
  A(await ev(async()=>{
    const m=await (await fetch(document.querySelector('link[rel=manifest]').href)).json();
    const reg=await navigator.serviceWorker.getRegistration();
    return m.display==='standalone'&&m.display_override[0]==='fullscreen'&&m.scope===m.start_url&&m.start_url===location.pathname&&
      (await Promise.all(m.icons.map(async i=>(await fetch(i.src)).ok))).every(Boolean)&&reg?.scope===location.origin+m.scope&&
      document.querySelector('meta[name=apple-mobile-web-app-capable]')?.content==='yes';
  }),'앱의 시작 주소, 설치 아이콘, 서비스 워커 범위, iOS 설정');
  await tap(full);
  A(await ev(()=>document.fullscreenElement===document.documentElement && document.querySelector('#s-title [data-phone=size]').textContent==='전체화면 해제'),'전체화면 진입');
  await tap(full);A(await ev(()=>!document.fullscreenElement),'전체화면 해제');
  await ev(()=>{
    window.asked=0;
    window.sendInstall=outcome=>{
      const e=new Event('beforeinstallprompt',{cancelable:true});
      e.prompt=()=>{window.asked++;return outcome==='error'?Promise.reject(Error('test')):Promise.resolve({outcome});};
      return !dispatchEvent(e);
    };
  });
  A(await ev(()=>sendInstall('dismissed')&&!window.asked),'사용자가 누를 때까지 대기');await tap(home);
  A(await ev(()=>asked===1&&!document.querySelector('.phone-help')),'취소하면 첫 화면 유지');
  await ev(()=>sendInstall('error'));await tap(home);
  A(await p.locator('.phone-help:not(.ghost)').isVisible(),'거절된 설치 요청의 수동 안내');
  await tap('.phone-help [data-close]');
  await ev(()=>sendInstall('accepted'));await tap(home);await ev(()=>dispatchEvent(new Event('appinstalled')));
  A(await ev(()=>asked===3&&!document.querySelector('#s-title [data-phone=home]')),'설치 후 버튼 제거');
  await L.newGame(p,{cls:'inf',hero:'kimyusin'});await L.closeAll(p);
  await ev(()=>DS.openMenu('opt'));await wait(550);
  const setting='.ov.menu:not(.ghost) [data-phone=size]';
  await tap(setting);A(await ev(()=>!!document.fullscreenElement),'게임 중 설정에서 전체화면');
  await ev(()=>document.exitFullscreen());await wait(350);
  A(await p.locator(setting).textContent()==='전체화면','외부 해제도 반영');
  await L.closeAll(p);await p.reload();await p.waitForSelector('#btnCont');await wait(1800);await shot('cont');
  A(await fit(),'저장 후 새로 열어도 두 단추가 보인다');
  A(await ev(()=>document.querySelector('#s-title .title-note').getBoundingClientRect().bottom<=innerHeight-14),'저장 안내가 하단 테두리 안에 있다');
  const save=()=>ev(()=>localStorage.getItem(DS.Save.KEY));
  const raw=await save();A(!!raw,'실제 저장이 있다');
  await p.addInitScript(()=>{
    if(window!==window.top || !/^https?:/.test(location.protocol))return;
    const mode=localStorage.getItem('phone-test');
    if(mode==='ios'||mode==='chat'||mode==='app'){
      const ua=mode==='chat'?'Android KAKAOTALK':'iPhone Safari';
      Object.defineProperty(navigator,'userAgent',{value:ua});
      Object.defineProperty(navigator,'standalone',{value:mode==='app'});
      for(const k of ['requestFullscreen','webkitRequestFullscreen']){Object.defineProperty(Element.prototype,k,{value:undefined});}
      addEventListener('beforeinstallprompt',e=>{e.preventDefault();e.stopImmediatePropagation();});
      Object.defineProperty(navigator,'clipboard',{value:{writeText:url=>{window.copied=url;return Promise.resolve();}}});
    }
  });
  for(const mode of ['ios','chat','app']){
    await ev(m=>localStorage.setItem('phone-test',m),mode);await p.reload();await p.waitForSelector('#btnCont');await wait(1200);
    if(mode==='app'){A(!await p.locator('#s-title .phone-tools').count(),'아이콘으로 실행 시 설치 안내 없음');continue;}
    A(!await p.locator(full).count()&&await fit(),'전체화면 API가 없으면 설치 단추 하나');
    await tap(home);const help=p.locator('.phone-help:not(.ghost)');
    A((mode==='ios'?/공유.*홈 화면에 추가.*웹 앱으로 열기/s:/앱 안.*Chrome.*설치/s).test(await help.innerText()),mode+' 설치 순서');
    await shot(mode);await tap('.phone-help [data-phone=copy]');
    A(await ev(()=>window.copied===DS.WEB_URL&&!/[?#]/.test(copied)),'저장 코드 없는 공식 주소만 복사');
    if(mode==='chat'){
      await ev(()=>{navigator.clipboard.writeText=()=>Promise.reject(new Error('denied'));});
      await tap('.phone-help [data-phone=copy]');
      A(await ev(()=>{const e=document.querySelector('.phone-help input');return !e.hidden&&e.readOnly&&e.value===DS.WEB_URL;}),'복사 권한이 없어도 주소를 직접 고를 수 있다');
    }
    await tap('.phone-help [data-close]');
  }
  A(raw===await save(),'설치 안내가 기존 저장에 쓰지 않는다');
};
