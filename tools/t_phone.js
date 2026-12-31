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
  A(await ev(()=>document.querySelector('#s-title [data-phone=home]').textContent==='앱 설치'),'설치 단추의 이름');
  A(await ev(async()=>{
    const m=await (await fetch(document.querySelector('link[rel=manifest]').href)).json();
    const reg=await navigator.serviceWorker.getRegistration();
    return m.orientation==='portrait'&&m.display==='fullscreen'&&m.display_override[0]==='fullscreen'&&m.scope===m.start_url&&m.start_url===location.pathname&&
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
  // 열자마자 누르면 설치 요청이 올 때까지 잠깐 기다렸다가 바로 설치 창을 띄운다 (설명서를 먼저 띄우지 않는다)
  await p.reload();await p.waitForSelector('#btnNew');await p.waitForSelector(home);
  await ev(()=>{
    window.asked=0;
    window.sendInstall=outcome=>{const e=new Event('beforeinstallprompt',{cancelable:true});e.prompt=()=>{window.asked++;return outcome==='error'?Promise.reject(Error('test')):Promise.resolve({outcome});};return !dispatchEvent(e);};
    document.querySelector('#s-title [data-phone=home]').click();
  });
  A(await ev(()=>document.querySelector('#s-title [data-phone=home]').textContent==='설치 준비 중'&&!document.querySelector('.phone-help')&&!asked),'요청이 아직 없으면 기다린다');
  await ev(()=>sendInstall('dismissed'));await wait(300);
  A(await ev(()=>asked===1&&!document.querySelector('.phone-help')&&document.querySelector('#s-title [data-phone=home]').textContent==='앱 설치'),'요청이 오면 바로 설치 창');
  await p.reload();await p.waitForSelector(home);await ev(()=>document.querySelector('#s-title [data-phone=home]').click());await wait(4100);
  A(await p.locator('.phone-help:not(.ghost)').isVisible(),'끝내 오지 않으면 설명서');await tap('.phone-help [data-close]');
  await ev(()=>{window.asked=0;window.sendInstall=outcome=>{const e=new Event('beforeinstallprompt',{cancelable:true});e.prompt=()=>{window.asked++;return outcome==='error'?Promise.reject(Error('test')):Promise.resolve({outcome});};return !dispatchEvent(e);};});
  // 기본은 전체화면: 첫 터치에 켜진다. 해제하면 기억한다
  await ev(()=>{localStorage.removeItem('tenbanners_full');DS.autoFullForce=true;});
  const coarse=await ev(()=>matchMedia('(pointer: coarse)').matches);
  if(coarse){
    // 고정 좌표가 시즌 배너와 겹치면 레이드 창이 열려 다음 단추를 가린다.
    const touchScene=async()=>{
      const y=await ev(()=>[.48,.54,.42,.6].map(k=>Math.round(innerHeight*k)).find(y=>{
        const el=document.elementFromPoint(195,y);
        return el&&!el.closest('button,a,input,[role="button"]');
      }));
      A(y!=null,'첫 화면에서 조작 단추 밖을 누른다');
      await p.touchscreen.tap(195,y);
    };
    A(await ev(()=>DS.phone.auto()&&!document.fullscreenElement),'누르기 전에는 전체화면이 아니다');
    await ev(()=>{window.held=[];screen.orientation.lock=k=>{held.push(k+(document.fullscreenElement?'+full':''));return Promise.reject(Error('test'));};});      // 거절돼도 탈이 없어야 한다
    await touchScene();await wait(500);A(await ev(()=>!!document.fullscreenElement),'아무 데나 처음 누르면 전체화면');
    A(await ev(()=>held.length>=1&&held.every(k=>k==='portrait+full')),'전체화면이 되면 세로로 잠가 저절로 돌아가지 않는다');
    await tap(full);A(await ev(()=>!document.fullscreenElement&&localStorage.getItem('tenbanners_full')==='0'),'해제를 누르면 풀리고 기억한다');
    await p.reload();await p.waitForSelector(home);await wait(600);await ev(()=>{DS.autoFullForce=true;});await touchScene();await wait(500);
    A(await ev(()=>!document.fullscreenElement&&!DS.phone.auto()),'해제한 사람에게는 다시 켜지 않는다');
    await tap(full);A(await ev(()=>!!document.fullscreenElement&&localStorage.getItem('tenbanners_full')==='1'),'전체화면을 누르면 다시 기본');await tap(full);
  }else console.log('  (손가락 화면이 아니라 첫 터치 전체화면은 건너뜀)');
  await ev(()=>{localStorage.removeItem('tenbanners_full');DS.autoFullForce=false;window.asked=0;window.sendInstall=outcome=>{const e=new Event('beforeinstallprompt',{cancelable:true});e.prompt=()=>{window.asked++;return outcome==='error'?Promise.reject(Error('test')):Promise.resolve({outcome});};return !dispatchEvent(e);};});
  A(await ev(()=>sendInstall('dismissed')&&!window.asked),'사용자가 누를 때까지 대기');await tap(home);
  A(await ev(()=>asked===1&&!document.querySelector('.phone-help')),'취소하면 첫 화면 유지');
  await ev(()=>sendInstall('error'));await tap(home);
  A(await p.locator('.phone-help:not(.ghost)').isVisible(),'거절된 설치 요청의 수동 안내');
  await tap('.phone-help [data-close]');
  await ev(()=>sendInstall('accepted'));await tap(home);await ev(()=>dispatchEvent(new Event('appinstalled')));
  A(await ev(()=>asked===3&&!document.querySelector('#s-title [data-phone=home]')),'설치 후 버튼 제거');
  // 5.68.0: 웹판의 새로 시작은 로그인부터다 (t_logingate). 여기서는 문이 뜨는 것만 본다 (L.newGame 이 문을 끈다). Firebase 를 못 부른 곳에서는 문이 없다
  if(await p.locator('#s-title [data-fb="in"]').count()){await tap('#btnNew');await wait(500);A(await p.locator('.ov.lgateov:not(.ghost)').isVisible()&&!await p.locator('#goNew').count(),'새로 시작은 로그인부터');await tap('.lgateov [data-lg="close"]');await wait(400);}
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
    A((mode==='ios'?/공유.*홈 화면에 추가.*웹 앱으로 열기/s:/다른 앱 안.*설치/s).test(await help.innerText()),mode+' 설치 순서');
    await shot(mode);await tap('.phone-help [data-phone=copy]');
    A(await ev(()=>window.copied===DS.WEB_URL&&!/[?#]/.test(copied)),'저장 코드 없는 공식 주소만 복사');
    if(mode==='chat'){
      A(await ev(()=>{const a=document.querySelector('.phone-help [data-phone-out]');return !!a&&a.getAttribute('href')==='kakaotalk://web/openExternal?url='+encodeURIComponent(DS.WEB_URL)&&/에서 열기/.test(a.textContent)&&a.getBoundingClientRect().height>=44;}),'카카오톡 안에서는 브라우저로 바로 여는 단추');
      await ev(()=>{navigator.clipboard.writeText=()=>Promise.reject(new Error('denied'));});
      await tap('.phone-help [data-phone=copy]');
      A(await ev(()=>{const e=document.querySelector('.phone-help input');return !e.hidden&&e.readOnly&&e.value===DS.WEB_URL;}),'복사 권한이 없어도 주소를 직접 고를 수 있다');
    }
    await tap('.phone-help [data-close]');
  }
  A(raw===await save(),'설치 안내가 기존 저장에 쓰지 않는다');
};
