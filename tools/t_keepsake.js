// 같은 두 사람에게 셋째만 바꿔 보고, 초월한 궁병이 한 번 끌어 부채꼴을 쏜다.
'use strict';
module.exports=async function(page,shot,L){
  const A=L.assert,wait=L.sleep,ev=(f,a)=>page.evaluate(f,a);
  const tap=async s=>{await page.locator(s).first().tap({timeout:9000});await wait(320);};
  const pick=async k=>tap('[data-ascpick="'+k+'"]');
  const church=async()=>{await ev(()=>DS.openShop('church'));await wait(550);};
  await L.newGame(page,{cls:'arc'});await L.closeAll(page);
  await L.edit(page,function(){
    DS.houseOpenN(s,9);DS.mercTidy(s);s.crest=true;
    DS.charList(s).forEach(c=>{const w=c.id===s.hero?c.ps:DS.bearer(s,c);if(w){w.L=70;w.exp=0;}});
    DS.pSync(s);s.opt.cine='off';s.opt.hunt=false;s.opt.bark=true;
  });
  await church();
  A(await ev(()=>DS.fuseCands(DS.G.save).every(c=>document.querySelector('[data-fupick="'+c.key+'"] small')?.innerText.includes(DS.CLASSES[c.ch.cls].name))),'8단 합일 후보에 병과 표시');
  await L.closeAll(page);
  await L.edit(page,function(){
    DS.charList(s).forEach(c=>{const w=c.id===s.hero?c.ps:DS.bearer(s,c);if(w){w.L=100;w.fz=1;}});
    DS.pSync(s);DS.mercTidy(s);
  });
  const ids=await ev(()=>Object.fromEntries(DS.ascCands(DS.G.save).map(c=>[c.cls,c.key])));
  const stock=()=>ev(()=>{const s=DS.G.save;return JSON.stringify([s.party,s.gold,s.gear,s.ascN,s.ascSeen,s.fzShut,Object.keys(s.chars)]);});
  const before=await stock();
  await church();await pick('h');await pick(ids.cle);await shot('two');
  A(await ev(()=>document.querySelectorAll('.third-path[data-path]').length===8),'남은 여덟 길이 보인다');
  const route=async(k,t)=>{
    await pick(ids[k]);
    const a=await ev(()=>{
      const box=document.querySelector('.third-now'),q=document.querySelector('.mggrid'),names=Array.from(document.querySelectorAll('.third-path strong'));
      return {key:document.querySelector('.ascn b').innerText,who:box.innerText,
        fit:q.scrollWidth<=q.clientWidth+1&&box.scrollWidth<=box.clientWidth+1&&names.every(n=>n.scrollWidth<=n.clientWidth+1),
        on:Array.from(document.querySelectorAll('[data-ascpick].on'),b=>b.dataset.ascpick)};
    });
    A(a.key===t&&a.who.includes(t)&&a.on.length===3&&['h',ids.cle,ids[k]].every(x=>a.on.includes(x))&&a.fit,'셋째 한 번에 교체 '+JSON.stringify(a));
    await shot(k);
  };
  await route('cav','트리플크라운');await route('mag','어쌔신');
  await tap('[data-ascgo]');await shot('confirm');
  A(await ev(()=>/되돌릴 수 없음/.test(document.querySelector('.ascask').innerText)),'확인 경고 유지');
  await tap('.ascask [data-close]');
  A(await stock()===before,'비교하고 취소해도 사람과 기록은 그대로');
  await route('cav','트리플크라운');await tap('[data-ascgo]');await tap('#yesAsc');
  await wait(600);await ev(()=>DS.cineSkip());await wait(650);await L.closeAll(page);
  const result=await ev(()=>{
    const s=DS.G.save,h=s.chars[s.hero],saved=DS.Save.read(JSON.stringify(s)),old=JSON.parse(JSON.stringify(s));
    const c=old.chars[s.hero];c.asU=c.ps.asU=c.asU.map(id=>DS.skAlias(id));
    const fixed=DS.Save.read(JSON.stringify(old)),unit={tk:h.tk,id:'c'+s.hero};
    const name=v=>DS.ascSkills(v.chars[s.hero]).map(id=>DS.SKILLS[id].name);
    const friends=DS.ascSkills(h).slice(2,4).map(id=>DS.thirdFriend(saved,unit,id));
    return {pre:name(s),post:name(saved),legacy:name(fixed),friends,saw:Object.keys(s.ascSeen)};
  });
  A(result.pre.join()===result.post.join()&&result.pre.join()===result.legacy.join()&&result.saw.join()==='arc+cav+cle','새 저장과 옛 저장의 기술 보존 '+result.pre);
  A(result.friends.map(f=>f?.cls).join()==='cle,cav','명부의 두 동료와 기술이 맞는다');
  await ev(()=>{DS.ui.closeAll();const g=DS.G;g.quiet=true;DS.startScenario(DS.scn(1));g.pause=true;});
  await wait(1750);await L.closeAll(page);
  const skill=await ev(()=>{
    const g=DS.G,s=g.sim,u=s.byId[g.sel];g.pause=true;
    const pos=[[0,0],[0,-3],[1,-4],[-2,-4]],foes=s.live('enemy');
    let spot;
    for(let y=7;y<s.h-3&&!spot;y++)for(let x=3;x<s.w-3;x++){
      if(pos.every(([dx,dy])=>s.pass('foot',x+dx,y+dy)&&!s.at(x+dx,y+dy))){spot=[x,y];break;}
    }
    if(!spot)throw Error('부채꼴 자리 없음');
    foes.forEach((v,i)=>{v.veil=i>=3;v.aggro=!v.veil;v.hp=v.mhp=10000;v.st={};});
    [u,...foes.slice(0,3)].forEach((v,i)=>s.moveTo(v,spot[0]+pos[i][0],spot[1]+pos[i][1]));
    u.auto=false;u.order=null;u.busy=0;u.cd={};u.mp=u.mmp;u.gauge=100;
    s.units.forEach(v=>g.view.vu[v.id]=g.view.mkVu(v,true));g.view.snap=true;g.view.tgt=null;DS.renderActs();
    return u.skills[0];
  });
  await wait(580);
  const c=await page.context().newCDPSession(page), finger=(type,x,y)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{x,y,id:1}]});
  const drag=async (dx,dy)=>{
    const b=await page.locator('#acts [data-sk="'+skill+'"]').boundingBox();
    const pt=await ev(([dx,dy])=>{const g=DS.G,u=g.sim.byId[g.sel],r=g.view.cv.getBoundingClientRect(),q=g.view.screenOf(u.x+dx,u.y+dy);return [Math.round(r.left+q.x),Math.round(r.top+q.y)];},[dx,dy]);
    await finger('touchStart',b.x+b.width/2,b.y+b.height/2);await finger('touchMove',b.x+b.width/2,b.y+b.height/2-20);
    await finger('touchMove',...pt);await wait(280);
    return ev(()=>DS.G.view.aim?.wind?.ids.length);
  };
  const end=async()=>{await finger('touchEnd');await wait(260);};
  const empty=await drag(2,0);await end();
  A(empty===0&&await ev(()=>!DS.G.aim&&!DS.G.sim.byId[DS.G.sel].order),'빈 방향에서 취소');
  const n=await drag(0,-2);await shot('fan');await end();
  const hit=await ev(()=>{
    const g=DS.G,s=g.sim,u=s.byId[g.sel],order=u.order;
    if(!order)return null;
    const m=u.mp,i=s.ev.length;s.runOrder(u);s.seqFlush();
    const events=s.ev.slice(i);
    return [new Set(events.filter(e=>e.t==='hit'&&e.by===u.id).map(e=>e.id)).size,m-u.mp,DS.skMpU(u,DS.SKILLS[order.id])];
  });
  A(n===3&&hit&&hit[0]===3&&hit[1]===hit[2],'한 번 끌어 세 명, 마나는 한 번 '+JSON.stringify({n,hit}));
  await ev(()=>{
    const g=DS.G,s=g.sim,u=s.byId[g.sel];u.mp=u.mmp;u.gauge=100;u.busy=0;
    s.cast(u,u.skills[2],null);s.seqFlush();g.pause=false;
  });
  await page.waitForFunction(()=>DS.G.sim.thirdLast,null,{timeout:15000});
  const f=await ev(()=>DS.G.sim.thirdLast);
  A(f.name===result.friends[0].name&&f.skill===result.pre[2],'첫 기술에서 전 주인이 돌아온다 '+f.name);
  await shot('friend');
  console.log('초월',JSON.stringify({skill,hit,as:result.post}));
};
