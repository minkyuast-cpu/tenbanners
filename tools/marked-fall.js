'use strict';
module.exports=async(page,shot,L,who,keyName,count,frames)=>{
  const summary=await page.evaluate(({who,keyName,count:beats})=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv),g=cv.getContext('2d',{willReadFrequently:true});
    const law=who==='law',ray=who==='kizaru',cls=ray?'mar':law?'mag':'sha';
    D.G.save=D.newSave('한울',cls);
    const before=JSON.stringify(D.G.save);
    let n=0;
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','calm','lite','auto','batch','early','late','move','immune','strong','boss','clean','away','off','veil','expire','replace','dead','win','reset']){
        const key=D.wiUlt(who,big),id=mode==='inherit'?D.ascUltSk(key):key;
        const s=D.skillSample(cls,D.WI[who],id,true),m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy'),foe=foes[0];
        const check=(ok,msg)=>{if(!ok)throw Error([id,enemy,mode,msg].join(' '));};
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        if(mode==='boss')foe.role='boss';
        if(mode==='immune')foe.fx={immune:{slow:true}};
        if(mode==='strong')foe.st.mark={t:16,p:34,by:'other'};
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',pois:[],decor:[],seed:42});
        v.skReset();v.sim=m;v.time=0;v.vu={};v.tele={};v.ultDim=null;
        for(const k of ['parts','rings','floats','shapes','lights','lines','projs'])v[k]=[];
        v.W=cv.width=192;v.H=cv.height=152;v.k=v.spd=1;v.cam={x:0,y:0};
        v.sfx=()=>{};v.onScreen=()=>mode!=='off';v.lowFx=mode==='auto';v.lite=mode==='lite'||v.lowFx;v.fxK=v.lite?.55:1;v.calmN=mode==='calm';
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
        check(s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],a=c[keyName],w=v.vu[u.id],z=v.vu[foe.id],fx=v.skfx.filter(p=>p.a===a),times=M.beatTimes(c.S).map(t=>t+c.e.fall);
        check(a.big===big&&fx.length===(mode==='off'?0:1)&&D.SKFX[key].motion&&M.solo[who]&&(who==='doom'?X.KINDS[D.WI_DOOM_FX.kinds.doom]&&D.WI_VFX.doom_doom:ray?X.KINDS.splitray:law?X.KINDS.partitionglass&&X.KINDS.wi_opn_law:X.KINDS.starfault),'전용 동작');
        function pixels(fn){
          g.clearRect(0,0,192,152);fn();
          check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
          const rgba=g.getImageData(0,0,192,152).data;
          let sum=0;for(let i=3;i<rgba.length;i+=4)sum+=(rgba[i]+rgba[i-1])*(i%1361+1);
          return sum;
        }
        const draw=()=>pixels(()=>fx.filter(p=>v.skfx.includes(p)).forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
        const first=draw(),hits=[];
        check(!!first===(mode!=='off'),'첫 장면');
        for(let i=1;i<=82;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===(ray?4:20))u.dead=true;
          if(mode==='move'&&i===1)m.moveTo(u,1,1);
          if(mode==='away'&&i===(ray?1:law?4:12))m.moveTo(foe,1,1);
          const dt=mode==='batch'&&i===1?2.4:.05;
          m.t+=dt;m.seqTick(dt);const ev=m.drain();
          if(mode==='clean'&&ev.some(e=>e.last)){foe.st={};ev.push({t:'cleanse',id:foe.id});}
          for(const h of ev){
            if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
              if(mode!=='batch')check(Math.abs(m.t-times[hits.length])<.05001,'판정 시각');
              hits.push([]);
            }
            if(h.t==='hit'&&h.v>0&&h.by===u.id)hits.at(-1).push(h.id);
          }
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(i===1&&first&&!a.cut&&mode!=='batch')check((first===draw())===v.calmN,'동작 줄이기');
          if(!ev.length)continue;
          check(a.taps.length===hits.length&&a.taps.every((b,j)=>b.hits.join()===hits[j].join()),'명중');
          if(a.cut)check(!a.end&&!draw()&&!v.scenes.length&&!v.ultDim&&!w.cast&&!w.skp,'중단');
          if(!a.end)check(!a.slow.length&&!a.mark.length,'마지막 전');
          else if(mode==='full'){
            check(draw()&&a.end.at===v.gclk&&a.end===a.taps.at(-1),'마지막 낙하');
            if(big){
              const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
              check(tail(.21)&&tail(.21)!==tail(.63),'충돌 흔적');
            }
          }
        }
        const cancel=mode==='early'||(ray||big&&!law)&&mode==='late'||big&&who==='doom'&&mode==='move';
        check(a.cut===cancel&&!v.skSeq[c.qid]&&!v.scenes.length&&!draw(),'종료');
        const total=big?beats:ray?9:1;
        const partial=mode==='late'?(ray?times.filter(t=>t<=.15).length:1):0;
        check(hits.length===(cancel?partial:total),'낙하 수 '+hits.length);
        const count=cancel?0:mode==='clean'||mode==='away'?4:5;
        // 아군 계승자는 시전 직후 보조 기술 '두 번째 낙석'으로 한 명의 기운을 7 더 깎는다.
        const drain=ray?0:law?(big?45:30):(big?55:40);
        if(!cancel)check(a.end.drain===(mode==='away'?4:5)*drain-(mode==='boss'?Math.ceil(drain/2):0)+(!enemy&&who==='madara'&&mode==='inherit'?7:0),'행동 게이지 감소 '+a.end.drain);
        check(a.slow.length===(big||law||ray?count-(mode==='immune'?1:0):0)&&a.mark.length===(!big&&(law||ray)?0:count-(mode==='strong'?1:0)),'둔화와 표식 '+[a.slow.length,a.mark.length]);
        for(const o of foes){
          const r=v.vu[o.id],snare=M.worn(v,r,'snare'),seam=M.worn(v,r,'seam');
          check(!!snare===a.slow.includes(o.id)&&!!seam===a.mark.includes(o.id),'대상별 상태');
          if(snare)check(snare.full===(ray&&big?10:law?(big?12:9):8)*(o.role==='boss'?.5:1),'둔화 시간');
          if(seam)check(seam.full===(big&&!law?10:8)*(o.role==='boss'?.5:1),'표식 시간');
        }
        if(ray){
          check(!!M.worn(v,w)===!!a.mark.length,'검의 반사광');
          if(big&&mode==='batch'){
            const blade=(pose='',step=0)=>pixels(()=>{
              const r=M.worn(v,w);if(r)M.dress(g,r,w,v,96,76,true,'',pose,step,3);
            });
            w.lunge=w.hit=null;
            const idle=blade(),left=blade('',1),right=blade('',2);u.busy=0;u.gauge=100;m.attack(u,foe);v.handle(m.drain());
            check(idle&&w.lunge,'검 평타');w.lunge.t=.5;
            check(new Set([idle,left,right,blade('atk')]).size===4,'검의 궤적');
            for(const o of foes.slice(1))delete o.st.mark;
            foe.veil=true;check(M.worn(v,w),'은신 중 표식');foe.veil=false;
            check(blade(),'마지막 표식도 검에 반사');
          }
        }
        if(!cancel&&(z.snare||z.seam)){
          const paint=(step=0)=>pixels(()=>M.drawTraces(g,z,v,96,76,'','',step,3));
          z.lunge=z.hit=null;
          const idle=paint(),left=paint(1),right=paint(2);check(idle,'장비');
          if(['full','calm','lite','auto','strong','immune'].includes(mode)){
            foe.gauge=100;foe.busy=0;m.attack(foe,u);v.handle(m.drain());check(z.lunge,'평타');z.lunge.t=.5;
            const attack=paint();z.lunge=null;m.hurt(foe,3,u,{type:'phys'});v.handle(m.drain());
            check(z.hit,'피격');z.hit.t=.5;
            check(new Set([idle,left,right,attack,paint()]).size===(v.calmN?1:5),'걸음과 평타와 피격');
          }
          if(mode==='veil')foe.veil=true;
          else if(mode==='dead')foe.dead=true;
          else if(mode==='win')m.result='win';
          else if(mode==='reset')v.skReset();
          else if(mode==='replace'){for(const k in foe.st)foe.st[k]={...foe.st[k]};}
          else if(mode==='expire'){
            m.units.forEach(o=>o.busy=1e6);
            for(let i=0;i<(law?249:209);i++){
              m.tick(.05);m.drain();
              check(!!M.worn(v,z,'snare')===!!foe.st.slow&&!!M.worn(v,z,'seam')===!!foe.st.mark,'만료 '+i);
            }
          }else{
            delete foe.st.slow;check(!!paint()===a.mark.includes(foe.id),'표식만 유지');
            delete foe.st.mark;
          }
          check(!paint(),'해제');
          if(ray&&big&&['batch','expire','win','reset'].includes(mode))check(!M.worn(v,w),'마지막 표식과 함께 거두기');
        }
        n++;
      }
    return [n,X.stat.err,X.stat.over,before===JSON.stringify(D.G.save)];
  },{who,keyName,count});
  L.assert(summary.join()==='84,0,0,true',who+' 낙하, 표식과 둔화, 저장 '+summary);
  await require('./skill-replay')(page,shot,L,who,frames);
};
