// 같은 전장, 같은 피격 순서로 회복에 따라온 가호의 남은 효과를 검사한다.
'use strict';
module.exports=async(page,L,hero)=>{
  const report=await page.evaluate(hero=>{
    const kit=hero==='leorio',dew=hero==='tsunade',ray=hero==='unohana',lotus=hero==='dukchun',beacon=hero==='byunggu',pace=hero==='recoverygirl',radio=hero==='profx',shell=hero==='anya';
    const fold=hero==='doraeng',rock=hero==='grogu',both=ray||lotus||rock;
    const gift=pace||radio||shell,effect=pace?'quick':radio?'atk':shell?'def':'shd',slot=pace?'pace':radio?'rally':shell?'plate':'vow';
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.newSave('봄','mon'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','duel','live','batch','lite','auto','calm','top','off','cancel','move','healthy','filled','clean','block','later','strong','expire','reset','win','gone','dead'];
    let count=0;
    for(const big of [false,true])for(const face of [1,-1])for(const mode of modes){
      if(!both&&!beacon&&!gift&&!big&&modes.indexOf(mode)>=modes.indexOf('block'))continue;
      const ward=big||both||beacon||gift;
      const id=D.wiUlt(hero,big),key=['inherit','live'].includes(mode)?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,face,mode,msg].join(' '));};
      const duel=['duel','live'].includes(mode),v=views[+duel];
      let m,u,rows,cast;
      if(duel){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:id,wiShow:hero,wiShowA:big});
        const d=D.arenaDuel(spec,spec,{seed:43,hall:true,live:mode==='live'});
        m=d.sim;rows=D.ARENA.map;u=face>0?d.A:d.B;
        u.hp=Math.ceil(u.mhp*.33);u.busy=0;u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        if(key!==id)u.skills=[key];
        cast=()=>m.cast(u,key,null,key===id);
      }else{
        const s=D.skillSample('mon',D.WI[hero],key,true);
        m=s.sim;u=m.byId[m.heroId];rows=s.rows;cast=s.cast;
        if(face<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      const team=m.live(u.side),pal=duel?u:team[1],foe=m.live(face>0?'enemy':'ally')[0];
      team.forEach(o=>o.face=face);
      if(mode==='strong')pal.buffs[effect]=gift?{t:3,p:50}:{t:3,p:20000,mx:20000};
      if(mode==='top')m.moveTo(u,face>0?1:9,1);
      if(mode==='healthy')team.forEach(o=>o.hp=o.mhp);
      if(mode==='filled')team.forEach(o=>o.gauge=100);
      if(mode!=='clean')pal.st.poison={p:1,t:3};
      if(!v.map)v.setScene(m,{rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfxT={};v.ultDim=null;v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='lite';v.fxK=mode==='lite'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const taps=[],issued=[],gear=o=>M.worn(v,v.vu[o.id],slot);
      function read(){
        const ev=m.drain();
        for(const e of [...ev]){
          if(['ultPulse','beat'].includes(e.t)){
            check(e.ids&&e.ids.length,'대상 확인');
            taps.push({at:v.gclk,heal:[],clean:[],gauge:[]});
          }
          if(pace&&e.t==='mend'&&e.id===u.id)taps.at(-1).patient=e.tid;
          if(e.t==='heal'&&e.v>0&&!e.drain)taps.at(-1).heal.push({id:e.id,n:e.v});
          if(e.t==='cleanse')taps.at(-1).clean.push(e.id);
          if(e.t==='gauge'&&e.by===u.id&&e.v>0)taps.at(-1).gauge.push(e.id);
          if(e.t==='buff'&&e.s===effect&&e.p>0){
            if(mode!=='later'||e.id!==pal.id)issued.push(e.id);
            else{
              pal.buffs[effect]={...pal.buffs[effect]};
              ev.push({...e});
            }
          }
        }
        v.handle(ev);
      }
      m.drain();v.skClock();check(cast(),'시전');read();
      const c=v.skLast[u.id],a=c.motionState,w=v.vu[pal.id];
      check(c.id===id&&a.big===big&&a.s===face&&D.SKFX[id].motion,'기본과 각성');
      check(taps.length===1&&taps[0].clean.join()===(mode==='clean'||gift&&!big?'':pal.id),'첫 박자에 정화');
      check(JSON.stringify(a.party)===JSON.stringify(issued)&&!!gear(u)===ward&&!gear(foe),'첫 박자 가호 여부');
      if(pace)check(gear(u).buff===u.buffs.quick&&gear(u).buff.t===(big?14:12)&&m.q(u)===(big?.7:.8),'행동 소모와 시간');
      else if(radio)check(gear(u).buff===u.buffs.atk&&gear(u).buff.t===(big?12:10)&&gear(u).buff.p===(big?20:15),'공격 강화와 남은 시간');
      else if(shell)check(gear(u).buff===u.buffs.def&&gear(u).buff.t===(big?12:10)&&gear(u).buff.p===(big?25:20),'방어 강화와 남은 시간');
      else if(ward)check(gear(u).shd===u.buffs.shd&&gear(u).shd.t===(both?(big?14:12):beacon&&big?12:10),'보호 시간');
      function paint(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pixels=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=0;i<pixels.length;i++)sum+=pixels[i]*(i%4093+1);
        return sum;
      }
      const frame=()=>paint(()=>{for(const p of v.skfx)if(p.a===a)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);});
      const first=frame(),dt=mode==='batch'?1.6:.05;
      check(!!first===(mode!=='off'),'시작');
      for(let i=1;i<=(dt>1?(dew?12:10):65);i++){
        if(i===4&&mode==='cancel')u.dead=true;
        if(i===4&&mode==='move')m.moveTo(u,u.x-face*2,u.y-2);
        v.time=m.t=i*dt;m.seqTick(dt);v.skClock();read();v.skFrame(dt);
        check(JSON.stringify(taps)===JSON.stringify(a.beats),'회복량과 게이지, 정화');
        if(i===2&&first)check((frame()===first)===v.calmN&&(!v.calmN||!v.shake),'첫 회복 동작');
        if(a.cut)check(!frame()&&!a.end&&!v.scenes.length&&!v.ultDim&&!v.vu[u.id].cast&&!!gear(pal)===ward,'중단과 이미 받은 가호');
        if(big&&mode==='full'&&i===(fold?17:kit?24:shell?26:gift?40:beacon||dew?38:36)){
          const p=v.scenes[0],old=p.t;
          const shower=t=>paint(()=>{p.t=p.before+p.span*t;M.draw(v,g,0);p.t=old;});
          const q=shower(.37);check(q&&q!==shower(.68),'아군에게 닿는 끝동작');
          pal.veil=true;check(shower(.37)!==q,'숨은 아군');pal.veil=false;
          u.dead=true;check(!shower(.37)&&!frame()&&gear(pal),'이미 받은 가호');u.dead=false;
        }
      }
      check(a.cut===(mode==='cancel'||(beacon||radio||ray||dew||rock)&&big&&mode==='move')&&taps.length===(a.cut?1:fold?(big?3:2):kit?2:dew?(big?8:4):ray?(big?6:3):lotus||rock?(big?4:2):shell?(big?3:2):gift?(big?5:3):beacon?(big?5:2):big?4:3),'실제 회복 횟수');
      if(mode==='full'&&(beacon||both)){
        const got=taps.map(t=>t.heal.find(h=>h.id===pal.id).n);
        if(big)check(taps[0].gauge.length>0&&taps.slice(1).every(t=>!t.gauge.length),'첫 박자 행동 게이지');
        else if(lotus)check(got[1]>got[0]&&taps.every(t=>!t.gauge.length),'두 번째에 더 큰 회복');
        else check(got[0]>got[1]&&taps.every(t=>!t.gauge.length),'위급할 때 첫 회복이 큼');
      }
      if(mode==='full'&&(kit||dew||fold)){
        const timing=M.beatTimes(c.S);
        check(taps.every((b,i)=>b.at>=timing[i]-.001&&b.at<timing[i]+.051),'회복 박자의 실제 시각');
        check(taps[0].gauge.length&&taps.slice(1).every(b=>!b.gauge.length),'처음만 게이지 회복');
      }
      if(mode==='healthy')check(taps.every(b=>!b.heal.length),'완쾌');
      if(mode==='filled')check(taps.every(b=>!b.gauge.length),'가득 찬 게이지');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'끝');
      if(mode==='full'&&(radio||shell)){
        check(taps[0].gauge.length&&taps.slice(1).every(b=>!b.gauge.length),'행동은 첫 회복에만');
        check(taps.every(b=>b.heal.length)&&a.party.length===team.length&&team.every(o=>gear(o)), '건강한 동료도 신호를 받음');
      }else if(mode==='full'&&pace){
        check(taps[0].patient&&taps[0].heal[0].id===taps[0].patient&&taps.slice(1).every(b=>!b.patient),'먼저 한 사람만 집중 치료');
        check(a.party.length===team.length&&team.every(o=>gear(o)),'건강한 아군까지 발에 바퀴');
      }else if(mode==='full'){
        // 도감의 두 번째 환자는 네 번째 회복에 다 낫는다. 다섯 번째에는 첫 환자만 비춘다.
        const expected=fold&&big?'221':dew?(big?'22221110':'2221'):beacon&&big?'22221':'2'.repeat(taps.length);
        check(taps.map(b=>b.heal.length).join('')===expected&&a.party.length===(ward?3:0),'회복과 가호 대상');
        if(beacon&&big)check(team[2].hp===team[2].mhp&&taps[4].heal[0].id===pal.id,'완쾌한 동료에게 남은 치료를 그리지 않음');
      }
      const guard=(pose='',step=0)=>paint(()=>M.drawTraces(g,w,v,88,72,'',pose,step,2));
      const idle=guard();
      if(!ward||mode==='later'||gift&&mode==='strong')check(!idle,'가호가 없거나 다른 가호가 남음');
      else{
        const r=gear(pal),b=gift?r.buff:r.shd;check(idle&&b===pal.buffs[effect]&&r.a===a,'남은 가호');
        if(mode==='strong')check(r.full===20000,'기존의 큰 보호막');
        w.t=.5;const left=guard('',1),right=guard('',2);w.t=1;
        check(new Set([idle,left,right]).size===(v.calmN?1:3),'걸음에 따라 기우는 장비');
        pal.busy=0;pal.gauge=100;m.attack(pal,foe);v.handle(m.drain());
        check(w.lunge,'평타');w.lunge.t=.5;
        check((guard('atk')===idle)===v.calmN&&gear(pal),'내밀기');w.lunge=null;
        pal.veil=true;check(!guard(),'숨기');pal.veil=false;check(guard(),'다시 보임');
        if(gift&&mode==='block'){
          pal.buffs[effect]={...b,p:50};
        }else if(!gift&&(mode==='block'||mode==='calm')){
          const hp=pal.hp;m.hurt(pal,Math.ceil(b.p*.65),null);v.handle(m.drain());
          check(r.block===v.gclk&&pal.hp===hp&&b.p<r.full*.4&&guard()!==idle,'막기');
          const hit=guard();v.gclk+=.4;
          check((guard()===hit)===v.calmN&&guard()!==idle,'막은 만큼 얇아짐');
          m.hurt(pal,b.p,null);v.handle(m.drain());
        }else if(mode==='expire')b.t=0;
        else if(mode==='live')pal.buffs[effect]={...b};
        else if(mode==='lite')b.p=0;
        else if(mode==='reset')v.skReset();
        else if(mode==='win')m.result='win';
        else if(mode==='dead')pal.dead=true;
        else if(mode==='gone')w.gone=true;
        else delete pal.buffs[effect];
        check(!guard(),'장비 사라짐');
      }
      count++;
    }
    return [count,D.skfx.stat.err,before===JSON.stringify(save)];
  },hero);
  const total=hero==='seolhwa'||hero==='tsunade'||hero==='leorio'||hero==='doraeng'?76:92;
  L.assert(report.join()===total+',0,true',hero+' 회복, 가호, 전당과 저장 '+report);
};
