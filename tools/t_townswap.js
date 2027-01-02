// 두 건물의 간판과 본체가 각자 새 문으로 안내하는지 실제 터치로 확인한다.
'use strict';
module.exports=async function(p,shot,L){
  const ev=(f,v)=>p.evaluate(f,v), check=L.assert;
  await L.newGame(p,{cls:'inf',plain:true});
  await L.closeAll(p);
  await ev(()=>{
    DS.G.quiet=true;
    DS.G.save.opt.hunt=false;
    DS.sanctumMock({me:'me',p:[],c:[]});
    return DS.sanctumLoad(true);
  });
  for(const sign of [true,false]){
    const w=sign?320:390;
    await p.setViewportSize({width:w,height:sign?640:844});
    for(const [kind,x,title,selector] of [
      ['shrine',13,'전설의 성소','.ov.sanct'],
      ['item',16,'엑스포코아','.ov[data-street=item]']
    ]){
      await ev(()=>DS.enterZone('haemil',null,{x:14,y:6}));
      await L.sleep(2200);await L.closeAll(p);await L.sleep(550);
      const point=await ev(({kind,sign,x,title})=>{
        const g=DS.G,v=g.view,z=g.zone,r=v.cv.getBoundingClientRect();
        const b=z.pois.find(q=>q.kind===kind && q.t==='shop');
        if(!b || b.x!==x || b.y!==5 || b.bx!==x-1 || b.by!==3 || b.label!==title ||
           z.rows[5][x]!=='r' || z.rows[6][x]!=='r' || z.rows[3].slice(x-1,x+2)!=='HHH')return null;
        const loc=sign?v.shopSigns.find(a=>a.poi===b):v.screenOf(x,b.by+1);
        return loc && [loc.x+r.left,loc.y+r.top];
      },{kind,sign,x,title});
      check(point && point[0]>=0 && point[0]<w,title+' 이름과 출입구 '+x+',5');
      if(kind==='shrine')await shot('town'+w);
      await p.touchscreen.tap(...point);
      await p.locator(selector+':not(.ghost)').waitFor({timeout:22000});
      check(await ev(x=>{const g=DS.G,u=g.sim.byId[g.sel];return u.x===x && u.y===5;},x),
        w+' '+title+(sign?' 간판':' 건물')+'에서 새 문으로 이동');
      await L.closeAll(p);
    }
  }
};
