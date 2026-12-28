// 얼린 바닥과 맞은 적을 따로 확인한다. 여진을 피해 나간 적, 버틴 적, 실제로 밀린 적을 구별한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await page.evaluate(()=>{DS.G.save=DS.newSave('한울','mag');});
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    let count=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','lite','low','calm','arena','batch','boss','shield','immune','strong','resist','early','late','lost','move','follow','up','down','empty','reset','over','dead','replace','expire','veil','edge','spent']){
        const id=D.wiUlt('shoto',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('mag',D.WI.shoto,key,true);
        let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
        if(mode==='arena'){
          const duel=D.arenaDuel(u,u,{seed:15,hall:1,hpk:6});
          m=duel.sim;u=right?duel.B:duel.A;foes=[right?duel.A:duel.B];
          m.moveTo(u,right?9:3,4);m.moveTo(foes[0],6,4);
        }else if(right){
          m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
          m.moveTo(u,9,4);
          foes.forEach(o=>m.moveTo(o,12-o.x,o.y));
        }
        const foe=foes[0],aim=mode==='edge'?{x:right?9:1,y:1}:{x:6,y:4};
        if(mode==='up'||mode==='down')m.moveTo(u,6,mode==='up'?6:2);
        if(mode==='boss')foe.role='boss';
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:10});
        if(mode==='immune')foe.fx={immune:{slow:true}};
        if(mode==='resist')foe.fx={stRes:.35};
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+2,1));
        if(mode==='strong')foe.st.slow={p:70,t:40,by:'other'};
        foes.forEach(o=>o.gauge=mode==='spent'?0:70);
        u.face=right?-1:1;u.busy=0;u.uc=u.gauge=100;
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:17,pois:[],decor:[]});
        v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(m.cast(u,key,aim,true),'시전');const start=m.drain();v.handle(start);
        const c=v.skLast[u.id],a=c.kiln,w=v.vu[u.id],h=v.vu[foe.id],fx=v.skfx.filter(p=>p.a===a);
        const boot=o=>M.worn(v,v.vu[o.id],'snare'),marked=start.find(e=>e.t==='mark'),where=JSON.stringify(marked.tiles);
        check(a.big===big&&a.s===(mode==='edge'||right?-1:1)&&!boot(foe)&&fx.length===2&&D.SKFX[id].motion,'시전과 방향');
        check(Math.abs(a.first-(big?.5977142857:.5404))<1e-6&&Math.abs(a.span-(big?1.184:1.51))<1e-6,'예고와 여진 시각');
        check(a.first===marked.dur&&v.tele['q'+c.qid]&&where===JSON.stringify(a.tiles),'예고한 칸');
        if(mode!=='edge')check(a.x===104&&a.y===74&&a.tiles.length===13&&a.row.length===5,'얼린 바닥');
        function pixels(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pix=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let i=3;i<pix.length;i+=4)sum+=pix[i]*(i%2431+1);
          return sum;
        }
        const render=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
        const first=render(),taps=[],marks=[],push=[],drain={};
        check(first,'처음 갈라진 틈');u.veil=true;check(!render(),'숨은 시전자');u.veil=false;
        for(let i=1;i<=76;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===18)u.dead=true;
          if(mode==='lost'&&i===14)foe.dead=true;
          if(mode==='move'&&i===14){m.moveTo(u,right?9:1,1);w.x=u.x;w.y=u.y;}
          if(mode==='follow'&&i===14){m.moveTo(foe,8,5);h.x=h.tx=foe.x;h.y=h.ty=foe.y;}
          const dt=i===1&&mode==='batch'?1.8:.05;
          m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
          const ev=m.drain();
          for(const e of ev){
            if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))taps.push([]);
            if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type==='magic')taps.at(-1).push(e.id);
            if(e.t==='status'&&e.s==='slow')marks.push(e.id);
            if(e.t==='gauge'&&e.by===u.id&&e.v<0)drain[e.id]=-e.v;
            if(e.t==='knock'){
              const z=v.vu[e.id];
              if(z.tx!==e.x||z.ty!==e.y)push.push([e.id,(e.x-z.tx)*16,(e.y-z.ty)*16]);
            }
          }
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(i===5&&mode!=='batch'&&!a.cut)check((render()===first)===v.calmN,'움직임 줄이기');
          if(a.cut&&ev.length)check(!a.end&&!boot(foe)&&!v.ultDim&&!w.cast&&!w.skp&&!v.scenes.length&&!render(),'중단');
          if(!ev.length||a.cut)continue;
          check(a.taps.length===taps.length&&a.taps.at(-1).at===v.gclk,'연타 '+i);
          check(where===JSON.stringify(a.tiles)&&a.row.every(x=>a.tiles.some(([tx,ty])=>tx*16+8===a.x+x&&ty*16+10===a.y)),'실제 범위');
          check(render(),'타격 그림');
          if(!a.end){check(!a.push.length&&!foes.some(boot),'마지막 타격 전');continue;}
          check(a.end===a.taps.at(-1),'마지막 타격');
          if(mode==='full'||mode==='arena'){
            check(boot(foe)&&boot(foe).a===a,'적에게 걸린 얼음');
            if(big){
              const p=v.scenes[0];
              check(pixels(()=>p.motion(g,p,.35,v)),'수증기');
              u.veil=true;check(!pixels(()=>p.motion(g,p,.35,v)),'시전자 숨기기');u.veil=false;
            }
          }
        }
        const cut=['early','late'].includes(mode);
        check(cut===a.cut&&taps.length===(cut?mode==='early'?0:big?3:1:big?4:2),'중단과 타수');
        check(!v.skSeq[c.qid]&&!v.tele['q'+c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'마무리');
        check(a.taps.every((b,j)=>b.hits.map(h=>h.id).join()===taps[j].join()),'타격 대상');
        check(JSON.stringify(a.drain)===JSON.stringify(drain),'깎인 게이지');
        check(JSON.stringify(a.push.map(b=>[b.id,b.dx,b.dy]))===JSON.stringify(push),'밀린 방향과 거리');
        if(mode==='full'){
          // 칸은 왼쪽부터 처리한다. 왼쪽으로 밀면 앞사람이 먼저 자리를 비워 다섯 명 모두 움직인다.
          check(taps.every(b=>b.length===5)&&drain[foe.id]===(big?40:25)&&push.length===(big?right?5:4:0),'다섯 명과 밀림');
          check(Math.abs(a.taps[0].at-(big?.6:.55))<1e-6&&Math.abs(a.end.at-(big?1.2:1.55))<1e-6,'시각');
        }
        if(mode==='shield'||mode==='empty')check(taps.every(b=>!b.length),'보호막과 빈 땅');
        if(mode==='spent')check(!Object.keys(a.drain).length,'이미 빈 게이지');
        if(mode==='follow')check(taps[0].includes(foe.id)&&!taps.at(-1).includes(foe.id),'여진 피하기');
        for(const o of foes){
          check(!!boot(o)===(marks.includes(o.id)&&!(mode==='strong'&&o===foe)),'둔화 대상 '+o.id);
          if(boot(o))check(Math.abs(o.st.slow.t-(big?12:9)*(o.role==='boss'?.5:1)*(mode==='resist'&&o===foe?.65:1))<1e-5,'둔화 시간');
        }
        if(boot(foe)){
          const feet=()=>pixels(()=>M.drawTraces(g,h,v,88,72,'inf_6','',1,1));
          h.t=1;h.hit=null;const idle=feet();check(idle,'발목');
          h.t=.5;check((feet()===idle)===v.calmN,'걷기');h.t=1;
          h.hit={t:.5};check((feet()===idle)===v.calmN,'피격');h.hit=null;
          foe.veil=true;check(!boot(foe),'숨기');foe.veil=false;check(boot(foe),'다시 보이기');
        }
        if(mode==='over')m.result='win';
        else if(mode==='reset')v.skReset();
        else if(mode==='dead')foe.dead=true;
        else if(mode==='replace')foe.st.slow={...foe.st.slow};
        else if(mode==='veil')foe.veil=true;
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=1;j<=243;j++){
            m.tick(.05);m.drain();check(!!boot(foe)===!!foe.st.slow,'만료 '+j);
          }
        }else delete foe.st.slow;
        check(!boot(foe),'둔화 해제');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='112,0,true','얼음벽과 불길, 여진과 둔화, 밀림, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'shoto',[5,7,9,11,13,15,17,19,21,23,26,29,32],(mark,labels)=>{
    if(mark===32)L.assert(labels[0].includes('5명 · 2타씩 · 5명 둔화')&&labels[1].includes('5명 · 4타씩 · 4명 1칸 밀침'),'두 번과 네 번, 둔화와 밀침');
  });
};
