// 첫 회복은 약장이 열리는 순간, 창대가 꺾일 때는 같은 적이 두 번 맞아도 자국은 하나.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'mon',hero:'leejema'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let n=0,paths=0,peak=0;
    const begin=g.beginPath.bind(g),M=D.ultMotion;
    g.beginPath=function(){paths++;begin();};
    const sl={atk:'rally',def:'plate',quick:'pace'};
    for(const id of ['cheokjungyeong'])for(const big of [false,true])for(const right of [false,true])      // sk2: 이제마는 새 장면(체질 깃발)이라 옛 약장 시험에서 뺐다 (src/sk2_5b.js)
      for(const mode of ['full','inherit','cancel','batch','empty','calm','auto','lite']){
        const w=D.WI[id],herb=id==='leejema',base=D.wiUlt(id,big),key=mode==='inherit'?D.ascUltSk(base):base;
        const s=D.skillSample(w.cls,w,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const friends=m.live('ally'),foes=m.live('enemy'),patient=friends.find(o=>o!==u);
        if(mode==='empty'){
          if(herb)friends.forEach(o=>o.hp=o.mhp);
          else foes.slice(1).forEach((o,i)=>m.moveTo(o,i,0));
        }else if(herb)patient.st.slow={t:5};
        // 체질 셋을 다른 병과로 바꾸어도 그림은 실제 걸린 가호를 따라야 한다.
        if(herb){
          if(mode==='inherit')patient.cls='cle';
          if(mode==='batch')patient.cls='cav';
          if(mode==='lite')patient.buffs.def={p:90,t:10};
        }
        if(!herb&&right)m.moveTo(u,9,4);
        if(!herb&&mode==='lite')u.buffs.def={p:90,t:10};
        if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        v.setScene(m,{rows:s.rows,theme:'grass',seed:82,pois:[],decor:[]});
        v.W=cv.width=192;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const c=v.skSeq[q],a=herb?c.brew:c.breach;
        check(a.big===big&&a.cast&&D.SKFX[base].motion,'첫 동작');
        if(herb){
          check(a.n===1&&a.count===(big?4:2),'첫 처방');
          const stat=mode==='inherit'?'atk':mode==='batch'?'quick':'def';
          const w=v.vu[patient.id],mark=M.worn(v,w,sl[stat]);
          if(mode==='lite')check(!mark&&patient.buffs.def.p===90,'더 센 방어');
          else check(mark&&mark.a===a&&mark.buff===patient.buffs[stat]&&mark.buff.p===(big?30:20),'첫 처방과 강화 '+stat);
          if(mode==='empty')check(!Object.keys(a.gifts).length,'빈 회복');
          else check(!!a.gifts[patient.id]&&!!patient.st.slow===!big,'회복과 해제');
        }else check(a.mark==null&&!a.hits.length&&!M.worn(v,v.vu[u.id])&&a.dir===(right?-1:1),'타격 전 방향');
        const fx=v.skfx.find(p=>p.a===a);check(fx,'그림 등록');
        function paint(show){
          paths=0;
          g.clearRect(0,0,192,144);D.skfx.KINDS[fx.k].draw(g,fx,fx.t/fx.dur,v.time,v);
          for(const s of v.scenes)s.draw(g,s,D.stellar.brush);
          M.draw(v,g,0);
          peak=Math.max(paths,peak);
          check(paths<=40,(herb?'약장과 네 사람':'창대와 칼')+' 경로 수 '+paths);
          // 칼 한 바퀴가 완성된 순간, 표적 둘레 네 방향에 모두 날이 닿는다.
          if(!herb&&!m.result&&mode==='full'&&Math.abs(v.gclk-a.mark-.3)<.01){
            const r=big?53:47;
            for(const [x,y] of [[r,0],[-r,0],[0,r*.64],[0,-r*.64]])
              check(g.getImageData(a.tx+x-1,a.ty-5+y,3,3).data.some(x=>x),'둘레 베기 '+[x,y]);
          }
          check(g.getTransform().isIdentity&&g.globalAlpha===1,'붓 복구');
          if(show!=null)check(show===g.getImageData(0,0,192,144).data.some(v=>v),'동작과 중단 '+m.t);
        }
        paint(true);
        let count=herb?1:0,pending=[],guard;
        for(let j=1;j<=65;j++){
          if(j===1&&mode==='cancel')u.dead=true;
          m.t=j/20;m.seqTick(.05);pending.push(...m.drain());
          if(mode==='batch'&&j%5)continue;
          const events=pending;pending=[];
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(v.gdt);
          const beats=events.filter(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse'));
          count+=beats.length;
          if(herb)check(a.n===count,'약장 박자 '+a.n);
          else if(beats.length){
            const hits=events.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0);
            const ids=[...new Set(hits.map(e=>e.id))];
            check(ids.length===(mode==='empty'?1:2)&&hits.length===ids.length+1,'주 대상과 둘레');
            check(ids.join()===a.hits.map(h=>h.id).join(),'주 대상과 둘레에 한 자국씩');
            const worn=M.worn(v,v.vu[u.id]);guard=worn&&worn.buff;
            if(mode==='lite')check(!worn&&u.buffs.def.p===90,'더 센 방어에 갑옷 없음');
            else check(worn&&worn.a===a&&guard===u.buffs.def&&guard.p===(big?35:25),'칼과 방어');
          }
          if(j===1||beats.length)paint(mode!=='cancel');
          else if(v.skfx.includes(fx))paint();
          if(v.skfx.includes(fx)&&(j===5||beats.length||j===37||(!herb&&(j===1||j===14)))){
            for(const result of ['win','lose']){
              m.result=result;paint(false);
            }
            m.result=null;
          }
        }
        check(count===(mode==='cancel'?+herb:herb?big?4:2:1),'판정 수 '+count);
        check(a.cut===(mode==='cancel')&&!v.skSeq[q]&&!v.scenes.length&&!v.skfx.some(f=>f.a===a),'마무리');
        if(!herb&&guard){
          const w=v.vu[u.id],r=M.worn(v,w);
          check(r&&r.a===a&&r.buff===guard,'돌파 뒤 남은 갑옷');
          function plates(pose){
            g.clearRect(0,0,192,144);M.dress(g,r,w,v,96,72,true,null,pose,0,2);
            return g.getImageData(0,0,192,144).data.filter(x=>x).length;
          }
          const idle=plates(null),hit=plates('hit');
          check(idle>0&&(v.calmN?hit===idle:hit>idle),'피격 때 갑옷 세우기');
          if(mode==='full')m.result=right?'lose':'win';
          else if(right)u.buffs.def={...guard};
          else guard.t=0;
          check(!M.worn(v,w),'승패, 방어 교체, 만료');
        }
        if(herb&&mode!=='lite'){
          const stat=mode==='inherit'?'atk':mode==='batch'?'quick':'def',slot=sl[stat],w=v.vu[patient.id];
          const r=M.worn(v,w,slot);
          check(r&&r.a===a,'먼저 받은 처방 유지');
          function mark(active){
            g.clearRect(0,0,192,144);
            M.dress(g,r,w,v,96,72,true,null,active?(stat==='def'?'hit':'atk'):null,+active,2);
            return g.getImageData(0,0,192,144).data.filter(x=>x).length;
          }
          const rest=mark(false),use=mark(true);
          check(rest>0&&(v.calmN?use===rest:use>rest),'강화 동작 '+stat);
          if(mode==='empty')m.result=right?'win':'lose';
          else if(right)patient.buffs[stat]={...patient.buffs[stat]};
          else patient.buffs[stat].t=0;
          check(!M.worn(v,w,slot),'승패, 교체, 만료');
        }
        n++;
      }
    return [n,D.skfx.stat.err,save===JSON.stringify(D.G.save),peak];
  });
  L.assert(result.slice(0,3).join()==='32,0,true'&&result[3]>0&&result[3]<=40,'약탕기와 약장, 해제, 칼과 갑옷, 중단과 저장 '+result);
  for(const id of ['leejema','cheokjungyeong']){
    await page.evaluate(id=>{DS.skillPair(id);document.querySelector('.sg-pair [data-hold]').click();},id);
    let t=0;
    for(const mark of [6,10,14,18,22]){
      const fit=await page.evaluate(n=>{
        const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
        for(let i=0;i<n;i++)step.click();
        return box.scrollWidth<=box.clientWidth+1;
      },mark-t);
      t=mark;L.assert(fit,id+' 화면 너비 '+t);await shot(id+'-'+t);
    }
    await page.locator('.sg-pair [data-close]').click();
  }
};
