// 실제 시전과 같은 사건을 받아 열 병과의 기본·각성 동작과 가호의 수명을 확인한다.
'use strict';
module.exports=async function(page,shot,L){
  await L.newGame(page,{cls:'inf',hero:'jeanne'});await L.closeAll(page);
  const out=await page.evaluate(inherited=>{
    const D=DS,A=D.direction,sk2=D.sk2?D.sk2.HERO:{},all=Object.values(D.WI).filter(w=>!sk2[w.id]),save=JSON.stringify(D.G.save),errors=D.skfx.stat.err;
    const cv=document.createElement('canvas'),v=new D.View(cv),g=cv.getContext('2d');
    cv.width=192;cv.height=160;
    v.onScreen=()=>true;v.sfx=()=>{};
    const modes=new Set(),kinds=new Set(),counts={},bad=[];
    let n=0,paint=0,buffs=0,beats=0,follow=0;
    const custom=new Set();
    // 일부 동작은 한쪽 기술에서 손짓을 따로 겹치지 않고 시전에 묶인 소품이 손의 움직임까지 그린다.
    // 전장 전체나 공통 섬광 대신 해당 시전의 전용 그림만 따로 검사한다.
    const props=new Set(['w_hannibal','w_donquixote','w_earhart_x','w_sindbad',
      'w_tsunade','w_light','w_unohana','w_frodo','w_brienne']);
    // 첫 타격과 함께 손짓이 끝나는 기본기도 같은 시전의 지정된 그림이 여러 프레임 보여야 한다.
    const early={w_frieren:'prismrack',w_zenitsu:'foldSpark',w_aki:'brassHour',
      w_quicksilver:'skaterun',w_hansolo:'quickdraw'};
    const art=document.createElement('canvas'),ink=art.getContext('2d',{willReadFrequently:true});
    art.width=cv.width;art.height=cv.height;
    const painted=c=>c.getImageData(0,0,192,160).data.some((x,i)=>i%4===3&&x);
    function cast(w,aw,mode){
      const base=D.wiUlt(w.id,aw),key=inherited?D.ascUltSk(base):base,sample=D.skillSample(w.cls,w,key,true),sim=sample.sim;
      if(!v.map)v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=sim;v.skReset();v.vu={};v.time=0;v.spd=1;v.lite=mode==='lite';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));
      sim.drain();v.skClock();if(!sample.cast())throw Error(key+' cast');
      const events=sim.drain();v.handle(events);
      if(v.lite||v.calmN){if(v.scenes.length||v.blessings.length)bad.push(key+' calm');return;}
      const p=v.scenes[0],dir=A.book[w.id];
      if(inherited){
        const S=D.SKILLS[key],ev=events.find(e=>e.t==='skill'&&e.sk===key),c=ev&&v.skLast[ev.id];
        if(S.ult || S.mp!==D.ASC_UX.mp || S.cd!==D.ASC_UX.cd || S.tick!==D.ASC_UX.tick || events.some(e=>e.t==='ult') ||
           (D.SKFX[base] && (!c||c.id!==base||c.e.sk!==key)))bad.push(key+' inheritance');
      }
      if(!dir||dir.cls!==w.cls||!p||p.sk!==key||p.aw!==aw||!isFinite(p.dur)){bad.push(key+' data');return;}
      if(mode==='cancel'){
        if(!p.qid)throw Error('cancel test needs a sequence');
        v.handle([{t:'beat',qid:p.qid,id:p.caster,sk:key,i:0,ids:[],tiles:events.find(e=>e.sk===key).tiles}]);
        if(p.targets.length)bad.push(key+' dodged');
        v.handle([{t:'seqEnd',cancel:true,qid:p.qid,id:p.caster,sk:key}]);
        if(v.scenes.length)bad.push(key+' cancel');return;
      }
      if(mode==='max'){
        for(let i=0;i<5;i++) A.read(v,events);
        if(v.scenes.length!==3)bad.push(key+' cap');
        v.skReset();if(v.blessings.length||v.scenes.length)bad.push(key+' reset');return;
      }
      counts[w.cls]=(counts[w.cls]||0)+1;n++;
      modes.add(w.cls+'/'+p.mode);kinds.add(p.kind);
      const time=p.t;v.skFrame(0);if(p.t!==time)bad.push(key+' pause');
      let frames=0;
      const s2=D.sk2&&D.sk2.HERO[w.id],kind=s2?null:early[base],prop=!s2&&(kind||props.has(base)),castState=v.skLast[p.caster]?.motionState;      // sk2 로 새로 지은 필살기는 옛 손짓 소품이 없다
      if(prop){
        if(!castState||p.draw!==D.ultMotion.solo[w.id].scene||!Object.values(p).includes(castState))
          throw Error(key+' missing cast');
        ink.clearRect(0,0,192,160);
      }
      g.clearRect(0,0,192,160);
      for(let i=0;i<Math.ceil(p.dur/.04)+7;i++){
        sim.t+=.04;v.time+=.04;sim.seqTick(.04);const batch=sim.drain();
        v.skClock();v.handle(batch);v.skFrame(.04);
        for(const e of batch)if(e.t==='beat'&&e.sk===key){
          beats++;if(p.beat!==e.i || p.pulse<=0 || p.t+1e-5<p.fall+((D.SKILLS[key].beats||[])[e.i]||0))bad.push(key+' beat '+e.i);
        }
        if(!Number.isFinite(p.x+p.y+p.tx+p.ty+p.len+p.a+p.pulse+p.h+p.tail))throw Error(key+' coordinates');
        if(i===2&&p.follow&&p.targets[0]){
          const unit=v.vu[p.targets[0].id],x=unit.x;unit.x++;A.draw(v,g,0);A.draw(v,g,1);
          if(p.tx!==(x+1)*16+8)bad.push(key+' track');
          unit.x=x;follow++;
        }
        A.draw(v,g,0);A.draw(v,g,1);
        if(!g.getTransform().isIdentity||g.globalAlpha!==1)throw Error(key+' canvas state');
        if(kind)ink.clearRect(0,0,192,160);
        if(prop)for(const fx of v.skfx){
          if(fx.a!==castState||(kind&&fx.k!==kind)||fx.t<0||fx.t>=fx.dur)continue;
          ink.save();
          D.skfx.KINDS[fx.k].draw(ink,fx,fx.t/fx.dur,v.time,v);
          ink.restore();
        }
        if(kind&&painted(ink))frames++;
        if(v.blessings.length){
          const b=v.blessings[0],u=v.vu[b.id].u;
          if(u.buffs[b.k]!==b.b||b.b.p<=0)bad.push(key+' stale');
          buffs++;
          if(['leejema','wanggeon','aladdin'].includes(w.id))custom.add(w.id);
          if(w.id==='jeanne'&&b.k==='shd'){
            b.b.p=0;A.tick(v,0);if(v.blessings.includes(b))bad.push(key+' broken');
          }
        }
      }
      if(v.scenes.length)bad.push(key+' expiry');
      if(kind?frames>=2:painted(prop?ink:g))paint++;else bad.push(key+' invisible');
      A.tick(v,3);if(v.blessings.length)bad.push(key+' marks');
    }
    for(const w of all)for(const aw of [false,true])cast(w,aw);
    for(const mode of ['lite','calm','cancel','max'])cast(D.WI.junghyuk,true,mode);
    return {bad:bad.slice(0,18),n,paint,beats,buffs,follow,counts,modes:modes.size,kinds:[...kinds],heroes:all.length,sk2:Object.keys(sk2).length,leejema:!sk2.leejema,wanggeon:!sk2.wanggeon,
      custom:[...custom],registered:Object.keys(A.book).length,errors:D.skfx.stat.err-errors,stable:save===JSON.stringify(D.G.save)};
  },process.env.INHERITED==='1');
  console.log(JSON.stringify(out));
  L.assert(!out.bad.length&&out.registered===out.heroes&&out.heroes+out.sk2>=390&&out.heroes>0&&out.n===out.heroes*2&&out.paint===out.n,'모든 위인의 기본기와 각성기');
  L.assert(Object.keys(out.counts).length===10&&out.modes>=Math.min(70,out.heroes/2)&&out.kinds.length>=8&&out.beats&&out.buffs&&out.follow,'열 병과의 동작과 타격, 가호, 이동');
  L.assert((!out.leejema||out.custom.includes('leejema'))&&(!out.wanggeon||out.custom.includes('wanggeon')),'체질 처방과 함께 뛰어든 아군의 가호');
  L.assert(!out.errors&&out.stable,'저장·전투와 분리');
};
