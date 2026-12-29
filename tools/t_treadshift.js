// 기본은 속공 한 발, 각성은 땅을 구른 뒤 한 발 더. 맞은 칸과 밀린 실제 거리, 발목에 남는 돌을 검사한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,save=D.G.save=D.newSave('가을','cav'),before=JSON.stringify(save);
    const cv=document.createElement('canvas'),v=new D.View(cv),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0;
    const modes=['full','inherit','batch','calm','lite','economy','off','early','late','empty','line','vertical',
      'edge','shield','boss','resist','immune','strong','omit','refresh','cleanse','replace','expire','dead','end','reset'];
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('cassie',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([id,side,mode,msg].join(' '));};
      const s=D.skillSample('cav',D.WI.cassie,key,mode!=='line'),m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy'),f=foes[0];
      if(side<0){
        for(const o of m.units)m.unplace(o);
        for(const o of m.units){o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);}
      }
      const dy=mode==='vertical'?side:0,dx=dy?0:side;
      if(['edge','vertical','empty'].includes(mode)){
        foes.forEach((o,j)=>m.moveTo(o,j+1,1));
        if(mode==='edge')m.moveTo(u,side===1?m.w-2:1,4);
        if(mode!=='empty')m.moveTo(f,u.x+dx,u.y+dy);
      }
      for(const o of foes){
        if(mode==='shield')o.buffs.shd={t:9,p:1e6};
        if(mode==='boss')o.role='boss';
        if(mode==='resist')o.fx={stRes:.25};
        if(mode==='immune')o.fx={immune:{slow:true}};
        if(mode==='strong')o.st.slow={t:17,p:2,by:'other'};
      }
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:31,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.ultDim=null;v.sfxT={};v.tele={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.lite=mode==='lite'||mode==='economy';v.lowFx=mode==='economy';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=side;
      check(m.cast(u,key,{x:u.x+dx,y:u.y+dy},true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.treadshift,fx=v.skfx.filter(p=>p.a===a);
      check(D.WI_VFX.doom_cassie.cast===D.SKFX[id].cast&&X.KINDS[D.WI_DOOM_FX.kinds.cassie]&&D.SKFX[id].motion,'전용 등록');
      check(a.big===big&&a.times.join()===(big?'0.0404,1.01':'0.15')&&a.dx===dx&&a.dy===dy,'박자와 방향');
      check(c.S.eff[0].m===(big?3.2:2.5)&&c.S.eff[1].n===2,'발차기와 밀기');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 상태 복구');
        const rgba=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<rgba.length;j+=4)sum+=(rgba[j]+rgba[j-1])*(j%701+1);
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const gear=o=>M.worn(v,v.vu[o.id],'snare');
      const first=draw(),hits=[],push=[],slow=[];
      check(!!first===(mode!=='off')&&!foes.some(gear),'첫발');u.veil=true;check(!draw(),'은신');u.veil=false;
      let land;
      for(let j=1;j<=53;j++){
        if(mode==='early'&&j===1||mode==='late'&&j===2)u.dead=true;
        const dt=mode==='batch'&&j===1?1.2:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='omit'||!['knock','status','leap'].includes(e.t));
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(m.t-a.times[hits.length])<.05001,'판정 시각');
            hits.push([]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.at(-1).push(e.id);
          if(e.t==='status'&&e.s==='slow'&&mode!=='strong')slow.push(e.id);
          const w=v.vu[e.id];
          if(e.t==='knock'&&(e.x!==w.tx||e.y!==w.ty))push.push([e.id,(e.x-w.tx)*16,(e.y-w.ty)*16]);
          if(e.t==='leap'&&e.id===u.id&&e.dash)land=[e.x,e.y];
        }
        if(ev.some(e=>e.last)&&['cleanse','refresh'].includes(mode))for(const fid of slow)
          ev.push({t:mode==='cleanse'?'cleanse':'status',id:fid,s:'slow'});
        v.handle(ev);v.skFrame(dt);
        if(a.cut){check(!draw()&&!a.end&&!v.vu[u.id].skp&&!v.vu[u.id].cast&&!v.ultDim,'중단');break;}
        if(j===1&&first&&mode!=='batch')check((first===draw())===v.calmN,'동작 줄이기');
        if(!ev.length)continue;
        check(a.taps.length===hits.length&&a.taps.at(-1).at===v.gclk,'실제 박자');
        check(!!draw()===(mode!=='off'&&!(v.calmN&&a.end)),'밑창');
        if(!a.end)check(!foes.some(gear),'두 번째 발 이전');
        if(a.end&&big&&['full','inherit','boss'].includes(mode)){
          const scene=v.scenes[0];
          const prints=[.24,.48,.81].map(t=>pixels(()=>scene.motion(g,scene,t,v)));
          check(prints.every(Boolean)&&new Set(prints).size===3,'자갈과 갈라진 땅');
        }
      }
      check(a.cut===['early','late'].includes(mode)&&a.taps.length===(a.cut?+(mode==='late'&&big):big?2:1),'발 수');
      check(a.taps.every((b,j)=>b.hits.map(o=>o.id).join()===hits[j].join()),'명중한 적');
      check(a.push.map(o=>[o.id,o.dx,o.dy]).join()===push.join()&&String(land)===String(a.land),'실제 밀기와 착지');
      if(mode==='full'&&side>0)check(push.length===4&&push.every(([id,x,y])=>!x&&Math.abs(y)===32),'전열 쪼개기');
      if(['shield','empty'].includes(mode))check(!hits.flat().length,'빈 땅과 보호막');
      if(mode==='boss')check(!push.length,'보스 저항');
      if(mode==='immune')check(!slow.length,'둔화 면역');
      if(!a.cut)check(!draw()&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'동작 종료');
      if(big&&['end','reset'].includes(mode)){
        check(slow.length&&foes.some(gear),'종료 전 둔화');
        if(mode==='end')m.result='win';else v.skReset();
        check(!foes.some(gear),'전투 종료와 초기화');count++;continue;
      }
      for(const o of foes){
        const r=gear(o),w=v.vu[o.id],trace=(step=0)=>pixels(()=>M.drawTraces(g,w,v,88,72,'inf_6','',step,2));
        check(!!r===(big&&slow.includes(o.id)&&!['cleanse','refresh'].includes(mode)),'자갈 대상');
        if(!r)continue;
        check(r.full===7*(mode==='boss'?.5:mode==='resist'?.75:1),'둔화 시간');
        w.t=.5;w.hit=w.lunge=null;const idle=trace();check(idle&&((trace(1)===trace(2))===v.calmN),'걸음');
        w.hit={t:.5};check((trace()===idle)===v.calmN,'피격');w.hit=null;
        if(mode==='full'||mode==='calm'){
          o.busy=0;o.gauge=100;m.attack(o,u);v.handle(m.drain());check(w.lunge,'평타');
          w.lunge.t=.5;const impact=trace();w.lunge=null;check((impact===trace())===v.calmN,'평타 궤적');
        }
        o.veil=true;check(!trace(),'숨음');o.veil=false;check(trace(),'돌아옴');
        if(mode==='replace')o.st.slow={...o.st.slow};
        else if(mode==='expire')o.st.slow.t=0;
        else if(mode==='dead')o.dead=true;
        else delete o.st.slow;
        check(!trace(),'해제');
      }
      count++;
    }
    return [count,X.stat.err,X.stat.over,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='104,0,0,true','한 발과 두 발, 둔화, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'cassie',[5,6,8,11,14,16,19,23],(n,labels)=>{
    if(n===5)L.assert(labels[1]==='4명 명중'&&!labels[0].includes('명중'),'각성 첫발');
    if(n===6)L.assert(labels[0]==='4명 명중 · 4명 2칸 밀침','속공');
    if(n===14)L.assert(labels[1]==='4명 명중','내려찍기 직전');
    if(n===16)L.assert(labels[1]==='4명 · 2타씩 · 4명 2칸 밀침','여진');
  });
};
