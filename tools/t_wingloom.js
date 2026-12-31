// 손가락과 창끝이 실제로 닿을 때만 옷이 바뀌고, 마지막 약화가 끝나면 풀린다.
'use strict';
module.exports=async(page,shot,L)=>{
  for(const who of ['orochimaru','ulquiorra','jiraiya','pito']){      // sk2: 메구미(그림자 늑대)와 마히토(꼭두각시)는 새 장면이라 뺐다 (src/sk2_5b.js)
    const result=await page.evaluate(who=>{
      const palm=who==='mahito',wing=who==='ulquiorra',net=who==='pito',pond=who==='jiraiya';
      const venom=who==='orochimaru',shade=who==='megumi';
      // 타수, 끝 박자, 도중에 끊을 틱, 실제 약화 시간. 같은 장면을 쓰는 두 기술도 각각 확인한다.
      const plan={
        mahito:[[1,.12,0,6],[6,1.642,9,8]],
        ulquiorra:[[1,.14,0,0],[1,.66,9,8]],
        jiraiya:[[4,1.012,16,6],[6,1.39,16,8]],
        pito:[[4,.292,4,8],[8,1.816,17,10]],
        megumi:[[1,.57,0,6],[3,1.65,17,8]],
        orochimaru:[[4,.292,4,6],[8,.664,8,8]]
      }[who];
      const state=wing?'burn':'slow',slot=wing?'cinder':'snare';
      const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
      const cls=D.WI[who].cls,save=D.newSave('한울',cls),before=JSON.stringify(save),v=new D.View(cv);
      const modes=['full','inherit','arena','live','calm','lite','low','off','batch','early','late','shield','boss','clear','omit',
        'replace','veil','dead','caster','over','reset','expire','resist','immune','strong'];
      let count=0;
      for(const big of [false,true])for(const side of [-1,1])for(const mode of modes){
        const base=D.wiUlt(who,big),key=mode==='inherit'?D.ascUltSk(base):base;
        const check=(ok,why)=>{if(!ok)throw Error([key,side,mode,why].join(' '));};
        const sample=D.skillSample(cls,D.WI[who],key,false);
        let m=sample.sim,u=m.byId[m.heroId],foes=m.live('enemy');
        if(mode==='arena'||mode==='live'){
          const duel=D.arenaDuel(u,u,{seed:117,hall:true,live:mode==='live'});
          m=duel.sim;u=side<0?duel.B:duel.A;foes=[side<0?duel.A:duel.B];
          m.moveTo(duel.A,4,4);m.moveTo(duel.B,palm?5:6,4);
        }else if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-o.x-1;m.place(o);});
        }
        // 좌우를 바꾼 표본에서도 적으로 바뀐 시전자가 아군을 추격해야 밀린 뒤의 걸음에 비용이 든다.
        if(side<0&&u.side==='enemy')u.aggro=true;
        const f=foes[0];
        foes.forEach(o=>{
          o.hp=o.mhp=1e6;
          if(mode==='immune')o.fx={...o.fx,immune:{[state]:1}};
          if(mode==='resist')o.fx={...o.fx,stRes:.35};
          if(mode==='strong')o.st[state]={t:13,p:4,by:'old'};
          if(mode==='boss')o.role='boss';
          if(mode==='shield')o.buffs.shd={t:10,p:1e6};
        });
        Object.assign(u,{busy:0,uc:100,gauge:100,mmp:999,mp:999,cd:{},face:side});
        if(!v.map)v.setScene(m,{rows:sample.rows,theme:'grass',seed:36,pois:[],decor:[]});
        v.skReset();v.sim=m;v.vu={};v.tele={};v.sfxT={};v.ultDim=null;v.time=v.shake=0;
        for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
        v.W=cv.width=192;v.H=cv.height=160;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
        v.sfx=()=>{};v.calmN=mode==='calm';v.lite=mode==='lite';v.lowFx=mode==='low';v.fxK=v.lite?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        const w=v.vu[u.id],wear=()=>M.worn(v,w),scar=o=>M.worn(v,v.vu[o.id],slot);
        function pixels(fn){
          g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const data=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let i=0;i<data.length;i+=4)sum+=(data[i]+data[i+1]+data[i+3])*(i%4093+1);
          return sum;
        }
        m.drain();v.skClock();check(m.cast(u,key,net?null:pond||shade?{x:f.x,y:f.y}:palm||venom?{x:u.x+side,y:u.y}:f,true),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],a=c.motionState,fx=v.skfx.filter(p=>p.a===a);
        const draw=k=>pixels(()=>fx.forEach(p=>{if(p.L===k)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}));

        const [total,last,interrupt,duration]=plan[+big];
        const cancel=mode==='early'||mode==='late'&&!!interrupt;
        const bound=venom||shade?a===c.ford&&a.venom===venom:pond||net?a===c.pool&&a.net===net:a===c.loom&&a.palm===palm;
        check(bound&&a.big===big&&c.id===base&&D.SKFX[base].motion,'등록');
        check(a.times.length===total&&Math.abs(a.times.at(-1)-last)<1e-6,'박자');
        check(!!draw(1)===(mode!=='off'),'준비');
        u.veil=true;check(!draw(1)&&!draw(0),'은신');u.veil=false;
        const taps=[],linked=[];
        for(let i=1;i<=72;i++){
          if(cancel&&i===(mode==='early'?1:interrupt))u.dead=true;
          const dt=mode==='batch'&&i===1?1.9:.05;
          m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
          const ev=m.drain().filter(e=>mode!=='omit'||e.t!=='status');
          for(const e of ev){
            if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
              const t=a.times[taps.length];check(m.t>=t-1e-6&&m.t<t+dt+.00001,'박자 시각');
              taps.push({hits:[],blocks:[]});
            }
            const b=taps.at(-1);
            if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type===(wing?'phys':'magic'))b.hits.push(e.id);
            // 계승에서 그림자 사냥개가 이어 무는 두 번은 필살기 세 박자와 따로 센다.
            if(shade&&e.t==='second'&&e.id===u.id){
              check(e.wi===who&&e.ids.length===1&&b.hits.slice(-2).join()===Array(2).fill(e.ids[0]).join(),'사냥개 두 번');
              b.hits.splice(-2);
            }
            if(e.t==='shd'&&e.v>0)b.blocks.push(e.id);

            if(e.t==='status'&&e.s===state&&mode!=='strong'){
              if(mode==='clear')delete m.byId[e.id].st[state];
              else linked.push(e.id);
            }
          }
          v.handle(ev);v.skFrame(dt);
          if(!ev.length)continue;
          check(a.taps.length===taps.length&&a.taps.every((b,j)=>['hits','blocks'].every(k=>
            b[k].map(h=>h.id).join()===taps[j][k].join())),'타격과 방패');
          if(!a.end)check(!wear()&&!foes.some(scar),'마지막 박자 전');
          if(a.cut)check(!a.end&&!draw(1)&&!draw(0)&&!w.cast&&!w.skp&&!v.scenes.length&&!v.ultDim,'중단');
          if(!a.end)continue;
          if(mode==='full'){
            check(draw(0)&&draw(1),'두 겹');
            const clock=v.gclk,start=draw(1);v.gclk+=.17;const spread=draw(1);
            check(spread&&start!==spread,'쥐거나 꽂은 뒤');
            v.gclk=clock;
          }
        }
        count++;
        check(a.cut===cancel&&!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'종료');
        if(cancel){
          check(!wear()&&!foes.some(scar)&&taps.length<total,'중단 뒤');
          if(mode==='late'&&!wing)check(taps.length>0,'연타 도중');
          continue;
        }
        check(taps.length===total,'횟수');
        if(mode==='full')check(taps.every(b=>b.hits.length===(wing?1:5))&&linked.length===(wing?big?1:0:5),'적과 판정');
        if(mode==='shield')check(taps.every(b=>!b.hits.length&&b.blocks.length),'방패');
        check(!!wear()===!!linked.length&&foes.every(o=>!!scar(o)===linked.includes(o.id)),'손과 발목');
        if(!wear())continue;
        const first=m.byId[linked[0]],sign=first.st[state],z=v.vu[first.id];
        if(mode==='full')check(sign.t===duration,'지속 시간');
        if(['full','calm','lite','low','inherit','arena','live'].includes(mode))for(const t of [w,z]){
          const art=(pose='',step=0)=>pixels(()=>M.dress(g,t===w?wear():scar(first),t,v,88,72,true,'',pose,step,3));
          t.u.face=(t===w?first.x:u.x)>t.u.x?1:-1;
          t.hit=t.lunge=null;t.t=1;const idle=art();
          if(mode==='full'){
            const o=t.u;o.busy=0;o.gauge=100;
            // 두 칸 밀려난 적이 추격 범위 밖으로 나가지 않게 시전자는 그쪽으로 한 걸음 좁힌다.
            const j=o.y*m.w+o.x,other=t===w?first:u;
            const distance=k=>Math.abs(other.x-k%m.w)+Math.abs(other.y-Math.floor(k/m.w));
            const to=[j+m.w,j-m.w,j-1,j+1].sort((a,b)=>distance(a)-distance(b))
              .find(k=>!m.occ[k]&&m.stepCost(o,k)>0&&m.stepCost(o,k)<=o.gauge);
            check(to!=null&&m.step(o,to),'실제 걸음 '+[o.id,j,to,o.gauge,m.paced(o)]);
            v.handle(m.drain());check(!t.t&&t.ty===o.y&&t.tx===o.x,'걷는 중');
          }
          t.t=.5;const left=art('',1),right=art('',2);
          t.u.busy=0;t.u.gauge=100;m.attack(t.u,t===w?first:u);v.handle(m.drain());check(t.lunge,'평타');
          t.lunge.t=.5;const attack=art('atk');t.lunge=null;
          m.hurt(t.u,3,t===w?first:u,{type:'phys'});v.handle(m.drain());check(t.hit,'피격');
          t.hit.t=.5;const hit=art('hit');t.hit=null;
          check(idle&&new Set([idle,left,right,attack,hit]).size===(v.calmN?1:5),'걸음과 평타, 피격 '+[t.u.id,idle,left,right,attack,hit]);
        }
        if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<220;j++){m.tick(.05);m.drain();check(!!wear()===!!first.st[state]&&!!scar(first)===!!first.st[state],'약화 시간');}
        }else if(mode==='over')m.result='win';
        else if(mode==='reset')v.skReset();
        else{
          if(mode==='caster'){u.dead=true;check(!wear()&&scar(first),'시전자 사망');}
          if(mode==='veil'){first.veil=true;check(!scar(first)&&wear(),'은신 중');first.veil=false;check(scar(first),'재등장');}
          for(const [i,id] of linked.entries()){
            const o=m.byId[id];
            if(mode==='replace')o.st[state]={...o.st[state]};
            else if(mode==='dead')o.dead=true;
            else delete o.st[state];
            check(!scar(o)&&!!wear()===(!u.dead&&i+1<linked.length),'남은 적');
          }
        }
        check(!wear()&&!foes.some(scar),'모두 해제');
      }
      return [count,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(save)];
    },who);
    L.assert(result.join()==='100,0,0,true',who+' 타격과 상태, 저장 '+result);
    await page.evaluate(()=>DS.ui.closeAll());
    await page.waitForSelector('.sg-pair',{state:'detached'});
    await require('./skill-replay')(page,shot,L,who,[5,6,9,12,16,21,25],(n,t)=>{
      if(n!==25)return;
      if(who==='megumi'||who==='orochimaru'){
        L.assert(who==='megumi'?t[0].includes('5명 명중')&&t[1].includes('3타씩'):
          t[0].includes('4타씩')&&t[1].includes('8타씩')&&t.every(z=>z.includes('5명 둔화')),'도감 '+t);
        return;
      }
      if(who==='jiraiya'||who==='pito'){
        L.assert(t[0].includes('4타씩')&&t[1].includes(who==='jiraiya'?'6타씩':'8타씩'),'도감 '+t);
        return;
      }
      L.assert(who==='mahito'?t[0].includes('5명 둔화')&&t[1].includes('6타씩'):t[0]==='1명 명중'&&t[1].includes('1명 화상'),'도감 '+t);
    });
  }
};
