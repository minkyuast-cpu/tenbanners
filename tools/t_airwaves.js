// 32화. 두 새 저장에서 갈림을 터치하고 같은 위험을 한 번은 넘기고 한 번은 그대로 맞는다.
'use strict';
const A = require('node:assert/strict');
module.exports = async function (page, shot, L) {
  const ev=(fn,arg)=>page.evaluate(fn,arg), wait=t=>page.waitForTimeout(t);
  const until=(fn,arg)=>page.waitForFunction(fn,arg,{timeout:20000});
  const tap=async sel=>{
    const el=page.locator(sel).first();
    if(await ev(()=>navigator.maxTouchPoints)) await el.tap({timeout:7000});
    else await el.click({timeout:7000});
  };
  const lines={a:['wire','lamp','flag','step','sun'],b:['wire','whistle','song','brothers','sun']};
  for(const route of ['a','b']) {
    await L.newGame(page,{cls:'inf'}); await L.closeAll(page);
    await L.edit(page,function(){
      DS.houseOpenN(s,9);DS.mercTidy(s);
      for(let i=1;i<=31;i++)s.cleared[i]=1;
      s.crest=true;
      DS.charList(s).forEach(c=>{let h=c.id===s.hero?c.ps:DS.bearer(s,c);if(h){h.L=95;h.exp=0}});
      DS.mercTidy(s);DS.pSync(s);
      s.opt.cine='full'; s.opt.calm=false; s.opt.speed=1; s.items.herb=20;
    });
    for(const id of [3,13,24]) {
      await ev(n=>{DS.ui.closeAll();DS.chUi=true;DS.chOpen(n,DS.scn(n),()=>{});},id);
      await wait(500);await tap('[data-ch="'+route+'"]');await wait(720);await L.skipStory(page,9);await L.closeAll(page);
    }
    const picks=()=>ev(()=>[3,13,24].map(n=>DS.chPick(DS.G.save,n)).join(''));
    A.equal(await picks(),route.repeat(3));
    await ev(()=>{DS.G.quiet=true;DS.ui.closeAll();DS.startScenario(DS.scn(32));DS.G.sim.hunt=true;DS.G.pause=true;});
    await wait(880);await L.skipStory(page,30);
    await ev(()=>{
      DS.ui.closeAll();const g=DS.G,s=g.sim,h=s.byId[s.fin.hid];g.quiet=false;g.pause=false;
      s.units.forEach(u=>{if(u.side==='enemy'&&/^g\d/.test(u.grp)&&!u.dead)s.kill(u,null)});
      g.view.focus=h.id;s.rouse(h);
    });
    for(let n=1;n<=5;n++){
      if(n>1)await ev(k=>DS.finSkip(DS.G.sim,k),n);
      await until(k=>DS.finState()?.band===k&&document.querySelector('#finband:not(.out)'),n);
      await wait(780);
      const frame=await ev(()=>{
        const b=document.querySelector('#finband:not(.out)'), r=b.querySelector('.fbbar').getBoundingClientRect();
        const q=Array.from(b.querySelectorAll('.fbq'));
        return {lights:Number(b.querySelector('[data-hanbit]')?.dataset.hanbit),scene:b.dataset.scene,lines:q.map(x=>x.textContent),ok:!!b.querySelector('.airSky svg')&&
          r.top>=0&&r.bottom<=innerHeight+1&&r.width<=innerWidth+1&&q.every(x=>x.scrollWidth<=x.clientWidth+1)};
      });
      console.log(route,n,frame.scene,frame.lines.join(' / '));
      A.equal(frame.lights,n);A.equal(frame.scene,lines[route][n-1]);A.equal(frame.lines.length,2);A.ok(frame.ok);
      if(n===5) await ev(()=>{const s=DS.G.sim,k=s.fin.king(s);k._invT=s.t+30;});
      await shot(route+n+'_'+frame.scene);
      // 캡처 중 2.7초가 지나면 띠가 스스로 닫힌다. A는 남은 띠를 눌러 넘기고 B는 손대지 않는다.
      // 사라진 띠의 좌표로 다음 전장에 명령을 내리지 않도록 확인과 누름을 한 번에 처리한다.
      if(route==='a') A.ok(await ev(()=>{
        const band=document.querySelector('#finband:not(.out)');
        if(band)band.click();
        return !DS.finBusy();
      }),'누른 뒤 막 닫힘');
      else await until(()=>!DS.finBusy());
      await wait(400);
    }
    await until(()=>DS.G.sim.fin.cnt&&document.querySelector('#fincount.on'));
    // 다섯째 막이 너무 일찍 끝나지 않게 왕을 보호하고, 다른 회복·교전 없이 약초 명령과 폭발은 그대로 둔다.
    const start=await ev(()=>{
      const g=DS.G,s=g.sim,[h,v,u]=s.cmds();
      g.pause=true; s.inv.herb=4; s.fin.cnt.end=s.t+6;
      // 4막에서 이미 시전한 회복은 유닛의 기술을 비워도 착탄한다. 그 예약과 지속 효과도 격리한다.
      s.tele=s.tele.filter(t=>t.u.side!=='ally');s.seqClear();s.tri=null;s._wOn=false;
      s.units.filter(x=>x.side==='ally').forEach(x=>{
        x.hp=x.mhp;x.busy=19;x.order=null;x.casting=null;x.fx={};x.aura=null;x.trait=null;x.survX=false;x.st={};x.buffs={};
        x.skills=[];x.uc=0;x.ult=null;x.rsv=null;x.rsvU=false;x._invT=0;
      });
      if(DS.fpDist(u,v)>2) {
        for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1],[2,0],[0,2],[-2,0],[0,-2]]) {
          const x=v.x+dx,y=v.y+dy;
          if(s.inb(x,y)&&!s.at(x,y)){s.moveTo(u,x,y);break;}
        }
      }
      v.mhp=1000;v.hp=360;v.trP=null;u.fx.itemUp=.25;u.gauge=100;u.busy=.12;
      const a=DS.airAid(s);
      return {target:v.id,donor:u.id,sel:g.sel,hp:v.hp,mhp:v.mhp,from:a?.from.id,to:a?.to.id,herb:s.inv.herb};
    });
    console.log('대비',JSON.stringify(start));A.equal(start.from,start.donor);A.equal(start.to,start.target);
    await until(()=>document.querySelector('#fincount button:not([hidden])'));await wait(260);
    const btn='#fincount button', control=await page.locator(btn).boundingBox();
    A.ok(control.height>=44&&control.x>=0&&control.x+control.width<=page.viewportSize().width+1);
    if(route==='b'){
      await ev(()=>DS.ui.toast('붉은 칸에 곧 공격이 떨어진다. 비키기를 누르거나 붉지 않은 칸으로 움직인다.',2600));
      await wait(340);
      A.ok(await ev(()=>{
        const b=document.querySelector('#fincount').getBoundingClientRect();
        const t=document.querySelector('#toast.on').getBoundingClientRect();
        return b.right<=t.left || t.right<=b.left || b.bottom<=t.top || t.bottom<=b.top;
      }),'약초 단추와 전투 안내 겹침');
    }
    await shot(route+'_offer');
    if(route==='a') {
      await tap(btn);
      A.equal(await ev(id=>DS.G.sim.byId[id].order?.tid,start.donor),start.target);
    }
    await ev(()=>{const g=DS.G;g.sim.fin.cnt.end=g.sim.t+3.5;g.pause=false;});
    await until(()=>DS.G.sim.fin.n.ward>0);
    const before=await ev(id=>{
      const v=DS.G.sim.byId[id];return [v.hp,v.buffs.shd.p];
    },start.target);
    console.log('폭발 전 체력과 방패',route,before);
    A.deepEqual(before,[route==='a'?860:360,250]);
    await wait(230);await shot(route+'_shield');
    await until(()=>DS.G.sim.fin.n.blast>0);
    const result=await ev(id=>{
      const g=DS.G,s=g.sim,v=s.byId[id];
      return {hp:v.hp,dead:!!v.dead,herb:s.inv.herb,sel:g.sel,ward:s.fin.n.ward,blast:s.fin.n.blast,count:!!document.querySelector('#fincount.on')};
    },start.target);
    console.log('결과',route,JSON.stringify(result));
    A.equal(result.ward,1);A.equal(result.blast,1);A.equal(result.count,false);
    A.equal(result.hp,route==='a'?450:0);
    A.equal(result.dead,route==='b');A.equal(result.herb,start.herb-(route==='a'?1:0));
    if(route==='a'){
      A.equal(result.sel,start.sel);
      await until(({target,donor})=>{
        const g=DS.G,s=g.sim,line=DS.airThanks(g.save,s.byId[target],s.byId[donor]);
        return g.view.barks?.some(b=>b.id===target&&b.text===line);
      },start);
    }
    await wait(250);await shot(route+'_after');A.equal(await picks(),route.repeat(3));
    if(route==='a'){
      await ev(()=>{const g=DS.G,s=g.sim,k=s.fin.king(s);g.quiet=true;k._invT=0;s.hurt(k,k.hp+10,null,{});});
      await until(()=>DS.G.sim.result==='win' && document.querySelector('#vban')?.textContent.includes('둘이서 불 끄자'));
      await wait(450);await shot('dawn');
      // 전투의 실제 첫 승리 뒤 점호. 다시 보기용 원문에는 이번 부대의 이름이 없어야 한다.
      await until(()=>document.querySelector('.ov.drama:not(.ghost) .line'));
      const reply=await ev(({target,donor})=>{
        const g=DS.G,s=g.sim,o=document.querySelector('.ov.drama:not(.ghost)');o.born=0;
        const fallback=DS.scn(32).outro.find(l=>l.rollCall)?.t;
        for(let i=0;i<11&&o.isConnected;i++){
          const w=o.querySelector('.who').textContent,t=o.querySelector('.line').textContent;
          if(w===s.byId[target].name && t.includes(s.byId[donor].name)) return {w,t,fallback,art:o.querySelector('[data-bakery]')?.dataset.bakery};
          o.click();
        }
        return {fallback,fail:o.querySelector('.line')?.textContent,first:g.save.cleared[32]};
      },start);
      console.log('점호',reply);A.equal(reply.art,'herb');A.ok(reply.w&&reply.t);A.match(reply.fallback,/아이 스물일곱/);
      await wait(530);await shot('reply');
    }
  }
  console.log('PASS 다섯 막 · 약초 한 번과 보류 · 선택 기록 보존');
};
