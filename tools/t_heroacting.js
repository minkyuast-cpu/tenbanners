// 출전 그림의 손, 얼굴, 천과 무기 빛. 320/390 세로 화면과 가로 화면에서 같은 검사.
'use strict';
module.exports = async (page, shot, L) => {
  await L.newGame(page,{cls:'pike',hero:'guanyu'}); await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const heroes=Object.values(DS.WI), fail=[], names=new Set(), held=new Set(), book=JSON.stringify(DS.WI);
    const nm=(w,wa)=>DS.wiDressAdd(DS.lookName(w.cls,6),w.id,wa);
    const paint=(name,pose,mask)=>DS.spriteCanvas(name,null,{hd:1,pose:pose||'',mask:!!mask});
    function pixels(c){
      if (!c || !c.art || !c.width) return '';
      const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
      let h=0,n=0;
      for(let i=0;i<d.length;i+=16) if(d[i+3]>80) {h=Math.imul(h^d[i]^d[i+1]<<8^d[i+2]<<16,16777619);n++;}
      return n>8 ? h+'_'+n : '';
    }
    const before=pixels(DS.heroPlate(nm(DS.WI.guanyu),96));
    let first;
    for(const [i,w] of heroes.entries()){
      const base=nm(w,i%2), v={u:{}};
      const actor=DS.heroActName(base,v,3.2,'',0,{});
      const a=DS.heroActSpec({wi:w.id,wa:1},'hold');
      held.add([a.hand,a.lean,a.turn,a.nod,a.eye].join('/'));
      const c=paint(actor);
      if (!i) first={actor,c};
      if (!actor.includes(',act=') || !pixels(c) || c!==paint(actor)) fail.push(w.id);
    }
    const again=paint(first.actor);
    if (again===first.c || pixels(again)!==pixels(first.c)) fail.push('오래된 동작을 비우고 다시 그림');
    if (held.size!==heroes.length) fail.push('위인별 손과 표정');
    const row=['guanyu','jumong','jeanne','gwanggaeto','davinci','sejong'];
    const actions=['rest','hold','draw','strike','trail','block','break','crit'];
    const canvas=document.createElement('canvas');
    canvas.width=4*160;canvas.height=row.length*2*160;
    const g=canvas.getContext('2d');
    row.forEach((id,r)=>{
      const w=DS.WI[id], hashes=new Set();
      actions.forEach((a,i)=>{
        const pose=i===2||i===3?'atk':i>4?'hit':'',name=nm(w,i>=4)+',act='+a;
        const c=paint(name,pose), hash=pixels(c);
        if (!hash || hashes.has(hash)) fail.push(id+'/'+a);
        hashes.add(hash);
        if(r<2 && !pixels(paint(name,pose,true))) fail.push(id+'/mask/'+a);
        const x=i%4*160,y=(r*2+Math.floor(i/4))*160;
        g.fillStyle=r%2?'#31344a':'#45495a';g.fillRect(x,y,160,160);g.drawImage(c,x+5,y+5,150,150);
      });
    });
    const n=nm(DS.WI.jumong), v={u:{rng:[1,4],side:'ally',gauge:39,x:1,y:1}};
    for(let i=0;i<3600;i++) names.add(DS.heroActName(n,v,i/60,'',0,{}));
    const near={sim:{units:[{x:4,y:1,side:'enemy'}]}};
    if (!DS.heroActName(n,v,61,'',0,near).endsWith('=aim')) fail.push('aim');
    for (const flag of ['calmN','lowFx','lite']) {
      if (DS.heroActName(n,v,1,'',0,{[flag]:true})!==n ||
        DS.heroActName(n+',wa=1',v,1,'',0,{[flag]:true})!==n+',wa=1,act=still') fail.push(flag);
    }
    if (before!==pixels(DS.heroPlate(nm(DS.WI.guanyu),96)) || book!==JSON.stringify(DS.WI)) fail.push('원화 변경');
    if (DS.heroActName('inf_1',v,0,'',0,{})!=='inf_1') fail.push('일반 병사');
    canvas.style.cssText='position:fixed;inset:0;margin:auto;width:min(100vw,33.33vh);height:auto;z-index:2147483647;pointer-events:none';
    canvas.id='actorFrames';document.body.appendChild(canvas);
    return {n:heroes.length,fail,k:names.size};
  });
  L.assert(result.n>=390 && !result.fail.length && result.k===6,'영웅 그림과 대기 여섯 장 '+JSON.stringify(result));
  await shot('actorFrames');
  const seen=await page.evaluate(()=>{
    document.getElementById('actorFrames').remove();
    const G=DS.G,s=G.save;
    s.opt.cine='off';s.opt.hunt=false;s.cleared[1]=1;DS.startScenario(DS.scn(1));G.pause=true;
    const V=G.view,u=G.sim.byId['c'+s.hero],v=V.mkVu(u,true), tags=[], old=DS.spriteCanvas;
    const scene=Object.create(V);
    scene.calmN=scene.lowFx=scene.lite=false;
    scene.cam={x:v.x*16-30,y:v.y*16-30};
    const cv=document.createElement('canvas'); cv.width=cv.height=192;
    const g=cv.getContext('2d');
    DS.spriteCanvas=function(n,p,o){ if(o && !o.mask && !o.tint && typeof n==='string' && n.includes('wi=guanyu'))tags.push(n.split('act=').pop());return old.apply(this,arguments);};
    try {
      for(const t of [.1,.45,.85]) {
        v.lunge={t,dx:1,dy:0};scene.drawUnit(g,v);
      }
    } finally { DS.spriteCanvas=old; }
    return tags;
  });
  L.assert(['draw','strike','trail'].every(a=>seen.includes(a)),'실제 전투의 준비, 타격, 마무리 '+seen.join(','));
};
