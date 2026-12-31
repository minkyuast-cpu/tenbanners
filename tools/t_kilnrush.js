// 고무 팔의 연타와 큰 불주먹. 실제 밀린 거리와 화상이 풀리는 순간을 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true}),save=D.G.save=D.newSave('한울','cle'),before=JSON.stringify(save);
    const modes=['full','early','mid','last','batch','inherit','arena','live','calm','lite','low','auto','preview','manual',
      'north','south','near','away','water','blocked','partial','off','shield','immune','boss','resist','strong','missing','later','dead','caster',
      'veil','kill','cleanse','replace','other','expire','reset','win'];
    let runs=0,peak=0,paths=0;
    for(const big of [false,true])for(const side of [1,-1])for(const mode of modes){
      const base=D.wiUlt('luffy',big),key=mode==='inherit'?D.ascUltSk(base):base;
      const check=(ok,msg)=>{if(!ok)throw Error([key,side,mode,msg].join(' '));};
      const s=D.skillSample('cle',D.WI.luffy,key,true);
      let m=s.sim,u=m.byId[m.heroId],foe=m.live('enemy')[0];
      if(mode==='arena'||mode==='live'){
        const spec=Object.assign(D.arenaSpec(save,'h'),{ult:base,wiShow:'luffy',wiShowA:big});
        const duel=D.arenaDuel(spec,spec,{seed:31,hall:true,hpk:6,live:mode==='live'});
        m=duel.sim;u=side>0?duel.A:duel.B;foe=side>0?duel.B:duel.A;
        m.moveTo(u,side>0?4:8,4);m.moveTo(foe,6,4);
      }else if(side<0){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      if(mode==='north'||mode==='south')m.moveTo(foe,u.x,u.y+(mode==='north'?-3:3));
      if(mode==='near')m.moveTo(foe,u.x+side,u.y);
      if(mode==='water')m.kind[u.y*m.w+u.x+side]='water';
      if(mode==='blocked'||mode==='partial'){
        const obstacle=m.units.find(o=>o.side===foe.side&&o!==foe);
        m.moveTo(obstacle,foe.x+side*(mode==='partial'?2:1),foe.y);
      }
      if(mode==='immune')foe.fx={immune:{burn:true}};
      foe.mhp=1e5;foe.hp=mode==='kill'?1:foe.mhp;
      if(mode==='shield')foe.buffs.shd={p:1e6,t:5};
      if(mode==='boss')foe.role='boss';
      if(mode==='resist')foe.fx={stRes:.5};
      if(mode==='strong')foe.st.burn={p:7,t:13,acc:0,by:'prior'};
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.skReset();v.sim=m;v.vu={};v.time=0;v.tele={};v.ultDim=null;v.shake=0;v.sfxT={};
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=224;v.H=cv.height=164;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>mode!=='off';
      v.liveDuel=mode==='live';v.lite=mode==='lite';v.lowFx=mode==='low';v.calmN=mode==='calm';v.fxK=v.lite?.55:1;v.sfx=()=>{};
      v.skillPreview=mode==='preview';if(v.skillPreview||mode==='auto')v.lite=v.lowFx=true;
      if(mode==='manual')v.fxK=.55;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();u.busy=0;u.gauge=u.uc=100;u.face=side;u.cd={};u.mp=u.mmp=999;
      if(mode==='live'||mode==='water')u.skills=[key];
      if(mode==='water'){
        const tile=u.y*m.w+u.x,ground=m.kind[tile];m.kind[tile]='water';
        check(!m.cast(u,key,foe,false)&&!m.sq.length,'물 위에서 시전 금지');
        v.handle(m.drain());check(!v.skfx.length&&!v.scenes.length,'물 위에서 그림 없음');
        m.kind[tile]=ground;
      }
      check(m.cast(u,key,foe,mode!=='live'),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.rush,fx=v.skfx.filter(p=>p.a===a),w=v.vu[foe.id],burn=()=>M.worn(v,w,'cinder');
      const count=big?100:20,span=big?1.14:.58,hits=[],origin=foe.x;
      check(c.id===base&&a.big===big&&a.target===foe.id&&D.SKFX[base].motion&&M.solo.luffy,'등록');
      const motion=D.SKFX[base].motion;
      check(big?D.awakeMotion(c.S)===motion&&motion.includes('불주먹'):motion.includes('고무 팔'),'기술 구경 동작 이름');
      check(a.times.length===count&&a.times.every((t,i)=>Math.abs(t-span*(i+1)/count)<.001),'박자');
      check(c.S.eff[0].m===(big?.75:.6)&&a.heat===(big?3:false),'피해와 화상');
      if(mode==='water'||mode==='full')check(a.wet===(mode==='water'),'물가');
      check(fx.length===(mode==='off'?0:v.calmN?1:2),'그림 수');
      check(M.compactCast(v)===['low','manual','calm','lite','auto'].includes(mode),'절약 모드');
      function pixels(draw){
        g.clearRect(0,0,v.W,v.H);draw();
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
        const px=g.getImageData(0,0,v.W,v.H).data;
        let sum=0;for(let i=3;i<px.length;i+=4)sum+=(px[i]+px[i-1])*(i%1399+1);
        return sum;
      }
      const paint=()=>pixels(()=>{
        let rects=0,curves=0;const raw=g.fillRect,start=g.beginPath;
        g.fillRect=function(){rects++;return raw.apply(this,arguments);};
        g.beginPath=function(){curves++;return start.apply(this,arguments);};
        try{for(const p of fx)X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);}
        finally{g.fillRect=raw;g.beginPath=start;}
        peak=Math.max(peak,rects);paths=Math.max(paths,curves);
      });
      if(mode==='full'){
        const fan=angle=>pixels(()=>M.solo.luffy.scene(g,{rush:a,h:.4,pulse:.5,a:angle}));
        check(fan(0)&&fan(0)!==fan(Math.PI/2),'되감는 바람 방향');
      }
      const first=paint();
      check(!!first===(mode!=='off'),'준비');
      for(let j=1;j<=64;j++){
        if(j===1&&mode==='early')u.dead=true;
        if(j===(big?23:12)&&mode==='last')foe.dead=true;
        if(j===5&&mode==='mid')u.dead=true;
        if(j===4&&mode==='away'){m.moveTo(foe,2,1);w.x=w.tx=2;w.y=w.ty=1;}
        const dt=j===1&&mode==='batch'?1.4:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain().filter(e=>mode!=='missing'||e.t!=='status');
        const done=ev.some(h=>h.t==='beat'&&h.last);
        if(mode==='later'&&done)ev.push({t:'statusEnd',s:'burn',id:foe.id});
        if(mode==='cleanse'&&done){
          foe.busy=0;check(m.cast(foe,'cure',foe,true),'정화');ev.push(...m.drain());
        }
        const beat=ev.some(e=>e.t==='beat'||e.t==='ultPulse');
        for(const e of ev){
          if(e.qid===c.qid&&(e.t==='beat'||e.t==='ultPulse')){
            check(e.ids.length===1&&e.ids[0]===foe.id,'표적');
            const t=span*(hits.length+1)/count;
            if(mode!=='batch')check(m.t>=t-.001&&m.t<t+dt+.001,'판정 시각 '+e.i);
            hits.push([]);
          }
          if(e.t==='hit'&&e.by===u.id&&e.v>0)hits.at(-1).push(e.id);
        }
        v.handle(ev);v.skFrame(v.gdt);
        if(!a.end)check(!burn(),'마지막에만 화상');
        if(j===1&&first&&!a.cut&&mode!=='batch'&&mode!=='kill')check((paint()===first)===v.calmN,'동작 줄이기');
        if(mode==='full'&&beat){
          check(paint()&&paint()!==first&&a.taps.length===hits.length,'명중');
          u.veil=true;check(!paint(),'시전자 은신');u.veil=false;
          foe.veil=true;check(!paint(),'표적 은신');foe.veil=false;
          if(a.end){
            const knock=a.end.push[0],saved={x:w.x,y:w.y,tx:w.tx,ty:w.ty,skid:w.skid};
            check(knock&&w.skid,'마지막 밀침');
            w.y+=.25;
            const mid=M.pushPoint(w,knock,a.end);
            check(mid.x===w.x*16+8&&mid.y===w.y*16+6,'발을 옮기던 중의 접점');
            w.x=w.tx;w.y=w.ty;
            // 팔과 바람을 뺀 앞쪽 그림에서 손마디가 붙은 곳과 누른 폭을 잰다.
            const front=fx.find(f=>f.L===1);
            const hand=age=>{
              const clock=v.gclk;v.gclk=a.end.at+age;
              pixels(()=>X.KINDS[front.k].draw(g,front,0,v.time,v));
              v.gclk=clock;
              const data=g.getImageData(0,0,v.W,v.H).data;
              let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
              for(let y=0;y<v.H;y++)for(let x=0;x<v.W;x++){
                const k=(y*v.W+x)*4;
                if(data[k+3]<220||data[k]<230||data[k+1]<150||data[k+2]<90)continue;
                left=Math.min(left,x*side);right=Math.max(right,x*side);
                top=Math.min(top,y);bottom=Math.max(bottom,y);
              }
              return {right,width:right-left,height:bottom-top};
            };
            const touch=hand(0),press=hand(.085),spring=hand(.19),back=hand(big?.42:.36);
            check(touch.width>20&&touch.right>=(w.x*16+8)*side,'마지막 주먹이 밀린 곳에 닿음');
            check(press.width<touch.width&&press.height>touch.height&&Math.abs(press.right-touch.right)<3,'손마디가 붙어서 납작해짐');
            check(spring.width>press.width&&back.width>0&&back.right<touch.right-20,'다시 펴지고 팔을 거둠');
            const landing=paint();
            w.x-=side;w.tx+=side;check(landing&&paint()===landing,'다음 밀침에 끌려가지 않는 타격');
            w.tx=saved.tx;w.skid=null;check(paint()===landing,'다시 걸어도 고정되는 끝점');
            Object.assign(w,saved);
          }
          if(big&&a.end){
            const p=v.scenes[0],finish=t=>pixels(()=>p.motion(g,p,t,v));
            check(finish(.23)&&finish(.23)!==finish(.7),'불씨 낙하');
            for(const k of ['calmN','lite','lowFx']){
              v[k]=true;check(!finish(.23),k+' 끝동작 생략');v[k]=false;
            }
            v.skillPreview=v.lowFx=v.lite=true;
            check(finish(.23),'구경 중 자동 절약에서 마무리');
            v.fxK=.55;check(!finish(.23),'구경 중 직접 줄인 효과 생략');
            v.fxK=1;v.skillPreview=v.lowFx=v.lite=false;
          }
        }
        if(['full','preview','manual','shield','near','water','north','south'].includes(mode)&&j<42)paint();
        if(mode==='calm'&&done){
          const freeze=paint();v.gclk+=.15;
          check(freeze&&freeze===paint(),'동작 줄이기 명중 뒤 고정');v.gclk-=.15;
        }
        if(mode==='away'&&j>=4&&beat)check(a.taps.at(-1).x===40&&a.taps.at(-1).y===22,'이동한 자리');
      }
      runs++;
      check(!v.skSeq[c.qid]&&!v.scenes.length&&!v.skfx.some(p=>p.a===a)&&!v.tele['q'+c.qid],'연출 회수');
      check(a.taps.length===hits.length&&a.taps.every((b,i)=>b.hits.map(h=>h.id).join()===hits[i].join()),'실제 명중 수');
      if(['early','mid','last','kill'].includes(mode)){
        check(a.cut&&!a.end&&!v.ultDim&&!c.v.cast&&!c.v.skp&&!burn()&&!paint(),'중단 '+hits.length);
        check(hits.length<count,'끊긴 박자');continue;
      }
      check(!a.cut&&a.end&&a.taps.length===count&&a.taps.filter(b=>b.main).length===5,'끝 박자');
      if(mode==='shield')check(!hits.flat().length&&a.taps.every(b=>b.blocks.length)&&!a.lit.length,'방패가 막은 피해');
      if(['full','batch','water','boss','shield','blocked','partial'].includes(mode)){
        const distance=foe.x-origin;
        check((a.end.push[0]?.dx||0)===distance*16,'밀린 칸');
        if(mode==='blocked'||mode==='boss')check(!distance&&!a.end.push.length,'막힌 길');
        if(mode==='partial')check(distance===side,'한 칸만 남은 길');
        if(mode==='full')check(distance===side*(big?2:1)&&a.lit.filter(Boolean).length===5,'밀침과 다섯 묶음');
      }
      if(!big||['missing','later','strong','immune','cleanse'].includes(mode)){check(!burn(),'화상 없음');continue;}
      check(burn()&&burn().a===a&&burn().full===foe.st.burn.t&&burn().full===(['boss','resist'].includes(mode)?3:6),'화상 시간');
      if(['full','calm','lite','low','auto','manual','preview','inherit','arena','live'].includes(mode)){
        foe.face=-side;w.hit=w.lunge=null;
        const art=(pose='',step=0)=>pixels(()=>M.drawTraces(g,w,v,95,78,'',pose,step,3));
        const sig=[art(),art('',1),art('',2)];
        foe.gauge=100;foe.busy=0;m.attack(foe,u);v.handle(m.drain());
        check(w.lunge,'평타');w.lunge.t=.5;sig.push(art('atk'));w.lunge=null;
        m.hurt(foe,3,u,{type:'phys'});v.handle(m.drain());check(w.hit,'피격');w.hit.t=.5;sig.push(art('hit'));
        check(sig[0]&&new Set(sig).size===(v.calmN?1:5),'양발과 평타, 피격 '+sig);
      }
      if(mode==='veil'){foe.veil=true;check(!burn(),'숨기');foe.veil=false;check(burn(),'다시 보임');}
      if(mode==='caster'){u.dead=true;check(burn(),'시전 뒤에 남은 화상');}
      if(mode==='win')m.result='win';
      else if(mode==='reset')v.skReset();
      else if(mode==='expire'){
        m.units.forEach(o=>o.busy=1e6);
        for(let j=1;j<=132;j++){
          m.tick(.05);m.drain();
          check(!!burn()===!!foe.st.burn,'실제 만료 시점 '+j);
        }
      }else if(mode==='replace')foe.st.burn={...foe.st.burn};
      else if(mode==='other')m.addStatus(foe,'burn',15,7,'other');
      else if(mode==='dead')foe.dead=true;
      else delete foe.st.burn;
      check(!burn(),'해제');
    }
    return [runs,modes.length*4,X.stat.err,X.stat.over,JSON.stringify(save)===before,peak,paths];
  });
  L.assert(report[0]===report[1]&&report.slice(2,5).join()==='0,0,true'&&report[5]<=110&&report[6]<=40,'고무 팔과 불주먹 '+report);
  await require('./skill-replay')(page,shot,L,'luffy',[5,6,7,8,9,10,11,13,15,16,17,19,22,25],(n,t)=>{
    if(n===19)L.assert(t[0]==='20연타 · 1칸 밀침'&&t[1]==='100연타 · 2칸 밀침','고무 팔과 불주먹 '+t);
  });
};
