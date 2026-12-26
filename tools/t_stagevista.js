// W=320 H=640 DSF=2 OUT=/tmp/vista PAGE=../dist/test.html node tools/shot.js tools/t_stagevista.js
// 실제 화면의 훅과 따로 그린 풍경의 화소를 함께 본다. 전투 난수나 지도를 바꾸어서는 안 된다.
'use strict';
module.exports = async function(page,shot,L) {
  const check = (ok,msg) => { if(!ok) throw new Error(msg); console.log('ok   '+msg); };
  await L.newGame(page,{cls:'inf'});
  await L.closeAll(page);
  for(const id of [1,19,29,31,35,2]){
    const result=await page.evaluate(id=>{
      const G=DS.G;
      DS.ui.closeAll(); G.quiet=true; G.pause=true; G.save.seen.autoTip=1;
      DS.startScenario(id===35?DS.pit(35):DS.scn(id));
      const v=G.view, sim=G.sim;
      sim.hunt=false; G.pendBan=null; G.beatArm=false;
      v.frame(0.016,[]);
      if(id===2) return {empty:!v.vista};
      if(!v.vista || v.vista.sc!==G.scn) throw Error('전투 화면에 배경이 없음 '+id);
      const state=()=>JSON.stringify([v.map.rows,sim.t,sim.hz,sim.units.map(u=>[u.id,u.hp,u.x,u.y]),sim.result,G.sel,G.aim]);
      const before=state();
      const c=document.createElement('canvas'); c.width=288; c.height=v.mh*16;
      const g=c.getContext('2d',{willReadFrequently:true}); g.translate(40,0); g.imageSmoothingEnabled=false;
      const probe=Object.create(v); probe.vista=null; probe.cam={x:-40,y:0}; probe.k=1; probe.W=c.width; probe.H=c.height;
      function draw(t,mode) {
        g.clearRect(-40,0,c.width,c.height);
        probe.calmN=mode==='calm'; probe.lite=probe.lowFx=mode==='low';probe.time=t;
        probe.drawStageVista(g,0.016);
        const a=g.getImageData(0,0,c.width,c.height).data;
        let hash=0,count=0;
        for(let i=0;i<a.length;i+=4) if(a[i+3]){
          count++; hash=(Math.imul(hash,31)+a[i]*7+a[i+1]*3+a[i+2]+a[i+3])|0;
        }
        if(g.globalAlpha!==1 || g.getTransform().e!==40 || g.imageSmoothingEnabled) throw Error('그림 상태가 남음');
        return {count,hash};
      }
      const a=draw(0), b=draw(1.9);
      return {count:a.count,moves:a.hash!==b.hash,unchanged:before===state(),
        calm:draw(2,'calm').hash===draw(4,'calm').hash,
        low:draw(3,'low').hash===draw(5,'low').hash,
        width:document.documentElement.scrollWidth<=window.innerWidth,
        boss:id!==29 || !!probe.vista.boss};
    },id);
    if(id===2){check(result.empty,'다른 전투로 넘어가면 배경을 비운다');continue;}
    check(result.count>800 && result.moves && result.unchanged && result.calm && result.low && result.width && result.boss,id+' 전장 '+JSON.stringify(result));
    await L.sleep(460); await shot('vista-'+id);
  }
  check(await page.evaluate(()=>{
    const c=document.createElement('canvas'); c.width=208; c.height=90;
    const g=c.getContext('2d'); g.translate(0,90);DS.paintVistaSky(g,'A');
    if(!g.getImageData(0,0,208,90).data.some(n=>n))return false;
    g.clearRect(0,-90,208,90);DS.paintVistaSky(g,'Z');
    return !g.getImageData(0,0,208,90).data.some(n=>n);
  }),'32화 마지막 빛이 들어오면 도시의 어두운 실루엣이 걷힌다');
};
