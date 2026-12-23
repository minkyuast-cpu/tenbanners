// 들판에서 같은 선대와 같은 적을 두고, 붉은 마름모에서 다른 첫 공격을 고른다.
'use strict';
module.exports=async function(page,shot,L){
  const A=L.assert,ev=(f,a)=>page.evaluate(f,a),wait=L.sleep;
  const tap=async sel=>{await page.locator(sel).first().tap({timeout:12000});await wait(420);};
  await L.newGame(page,{cls:'arc'});await L.closeAll(page);
  await L.edit(page,function(){
    for(let i=1;i<=6;i++)DS.applyClear(s,DS.scn(i));
    DS.houseOpenN(s,4);DS.mercTidy(s);
    DS.charList(s).forEach(c=>{const w=c.id===s.hero?c.ps:DS.bearer(s,c);if(w){w.L=35;w.exp=0;}});
    DS.pSync(s);s.opt.hunt=false;s.opt.cine='full';s.opt.speed=2;
    for (const k of ['rest','tele','combat','mdead','stance','shade','trio'])s.seen[k]=1;
    const p=DS.linMkP(s,{k:'hero',cls:'arc',n:'가람',sx:'f'}),y=DS.calNow(s).yr;
    p.st='dead';p.lw='가끔은 뒤도 좀 봐.';
    const v=[{n:'도란',k:'head',seat:99,pid:0,y},{n:'가람',k:'hero',cls:'arc',seat:s.hero,pid:p.id,y}];
    s.nem={n:1,live:[{id:1,type:'gobShaman',nm:'기다리는 고블린 주술사',L:18,z:'stone',z0:'stone',y,yg:y,tr:'drain',v}],past:[],bg:[]};
    DS.fixSave(s);
  });
  const original=await ev(()=>JSON.stringify(DS.G.save));
  const result=[];
  for(const side of ['mark','guard']){
    await ev(raw=>{
      const g=DS.G;g.quiet=true;g.pause=true;
      if(DS.lootCallClear)DS.lootCallClear();DS.ui.closeAll();DS.enterZone('haemil');
      g.save=DS.Save.read(raw);DS.enterZone('stone');g.pause=true;
    },original);
    await wait(1100);await L.closeAll(page);
    const start=await ev(()=>{
      const g=DS.G,s=g.sim,x=s.nmF,me=s.byId[g.sel];g.pause=true;s.hunt=false;
      const pack=[x.u,...x.esc];
      // 같은 사거리로 비교한다. 다른 무리의 지도 점은 숙적 바로 옆에 둔다.
      const spots=[];
      for(let y=me.y-11;y<me.y-6;y++)for(let a=me.x-3;a<=me.x+3;a++){
        if(!s.pass('foot',a,y)||s.at(a,y))continue;
        spots.push([a,y]);
      }
      spots.sort((a,b)=>Math.abs(a[1]-me.y+10)+Math.abs(a[0]-me.x)-Math.abs(b[1]-me.y+10)-Math.abs(b[0]-me.x));
      if(spots.length<3)throw Error('정찰 시험 자리 없음');
      s.units.forEach(v=>{if(v.side==='enemy'&&!pack.includes(v)){v.calmT=1e9;v.aggro=false;}});
      pack.forEach((v,i)=>{s.moveTo(v,...spots[i]);v.home={x:v.x,y:v.y};v.busy=3;g.view.vu[v.id]=g.view.mkVu(v,true);});
      s.groups[0].x=x.u.x+1;s.groups[0].y=x.u.y;
      s.combat=false;me.gauge=100;me.auto=true;me.order=null;me.busy=0;
      const emit=s.emit;window.firstShots=[];
      s.emit=function(e){if(e.t==='atk'&&e.id===me.id&&pack.some(v=>v.id===e.tid))window.firstShots.push(e.tid);return emit.call(this,e);};
      return {x:me.x,y:me.y,ids:pack.map(v=>v.id),gold:g.save.gold};
    });
    await wait(510);await tap('#mini');await wait(470);
    const dot=await ev(()=>{
      const c=document.querySelector('.fmapcv'),p=DS.G.sim.nmF.u,z=DS.G.zone;
      return [Math.round(c.clientLeft+(p.x+.5)*c.clientWidth/z.w),Math.round(c.clientTop+(p.y+.5)*c.clientHeight/z.h)];
    });
    const cv=page.locator('.fmapcv');
    await cv.evaluate((c,y)=>{const sb=c.closest('.sb');sb.scrollTop+=c.getBoundingClientRect().top+y-sb.getBoundingClientRect().top-sb.clientHeight/2;},dot[1]);
    await wait(430);
    const box=await cv.boundingBox();
    await page.touchscreen.tap(box.x+dot[0],box.y+dot[1]);await wait(620);
    const preview=await ev(()=>{
      const q=document.querySelector('.vow-card'),buttons=[...document.querySelectorAll('[data-vow]')],sb=q?.closest('.sb')?.getBoundingClientRect();
      return [q?.innerText,buttons.length===2&&buttons.every(b=>{const r=b.getBoundingClientRect();return r.width>=80&&r.height>=43&&r.left>=0&&r.right<=innerWidth&&r.top>=sb.top-1&&r.bottom<=sb.bottom+1;}),document.documentElement.scrollWidth<=innerWidth];
    });
    A(preview[0]?.includes('기다리는 고블린 주술사') && preview[0].includes('도란, 가람의 숙적') && preview[1] && preview[2],'숙적 표식과 두 선택이 화면에 보인다 '+JSON.stringify(preview));
    await shot('map_'+side);
    A(await ev(()=>{
      const g=DS.G,s=g.sim,b=document.querySelector('[data-vow=mark]'),m=s.byId[g.sel];s.combat=true;b.click();s.combat=false;
      const still=!m.order&&b.isConnected, x=s.nmF;x.done=1;b.click();delete x.done;
      return still&&!m.order&&b.isConnected;
    }),'싸움 중이거나 떠난 숙적이면 출발하지 않는다');
    await tap('[data-vow="'+side+'"]');
    const o=await ev(()=>{const g=DS.G,m=g.sim.byId[g.sel];return [m.order?.tid,m.x,m.y,g.pause,g.sim.hunt,g.save.gold,m.order?.path?.length];});
    A(o[6]>0 && (side==='mark'?o[0]===start.ids[0]:start.ids.slice(1).includes(o[0])) && o[1]===start.x&&o[2]===start.y&&o[3]&&!o[4]&&o[5]===start.gold,'정지 중에는 이동이나 소비 없이 선택만 '+o);
    await ev(()=>{DS.G.quiet=false;DS.G.pause=false;});
    await page.waitForFunction(()=>window.firstShots.length || DS.G.sim.nmF.done,null,{timeout:45000});
    A(await ev(id=>window.firstShots[0]===id && !DS.G.sim.byId[DS.G.sel].order?.vow,o[0]),'직접 고른 한 번의 공격 뒤 원래 조작');
    await page.waitForFunction(()=>DS.nemSceneOn(),null,{timeout:65000});await wait(1700);
    const r=await ev(()=>{
      const g=DS.G,s=DS.Save.read(JSON.stringify(g.save)),q=DS.nemList(s).past[0],el=document.querySelector('.nmsc .nsi'),box=el.getBoundingClientRect();
      return {first:q.first,v:q.v[q.vi].n,rel:q.by.rel,txt:el.innerText,say:DS.nemLastDown.say,fit:box.top>=-1&&box.bottom<=innerHeight+1&&box.left>=-1&&box.right<=innerWidth+1,drop:DS.nemLastDown.drops.length,gold:DS.nemLastDown.gold};
    });
    A(r.first===side&&r.v==='가람'&&r.rel==='heir'&&r.fit&&r.txt.includes('가끔은 뒤도 좀 봐.'),'말과 관계와 첫 공격이 일치한다 '+JSON.stringify(r));
    await shot('reply_'+side);await tap('.nmsc');await wait(300);
    await ev(()=>{DS.G.pause=true;DS.G.quiet=true;DS.ui.closeAll();DS.nemOpen();});await wait(500);
    const history=await ev(()=>document.querySelector('.nmp')?.innerText);
    A(history?.includes('가람의 뒤를 이은 이')&&history.includes(side==='mark'?'숙적을 먼저':'호위를 먼저'),'지난 숙적이 첫 번째 희생자와 선대를 구별한다 '+history);
    await L.closeAll(page);
    result.push(r);
    console.log('추적',side,o[0],r.say);
  }
  A(result[0].say!==result[1].say&&result[0].gold===result[1].gold&&result[0].drop===result[1].drop,'선택별 답은 다르며 보상은 같다');
};
