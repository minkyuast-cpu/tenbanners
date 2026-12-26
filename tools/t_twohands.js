// 같은 가방에서 작살과 집게를 한 번씩 골라 1화에서 실제 공격한다.
'use strict';
module.exports=async(p,shot,L)=>{
  const ev=(f,a)=>p.evaluate(f,a),wait=L.sleep,A=L.assert;
  const tap=async sel=>{await p.locator(sel).first().tap({timeout:12000});await wait(240);};
  async function open(where){
    await L.closeAll(p);
    await ev(where=>{
      const g=DS.G,s=g.save,c=s.chars[s.hero];g.quiet=true;s.opt.hunt=false;s.opt.cine='off';
      c.ps.L=51;c.ps.hp=1;c.ps.mp=1;DS.pSync(s);c.w='sword.A';
      s.gear={'lance.volko':1,'lance.claw':1};DS.rebuildParty();
      if(where==='bag'){DS.openMenu('bag'); document.querySelector('[data-bag-page=kits]').click();}
      else {
        const drops=[{kind:'gear',id:'lance.volko',name:DS.gear('lance.volko').name,n:1,grade:1}];
        g.gain={exp:14,gold:0,loot:[]};g.stats={kills:{}};g.lost=[];
        DS.showResult(DS.scn(1),{gold:14,items:{},tickets:0,joins:[],drops,first:false},()=>{});DS.xbSkip();
      }
    },where);
    const box=p.locator('.oft').last();await box.waitFor({state:'visible'});
    await box.evaluate(el=>el.scrollIntoView({block:'center'}));await wait(450);
    const cards=await box.locator('[data-kit]').evaluateAll(els=>els.map(e=>{
      const r=e.getBoundingClientRect();return {text:e.innerText,fit:r.left>=-1 && r.right<=innerWidth+1 && r.height>=44 &&
        [e,...e.querySelectorAll('.oft-art,.oft-row,.oft-head')].every(a=>a.scrollWidth<=a.clientWidth+1)};
    }));
    console.log('cards',JSON.stringify(cards));
    A(cards.length===2 && cards.every(c=>c.fit) && /작살 사용/.test(cards[0].text) &&
      /35%/.test(cards[1].text) && /필살기/.test(cards[1].text),'기술과 기본 공격을 나란히 비교');
    await shot(where);
  }
  async function battle(hook){
    const v=await ev(hook=>{
      const g=DS.G,s=g.save;DS.startScenario(DS.scn(1));g.pause=true;g.softUntil=0;
      const m=g.sim,u=m.byId['c'+s.hero],foe=m.live('enemy')[0],view=g.view;
      m.units.forEach(a=>{m.unplace(a);a.veil=true;});
      let spot;
      for(let y=5;y<m.h-4&&!spot;y++)for(let x=3;x<m.w-5;x++){
        if([0,1,2,3].every(i=>m.pass('foot',x+i,y))){spot=[x,y];break;}
      }
      const [x,y]=spot;
      for(const a of [u,foe]){
        a.x=x+(a===u?0:hook?3:1);a.y=y;m.place(a);a.veil=false;a.aggro=true;a.auto=false;
      }
      foe.mhp=foe.hp=10000;foe.busy=5;
      u.busy=0;u.mp=u.mmp;u.gauge=u.uc=100;u.order=null;
      m.hunt=false;m.combat=true;g.sel=view.sel=view.focus=u.id;view.snap=true;view.tgt=null;
      m.units.forEach(a=>view.vu[a.id]=view.mkVu(a,true));
      DS.renderActs();DS.battleHud();
      const cost=m.atkCost(u),base=m.atkCost({...u,fx:{...u.fx,atkTick:1}});
      return {id:foe.id,seal:!!u.fx?.seal,cost,base,mp:u.mp,skills:u.skills};
    },hook);
    await wait(1900);await L.closeAll(p);
    A(v.seal!==hook && v.skills.includes('harpoon')===hook,'장비에 맞는 기술 줄');
    const enemy=async()=>{
      const pt=await ev(id=>{
        const g=DS.G,v=g.view,e=g.sim.byId[id],b=v.cv.getBoundingClientRect(),t=v.screenOf(e.x,e.y);
        return [t.x+b.left,t.y+b.top];
      },v.id);
      await p.touchscreen.tap(...pt);await wait(250);
    };
    if(hook){
      await tap('#acts [data-sk="harpoon"]');await enemy();
      A(await ev(()=>DS.ultU().order?.id==='harpoon'),'세 칸 밖의 적에게 작살 지시');
    } else {
      await enemy();
      A(await ev(()=>DS.ultU().order?.t==='attack'),'가까운 적을 직접 공격');
      const block='#acts [data-sk="inf_bash"]';
      A(await p.locator(block+'.gear-sealed').count()===1,'기술에 봉인 표시');
      await p.locator(block).tap({force:true});
      await wait(200);
      A(await ev(()=>DS.ultU().order?.t==='attack' && !DS.G.aim && document.querySelector('#toast').textContent.includes('집게 창')),'봉인된 기술이 기존 공격을 지우지 않음');
      await p.locator('#acts .ult.gear-sealed').tap({force:true,timeout:3000});
      A(await ev(()=>DS.ultU().order?.t==='attack' && DS.ultU().uc===100),'필살기 봉인도 게이지와 명령 보존');
      await shot('sealed');
    }
    const out=await ev(id=>{
      const g=DS.G,s=g.sim,v=g.view,u=s.byId[g.sel],b=s.byId[id];
      s.ev.length=0;u.busy=0;s.think(u);s.seqFlush();
      v.lowFx=v.lite=false;v.ema=.01;v.handle(s.ev.splice(0));
      return {slow:!!b.st.slow,hp:b.hp,mp:u.mp,gauge:u.gauge,fx:v.spearTrace?.hook,
        cost:DS.skMp(DS.SKILLS.harpoon),calm:!!v.calmN};
    },v.id);
    console.log('attack',v,out);
    A(out.hp<10000 && (hook ? out.slow && out.mp===v.mp-out.cost :
      !out.slow && Math.abs(out.gauge-(100-v.base*.65))<1e-7 && out.mp===v.mp),'실제 명중과 비용');
    A(out.calm?out.fx==null:out.fx===hook,'무기 동작과 움직임 줄이기');
    await wait(130);await shot(hook?'hook':'claw');
  }
  for(const hook of [true,false]){
    await L.newGame(p,{cls:'inf'});await open(hook?'bag':'result');
    await tap('.oft [data-upg="'+(hook?1:2)+'"]');
    const gear=hook?'lance.volko':'lance.claw';
    A(await ev(id=>{
      const s=DS.G.save,t=JSON.parse(localStorage.getItem(DS.Save.KEY));
      return s.chars[s.hero].w===id && t.chars[s.hero].w===id && s.gear['sword.A']===1 && !s.gear[id];
    },gear),'한 번에 장착하고 이전 무기 보관');
    await L.closeAll(p);await battle(hook);
  }
  await ev(()=>{DS.openMenu('bag'); document.querySelector('[data-bag-page=kits]').click();});await wait(450);
  const restore=p.locator('.lootbag .oft [data-kit]').first();
  await restore.scrollIntoViewIfNeeded({timeout:5000});
  A(/기술 되찾기/.test(await restore.innerText()) && /갈고리 작살/.test(await restore.innerText()),'공격이 낮아져도 기술을 되찾는 차림');
  await shot('restore');
  await restore.tap();await wait(350);
  A(await ev(()=>{
    const line=document.querySelector('.lootbag .oft-say'),b=line.getBoundingClientRect();
    return line.textContent.includes('줄 끝') && b.bottom<=line.closest('.sb').getBoundingClientRect().bottom+1;
  }),'장비 교체 뒤 마지막 말도 닫기 위에 남는다');
  await L.closeAll(p);await wait(400);
  A(await ev(()=>{
    const t=JSON.parse(localStorage.getItem(DS.Save.KEY)),u=DS.ultU();
    return t.chars[t.hero].w==='lance.volko' && t.gear['lance.claw']===1 && !u.fx?.seal && u.skills.includes('harpoon') &&
      !document.querySelector('#acts .gear-sealed') && !!document.querySelector('#acts [data-sk="harpoon"]');
  }),'같은 전투에서 다시 장착하고 기술 줄과 저장 확인');
  await shot('ready');
};
