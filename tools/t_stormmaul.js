// 쇠테가 닫히는 순간과 실제 밀림. 기본은 움직이면 멈추고 각성은 옮겨 간 자리에서 내려찍는다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    D.G.save=D.newSave('한울','pike');
    const before=JSON.stringify(D.G.save);
    if(['kaido_swing','kaido_smash','wi_opn_kaido'].some(k=>X.KINDS[k]))throw Error('예전 그림');
    let n=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of [
      'full','auto','inherit','batch','off','calm','lite','low','duel','live','manual','early','late','edge','move','dodge','empty',
      'shield','boss','zero','small','fullAlly','far','leave','dead','veil','omit','stray','quick'
    ]){
      const id=D.wiUlt('kaido',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const s=D.skillSample('pike',D.WI.kaido,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy'),f=foes[0];
      if(mode==='duel'||mode==='live'){
        const d=D.arenaDuel(u,u,{live:mode==='live',seed:517});m=d.sim;
        u=side===1?d.A:d.B;f=side===1?d.B:d.A;foes=[f];m.moveTo(f,u.x+side,u.y);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        for(const o of m.units){o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);}
      }
      if(mode==='empty'||mode==='edge'){
        foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(mode==='edge'){m.moveTo(u,side===1?m.w-2:1,4);m.moveTo(f,u.x+side,4);}
      }
      const pal=m.live(u.side).find(o=>o!==u);
      if(mode==='far')m.moveTo(pal,2,1);
      if(mode==='leave')m.moveTo(pal,u.x,u.y-3);
      if(mode==='fullAlly')pal.gauge=100;
      if(mode==='small')pal.gauge=96;
      for(const o of foes){
        o.hp=o.mhp=mode==='dead'&&o===f?1:1e6;o.gauge=mode==='zero'?0:mode==='small'?8:76;
        if(mode==='shield')o.buffs.shd={p:1e6,t:10};
        if(mode==='boss')o.role='boss';
      }
      if(mode==='veil')f.veil=true;
      f.face=-side;u.face=side;u.busy=0;u.gauge=u.uc=100;u.mp=u.mmp=999;
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:35,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=v.shake=0;v.tele={};v.ultDim=null;v.sfxT={};
      v.W=cv.width=216;v.H=cv.height=162;v.cam={x:0,y:0};v.k=v.spd=1;
      v.liveDuel=mode==='live';v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.lowFx=mode==='low';v.lite=mode==='lite'||v.lowFx;v.calmN=mode==='calm';v.fxK=mode==='manual'?.55:1;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();
      if(mode==='auto')u.auto=true;
      check(mode==='auto'?m.aiUlt(u,foes):m.cast(u,key,null,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.maul,times=M.beatTimes(c.S),actor=v.vu[u.id],x=u.x,y=u.y;
      const fx=v.skfx.filter(p=>p.a===a),hits=[],push=[],chips=[];
      check(c.id===id&&D.SKFX[id].motion&&a.big===big&&a.s===side,'시전 정보');
      check(c.S.eff.filter(e=>e.t==='dmg').map(e=>e.m).join()===(big?'0.829,0.829,1.531':'0.979,1.353'),'피해');
      check(a.times.map(x=>Math.round(x*1000)).join()===(big?'133,267,400,473,547,620,1000':'367,734,1101,1468'),'박자');
      check(fx.length===(mode==='off'?0:v.calmN?1:2),'조각 수');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'붓 복구');
        const rgba=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<rgba.length;j+=4)sum+=(rgba[j]+rgba[j-1])*(j%701+1);
        return sum;
      }
      const paint=L=>pixels(()=>fx.filter(p=>p.L===L).forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const intro=paint(+v.calmN);check(!!intro===(mode!=='off'),'가시 몽둥이');
      u.veil=true;check(!paint(0)&&!paint(1),'숨은 시전자');u.veil=false;
      const cancel=['early','late'].includes(mode)||mode==='move'&&!big,frames=[];
      const fast=mode==='quick';
      for(let j=1;j<=(fast?185:65);j++){
        if(j===1&&mode==='early'||j===13&&mode==='late')u.dead=true;
        if(j===13&&mode==='dodge')m.moveTo(f,2,1);
        if(j===13&&mode==='move')m.moveTo(u,1,1);
        if(j===13&&mode==='leave')m.moveTo(pal,2,1);
        const dt=mode==='batch'&&j===1?1.9:fast?1/60:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(h=>mode!=='omit'||(h.t!=='gauge'&&h.t!=='knock'));
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
            if(mode!=='batch')check(Math.abs(times[hits.length]-m.t)<dt+.00001,'타격 시각');
            hits.push([]);
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0)hits.at(-1).push(h.id);
          const w=v.vu[h.id];
          if(h.t==='knock'&&(h.x!==w.tx||h.y!==w.ty))push.push([h.id,(h.x-w.tx)*16,(h.y-w.ty)*16]);
          if(h.t==='gauge'&&h.by===u.id&&h.v)chips.push([h.id,h.v]);
        }
        if(mode==='stray'&&ev.some(h=>h.last)){
          const at=ev.findIndex(h=>h.last)+1;
          ev.splice(at,0,{t:'gauge',id:f.id,by:f.id,v:-7},{t:'gauge',id:u.id,by:u.id,v:-7});
          ev.push({t:'gauge',id:f.id,by:u.id,v:-17});
        }
        v.handle(ev);v.skFrame(dt);
        if(a.cut)check(!v.ultDim&&!v.scenes.length&&!actor.skp&&!paint(0)&&!paint(1),'중단과 회수');
        check(!m.units.some(o=>M.worn(v,v.vu[o.id])),'지속 장비 없음');
        if(!a.end)check(!a.chips.length&&!a.taps.some(b=>b.push.length),'끝 타격 전');
        if(mode==='full'&&ev.some(e=>e.t==='beat'||e.t==='ultPulse')){
          frames.push(paint(0));
          check(paint(1)&&a.taps.length===hits.length,'박자마다 터지는 번개');
        }
        if(j===2&&!cancel&&intro&&mode!=='batch')check((intro===paint(+v.calmN))===v.calmN,'동작 줄이기');
        if(mode==='calm'&&!a.end)check(intro===paint(1),'휘두른 뒤에도 정지');
        if(mode==='full')check(a.force===1.3,'적에게 둘러싸일 때 '+a.force);
        if(!ev.some(h=>h.last&&h.qid===c.qid))continue;
        check(a.end.at===v.gclk&&a.x===(big?u.x:x)*16+8&&a.y===(big?u.y:y)*16+6,'끝 박자와 중심');
        if(v.calmN)check(!v.shake&&!v.scenes.length&&!paint(0),'흔들림 줄이기');
        if(mode==='full'){
          const full=paint(0);check(full&&paint(1),'쐐기와 가시 몽둥이');
          v.lite=v.lowFx=true;check(paint(0)!==full,'자동 절약');
          v.skillPreview=true;check(paint(0)===full,'기술 구경');
          v.skillPreview=v.lowFx=v.lite=false;
          if(big){
            const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v)),early=tail(.26);
            check(early&&early!==tail(.64),'떨어진 쇠테');
            u.dead=true;check(!tail(.26)&&!paint(0)&&!paint(1),'쓰러진 뒤 회수');u.dead=false;
            m.result='win';check(!tail(.26)&&!paint(0)&&!paint(1),'승리 뒤 회수');m.result=null;
            for(const k of ['calmN','lite','lowFx']){v[k]=true;check(!tail(.26),'여운 절약');v[k]=false;}
          }
        }
      }
      n++;
      check(a.cut===cancel&&!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'종료');
      check(a.taps.length===hits.length&&a.taps.every((b,i)=>b.hits.map(h=>h.id).join()===hits[i].join()),'명중한 적과 타수');
      if(cancel){check(!a.end&&(mode!=='early')===!!a.taps.length,'끊긴 박자');continue;}
      check(a.end&&a.taps.length===(big?7:4),'총 타수');
      check(a.end.push.map(o=>[o.id,o.dx,o.dy]).join()===push.join(),'실제 밀린 거리');
      if(mode==='full'&&side===1)check(push.length===4&&push.every(([id,x,y])=>Math.abs(x)+Math.abs(y)===32),'두 칸 밀기');
      if(['edge','boss','empty'].includes(mode))check(!a.end.push.length,'막힌 길과 보스');
      if(['shield','empty'].includes(mode))check(!hits.flat().length,'보호막과 빈 곳');
      if(mode==='move')check(!!hits.at(-1).length!==big,'옮겨 간 자리에서 내려찍기');
      if(mode==='full')check(frames.every(Boolean)&&new Set(frames).size===hits.length,'휘두르기와 내리찍기');
      if(mode==='shield')check(a.taps.every(b=>b.blocks.length===5),'모두 막힘');
      if(mode==='dodge')check(hits[0].includes(f.id)&&!hits.at(-1).includes(f.id),'비킨 적');
      if(mode==='veil')check(!hits.flat().includes(f.id),'숨은 적');
      check(a.chips.map(h=>[h.id,h.v]).join()===chips.join(),'오르내린 게이지와 주인');
      const neg=chips.filter(h=>h[1]<0),gain=chips.filter(h=>h[1]>0);
      if(!big)check(!gain.length,'아군 상승 없음');
      if(mode==='full'){
        check(neg.length===5&&neg.every(h=>h[1]===(big?-45:-30)),'실제 감소량');
        if(big)check(gain.some(h=>h[0]===pal.id&&h[1]===25),'아군 증가량');
      }
      if(mode==='small'){
        check(neg.every(h=>h[1]===-8),'작은 감소량');
        if(big)check(gain.some(h=>h[0]===pal.id&&h[1]===4),'최댓값 가까이');
      }
      if(mode==='boss')check(neg.length===5&&neg.every(h=>h[1]===(big?-22:-15)),'보스 감소량');
      if(mode==='dead')check(f.dead&&hits[0].includes(f.id)&&!hits.at(-1).includes(f.id)&&!neg.some(h=>h[0]===f.id),'먼저 쓰러진 적');
      if(['zero','empty','omit'].includes(mode))check(!neg.length,'게이지 감소 없음');
      if(['leave','far','fullAlly'].includes(mode))check(!gain.some(h=>h[0]===pal.id),'멀리 있거나 가득 찬 아군');
      check(!paint(0)&&!paint(1),'파편까지 회수');
    }
    return [n,X.stat.err,X.stat.over,JSON.stringify(D.G.save)===before];
  });
  L.assert(result.join()==='116,0,0,true','쇠테와 벼락, 밀려난 길과 게이지, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'kaido',[5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,25,29],(mark,labels)=>{
    if(mark===23)L.assert(labels[0]==='5명 · 4타씩 · 4명 2칸 밀침'&&labels[1]==='5명 · 7타씩 · 4명 2칸 밀침','도감과 판정 '+labels);
  });
};
