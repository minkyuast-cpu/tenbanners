// 직선과 꺾인 길, 표적의 둔화와 실제로 밀린 칸을 따로 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion;
    D.G.save=D.newSave('한울','cav');
    const save=JSON.stringify(D.G.save),cv=document.createElement('canvas');
    const g=cv.getContext('2d',{willReadFrequently:true}),v=new D.View(cv);
    const modes=['full','straight','inherit','lite','low','calm','up','down','arena','batch','lost','leave',
      'early','late','shield','immune','strong','resist','boss','empty','replace','expire','over','reset','dead','omit'];
    let count=0,paths=0,peak=0;
    const begin=g.beginPath.bind(g);
    g.beginPath=()=>{paths++;begin();};
    const road=document.createElement('canvas'),beam=road.getContext('2d',{willReadFrequently:true});
    road.width=432;road.height=400;beam.translate(128,128);
    const stamps=[],image=beam.drawImage.bind(beam);
    beam.drawImage=(cv,x,y,w,h)=>{
      if(w>60)stamps.push(beam.getTransform());
      image(cv,x,y,w,h);
    };
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const id=D.wiUlt('taku',big),key=mode==='inherit'?D.ascUltSk(id):id;
      const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
      const s=D.skillSample('cav',D.WI.taku,key,mode!=='straight');
      let m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy');
      if(mode==='arena'){
        const duel=D.arenaDuel(u,u,{seed:15,hall:1,hpk:6});
        m=duel.sim;u=right?duel.B:duel.A;foes=[right?duel.A:duel.B];
        m.moveTo(duel.A,4,4);m.moveTo(duel.B,5,4);
      }else if(right){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-1-o.x;m.place(o);});
      }
      const dy=mode==='up'?-1:mode==='down'?1:0,dx=dy?0:right?-1:1,foe=foes[0];
      if(dy)foes.forEach((o,i)=>m.moveTo(o,u.x,u.y+(i+1)*dy));
      if(mode==='boss')foes.forEach(o=>o.role='boss');
      if(mode==='shield')foes.forEach(o=>o.buffs.shd={p:1e6,t:12});
      if(mode==='immune')foes.forEach(o=>o.fx={immune:{slow:true}});
      if(mode==='resist')foe.fx={stRes:.35};
      if(mode==='strong')foe.st.slow={t:40,p:60,by:'other'};
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:16,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.tele={};v.ultDim=null;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.uc=u.gauge=100;u.face=right?-1:1;
      check(m.cast(u,key,{x:u.x+dx,y:u.y+dy},true),'시전');
      const ev=m.drain(),tiles=ev.find(e=>e.t==='skill').tiles;v.handle(ev);
      const c=v.skLast[u.id],a=c.bank,w=v.vu[u.id],fx=v.skfx.filter(p=>p.a===a);
      const snare=o=>M.worn(v,v.vu[o.id],'snare'),last=a.path.at(-1);
      check(a.big===big&&fx.length===2&&!snare(foe)&&D.SKFX[id].motion,'출발');
      check(a.path.length===tiles.length*6+1&&a.path[0].x===u.x*16+8&&a.path[0].y===u.y*16+8,'첫 칸');
      check(last.x===tiles.at(-1)[0]*16+8&&last.y===tiles.at(-1)[1]*16+8,'끝 칸');
      check(a.path.every(h=>Number.isFinite(h.x+h.y+h.ang)),'바퀴 자국');
      function pixels(fn){
        g.clearRect(0,0,v.W,v.H);fn();check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복구');
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<pix.length;i+=4)sum+=pix[i]*(i%1993+1);
        return sum;
      }
      const draw=()=>pixels(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const first=draw(),taps=[],marks=[],push=[],angles=[];
      const car=fx.find(p=>p.k==='bankCar'),scene=v.scenes[0];
      check(car&&fx.some(p=>p.k==='bankRut'),'차와 바퀴 자국');
      function lights(){
        stamps.length=0;
        beam.clearRect(-128,-128,road.width,road.height);
        D.skfx.KINDS[car.k].draw(beam,car,0,v.time,v);
        if(!stamps.length)return;
        check(stamps.length===2,'전조등 두 개');
        const [l,r]=stamps;
        check(l.a===r.a&&l.b===r.b&&Math.hypot(l.e-r.e,l.f-r.f)>10*Math.hypot(l.a,l.b),'차체 양쪽 전조등');
        // 양쪽 등 앞을 실제로 비추고 두 갈래 사이에는 틈이 있어야 한다.
        if(!a.taps.length){
          const point=m=>m.transformPoint({x:42,y:6}),p=point(l),q=point(r);
          const alpha=(x,y)=>beam.getImageData(x,y,1,1).data[3];
          check(alpha(p.x,p.y)>50&&alpha(q.x,q.y)>50&&!alpha((p.x+q.x)/2,(p.y+q.y)/2),'갈라진 빛');
        }
        angles.push(Math.atan2(l.b*dx-l.a*dy,l.a*dx+l.b*dy));
      }
      function frame(){
        paths=0;
        const painted=pixels(()=>{
          for(const p of fx)D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
          if(scene){
            scene.draw(g,scene);
            if(scene.motion)scene.motion(g,scene,.55,v);
          }
          for(const o of foes)M.drawTraces(g,v.vu[o.id],v,88,72,'inf_6','',1,1);
        });
        peak=Math.max(peak,paths);check(paths<40,'한 화면 경로 '+paths);
        return painted;
      }
      function finish(){
        const old=m.result;
        // 같은 순간을 양쪽 결과로 다시 그린다. 앞 검사에서 제동쇠가 지워지므로 매번 복구한다.
        const saved=foes.map(o=>v.vu[o.id].snare);
        for(const result of ['win','lose']){
          m.result=result;check(!frame(),result+' 직후 남은 그림');
          foes.forEach((o,i)=>{const w=v.vu[o.id];w.snare=saved[i];w.traces=!!w.snare;});
        }
        m.result=old;
      }
      const watch=['full','straight','lite','low','calm'].includes(mode);
      if(watch){lights();check(frame(),'첫 화면');finish();}
      check(first,'첫 그림');u.veil=true;check(!draw(),'숨은 시전자');u.veil=false;
      let dash;
      for(let i=1;i<=48;i++){
        if(mode==='early'&&i===1||mode==='late'&&big&&i===4)u.dead=true;
        if(mode==='lost'&&i===2)foe.dead=true;
        if(mode==='leave'&&i===2)m.moveTo(foe,2,2);
        const dt=i===1&&mode==='batch'?.55:.05;
        m.t=mode==='batch'?m.t+dt:i/20;m.seqTick(dt);
        const list=m.drain().filter(e=>mode!=='omit'||e.t!=='status');
        for(const e of list){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse'))taps.push([]);
          if(e.t==='hit'&&e.type==='phys'&&e.v>0&&e.by===u.id)taps.at(-1).push(e.id);
          if(e.t==='status'&&e.s==='slow')marks.push(e.id);
          if(e.t==='knock'&&(v.vu[e.id].tx!==e.x||v.vu[e.id].ty!==e.y))push.push(e.id);
          if(e.t==='leap'&&e.id===u.id&&e.dash)dash=[e.x,e.y];
        }
        v.time=m.t;v.skClock();v.handle(list);v.skFrame(dt);
        if(watch&&i<=28){
          lights();frame();if(i%4===1||list.length)finish();
        }
        if(i===1&&!a.cut&&mode!=='batch')check((draw()===first)===v.calmN,'움직임 줄이기');
        if(!list.length)continue;
        if(a.cut){check(!w.cast&&!w.skp&&!v.ultDim&&!v.scenes.length&&!draw()&&!a.end,'중단');continue;}
        check(a.taps.length===taps.length&&a.taps.at(-1).at===v.gclk,'판정 시각');
        check(!!draw()===!(v.calmN&&a.end),'타격 화면');
        if(!a.end){check(!foes.some(snare),'마지막 타격 전');continue;}
        check(a.end===a.taps.at(-1)&&a.end.push.map(h=>h.id).join()===push.join(),'밀린 적');
        check(String(dash)===String(a.land),'착지');
        if(mode==='full'){
          check(!!a.corner===!right&&!!a.turn===!right,'꺾어 치기');
          check(taps.every(h=>h.length===(right?1:3)),'맞은 적 수');
          if(big){
            const p=v.scenes[0],tail=()=>pixels(()=>p.motion(g,p,.55,v));
            check(tail(),'물길');u.veil=true;check(!tail(),'은신');u.veil=false;
            if(!right)check(push.length===3&&a.end.push.every(z=>z.dx===16&&!z.dy),'세 명 한 칸씩');
          }
        }
      }
      if(watch){
        const sweep=Math.max(...angles)-Math.min(...angles);
        check(v.calmN?sweep===0:angles.length>15&&sweep>(a.corner?2.2:1.45),'전조등 회전 '+sweep);
      }
      const cut=mode==='early'||mode==='late'&&big;
      check(a.cut===cut&&a.taps.length===(cut?mode==='early'?0:2:big?4:1),'타수');
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skq.length&&!v.skfx.some(p=>p.a===a)&&!draw(),'여운 종료');
      check(a.taps.every((b,j)=>b.hits.map(z=>z.id).join()===taps[j].join()),'실제 타격');
      if(mode==='full')check(a.taps.map(z=>Math.round(z.at*20)).join()===(big?'2,3,5,6':'2'),'박자');
      if(mode==='straight')check(!a.corner&&taps.at(-1).length===5,'직선 다섯 명');
      if(mode==='empty'||mode==='shield')check(!taps.flat().length,'빈 땅과 보호막');
      if(mode==='boss')check(!push.length,'보스 밀침 저항');
      if(mode==='immune')check(!marks.length,'둔화 면역');
      if(mode==='lost'||mode==='leave')check(!taps.at(-1).includes(foe.id)&&!snare(foe),'범위 이탈');
      for(const o of foes){
        const marked=marks.includes(o.id)&&!(mode==='strong'&&o===foe);
        check(!!snare(o)===marked&&a.brakes.includes(o.id)===marked,'둔화 대상');
        if(marked)check(Math.abs(o.st.slow.t-(big?9:6)*(o.role==='boss'?.5:1)*(mode==='resist'&&o===foe?.65:1))<1e-5,'둔화 시간');
      }
      if(snare(foe)){
        const h=v.vu[foe.id],paint=step=>pixels(()=>M.drawTraces(g,h,v,88,72,'inf_6','',step,2));
        h.t=1;h.lunge=h.hit=null;const idle=paint(0);check(idle,'제동쇠');
        h.t=.5;check((paint(1)===paint(2))===v.calmN,'두 발');h.t=1;
        h.hit={t:.5};check((paint(0)===idle)===v.calmN,'피격');h.hit=null;
        if(['full','calm','arena'].includes(mode)){
          foe.busy=0;foe.gauge=100;m.attack(foe,u);v.handle(m.drain());
          check(h.lunge,'평타');h.lunge.t=.5;const bash=paint(0);h.lunge=null;
          check((paint(0)===bash)===v.calmN,'쇠줄 당기기');
        }
        foe.veil=true;check(!snare(foe),'숨기');foe.veil=false;check(snare(foe),'다시 보이기');
        if(mode==='over')m.result='win';
        else if(mode==='reset')v.skReset();
        else if(mode==='dead')foe.dead=true;
        else if(mode==='replace')foe.st.slow={...foe.st.slow};
        else if(mode==='expire'){
          m.units.forEach(o=>o.busy=1e6);
          for(let j=0;j<185;j++){
            m.tick(.05);m.drain();check(!!snare(foe)===!!foe.st.slow,'만료 '+j);
          }
        }else delete foe.st.slow;
        check(!snare(foe),'제동쇠 해제');
      }
      count++;
    }
    return [count,D.skfx.stat.err,D.skfx.stat.over,save===JSON.stringify(D.G.save),peak];
  });
  L.assert(report.slice(0,4).join()==='104,0,0,true'&&report[4]>0&&report[4]<40,
    '물길, 둔화, 제동쇠, 저장, 최대 경로 수 '+report);
  await require('./skill-replay')(page,shot,L,'taku',[5,6,7,8,9,10,12,14,17,21,28],(mark,labels)=>{
    if(mark===28)L.assert(labels[0].includes('3명 명중 · 3명 둔화')&&labels[1].includes('3명 · 4타씩 · 3명 1칸 밀침'),'세 명 둔화와 한 칸 밀침');
  });
};
