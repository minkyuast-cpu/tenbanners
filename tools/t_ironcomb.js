// 한 프레임 안의 여러 타격도 따로 센다. 준 피해, 실제로 회복한 양, 적에게 남은 표식은 서로 구별한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await page.evaluate(()=>{DS.G.save=DS.newSave('한울','inf');});
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','low','calm','arena','batch','boss','shield','immune','strong','same','early','late','lost','move','follow','healthy','partial','empty','reset','over','dead','replace','expire','veil']){
        const id=D.wiUlt('wolvie',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('inf',D.WI.wolvie,key,true);
        let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
        if(mode==='arena'){
          const duel=D.arenaDuel(u,u,{seed:15,hall:1,hpk:6});
          m=duel.sim;u=right?duel.B:duel.A;foes=[right?duel.A:duel.B];
          m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
        }else if(right){
          m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
          m.moveTo(foes[0],4,4);
        }
        const foe=foes[0];
        if(mode==='boss')foe.role='boss';
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
        if(mode==='immune')foe.fx={immune:{mark:true}};
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='strong'){
          foe.st.mark={p:70,t:40,by:'other'};u.buffs.atk={p:95,t:40};
        }
        u.face=right?-1:1;u.busy=0;u.uc=u.gauge=100;
        u.hp=mode==='healthy'?u.mhp:mode==='partial'?u.mhp-1:Math.round(u.mhp*.35);
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:17,pois:[],decor:[]});
        v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(m.cast(u,key,null,true),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],a=c.comb,w=v.vu[u.id],h=v.vu[foe.id],fx=v.skfx.filter(p=>p.a===a);
        const rig=()=>M.worn(v,w),seam=o=>M.worn(v,v.vu[o.id],'seam');
        check(a.big===big&&a.s===(right?-1:1)&&!rig()&&!seam(foe)&&fx.length===2,'장갑 펴기');
        check(a.times.length===(big?35:8)&&Math.abs(a.times.at(-1)-(big?.85:.664))<1e-6&&D.SKFX[id].motion,'타수와 길이');
        function pixels(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pix=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let i=3;i<pix.length;i+=4)sum+=pix[i]*(i%2431+1);
          return sum;
        }
        const render=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
        const first=render(),taps=[],marks=[];
        check(first,'장갑 그림');u.veil=true;check(!render(),'시전자 숨기기');u.veil=false;
        for(let i=1;i<=64;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===9)u.dead=true;
          if(mode==='lost'&&i===9)foe.dead=true;
          if(mode==='move'&&i===8){m.moveTo(u,5,6);w.y=u.y;}
          if(mode==='follow'&&i===8){m.moveTo(foe,8,5);h.x=foe.x;h.y=foe.y;}
          const dt=i===1&&mode==='batch'?1.1:.05;
          m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
          const ev=m.drain();
          for(const e of ev){
            if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))taps.push({hits:[],gain:0});
            if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type==='phys')taps.at(-1).hits.push(e.id);
            if(e.t==='heal'&&e.id===u.id)taps.at(-1).gain+=e.v;
            if(e.t==='status'&&e.s==='mark')marks.push(e.id);
          }
          if(mode==='same'&&big&&ev.some(e=>e.last))ev.push({t:'buff',id:u.id,s:'atk',p:20});
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(v.calmN&&!a.end)check(render()===first,'움직임 줄이기');
          if(a.cut&&ev.length)check(!a.end&&!rig()&&!seam(foe)&&!v.ultDim&&!w.cast&&!w.skp&&!w.lunge&&!v.scenes.length&&!render(),'중단');
          check(a.taps.length===taps.length,'연타 '+i);
          if(!ev.length||a.cut)continue;
          const got=a.taps.at(-1);
          if(got)check(got.at===v.gclk&&m.t>=a.times[taps.length-1]-1e-6,'판정 시각');
          if(!a.end){check(!rig()&&!seam(foe)&&render(),'마지막 타격 전');continue;}
          check(a.end===got,'마지막 타격');
          if(mode==='full'||mode==='arena'){
            check(!!seam(foe)&&seam(foe).a===a&&pixels(()=>M.drawTraces(g,h,v,88,72,'','',0,1)),'표식 그리기');
            if(big){
              const p=v.scenes[0];
              check(pixels(()=>p.motion(g,p,.35,v)),'장갑 회수');
              u.veil=true;check(!pixels(()=>p.motion(g,p,.35,v)),'숨은 시전자');u.veil=false;
            }
          }
          check(!!rig()===(big&&mode!=='strong'&&mode!=='same'),'공격 강화');
          if(rig())check(rig().buff===u.buffs.atk&&rig().buff.t===10&&rig().buff.p===20,'강화 시간');
        }
        const cut=['early','late'].includes(mode);
        check(cut===a.cut&&taps.length===(cut?mode==='early'?0:big?16:3:big?35:8),'중단과 타수');
        check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skq.length&&!v.skfx.some(p=>p.a===a),'마무리');
        check(a.taps.every((b,j)=>b.hits.join()===taps[j].hits.join()&&b.gain===taps[j].gain),'타격과 흡혈');
        const gain=a.taps.reduce((n,t)=>n+t.gain,0);
        if(['healthy','empty'].includes(mode))check(!gain&&!Object.keys(a.sips).length,'회복 없음');
        if(mode==='shield')check(gain>0&&a.taps.every(b=>!b.hits.length)&&Object.keys(a.sips).length===3,'보호막에 막힌 뒤 회복');
        if(mode==='partial')check(gain===1,'부족한 만큼 회복');
        if(mode==='full')check(gain>0&&a.taps.every(b=>b.hits.length===3),'세 명과 흡혈');
        for(const o of foes){
          check(!!seam(o)===(marks.includes(o.id)&&!(o===foe&&mode==='strong')),'표식 대상 '+o.id);
          if(seam(o))check(o.st.mark.p===(big?25:20)&&o.st.mark.t===(big?10:8)*(o.role==='boss'?.5:1),'표식 시간');
        }
        if(rig()){
          const paint=(step=0,pose='')=>pixels(()=>M.dress(g,rig(),w,v,88,72,true,'inf_6',pose,step,2));
          w.t=1;w.lunge=w.hit=null;const idle=paint();check(idle,'손목 장비');
          w.t=.5;check((paint(1)===paint(2))===v.calmN,'두 발');w.t=1;
          w.hit={t:.5};check((paint()===idle)===v.calmN,'피격');w.hit=null;
          if(['full','arena','calm'].includes(mode)){
            u.gauge=100;u.busy=0;m.attack(u,foe);v.handle(m.drain());
            check(w.lunge,'평타');w.lunge.t=.5;
            check((paint()===idle)===v.calmN&&paint(0,'atk'),'평타에 맞춘 장갑');w.lunge=null;
          }
          u.veil=true;check(!rig(),'숨기');u.veil=false;check(rig(),'다시 보이기');
        }
        if(mode==='over')m.result='win';
        else if(mode==='reset')v.skReset();
        else if(mode==='dead')u.dead=foe.dead=true;
        else if(mode==='replace'){u.buffs.atk={...u.buffs.atk};foe.st.mark={...foe.st.mark};}
        else if(mode==='veil')u.veil=foe.veil=true;
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=1;j<=203;j++){
            m.tick(.05);m.drain();
            check(!!rig()===!!u.buffs.atk&&!!seam(foe)===!!foe.st.mark,'각각 만료 '+j);
          }
        }else{delete u.buffs.atk;delete foe.st.mark;}
        check(!rig()&&!seam(foe),'표식과 장갑 걷기');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='104,0,true','양쪽과 표식, 장갑, 회복, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'wolvie',[5,6,7,9,11,12,14,16,18,20,23,26,32],(mark,labels)=>{
    if(mark===32)L.assert(labels[0].includes('3명 · 8타씩 · 3명 표식')&&labels[1].includes('3명 · 35타씩 · 1명 공격 강화'),'세 명에게 여덟 타와 서른다섯 타');
  });
};
