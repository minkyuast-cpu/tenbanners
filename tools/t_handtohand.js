// 14화에서 같은 적을 겨누고 비병과 해병의 응답을 비교한다.
'use strict';
module.exports=async(p,shot,L)=>{
 const ev=(fn,arg)=>p.evaluate(fn,arg),wait=L.sleep,A=L.assert;
 const tap=async(sel)=>{await p.locator(sel).first().tap({timeout:4000});await wait(220);};
 await L.newGame(p,{cls:'arc',hero:'jumong'});await L.closeAll(p);
 await ev(()=>{
   const g=DS.G,s=g.save;g.quiet=true;s.opt.fxq='full';s.opt.hunt=false;s.opt.cine='off';s.opt.speed=1;DS.enterZone('haemil');
   for(let i=1;i<=13;i++)DS.applyClear(s,DS.scn(i));
   DS.playQ.length=0;g.laterQ=[];
   for(const c of ['fly','mar'])if(!DS.hasClass(s,c))DS.houseOpen(s,c);
   DS.mercTidy(s);DS.charList(s).forEach(c=>{const w=c.id===s.hero?c.ps:DS.bearer(s,c);if(w){w.L=51;w.exp=0;w.hp=1;}});
   DS.pSync(s);DS.ui.closeAll();s.seen.tele=1;s.seen.combat=1;s.seen.idle=1;s.seen.autoTip=1;s.news=[];s.cineQ=[];
   DS.sortieSet(s,DS.charList(s).filter(c=>['fly','mar'].includes(c.cls)).map(c=>c.id));
   DS.rebuildParty();DS.openGate(DS.scn(14));
 });
 await wait(480);await tap('#goScn');await wait(600);await L.closeAll(p);
 if(!await ev(()=>DS.G.pause))await tap('#bPause');
 const place=async()=>{await ev(()=>{
   const g=DS.G,s=g.sim;g.pause=true;s.combat=true; s.t+=5; s.cmbTop=s.cmbN=0; DS.duetStart(s,g.scn);s.hunt=false;
   const team=s.cmds(),v=g.view, foe=s.live('enemy').find(u=>u.role!=='boss'&&!u.big);
   if(team.length!==3||!foe)throw Error(JSON.stringify([s.mode,team.length,foe?.name]));
   s.units.forEach(a=>{s.unplace(a);a.veil=true;});
   const pos=[[0,0],[-1,-1],[-1,1],[2,0]];
   for(let y=6;y<s.h-5;y++)for(let x=3;x<s.w-4;x++){
     if(!pos.concat([[1,0],[1,1]]).every(([dx,dy])=>s.pass('foot',x+dx,y+dy)))continue;
     [...team,foe].forEach((a,i)=>{
       a.veil=false;s.moveTo(a,x+pos[i][0],y+pos[i][1]);a.auto=false;a.aggro=true;a.order=null;a.gauge=100;a.mp=a.mmp;a.cd={};a.st={};delete a.cmb;a.busy=0;a.holdT=0;
       v.vu[a.id]=v.mkVu(a,true);
     });
     foe.mhp=foe.hp=1e5;foe.busy=25;g.targetTest=foe.id;v.snap=true;v.tgt=null;DS.renderActs();g.quiet=false;
     return;
   }
 });await wait(700);};

 const hit=async()=>{
   const xy=await ev(()=>{const g=DS.G,u=g.sim.byId[g.targetTest],r=g.view.cv.getBoundingClientRect(),q=g.view.screenOf(u.x,u.y);return [Math.round(r.left+q.x),Math.round(r.top+q.y)];});
   console.log('target',xy);await p.touchscreen.tap(...xy);await wait(180);
 };
 const play=async(n=15)=>{await ev(n=>{const s=DS.G.sim;for(let i=0;i<n;i++)s.tick(.05);},n);await wait(420);};
 const state=()=>ev(()=>{
   const g=DS.G,s=g.sim,f=s.byId[g.targetTest];
   return {sel:s.byId[g.sel].cls,n:f.cmb?.n,slow:!!f.st.slow,mark:!!f.st.mark,t:s.t,top:s.cmbTop,
     x:f.x,y:f.y,live:s.cmds().map(u=>[u.cls,u.mp,u.order?.id]),reply:s.duet.reply?.sk};
 });
 const cards=()=>ev(()=>Array.from(document.querySelectorAll('#link-play button')).map(b=>{
   const r=b.getBoundingClientRect(),t=document.querySelector('#trioBtn')?.getBoundingClientRect();
   return {id:b.dataset.link,text:b.innerText,x:r.x,y:r.y,w:r.width,h:r.height,ok:r.x>=0&&r.top>=0&&r.bottom<=innerHeight&&r.right<=innerWidth&&
     b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))&&r.height>=44&&r.width>=44&&r.bottom<=document.querySelector('#info').getBoundingClientRect().top&&
     (!t||!t.width||t.left>=r.right||t.top>=r.bottom)&&b.scrollWidth<=b.clientWidth+1};
 }));
 const open=async()=>{
   await place();
   await tap('[data-sk="arc_mark"]');await hit();
   A(!await p.locator('#link-play').count(),'맞기 전에는 후속 명령 없음');
   await play();
   const a=await state(),list=await cards();
   console.log(a,list);
   A(a.n===1&&a.mark&&list.length===2&&list.every(c=>c.ok)&&list.some(c=>c.text.includes('표식 ×1.5'))&&list.some(c=>c.text.includes('끌어오기')),'맞은 적에게 닿는 기술 둘과 표식 효과');
   return a;
 };
 const a=await open();
 await shot('offer');
 await tap('[data-link=fly_dive]');
 const queued=await state();
 A(queued.t===a.t&&queued.sel==='arc'&&queued.live.some(x=>x[2]==='fly_dive'),'한 번 눌러 비병에게, 멈춤과 조작 인물 유지');
 await play();
 const b=await state(),next=await cards();console.log(b,next);
 A(b.n===2&&!b.slow&&b.x===a.x&&b.y===a.y&&b.reply==='fly_dive'&&next.length===1&&next[0].id==='mar_hook'&&next[0].ok,'표식 급강하, 같은 곳에 남은 적과 다음 한 사람');
 await shot('dive');
 await tap('[data-link=mar_hook]');await play();
 const end=await state();console.log(end);
 A(end.n===3&&end.top===3&&end.slow&&end.reply==='mar_hook'&&!(await cards()).length,'남은 동료가 작살로 잇고 세 번째에서 닫힘');
 await shot('three');
 const a2=await open();
 await tap('[data-link=mar_hook]');await play();
 const c=await state();console.log(c);
 A(c.sel==='arc'&&c.n===2&&c.slow&&c.x!==a2.x&&c.reply==='mar_hook','작살 먼저, 적이 끌려오고 느려짐');
 await shot('hook');
 await play(63);
 A(!(await cards()).length,'3초가 지나면 사라짐');
 await ev(()=>{const g=DS.G;g.quiet=true;g.pause=false;});
 for(let i=0;i<36&&!await ev(()=>DS.G.sim.result);i++){
   await ev(()=>{const s=DS.G.sim;for(const u of s.live('enemy')){u.veil=false;s.hurt(u,u.mhp*3,s.byId[DS.G.sel],{});}});
   await wait(350);
 }
 for(let i=0;i<30&&!await p.locator('.result.res2 .kv').count();i++){await L.skipStory(p,2);await wait(250);}
 const line=p.locator('.result.res2 .link-after');
 A(await line.count()===1&&(await line.innerText()).includes('줄 좀 잡아'),'결과에 실제로 이은 해병의 대답');
 await line.scrollIntoViewIfNeeded();await wait(440);await shot('answer');
};
