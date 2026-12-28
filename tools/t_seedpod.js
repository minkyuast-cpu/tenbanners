// 씨앗은 첫 박자에 받지만, 세 번째 꽃문은 끝까지 움직이지 않아야 열린다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','mon'),old=JSON.stringify(save),fields=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','still','small','auto','off','edge','batch','death','move','strong','later','clean','healthy','filled'];
    let cases=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('dende',big),key=['inherit','live'].includes(mode)?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([id,side,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=fields[+duel];
      let m,u,rows,cast;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:'dende',wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:83,hall:true,live:mode==='live'});
        m=d.sim;rows=D.ARENA.map;u=side>0?d.A:d.B;
        u.hp=Math.ceil(u.mhp*.33);u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        if(key!==id)u.skills=[key];
        cast=()=>m.cast(u,key,null,key===id);
      }else{
        const s=D.skillSample('mon',D.WI.dende,key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;cast=s.cast;
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const team=m.live(u.side),pal=duel?u:team[1],foe=m.live(side>0?'enemy':'ally')[0];
      team.forEach(o=>o.face=side);
      if(mode==='strong')pal.buffs.atk={t:20,p:77};
      if(mode==='edge')m.moveTo(u,side>0?1:9,1);
      if(mode==='healthy')team.forEach(o=>o.hp=o.mhp);
      if(mode==='filled')team.forEach(o=>o.gauge=100);
      if(mode!=='clean')pal.st.poison={p:1,t:3};
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='small';v.fxK=mode==='small'?.55:1;v.calmN=mode==='still';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const taps=[],grants=new Set(),gear=o=>M.worn(v,v.vu[o.id],'rally');
      function read(){
        const ev=m.drain();
        for(const e of ev){
          if(e.t==='ultPulse'||e.t==='beat')taps.push({at:v.gclk,heal:[],clean:[],gauge:[]});
          if(e.t==='heal'&&e.v>0&&!e.drain)taps.at(-1).heal.push({id:e.id,n:e.v});
          if(e.t==='cleanse')taps.at(-1).clean.push(e.id);
          if(e.t==='gauge'&&e.by===u.id&&e.v>0)taps.at(-1).gauge.push(e.id);
          if(e.t==='buff'&&e.s==='atk'&&e.p>0)grants.add(e.id);
        }
        if(mode==='later'&&ev.some(h=>h.t==='buff'&&h.id===pal.id&&h.s==='atk')){
          pal.buffs.atk={...pal.buffs.atk};grants.delete(pal.id);
          ev.push({t:'buff',id:pal.id,s:'atk',p:pal.buffs.atk.p});
        }
        v.handle(ev);
      }
      m.drain();v.skClock();check(cast(),'시전');read();
      const c=v.skLast[u.id],a=c.seedpod,w=v.vu[pal.id];
      check(c.id===id&&a.big===big&&a.s===side&&D.SKFX[id].motion,'기본과 각성');
      check(taps.length===1&&taps[0].clean.length===+(big&&mode!=='clean')&&gear(u),'첫 박자');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pixels=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<pixels.length;i+=4)sum+=pixels[i]*(i%4093+1);
        return sum;
      }
      const flower=()=>paint(()=>{for(const p of v.skfx)if(p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=flower(),dt=mode==='batch'?1.6:.05;
      check(!!first===(mode!=='off'),'시작');
      for(let i=1;i<=(dt>1?12:58);i++){
        if(i===4&&mode==='death')u.dead=true;
        if(i===4&&mode==='move')m.moveTo(u,u.x-side*2,u.y-2);
        v.time=m.t=i*dt;m.seqTick(dt);v.skClock();read();v.skFrame(dt);
        check(JSON.stringify(taps)===JSON.stringify(a.beats),'회복량과 게이지, 정화');
        for(const o of team){
          const item=gear(o);
          check(!!item===(!o.dead&&grants.has(o.id)),'공격 강화 '+o.id);
          if(item)check(item.buff===o.buffs.atk&&item.buff.p===(big?20:15)&&item.buff.t===(big?12:10),'강화 세기와 시간');
        }
        check(!gear(foe),'상대편');
        if(i===2&&first)check((flower()===first)===v.calmN&&(!v.calmN||!v.shake),'잎 열기');
        if(a.cut)check(!flower()&&!a.end&&!v.scenes.length&&!v.ultDim&&!v.vu[u.id].cast&&gear(pal),'중단과 받은 꽃');
        if(big&&mode==='full'&&i===30){
          const p=v.scenes[0],old=p.t;
          const shower=t=>paint(()=>{p.t=p.before+p.span*t;M.draw(v,g,0);p.t=old;});
          const q=shower(.37);check(q&&q!==shower(.68),'꽃문에서 손까지');
          pal.veil=true;check(shower(.37)!==q,'숨은 아군');pal.veil=false;
          u.dead=true;check(!shower(.37)&&!flower()&&gear(pal),'남은 씨앗');u.dead=false;
        }
      }
      check(a.cut===(mode==='death'||big&&mode==='move')&&taps.length===(a.cut?1:big?3:2),'실제 회복 횟수');
      if(mode==='healthy')check(taps.every(b=>!b.heal.length),'완쾌');
      if(mode==='filled')check(taps.every(b=>!b.gauge.length),'가득 찬 게이지');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'끝');
      if(mode==='full'){
        check(a.party.length===3&&taps.every(b=>b.heal.length===2),'회복과 공격은 대상이 다르다');
        if(!big)check(taps[0].heal.find(h=>h.id===pal.id).n>taps[1].heal.find(h=>h.id===pal.id).n,'위급할 때 먼저 크게');
      }
      const blade=(pose='',step=0)=>paint(()=>M.drawTraces(g,w,v,88,72,'',pose,step,2));
      const idle=blade();
      if(['strong','later'].includes(mode))check(!idle,'다른 강화');
      else{
        check(idle,'남은 씨앗');
        w.t=.5;const left=blade('',1),right=blade('',2);w.t=1;
        check(new Set([idle,left,right]).size===(v.calmN?1:3),'걸음마다 굽는 줄기');
        pal.busy=0;pal.gauge=100;m.attack(pal,foe);v.handle(m.drain());
        check(w.lunge,'평타');w.lunge.t=.5;
        check((blade('atk')===idle)===v.calmN&&gear(pal),'평타 때 칼날 펼치기');
        w.lunge=null;m.hurt(pal,3,foe,{type:'phys'});v.handle(m.drain());
        check(w.hit,'피격');w.hit.t=.5;
        check((blade('hit')===idle)===v.calmN&&gear(pal),'다칠 때 접기');
        pal.veil=true;check(!blade(),'숨기');pal.veil=false;check(blade(),'다시 보임');
        const b=pal.buffs.atk;
        if(mode==='full')b.t=0;
        else if(mode==='live')pal.buffs.atk={...b};
        else if(mode==='small')b.p=0;
        else if(mode==='inherit')v.skReset();
        else if(mode==='off')m.result='win';
        else if(mode==='duel')pal.dead=true;
        else if(mode==='edge')w.gone=true;
        else delete pal.buffs.atk;
        check(!blade(),'강화 끝');
      }
      cases++;
    }
    return [cases,D.skfx.stat.err,old===JSON.stringify(save)];
  });
  L.assert(report.join()==='68,0,true','씨앗, 꽃문과 공격 강화, 전당, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'dende',[5,8,11,13,16,19,22,25,30],(mark,labels)=>{
    if(mark===5)L.assert(labels.every(t=>t==='2명 회복 · 3명 공격 강화'),'첫 박자에 강화');
    if(mark===19)L.assert(labels[0].includes('2회')&&labels[1].includes('3회'),'기본 두 번, 각성 세 번');
  });
};
