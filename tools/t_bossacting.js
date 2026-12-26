// 보스의 예고 중 자세와 그림. 예고 칸, 게이지와 전투 난수는 그대로 남아야 한다.
// W=390 H=844 DSF=2 PAGE=../dist/test.html node tools/shot.js tools/t_bossacting.js
'use strict';
module.exports = async function (page, shot, L) {
  await L.newGame(page, { cls:'inf', plain:true });
  await L.closeAll(page);
  for (const width of [390, 320]) {
    await page.setViewportSize({width, height:844});
    const r = await page.evaluate(() => {
      const D = DS, checks = [];
      function test(ok, why) { if (!ok) throw new Error(why); checks.push(why); }
      const rows = Array(16).fill('.'.repeat(16));
      const sim = new D.Sim({map:rows, seed:29, mode:'scn', inv:{}});
      const b = sim.add(D.enemySpec(null, 94, {boss:'ignar',x:5,y:6,grp:'b'}));
      const a = sim.add(Object.assign({},D.partySpecs(D.G.save)[0],{x:10,y:6}));
      b.gauge=100; b.aggro=true;
      test(sim.cast(b, 'bb_firebreath', a, true) && b.casting.tiles.length, '불숨 예고');
      const cv = document.createElement('canvas');
      const V = new D.View(cv);
      V.setScene(sim,{rows, theme:'grass', seed:1, pois:[], decor:[]});
      Object.assign(V,{k:3,dpr:1,W:768,H:768,time:3,cam:{x:0,y:0},calmN:false,lowFx:false,lite:false});
      const v=V.vu[b.id]=V.mkVu(b,true), c=b.casting;
      const panel = document.createElement('canvas');
      panel.width=720; panel.height=Math.ceil(720*innerHeight/innerWidth);
      panel.style.cssText='position:fixed;inset:0;width:100vw;height:auto;z-index:2147483647';
      document.getElementById('boss-poses')?.remove(); panel.id='boss-poses'; document.body.appendChild(panel);
      const gc = panel.getContext('2d');
      gc.fillStyle='#192034'; gc.fillRect(0,0,720,panel.height); gc.translate(0,Math.max(0,Math.floor((panel.height-1558)/2))); gc.textAlign='center'; gc.font='bold 28px sans-serif';
      const pic = document.createElement('canvas'); pic.width=336; pic.height=312;
      const g = pic.getContext('2d',{willReadFrequently:true});
      const state = () => JSON.stringify([sim.t,b.x,b.y,b.hp,b.gauge,a.hp,c.t,c.dur,c.tiles,sim.dz.ally,sim.ev.length]);
      const rand=sim.rand;
      sim.rand=()=>{ throw Error('그림에서 전투 난수 사용'); };
      function render() {
        const old=state();
        g.clearRect(0,0,336,312); g.save(); g.translate(168,266); g.scale(3,3);
        g.translate(-112,-126);
        const m=g.getTransform().toString();
        V.drawUnit(g,v);
        if (m!==g.getTransform().toString() || state()!==old) throw Error('그림이 좌표나 전투를 바꿈');
        g.restore();
        // 체력 막대의 길이가 달라져서 비늘 빛 검사가 통과하지 않도록 몸만 비교한다.
        const data=g.getImageData(0,88,336,224).data;
        let hash=0;
        for (let i=0;i<data.length;i+=7) hash=(hash*31+data[i])|0;
        return hash;
      }
      const poses=[], hashes=[];
      const list=[
        ['bb_firebreath',0.22,'불숨 · 들이쉬기'], ['bb_firebreath',0.70,'불숨 · 양 볼'],
        ['bb_firebreath',0.91,'불숨 · 턱'], ['bb_meteor',0.24,'불비 · 날개'],
        ['bb_meteor',0.73,'불비 · 굴뚝뿔'], ['b_erupt',0.76,'용암 분출'],
        [null,0,'평소'], [null,0,'체력 35%']
      ];
      function sample(i) {
        const [sk,t,label]=list[i];
        b.hp=i===7 ? b.mhp*0.35 : b.mhp;
        b.casting=sk ? Object.assign({},c,{sk,dur:D.SKILLS[sk].cast,t:(1-t)*D.SKILLS[sk].cast}) : null;
        const hash=render(), x=i%2*360+12, y=Math.floor(i/2)*384+16;
        gc.drawImage(pic,x,y); gc.fillStyle='#ffe9bb'; gc.fillText(label,x+168,y+344);
        return hash;
      }
      list.forEach((q,i)=>{ hashes.push(sample(i)); if (i<5) poses.push(v.bossPose.pose); });
      test(new Set(poses).size===5 && new Set(hashes.slice(0,5)).size===5,'불숨 세 장과 불비 두 장');
      test(hashes[6]!==hashes[7],'낮은 체력에서 비늘 틈이 밝아짐');
      b.face=-1; const dark=render(); b.hp=b.mhp;
      test(dark!==render(),'반대쪽을 볼 때도 햇빛이 보임');
      b.face=1;
      const n = D.mon6.stat().canvases;
      list.forEach((q,i)=>test(hashes[i]===sample(i),'멈춰 있는 그림 '+i));
      test(D.mon6.stat().canvases===n,'같은 동작은 다시 굽지 않음');
      b.casting=c; c.t=c.dur*0.3; const full=render();
      for (const opt of ['lite','calmN','lowFx']) {
        V[opt]=true;
        test(!D.bossAction(V,v,'') && render()!==full,'기존 그림 '+opt);
        V[opt]=false;
      }
      b.casting=null; b.hp=b.mhp;
      test(!D.bossAction(V,v,''),'취소 시 바로 멈춤');
      V.lastSk[b.id]={t:V.time,sk:'bb_tail'};
      test(D.bossAction(V,v,'').pose==='atk','예고 없는 꼬리치기');
      V.time+=0.31;
      test(!D.bossAction(V,v,''),'마무리 종료');
      sim.rand=rand;
      let count=0;
      for (const id of Object.keys(D.BOSSES)) {
        const boss=D.BOSSES[id], u={type:id,role:'boss',side:'enemy',x:6,y:6,hp:80,mhp:100};
        const probe={u,dying:-1}, sks=(boss.skills||[]).concat(boss.enr?.add||[]);
        for (const sk of sks) {
          const dur=D.SKILLS[sk]?.cast;
          if (!dur) continue;
          u.casting={sk,t:dur*0.36,dur,c:[7,6]};
          const act=D.bossAction(V,probe,'');
          if (!act || !Number.isFinite(act.lean+act.sx+act.sy+act.roll+act.dy)) throw Error(id+' '+sk);
          count++;
        }
      }
      test(count>40,'일반·격노 시전');
      return {count,poses,checks:checks.length};
    });
    await shot('boss-'+width);
    console.log(width,r);
  }
};
