// 여진이 멈춘 칸과 각성이 따라가는 칸, 그 순간에 남은 서리와 어깨깃의 수명을 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await page.evaluate(()=>{DS.G.save=DS.newSave('한울','inf');});
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    const modes=['full','inherit','arena','lite','low','calm','off','batch','early','late','move','flee',
      'empty','boss','shield','immune','resist','strong','override','expire','reset','over','dead','dispel'];
    let count=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('jonsnow',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const s=D.skillSample('inf',D.WI.jonsnow,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'){
        const duel=D.arenaDuel(u,u,{seed:22,hall:1,hpk:6});
        m=duel.sim;u=right?duel.B:duel.A;foes=[right?duel.A:duel.B];
        m.moveTo(u,right?7:5,4);m.moveTo(foes[0],6,4);
      }else if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      const foe=foes[0];
      if(mode==='boss')foe.role='boss';
      if(mode==='immune')foe.fx={immune:{slow:true}};
      if(mode==='resist')foe.fx={stRes:.35};
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:40});
      if(mode==='strong'){foe.st.slow={p:15,t:40,by:'other'};u.buffs.def={p:40,t:40};}
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      u.face=right?-1:1;u.busy=0;u.uc=u.gauge=100;
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:17,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      const sounds=[];v.sfx=k=>sounds.push(k);
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(m.cast(u,key,null,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.mantle,w=v.vu[u.id],z=v.vu[foe.id],fx=v.skfx.filter(p=>p.a===a);
      const coat=()=>M.worn(v,w),boot=o=>M.worn(v,v.vu[o.id],'snare');
      check(a.big===big&&a.s===u.face&&fx.length===(mode==='off'?0:2)&&D.SKFX[id].motion,'방향과 연출');
      check(!a.taps.length&&!coat()&&!foes.some(boot),'걸기 전');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<pix.length;i+=4)sum+=pix[i]*(i%2431+1);
        return sum;
      }
      const render=()=>pixels(()=>fx.forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const before=render(),taps=[],slow=new Set();
      check(!!before===(mode!=='off'),'눈바람');
      let buff=false;
      for(let i=1;i<=56;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===13)u.dead=true;
        if(mode==='move'&&i===13){m.moveTo(u,1,1);w.x=w.tx=u.x;w.y=w.ty=u.y;}
        if(mode==='flee'&&i===13){m.moveTo(foe,9,2);z.x=z.tx=foe.x;z.y=z.ty=foe.y;}
        const dt=mode==='batch'&&i===1?1.1:.05;
        m.t+=dt;m.seqTick(dt);
        const ev=m.drain();
        for(const h of ev){
          if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse'))taps.push([]);
          if(h.t==='hit'&&h.by===u.id&&h.v>0&&h.type==='magic')taps.at(-1).push(h.id);
          if(h.t==='status'&&h.s==='slow')slow.add(h.id);
          if(h.t==='buff'&&h.s==='def'&&h.id===u.id)buff=true;
        }
        if(mode==='override'&&ev.some(h=>h.last)){
          u.buffs.def={p:20,t:5};ev.push({t:'buff',id:u.id,s:'def',p:20});buff=false;
        }
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(i===2&&!a.cut&&mode!=='off'&&mode!=='batch')check((before===render())===v.calmN,'움직임 줄이기');
        if(!ev.length)continue;
        check(JSON.stringify(taps)===JSON.stringify(a.taps.map(b=>b.hits.map(h=>h.id))),'실제 타격 '+i);
        check(!!coat()===buff,'받은 방어 '+i);
        for(const o of foes)check(!!boot(o)===(slow.has(o.id)&&!(mode==='strong'&&o===foe)),'둔화 '+i);
        if(a.cut)check(!a.end&&!v.scenes.length&&!v.ultDim&&!w.cast&&!w.skp&&!render(),'중단');
        else if(mode!=='off')check(render(),'타격 그림 '+i);
        if(a.end&&mode==='full'&&big){
          const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v));
          check(finish(.3)&&finish(.3)!==finish(.6),'어깨깃 잠그기');
          u.veil=true;check(!finish(.3)&&!render(),'숨은 몸');u.veil=false;
        }
      }
      const cut=mode==='early'||mode==='late';
      check(a.cut===cut&&taps.length===(mode==='early'?0:mode==='late'?big?4:1:big?6:2),'박자 수 '+taps.length);
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a),'마무리');
      check(c.sn<=c.B.shapes&&c.pn<=c.B.parts&&v.skfx.length<=X.CAP.fx,'예산');
      if(mode==='full'){
        check(taps.every(x=>x.length===5)&&slow.size===5,'다섯 명');
        check(sounds.includes('freeze')&&(big||sounds.includes('wolfHowl'))&&['swoosh','freeze','iceBreak','wolfHowl'].every(k=>D.Audio.has(k)),'효과음');
        check(!big||coat().buff===u.buffs.def&&u.buffs.def.p===20&&u.buffs.def.t===12,'각성 방어');
      }
      if(mode==='shield'||mode==='empty')check(taps.every(x=>!x.length),'막힌 타격');
      if(mode==='move')check(a.x===(big?24:88)&&taps.at(-1).length===(big?0:5),'여진 위치');
      if(mode==='flee')check(!taps.at(-1).includes(foe.id)&&boot(foe),'벗어난 뒤 남은 둔화');
      if(boot(foe))check(Math.abs(foe.st.slow.t-(big?12:10)*(mode==='boss'?.5:1)*(mode==='resist'?.65:1))<.0001,'둔화 시간');
      function poses(body,clasp){
        const wear=()=>clasp?boot(foe):coat();
        const draw=(step=0,pose='')=>pixels(()=>{
          if(clasp)M.drawTraces(g,body,v,88,72,'inf_6',pose,step,2);
          else for(const front of [false,true])M.dress(g,wear(),body,v,88,72,front,'inf_6',pose,step,2);
        });
        body.t=1;body.hit=body.lunge=null;const idle=draw();body.t=.5;
        const one=draw(1),two=draw(2);body.t=1;
        body.lunge={t:.5,dx:1,dy:0};const swing=draw(0,'atk');body.lunge=null;
        body.hit={t:.5};const hit=draw(0,'hit');body.hit=null;
        check(idle&&new Set([idle,one,two,swing,hit]).size===(v.calmN?1:5),'걷기와 공격, 피격 '+clasp);
        body.u.veil=true;check(!wear(),'숨기');body.u.veil=false;check(wear(),'다시 보이기');
      }
      if(boot(foe))poses(z,true);
      if(coat())poses(w,false);
      if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=1;j<=245;j++){
          m.tick(.05);m.drain();
          check(!!boot(foe)===!!foe.st.slow&&!!coat()===!!u.buffs.def,'풀리는 때 '+j);
        }
      }else if(mode==='dead')u.dead=foe.dead=true;
      else if(mode==='reset')v.skReset();
      else if(mode==='over')m.result='win';
      else if(mode==='dispel'){delete foe.st.slow;delete u.buffs.def;}
      else{if(boot(foe))foe.st.slow={...foe.st.slow};if(coat())u.buffs.def={...u.buffs.def};}
      check(!boot(foe)&&!coat(),'해제');
      count++;
    }
    return [count,X.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(result.join()==='96,0,true','서리와 어깨깃, 양쪽과 저장 '+result);
  await require('./skill-replay')(page,shot,L,'jonsnow',[6,8,10,12,14,15,17,19,22,28],(mark,labels)=>{
    if(mark===10)L.assert(labels[0].includes('5명 둔화')&&labels[1].includes('3타씩'),'첫 둔화');
    if(mark===15)L.assert(labels[0].includes('2타씩')&&labels[1].includes('6타씩'),'여진 두 번과 여섯 겹');
  });
};
