// 두 타씩 묶이는 두 차례 휘두르기와 세 발자국 뒤 한 바퀴. 몸을 따라가는 꼬리와 땅에 찍힌 자국을 따로 잰다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=D.G.save=D.newSave('여름','mar'),before=JSON.stringify(save),views=[new D.View(cv),new D.View(cv)];
    const modes=['full','inherit','arena','live','lite','auto','calm','off','empty','edge','move','leave','boss',
      'shield','early','late','batch','strong','same','expire','replace','reset','end','dead','recast'];
    let cases=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const id=D.wiUlt('crong',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([id,side,mode,msg].join(' '));};
      const duel=['arena','live'].includes(mode),v=views[+duel],s=D.skillSample('mar',D.WI.crong,key,true);
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(duel){
        const d=D.arenaDuel(u,u,{seed:15,hall:true,hpk:5,live:mode==='live'});
        m=d.sim;u=side<0?d.B:d.A;foes=[side<0?d.A:d.B];
        m.moveTo(d.A,4,4);m.moveTo(d.B,5,4);
      }else{
        if(mode==='edge')m.moveTo(u,1,1);
        if(mode==='strong')u.buffs.atk={p:90,t:14};
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:12});
        if(mode==='boss')foes.forEach(o=>o.role='boss');
        if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
        if(side<0){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.x=m.w-o.x-1;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
        }
      }
      if(!v.map)v.setScene(m,{rows:duel?D.ARENA.map:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.ultDim=null;v.tele={};v.shake=0;v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=duel?256:176;v.H=cv.height=duel?192:144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>mode!=='off';v.sfx=()=>{};v.liveDuel=mode==='live';
      v.lowFx=mode==='auto';v.lite=v.lowFx||mode==='lite';v.fxK=mode==='lite'?.55:1;v.calmN=mode==='calm';
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      const w=v.vu[u.id],gear=()=>M.worn(v,w);
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=side;
      check(m.cast(u,key,null,true),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.tailplate,fx=v.skfx.filter(o=>o.a===a);
      check(a.big===big&&a.s===side&&D.SKFX[id].motion&&!gear()&&!a.taps.length,'시작');
      check(a.times.map(t=>Math.round(t*1000)).join()===(big?'257,514,771,1028':'346,512'),'발 구르기와 휘두르기');
      check(c.S.tempo.count===(big?8:4)&&fx.length===(mode==='off'?0:2),'타수와 그림');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let j=3;j<pix.length;j+=4)sum+=pix[j]*(j%4093+1);
        return sum;
      }
      const frame=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=frame(),taps=[],push=[];
      const floor=()=>pixels(()=>fx.filter(p=>p.L===0).forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      check(!floor(),'찍기 전');
      check(!!first===(mode!=='off'),'꼬리 꺼내기');
      u.veil=true;check(!frame(),'숨은 시전자');u.veil=false;
      for(let i=1;i<=55;i++){
        if(mode==='early'&&i===1||mode==='late'&&i===(big?12:8))u.dead=true;
        if(mode==='leave'&&i===7)m.moveTo(foes[0],1,1);
        if(mode==='move'&&i===7){m.moveTo(u,7,3);w.x=w.tx=7;w.y=w.ty=3;}
        const dt=i===1&&mode==='batch'?1.1:.05;
        m.t+=dt;m.seqTick(dt);const ev=m.drain();
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))taps.push({i:e.i,hits:[],blocks:[],beat:e.t==='beat'});
          if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type==='phys')taps.at(-1).hits.push(e.id);
          if(e.t==='shd'&&e.v>0)taps.at(-1).blocks.push(e.id);
          if(e.t==='knock'){
            const z=v.vu[e.id];
            if(e.x!==z.tx||e.y!==z.ty)push.push([e.id,16*(e.x-z.tx),16*(e.y-z.ty)]);
          }
        }
        if(mode==='same'&&ev.some(e=>e.last))ev.push({t:'buff',id:u.id,s:'atk',p:u.buffs.atk.p});
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
        if(a.cut){
          check(!a.end&&!gear()&&!w.cast&&!w.skp&&!v.scenes.length&&!v.ultDim&&!frame(),'중단');continue;
        }
        if(!ev.length)continue;
        check(a.taps.length===taps.length&&a.taps.at(-1).at===v.gclk&&a.beats.length===taps.filter(t=>t.beat).length,'타격과 동작');
        check(!!frame()===(mode!=='off'),'갑옷 꼬리');
        if(!a.end){
          check(!gear()&&!a.push.length&&!!floor()===(big&&mode!=='off'),'발자국과 강화 시점');
          if(mode==='full'){
            const stamp=floor(),swipe=frame();
            w.x+=1;check(floor()===stamp&&frame()!==swipe,'몸에 붙은 꼬리와 제자리 발자국');w.x-=1;
          }
          continue;
        }
        check(a.end===a.taps.at(-1)&&a.end===a.beats.at(-1),'마지막');
        check(a.push.map(h=>[h.id,h.dx,h.dy]).join()===push.join(),'밀린 거리');
        if(mode==='boss'||mode==='empty')check(!push.length,'밀림 없음');
        if(mode==='move')check(a.end.x===120&&a.end.y===56&&a.taps[0].x!==a.end.x,'이동 뒤 중심');
        const r=gear();
        check(!!r===!['same','strong'].includes(mode)&&m.units.every(o=>o===u||!v.vu[o.id].attire),'공격 강화 대상');
        if(r)check(r.buff===u.buffs.atk&&r.a===a&&r.buff.p===(big?35:25)&&r.buff.t===(big?12:10),'세기와 시간');
        if(mode==='full'){
          check(taps.every(t=>t.hits.length===5)&&push.length===(side<0?5:4)&&a.push.every(h=>Math.hypot(h.dx,h.dy)===(big?32:16)),'닿은 적과 밀린 적 '+JSON.stringify(push));
          if(big){
            const p=v.scenes[0],tail=()=>pixels(()=>p.motion(g,p,.45,v));
            const mark=tail();w.x+=1;check(mark&&tail()!==mark,'허리로 돌아오는 날 셋');w.x-=1;
            u.veil=true;check(!tail(),'숨은 시전자');u.veil=false;
            const prev=u.buffs.atk;u.buffs.atk={...prev};check(!tail(),'바뀐 강화');u.buffs.atk=prev;w.attire=r;
          }
        }
      }
      const cut=['early','late'].includes(mode);
      check(a.cut===cut&&taps.length===(cut?mode==='early'?0:big?4:2:c.S.tempo.count),'중단과 타수 '+taps.length);
      check(a.taps.every((b,i)=>b.i===taps[i].i&&['hits','blocks'].every(k=>b[k].map(h=>h.id).join()===taps[i][k].join())),'매 타격');
      if(mode==='shield')check(taps.every(b=>b.blocks.length===5&&!b.hits.length),'흡수');
      if(mode==='leave')check(taps[0].hits.length===5&&taps.at(-1).hits.length===4,'이탈');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length&&!frame(),'끝');
      if(gear()){
        const held=(step=0,pose='',fronts=[false,true])=>pixels(()=>{
          const r=gear();if(r)for(const front of fronts)M.dress(g,r,w,v,88,72,front,'mar_6',pose,step,2);
        });
        w.t=1;w.hit=w.lunge=null;
        const idle=held();check(idle&&held(0,'',[false])&&held(0,'',[true]),'몸 뒤 꼬리와 앞 장식');
        w.t=.5;check((held(1)===held(2))===v.calmN,'걸음');w.t=1;
        u.veil=true;check(!held(),'은신');u.veil=false;check(held()===idle,'다시 보임');
        if(['full','calm','lite'].includes(mode)){
          u.busy=0;u.gauge=100;m.attack(u,foes[0]);v.handle(m.drain());
          check(w.lunge,'평타');w.lunge.t=.5;
          const swing=held(0,'atk');
          const point=(dx,dy)=>{
            w.lunge={dx,dy,t:.5};held(0,'atk');
            const pix=g.getImageData(0,0,v.W,v.H).data;
            let x=0,y=0;
            for(let j=3;j<pix.length;j+=4){
              x+=(Math.floor(j/4)%v.W-88)*pix[j];y+=(Math.floor(j/4/v.W)-72)*pix[j];
            }
            return [Math.sign(x),Math.sign(y)];
          };
          if(!v.calmN)check(point(side,0)[0]===side&&point(0,-1)[1]===-1&&point(0,1)[1]===1,'평타 방향');
          w.lunge=null;check((held(0,'atk')===swing)===v.calmN,'휘두르기');
          m.hurt(u,12,foes[0],{type:'phys'});v.handle(m.drain());check(w.hit,'피격');
          w.hit.t=.5;const hit=held(0,'hit');w.hit=null;check((held(0,'hit')===hit)===v.calmN,'거두기');
        }
        if(mode==='dead')u.dead=true;
        else if(mode==='end')m.result='win';
        else if(mode==='reset')v.skReset();
        else if(mode==='replace')u.buffs.atk={...u.buffs.atk};
        else if(mode==='expire')u.buffs.atk.t=0;
        else{
          if(mode==='recast'){
            u.gauge=u.uc=100;u.cd={};u.busy=0;check(s.cast(),'다시 쓰기');v.handle(m.drain());
            check(gear().a===a,'앞서 받은 강화');
            m.t+=1.1;m.seqTick(1.1);v.skClock();v.handle(m.drain());check(gear().a!==a,'새 강화');
          }
          delete u.buffs.atk;
        }
        check(!gear()&&!held(),'강화 끝');
      }
      cases++;
    }
    return [cases,D.skfx.stat.err,D.skfx.stat.over,before===JSON.stringify(save)];
  });
  L.assert(result.join()==='100,0,0,true','세 발자국, 갑옷 꼬리와 공격 강화, 저장 '+result);
  await require('./skill-replay')(page,shot,L,'crong',[5,7,8,10,11,12,13,14,15,16,18,20,24,28],(mark,labels)=>{
    if(mark===20)L.assert(labels[0].includes('4타씩 · 4명 1칸 밀침')&&labels[1].includes('8타씩 · 4명 2칸 밀침'),'네 타와 여덟 타');
  });
};
