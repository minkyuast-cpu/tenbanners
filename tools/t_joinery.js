// 세 번과 여덟 번의 회복을 실제로 받은 사람과, 강화별로 벗는 수선 장갑과 방패.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mon',hero:'josuke'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    // 다른 시전이 같은 세기로 갈아 끼운 장갑은 남기지 않는다. 방패와 다른 대상은 별개다.
    const c={u:{id:5,buffs:{atk:{t:12,p:50},def:{t:12,p:40}}}};
    const atk={t:'buff',id:5,s:'atk',p:50},guard={t:'buff',id:5,s:'def',p:40};
    const batch=[atk,guard,{t:'skill'},{...atk},{...guard,id:6}];
    if(M.selfBuff(c,batch,0,'atk')||M.selfBuff(c,batch,1,'def')!==c.u.buffs.def||
       M.selfBuff(c,batch,3,'atk')!==c.u.buffs.atk||M.lastBuff([guard,{...guard,t:'buffEnd'}],0))
      throw Error('같은 묶음에서 강화 교체');
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','low','still','early','late','healthy','batch','atk','def','both','cleanse','reset','dead','end']){
        const id=D.wiUlt('josuke',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('mon',D.WI.josuke,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foe=m.live('enemy')[0];
        if(mode==='healthy')m.live('ally').forEach(o=>o.hp=o.mhp);
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
        }
        u.face=right?-1:1;
        for(const k of ['atk','def'])if(mode===k||mode==='both')u.buffs[k]={p:95,t:16};
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='still';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');const first=m.drain();v.handle(first);
        const c=v.skLast[u.id],q=c.qid,a=c.joinery,w=v.vu[u.id],fx=v.skfx.filter(o=>o.a===a);
        const worn=()=>M.worn(v,w);
        check(a.big===big&&a.taps.length===1&&a.taps[0].at===0&&a.plan.length===(big?8:3)&&fx.length===2&&D.SKFX[id].motion,'시전과 함께 회복');
        function pixels(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pix=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%1993+1);
          if(on!=null)check(!!sum===on,'그림 '+m.t);
          return sum;
        }
        function render(on){return pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)),on);}
        const delay=mode==='batch'?2.4:0,taps=[];
        let mend,atk,def,still;
        render(true);
        for(let i=1;i<=82;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===8)u.dead=true;
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);
          const ev=m.drain();v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          for(const e of i===1?first.concat(ev):ev){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse'))taps.push([]);
            if(e.t==='mend'&&e.id===u.id)mend=e.tid;
            if(e.t==='heal'&&e.v>0)taps.at(-1).push(e.id);
            if(e.t==='buff'&&e.id===u.id){
              if(e.s==='atk')atk=u.buffs.atk;
              if(e.s==='def')def=u.buffs.def;
            }
          }
          check(taps.length===a.taps.length&&atk===a.atk&&def===a.def&&mend===a.patient,'회복과 수선 '+i);
          if(i===1&&mode!=='early'){
            check(!!worn()===!!(atk||def),'첫 박자');
            if(mend)check(a.side===u.face,'회복량 옆에서 수선');
            if(mode==='healthy')check(!mend&&!taps[0].length,'회복 없음');
          }
          if(v.calmN&&i===1)still=render(true);
          if(v.calmN&&i===2)check(still===render(true),'움직임 줄이기');
          if(a.cut)check(!a.end&&!v.ultDim&&!w.cast&&!v.scenes.length,'중단');
          if(ev.some(e=>e.qid===q&&e.last)){
            check(a.end===v.gclk&&a.taps.length===a.plan.length,'마지막 박자');
            if(mode==='full'&&big){
              const p=v.scenes[0];pixels(()=>p.motion(g,p,.42,v),true);
            }
          }
          if(ev.length||i%5===0)render(a.cut?false:i<=7?true:null);
        }
        const cut=mode==='early'||mode==='late';
        check(cut===a.cut&&taps.every((arr,i)=>[...new Set(arr)].join()===a.taps[i].ids.join()),'취소와 실제 회복 대상');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');render(false);
        check(!!worn()===(!u.dead&&!!(atk||def)),'살아 있는 강화');
        if(worn()){
          check((!atk||atk.p===(big?50:30))&&(!def||def.p===(big?40:30))&&(atk||def).t===(big?12:10),'공격과 방어');
          const paint=(front,step)=>pixels(()=>M.dress(g,worn(),w,v,88,72,front,'','',step,1),true);
          w.lunge=null;
          const idle=paint(true,0);
          check((paint(false,1)===paint(false,2))===v.calmN,'걸음');
          u.busy=0;u.gauge=100;m.attack(u,foe);v.handle(m.drain());
          check(w.lunge&&w.lunge.dx===u.face,'평타');w.lunge.t=.5;
          if(atk)check((idle===paint(true,0))===v.calmN,'장갑 뻗기');
          u.veil=true;check(!worn(),'숨기');u.veil=false;check(worn(),'다시 보이기');
          if(mode==='cleanse'||mode==='inherit'){
            const lose=mode==='cleanse'?'atk':'def',left=lose==='atk'?'def':'atk';
            w.lunge=null;
            if(lose==='atk')delete u.buffs.atk;
            else u.buffs.def={...def};
            check(worn()&&paint(true,0)!==idle,'하나만 풀림');
            delete u.buffs[left];
          }else if(mode==='reset')v.skReset();
          else if(mode==='dead')u.dead=true;
          else if(mode==='end')m.result='win';
          else if(mode==='full'){
            u.busy=1e6;
            for(let i=0;i<=(big?240:200);i++)m.tick(.05);
            const ev=m.drain();check(['atk','def'].every(k=>ev.some(e=>e.t==='buffEnd'&&e.s===k&&e.id===u.id)),'강화 만료 사건');
          }else (atk||def).t=(def||atk).t=0;
          check(!worn(),'장갑과 방패 벗기');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='64,0,true','수선 장갑과 방패, 회복과 만료, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'josuke',[5,8,11,13,16,22,28,34],(mark,labels)=>{
    if(mark===34)L.assert(labels[0].includes('3회')&&labels[1].includes('8회'),'회복 횟수');
  });
};
