// 카드의 도착, 마지막 공격 약화와 게이지, 연기의 두 끝을 실제 전투와 맞춘다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    D.G.save=D.newSave('한울','fly');
    const before=JSON.stringify(D.G.save),v=new D.View(cv);
    function pixels(fn){
      g.clearRect(0,0,v.W,v.H);fn();
      if(g.globalAlpha!==1||!g.getTransform().isIdentity)throw Error('캔버스 복구');
      const p=g.getImageData(0,0,v.W,v.H).data;
      let sum=0;for(let i=3;i<p.length;i+=4)sum+=p[i]*(1+i%1559);
      return sum;
    }
    let count=0;
    for(const big of [false,true])for(const right of [false,true]){
      for(const mode of ['full','inherit','lite','low','calm','batch','empty','ward','boss','swap','expire','veil','reset','dead','early','late','step','turn','drained','partial','wall','duel','off','clean']){
        const id=D.wiUlt('kaitokid',big),sk=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,what)=>{if(!ok)throw Error([sk,right,mode,what].join(' '));};
        const sample=D.skillSample('fly',D.WI.kaitokid,sk,true);
        let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy');
        if(mode==='duel'){
          const duel=D.arenaDuel(u,u,{seed:27,hall:1,hpk:6});
          m=duel.sim;u=right?duel.B:duel.A;foes=[right?duel.A:duel.B];
          m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
        }else if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
        if(mode==='ward')foes.forEach(o=>o.buffs.shd={p:1e6,mx:1e6,t:30});
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        foes.forEach(o=>o.gauge=mode==='partial'?13:mode==='drained'?0:75);
        if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.sim=m;v.skReset();v.vu={};v.tele={};v.ultDim=null;v.time=0;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.5:1;
        v.onScreen=()=>mode!=='off';v.sfx=()=>{};
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();u.face=right?-1:1;u.busy=0;u.gauge=u.uc=100;
        const x=u.x,y=u.y;
        check(m.cast(u,sk,null,true),'시전');v.handle(m.drain());
        if(mode==='wall')m.pass=()=>false;
        if(mode==='empty')foes.forEach(o=>o.dead=true);
        const c=v.skLast[u.id],a=c.papercut,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
        const cuff=o=>M.worn(v,v.vu[o.id],'smudge');
        const scene=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
        const first=scene(),beats=[],drain=[],caught=[];
        check(a.big===big&&!foes.some(cuff)&&D.SKFX[id].motion,'준비');
        check(mode==='off'?!first&&!fx.length:first&&fx.length===2,'화면');
        let blink,step;
        for(let i=1;i<=78;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===(big?36:7))u.dead=true;
          if(i===2&&mode==='step'){
            step=m.byId[beats[0].ids[0]];m.moveTo(step,2,2);v.vu[step.id].x=2;v.vu[step.id].y=2;
          }
          if(i===2&&mode==='turn'){m.moveTo(u,x,2);w.y=2;}
          const dt=mode==='batch'&&i===1?2.05:.05;
          m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
          const ev=m.drain();
          if(mode==='swap'&&ev.some(e=>e.last))ev.push({...ev.find(e=>e.t==='buff')});
          for(const e of ev){
            if((e.t==='beat'||e.t==='ultPulse')&&e.qid===c.qid)beats.push({at:m.t,ids:e.ids,hits:[],blocks:[]});
            if(e.t==='hit'&&e.by===u.id&&e.v>0)beats.at(-1).hits.push(e.id);
            if(e.t==='shd'&&e.v>0)beats.at(-1).blocks.push(e.id);
            if(e.t==='blink')blink=e;
            if(e.t==='gauge'&&e.v<0)drain.push({id:e.id,n:-e.v});
            if(e.t==='buff'&&e.s==='atk'&&ev.filter(h=>h.t==='buff'&&h.id===e.id).length===1)caught.push(e.id);
          }
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(i===1&&mode==='calm')check(scene()===first,'정지 동작');
          if(!ev.length)continue;
          if(a.cut){
            check(!a.end&&!scene()&&!w.cast&&!w.skp&&!v.ultDim&&!v.scenes.length&&!foes.some(cuff),'중단');
            continue;
          }
          check(a.beats.length===beats.length&&a.beats.at(-1).at===v.gclk,'타격 시간');
          if(mode!=='off')check(scene()&&a.x===x*16+8&&a.y===y*16+8,'처음 겨눈 자리');
          if(!a.end){check(!foes.some(cuff)&&!a.blink&&!a.drain.length,'마지막 박자 전');continue;}
          check(a.end===a.beats.at(-1)&&a.caught.join()===caught.join()&&!!a.blink===!!blink,'손목과 연기');
          if(blink)check(a.blink.x===u.x*16+8&&a.blink.y===u.y*16+8&&a.blink.ox===a.x&&a.blink.oy===(mode==='turn'?40:a.y),'연기 위치');
          if(step)check(a.end.ids.includes(step.id)===big,'이동한 적');
          if(mode==='wall')check(!blink,'빈자리 없음');
          for(const o of foes){
            check(!!cuff(o)===caught.includes(o.id),'손목 대상');
            if(cuff(o)){
              const p=big?-25:-20,b=o.buffs.atk;
              check(b.p===(mode==='boss'?Math.round(p/2):p)&&b.t===(big?10:9),'걸린 약화');
            }
          }
          if(mode==='full'&&big){
            const p=v.scenes[0],tail=()=>pixels(()=>p.motion(g,p,.48,v)),pic=tail();
            check(pic&&p.papercut===a,'금박');
            const f=v.vu[drain[0].id];f.x++;check(pic!==tail(),'이동 중인 적');f.x--;
            u.veil=true;check(!scene()&&!tail(),'시전자 은신');u.veil=false;
          }
        }
        check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skq.length&&!scene()&&!v.skfx.some(p=>p.a===a),'장면 끝');
        check(a.cut===(mode==='early'||mode==='late'),'시전 중단 여부');
        check(JSON.stringify(a.beats)===JSON.stringify(beats),'맞은 적과 막은 적');
        check(JSON.stringify(a.drain)===JSON.stringify(drain),'게이지가 줄어든 만큼');
        if(a.cut){count++;continue;}
        check(a.beats.length===(big?10:8),'타수');
        if(mode==='full'){
          check(a.beats.every(b=>b.hits.length===4)&&caught.length===4&&blink,'네 명을 맞히고 이동');
          check(beats.map(z=>Math.round(z.at*20)).join()===(big?'1,8,9,15,16,23,24,30,31,38':'1,2,3,4,5,6,7,8'),'여덟 타와 열 타');
        }
        if(['partial','boss','full','drained'].includes(mode)){
          const loss=!big||mode==='drained'?0:mode==='partial'?13:mode==='boss'?15:30;
          check(drain.length===(loss?4:0)&&drain.every(z=>z.n===loss),'게이지 감소량');
        }
        if(mode==='empty'||mode==='ward')check(beats.every(b=>!b.hits.length)&&!!caught.length===(mode==='ward'),'빗나감과 방패');
        if(!caught.length){count++;continue;}
        const o=m.byId[caught[0]],r=v.vu[o.id];
        const paint=(step=0)=>pixels(()=>M.drawTraces(g,r,v,88,72,'fly_6','',step,2));
        r.t=1;r.lunge=r.hit=null;
        const idle=paint();check(idle,'접힌 카드');r.t=.5;
        check((paint(1)===paint(2))===v.calmN,'걸음');r.t=1;
        r.hit={t:.48};check((paint()===idle)===v.calmN,'피격');r.hit=null;
        if(mode==='veil'){
          o.veil=true;check(!cuff(o)&&!paint(),'은신');o.veil=false;check(cuff(o)&&paint(),'은신 끝');
        }
        if(['full','calm','duel'].includes(mode)){
          o.busy=0;m.attack(o,u);v.handle(m.drain());check(r.lunge,'공격');
          r.lunge.t=0;const start=paint();r.lunge.t=.5;check((paint()===start)===v.calmN,'손을 따라 움직이는 카드');r.lunge=null;
        }
        if(mode==='dead'){
          u.dead=true;check(cuff(o),'시전자가 없어도 남음');o.dead=true;
        }else if(mode==='reset')v.skReset();
        else if(mode==='clean'){
          delete o.buffs.atk;check(cuff(m.byId[caught[1]]),'한 사람만 풀림');
        }else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e5);
          for(let j=0;j<205;j++){
            m.tick(.05);m.drain();check(!!cuff(o)===!!o.buffs.atk,'자연 만료');
          }
        }else if(mode==='swap')o.buffs.atk={...o.buffs.atk};
        else m.result='win';
        check(!cuff(o)&&!paint(),'카드 해제');
        count++;
      }
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='96,0,0,true','카드와 비둘기, 약화와 이동, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'kaitokid',[5,7,9,11,14,17,21,23,25,27,30,33],(mark,labels)=>{
    if(mark===33)L.assert(labels[0].includes('4명 · 8타씩 · 4명 공격 약화')&&labels[1].includes('4명 · 10타씩 · 4명 공격 약화'),'타격과 공격 약화');
  });
};
