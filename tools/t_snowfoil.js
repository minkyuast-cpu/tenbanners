// 점사와 여진의 각 타격, 스키 자국과 동료의 얼음 날개를 실제 전투와 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('설원','fly'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','arena','live','auto','lite','calm','off','edge','top','early','late','empty','leave',
      'batch','boss','shield','strong','reach','same','expire','replace','dead','reset','end','caster'];
    let cases=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('pororo',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([id,side,mode,msg].join(' '));};
      const duel=['arena','live'].includes(mode),v=views[+duel],s=D.skillSample('fly',D.WI.pororo,key,true);
      let m=s.sim,u=m.byId[m.heroId],pal=m.live('ally')[1],foes=m.live('enemy');
      if(duel){
        const d=D.arenaDuel(u,u,{seed:29,hall:true,hpk:6,live:mode==='live'});
        m=d.sim;u=side<0?d.B:d.A;pal=u;foes=[side<0?d.A:d.B];
        m.moveTo(d.A,4,4);m.moveTo(d.B,7,4);
      }else{
        if(mode==='strong')pal.buffs.shd={p:900,t:18};
        if(mode==='reach')m.moveTo(pal,1,3);
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:999999,t:12});
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const team=m.live(u.side);team.forEach(o=>o.face=side);
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.ultDim=null;v.shake=0;v.tele={};v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='lite';v.fxK=mode==='lite'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const f=v.vu[pal.id],w=v.vu[u.id],coat=f.attire={test:true},ward=o=>M.worn(v,v.vu[o.id],'vow');
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;
      const target=mode==='top'?{x:u.x,y:0}:{x:u.x+(mode==='edge'?-3:3)*side,y:u.y};
      check(m.cast(u,key,target,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.snowfoil,fx=v.skfx.filter(o=>o.a===a);
      check(c.id===id&&a.big===big&&D.SKFX[id].motion&&!a.end&&!a.beats.length,'시작');
      check(a.x===target.x*16+8&&a.y===target.y*16+8,'겨눈 칸');
      check(a.times.map(t=>Math.round(t*1000)).join()===(big?'463,764,1066,1367,1669,1970':'599,799,998'),'낙하 시각');
      check(fx.length===(mode==='off'?0:2)&&!ward(u)&&!ward(pal),'시전 전 동료');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%4093+1);
        return sum;
      }
      const frame=kind=>pixels(()=>fx.forEach(p=>{
        if(!kind||p.k===kind)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
      }));
      const start=frame(),beats=[],tracks=[],gifts=[];
      check(!!start===(mode!=='off')&&!frame('snowfield'),'이륙');
      u.veil=true;check(!frame(),'숨기');u.veil=false;
      for(let i=1;i<=68;i++){
        if(mode==='early'&&i===2||mode==='late'&&i===15)u.dead=true;
        if(mode==='leave'&&i===15)m.moveTo(foes[0],4,1);
        const dt=mode==='batch'&&i===1?2.1:.05;
        m.t+=dt;m.seqTick(dt);const ev=m.drain();
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))beats.push({hits:[],blocks:[]});
          if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type==='phys')beats.at(-1).hits.push(e.id);
          if(e.t==='shd'&&e.v>0)beats.at(-1).blocks.push(e.id);
          if(e.t==='knock'){
            const z=v.vu[e.id];
            if(z.tx!==e.x||z.ty!==e.y)tracks.push([e.id,(e.x-z.tx)*16,(e.y-z.ty)*16]);
          }
          if(e.t==='buff'&&e.s==='shd'&&e.p>0&&(mode!=='same'||e.id!==pal.id))gifts.push(e.id);
        }
        if(mode==='same'&&ev.some(e=>e.last))ev.push({t:'buff',id:pal.id,s:'shd',p:pal.buffs.shd.p});
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(i===4&&start&&!a.cut&&!a.end)check((frame()===start)===v.calmN&&!frame('snowfield'),'상승');
        if(!ev.length)continue;
        if(a.cut){
          check(!a.end&&!frame()&&!ward(u)&&!ward(pal)&&!v.ultDim&&!w.cast&&!w.skp&&!v.scenes.length,'중단');continue;
        }
        check(a.beats.length===beats.length&&a.beats.at(-1).at===v.gclk,'박자');
        if(mode!=='off')check(frame('snowfoil'),'비행');
        if(!a.end){check(!ward(u)&&!ward(pal)&&!a.tracks.length&&!a.allies.length,'마지막 전');continue;}
        check(a.end===a.beats.at(-1)&&a.tracks.map(h=>[h.id,h.dx,h.dy]).join()===tracks.join(),'실제 밀린 거리');
        check(a.allies.join()===gifts.join()&&f.attire===coat&&!foes.some(ward),'보호막과 기존 옷');
        for(const o of team){
          const r=ward(o);
          check(!!r===gifts.includes(o.id),'받은 사람');
          if(r)check(r.a===a&&r.shd===o.buffs.shd&&r.shd.t===(big?12:10),'지속 시간');
        }
        if(mode==='strong')check(ward(pal).full===900,'더 센 보호막');
        if(mode==='reach')check(!!ward(pal)===big&&gifts.length===(big?3:2),'세 칸 밖 동료');
        if(mode==='same')check(!ward(pal),'다른 기술로 교체');
        if(mode==='boss')check(!tracks.length,'밀림 면역');
        if(mode==='full'){
          check(gifts.length===3&&beats.every(b=>b.hits.length===5),'세 동료와 다섯 적');
          check(Math.max(...a.tracks.map(h=>Math.hypot(h.dx,h.dy)))===(big?32:16),'밀린 발자국');
          if(big){
            const p=v.scenes[0],tail=()=>pixels(()=>p.motion(g,p,.39,v));
            const mark=tail();f.x++;check(mark&&mark!==tail(),'움직이는 동료 추적');f.x--;
            team.forEach(o=>o.veil=true);check(!tail(),'은신');team.forEach(o=>o.veil=false);
          }
        }
      }
      const cut=['early','late'].includes(mode);
      check(a.cut===cut&&a.beats.length===(cut?+(mode==='late'):big?6:3),'전체 타수 '+a.beats.length);
      for(const key of ['hits','blocks'])check(a.beats.every((b,i)=>b[key].map(h=>h.id).join()===beats[i][key].join()),key);
      if(mode==='shield')check(beats.every(b=>b.blocks.length===5&&!b.hits.length),'흡수');
      if(mode==='leave')check(beats[0].hits.length===5&&beats.at(-1).hits.length===4,'범위 이탈');
      if(mode==='empty')check(beats.every(b=>!b.hits.length),'빈 땅');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!frame(),'끝');
      if(ward(pal)){
        const draw=(step=0,pose='')=>pixels(()=>M.drawTraces(g,f,v,88,72,'pike_6',pose,step,2));
        f.t=1;const idle=draw();check(idle,'착용');
        f.t=.5;check((draw(1)===draw(2))===v.calmN,'걸음');f.t=1;
        f.hit={t:.5};check((draw(0,'hit')===idle)===v.calmN,'피격');f.hit=null;
        pal.veil=true;check(!draw(),'은신');pal.veil=false;check(draw()===idle,'다시 보임');
        if(mode==='full'||mode==='calm'){
          pal.gauge=100;m.attack(pal,foes[0]);v.handle(m.drain());check(f.lunge,'평타');
          f.lunge.t=.5;const strike=draw(0,'atk');f.lunge=null;check((draw()===strike)===v.calmN,'날개 펴기');
          const hp=pal.hp;
          m.hurt(pal,Math.floor(ward(pal).full*.6),foes[0],{type:'phys'});v.handle(m.drain());
          const block=draw();check(block!==idle&&pal.hp===hp&&ward(pal).block===v.gclk,'흡수');
          m.t+=.42;v.skClock();check(draw()!==idle&&(draw()===block)===v.calmN,'남은 얼음');
          m.hurt(pal,ward(pal).shd.p+1,foes[0]);v.handle(m.drain());
        }else if(mode==='expire')ward(pal).shd.t=0;
        else if(mode==='replace')pal.buffs.shd={...pal.buffs.shd};
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else if(mode==='dead')pal.dead=true;
        else{
          if(mode==='caster'){u.dead=true;check(ward(pal)&&!ward(u),'다른 동료에게 남은 날개');}
          delete pal.buffs.shd;
        }
        check(!ward(pal)&&!draw()&&f.attire===coat,'해제');
      }
      cases++;
    }
    return [cases,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(save)];
  });
  L.assert(result.join()==='104,0,0,true','스키 비행기와 비행선, 보호막과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'pororo',[7,10,12,14,16,21,25,27,30,35],(mark,labels)=>{
    if(mark===16)L.assert(labels[0].includes('3타씩 · 4명 1칸 밀침')&&labels[1].includes('3타씩'),'세 번째 눈덩이');
    if(mark===27)L.assert(labels[1].includes('6타씩 · 최대 2칸 밀침'),'여섯 번째 눈꽃');
  });
};
