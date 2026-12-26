// 가방이 빈 세 사람. 그대로 싸우면 보병이 던지고, 무기를 바꿔 들면 궁병이 던진다. KEEP=1 이면 보병 차례다.
'use strict';
module.exports=async function(p,shot,L) {
  const ev=(f,x)=>p.evaluate(f,x), A=L.assert, keep=process.env.KEEP==='1';
  async function tap(q) { await p.locator(q).last().tap({timeout:9000});await L.sleep(480); }
  async function card() {
    const b=p.locator('.ov:not(.ghost) [data-gt]').first();
    await b.evaluate(e=>e.scrollIntoView({block:'center'}),null,{timeout:5000});await L.sleep(350);
    const x=await b.evaluate(e=>{
      const r=e.getBoundingClientRect();
      return {txt:e.innerText,fit:r.left>=-1 && r.right<=innerWidth+1 && r.height>=44 &&
        [e,...e.querySelectorAll('.gt-pass,.gt-pass span')].every(a=>a.scrollWidth<=a.clientWidth+1)};
    });
    A(x.fit,'한 화면 폭에 맞음 '+x.txt);
    return x.txt;
  }
  await L.newGame(p,{cls:'arc'});await L.closeAll(p);
  await ev(()=>{
    const s=DS.G.save;DS.G.quiet=true;s.opt.hunt=false;s.opt.cine='off';
    for(const c of ['mag','inf'])DS.houseOpen(s,c,null,3);
    DS.mercTidy(s);DS.pSync(s);s.gear={};s.lock={};
    s.party.forEach((k,i)=>{const c=s.chars[k];c.w=['staff.A','sword.A','bow.A'][i];c.a=null;});
    DS.rebuildParty();DS.openMenu('bag'); document.querySelector('[data-bag-page=kits]').click();
  });
  A(/셋이 돌려 들기/.test(await card()),'가방에 남는 무기가 없어도 셋이 바꾼다');
  await shot('three');await tap('[data-gt]');
  A(await ev(()=>{
    const s=DS.G.save,t=JSON.parse(localStorage.getItem(DS.Save.KEY));
    return [s,t].every(a=>a.party.map(k=>a.chars[k].w).join()==='bow.A,staff.A,sword.A' && !Object.keys(a.gear).length);
  }),'세 사람 모두 맞는 무기를 들고 저장됨');
  await L.closeAll(p);
  const hero=await ev(()=>{
    const s=DS.G.save; s.chars[s.hero].w='lance.A';s.chars[s.party[2]].w='lance.volko';
    DS.rebuildParty();return 'c'+s.hero;
  });
  await L.sleep(450);
  const chip='#chips [data-u="'+hero+'"]';
  if (!await ev(id=>DS.G.sel===id,hero)) await tap(chip);
  await tap(chip); await tap('[data-gslot="w"]');
  const txt=await card();
  A(/작살 사용 불가/.test(txt) && /작살 사용(?! 불가)/.test(txt),'기술을 주고받는 쪽을 둘 다 알린다');
  await shot('choice');
  const act=keep?'.ov:not(.ghost) .sfoot [data-close]':'[data-gt]';
  const angle=+process.env.TURN;
  if (angle) {
    const size=p.viewportSize();
    await p.setViewportSize({width:size.height,height:size.width}); await ev(a=>DS.upright.fake(a),angle);
    await L.sleep(800);A(await ev(a=>DS.upright.on()===a,angle),'세로 화면 유지 '+angle);
    await shot('turned');
    const xy=await ev(sel=>{
      const b=Array.from(document.querySelectorAll(sel)).pop().getBoundingClientRect();
      return DS.upright.toScreen(b.left+b.width/2,b.top+b.height/2);
    },act);
    await p.touchscreen.tap(...xy);await L.sleep(600);
    await p.setViewportSize(size);await ev(()=>DS.upright.fake(0));await L.sleep(700);
  } else await tap(act);
  A(!await p.locator('.ov:not(.ghost) [data-gt]').count(),'장비 선택 창은 한 번에 닫힌다');
  await L.closeAll(p);
  const v=await ev(keep=>{
    const g=DS.G,s=g.save;DS.startScenario(DS.scn(1));g.pause=true;g.softUntil=0;
    const m=g.sim, view=g.view, ally=i=>m.byId['c'+s.party[i]];
    const u=ally(keep?2:0),other=ally(keep?0:2),foe=m.live('enemy')[0];
    m.units.forEach(a=>{m.unplace(a);a.veil=true;});
    let pos;
    for(let y=5;y<m.h-4&&!pos;y++)for(let x=3;x<m.w-5;x++){
      if([0,1,2,3].every(i=>m.pass('foot',x+i,y))){pos=[x,y];break;}
    }
    const [x,y]=pos;
    for (const a of [u,foe]) {a.x=x+(a===u?0:3);a.y=y;m.place(a);a.veil=false;a.aggro=true;a.auto=false;}
    foe.mhp=foe.hp=10000;foe.busy=5;u.busy=0;u.mp=u.mmp;u.gauge=100;u.order=null;
    m.hunt=false;m.combat=true;g.sel=view.sel=view.focus=u.id;view.snap=true;view.tgt=null;
    m.units.forEach(a=>view.vu[a.id]=view.mkVu(a,true));
    DS.renderActs();DS.battleHud();
    return {cls:u.cls,id:foe.id,mp:u.mp,has:u.skills.includes('harpoon'),other:other.skills.includes('harpoon')};
  },keep);
  await L.sleep(1800);await L.closeAll(p);
  A(v.has&&!v.other&&v.cls===(keep?'inf':'arc'),'작살 한 자루 '+v.cls);
  await tap('#acts [data-sk="harpoon"]');
  const point=await ev(id=>{
    const g=DS.G,e=g.sim.byId[id],b=g.view.cv.getBoundingClientRect(),t=g.view.screenOf(e.x,e.y);
    return [b.left+t.x,b.top+t.y];
  },v.id);
  await p.touchscreen.tap(...point);await L.sleep(200);
  A(await ev(()=>DS.ultU().order?.id==='harpoon'),'세 칸 앞에 작살 지시');
  const hit=await ev(id=>{
    const g=DS.G,m=g.sim,u=m.byId[g.sel],b=m.byId[id];
    m.ev.length=0;u.busy=0;m.think(u);m.seqFlush();g.view.handle(m.ev.splice(0));
    return {slow:!!b.st.slow,hp:b.hp,mp:u.mp,cost:DS.skMp(DS.SKILLS.harpoon)};
  },v.id);
  A(hit.slow && hit.hp<10000 && hit.mp===v.mp-hit.cost,'둔화와 마나 소모 '+JSON.stringify(hit));
  await shot('hit');
};
