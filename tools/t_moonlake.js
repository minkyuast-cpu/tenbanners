// 첫 승리와 되감기, 다시 보기, 다음 화까지 이어지는 모래 자국. CLS=arc로 궁병 경로.
'use strict';
module.exports=async(p,shot,L)=>{
  const ev=(fn,a)=>p.evaluate(fn,a),wait=L.sleep,A=L.assert;
  const cls=process.env.CLS||'inf',id=10;
  await L.newGame(p,{cls});await L.closeAll(p);
  await ev(([id,cls])=>{
    const g=DS.G,s=g.save;s.opt.hunt=true;s.opt.cine='off';g.quiet=true;DS.enterZone('haemil');
    for(let i=1;i<id;i++)DS.applyClear(s,DS.scn(i));
    s.chs={k:DS.cycKey(s),3:cls==='inf'?'a':'b'};s.redBoat={k:DS.cycKey(s),way:cls==='inf'?'tow':'cut'};
    s.chars[s.hero].ps.L=61;DS.pSync(s);DS.rebuildParty();DS.ui.closeAll();DS.openGate(DS.scn(id));
  },[id,cls]);
  await wait(480);await shot('gate');await p.locator('#goScn').tap();await wait(650);
  console.log('intro',await ev(i=>[DS.VERSION,DS.scn(i).name,document.querySelector('.drama .line').textContent],id));await shot('intro');
  await ev(()=>{
    const Orig=DS.Sim;window.used=[];
    DS.Sim=new Proxy(Orig,{construct(S,args){DS.Sim=Orig;const m=new S({...args[0],seed:37});
    const emit=m.emit;
    m.emit=function(e){
      const u=this.byId[e.id];
      if(e.t==='skill'&&u?.side==='ally'&&u.role==='cmd'&&window.used.length<12)window.used.push([u.id,u.cls,e.sk,DS.SKILLS[e.sk]?.name,u.x,u.y,this.t]);
      return emit.call(this,e);
    };return m;}});
  });
  await L.skipStory(p);
  await p.waitForFunction(i=>DS.G.scn?.id===i&&DS.G.sim?.mode==='scn',id,{timeout:24000});await wait(330);
  console.log('party',await ev(()=>[DS.G.sim.heroId,DS.G.sim.leader,DS.G.sim.cmds().map(c=>[c.name,c.cls,c.skills,c.auto])]));
  await shot('start');
  await ev(()=>{const m=DS.G.sim,orig=m.update;m.update=function(){for(let i=0;i<24&&!this.result;i++)orig.call(this,1/30);};});
  await p.waitForFunction(()=>window.used.length||DS.G.sim.result||DS.G.sim.t>12,null,{timeout:35000});await shot('first');
  await p.waitForFunction(()=>DS.G.sim.result,null,{timeout:150000});
  console.log('result',await ev(()=>[DS.G.sim.result,DS.G.sim.t,window.used.slice(0,5)]));
  A(await ev(()=>DS.G.sim.result==='win'),'전투 승리');await p.waitForSelector('.drama',{timeout:30000});await wait(940);
  await shot('win');console.log('outro',await ev(i=>DS.storyResolve(DS.scn(i).outro).slice(0,4).map(x=>x.t),id));
  const tap=async selector=>{await p.locator(selector).last().tap({timeout:13000});await wait(620);};
  const line=()=>ev(()=>{
    const q=document.querySelector('.drama:not(.ghost)'),l=q.querySelector('.line'),b=l.getBoundingClientRect();
    return {t:l.textContent,cut:q.querySelector('.dr-view').dataset.cut,
      safe:b.left>=0&&b.right<=innerWidth+1&&b.bottom<=q.querySelector('.dr-meter').getBoundingClientRect().top+1};
  });
  const actual=await ev(()=>{
    const s=DS.Save.read(JSON.stringify(DS.G.save)),u=window.used[0],v=s.lakeStep;
    return {skill:u[3],stored:v,ok:v&&v.cls===u[1]&&v.sk===u[2]&&v.k===DS.cycKey(s),
      after:DS.storyTrail(s,10).found,before:DS.storyTrail(s,11).before};
  });
  const first=await line(),mark=cls==='inf'?'방패':'화살깃';
  console.log('달못',actual,first);
  A(actual.ok&&actual.before===actual.after&&actual.before.includes(mark),'첫 기술과 지도, 다음 입구, 저장 왕복');
  A(first.t.includes(actual.skill)&&first.safe&&first.cut==='bakery/lakeMark_'+cls,'쓰인 기술의 실제 이름과 그림');
  await tap('.drama .line');
  const second=await line();await shot('sand');
  A(second.t.includes(mark)&&second.safe&&first.cut===second.cut,'누리가 흉내 내지 못한 것');
  await tap('.drama .back');A((await line()).t===first.t,'앞 줄');
  await L.skipStory(p);await wait(1100);
  const state=()=>ev(()=>{const s=DS.G.save;return JSON.stringify([s.lakeStep,s.redBoat,s.cleared,s.gold,s.chs,s.party,s.gear,s.tickets]);});
  const before=await state();
  await ev(()=>{DS.ui.closeAll();DS.G.quiet=true;DS.storybook();});await wait(600);
  await tap('[data-recall="10"]');
  A((await line()).t===first.t,'다시 보기 첫 줄');
  await tap('.drama .line');A((await line()).t===second.t&&before===await state(),'다시 보기와 진행 보존');
  await shot('again');
  const report=await ev(()=>{
    const s=DS.G.save,x=s.lakeStep,restore=o=>DS.Save.read(JSON.stringify({...s,...o})),errors=[];
    const fake={byId:{a:{side:'ally',role:'cmd',cls:'inf'},b:{side:'enemy',role:'boss',cls:'inf'}},lakeEcho:{}};
    const e={t:'skill',id:'a',sk:'inf_wall'};
    DS.lakeFrame(fake,[{...e,id:'b'},{...e,t:'hit'},{...e,sk:'toString'}]);
    if(fake.lakeEcho.sk)errors.push('잘못된 발동');
    DS.lakeFrame(fake,[e]);DS.lakeFrame(fake,[{...e,sk:'inf_bash'}]);
    if(fake.lakeEcho.sk!=='inf_wall')errors.push('뒤 기술로 바뀜');
    for(const [result,first] of [['loss',true],['win',false]]){
      const other=restore({lakeStep:null});DS.lakeWin({...fake,result},other,{first});
      if(other.lakeStep)errors.push(result);
    }
    for(const bad of [null,{},[],{...x,k:'g2r0'},{...x,cls:'__proto__'},{...x,sk:'constructor'}]){
      if(restore({lakeStep:bad}).lakeStep)errors.push('잘못된 저장');
    }
    if(restore({eg:{...s.eg,gen:2}}).lakeStep)errors.push('다음 세대');
    const common=restore({lakeStep:null});
    const hunt=restore({moon:{n:3,k:5,best:8},lakeStep:x});
    if(hunt.moon?.best!==8||hunt.lakeStep?.sk!==x.sk)errors.push('붉은 달');
    const raw10=DS.scn(10).outro, raw11=DS.scn(11).outro;
    const unique=new Set(),marks=new Set();
    try{
      DS.G.save=common;
      if(!DS.scn(10).outro[1].t.includes('발자국')||!DS.scn(11).outro[2].t.includes('발자국'))errors.push('옛 저장');
      if(DS.scn(9).name!=='추동 나루'||!DS.scn(12).outro[9].t.includes('두 아이')||!DS.scn(13).intro[0].includes('셋 다'))errors.push('세 아이');
      for(const cls of Object.keys(DS.CLASSES)){
        const sk=DS.CLASSES[cls].skills[0][0],sim={byId:{a:{side:'ally',role:'cmd',cls}},lakeEcho:{},result:'win'};
        DS.lakeFrame(sim,[{...e,sk}]);DS.lakeWin(sim,common,{first:true});
        if(!sim.lakeEcho.sk){errors.push(cls);continue;}
        const ten=DS.scn(10).outro,eleven=DS.scn(11).outro;
        if(ten.length!==raw10.length||eleven.length!==raw11.length||ten[0].t===ten[1].t||
          !ten[0].t.includes(DS.SKILLS[sk].name)||ten[1].c!=='nuri'||eleven[2].w!=='아이'||
          DS.storyTrail(common,10).found.length>62)errors.push(cls);
        unique.add(eleven[2].t);
        const svg=DS.parcelArt(eleven[2].parcel).replace(/data-bakery="[^"]+"/,'');
        marks.add(svg);
        if(new DOMParser().parseFromString(svg,'image/svg+xml').querySelector('parsererror'))errors.push('그림 '+cls);
      }
    }finally{DS.G.save=s;}
    return [errors,unique.size,marks.size,Object.keys(DS.CLASSES).length];
  });
  console.log('기록',JSON.stringify(report));
  A(!report[0].length&&report[1]===13&&report[2]===13,'모든 병과의 흔적, 옛 저장과 재도전');
  await ev(()=>{DS.ui.closeAll();const c=DS.scn(11);DS.ui.story(c.outro,null,c.name,{shot:{id:11,after:true}});});
  await wait(660);await tap('.drama .line');await tap('.drama .line');
  const proof=await line();console.log('아이',proof);await shot('child');
  A(proof.t.includes(mark)&&proof.safe&&proof.cut==='bakery/lakeSand_'+cls&&before===await state(),'마른샘의 아이');
};
