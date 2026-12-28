// 한 발의 조준과 관통, 실제로 남은 표식과 가호만 그리는지 확인한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await page.evaluate(()=>{DS.G.save=DS.newSave('한울','arc');});
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let n=0;
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','auto','lite','calm','cancel','cut','flee','boss','move','batch','strong','immune','lost','cleanse','reset','veil','empty','death','far']){
        const id=D.wiUlt('akai',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const s=D.skillSample('arc',D.WI.akai,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv),foes=m.live('enemy');
        if(right){
          m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
          m.moveTo(u,9,4);u.face=-1;
        }
        const foe=foes[0],allies=m.units.filter(o=>o.side===u.side);
        if(mode==='far'){m.moveTo(foe,right?1:9,2);}
        if(mode==='boss')foe.role='boss';
        v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);
        const a=v.skSeq[q].glass,fx=v.skfx.filter(o=>o.a===a),w=v.vu[foe.id];
        check(a.big===big&&a.end==null&&fx.length===2&&D.SKFX[id].motion,'발사 전');
        check(a.span===(big?1.16:.62)&&a.tid===foe.id&&a.s===(right?-1:1),'조준 방향과 박자');
        function draw(fn){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          const pixels=g.getImageData(0,0,v.W,v.H).data;
          let sum=0;for(let j=3;j<pixels.length;j+=4)sum+=pixels[j]*(j+1);
          return sum;
        }
        function render(){
          return fx.map(p=>draw(()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
        }
        const first=render();check(first.every(Boolean),'총과 조준경');
        if(mode==='strong'){
          foe.st.mark={t:20,p:41,by:'other'};
          allies.forEach(o=>o.buffs.def={t:18,p:50});
        }
        if(mode==='immune')foe.fx={immune:{mark:true}};
        if(mode==='empty')foe.gauge=0;
        if(mode==='death')foe.hp=1;
        if(mode==='veil'){
          foe.veil=true;check(!render().some(Boolean),'숨은 적의 자리');foe.veil=false;
        }
        const delay=mode==='batch'?1.36:0;
        let pulls=0;
        for(let i=1;i<=53;i++){
          if(mode==='cancel'&&i===1||mode==='cut'&&i===Math.ceil((a.go+.04)/.05))u.dead=true;
          if(mode==='lost'&&i===4)foe.dead=true;
          if(mode==='move'&&i===2){m.moveTo(u,1,2);v.vu[u.id].x=u.x;v.vu[u.id].y=u.y;}
          if(mode==='flee'&&i===4){
            m.moveTo(foe,6,1);w.x=foe.x;w.y=foe.y;
            check(render()[1]!==first[1],'달아나는 적을 겨눈다');
          }
          const dt=i===1?.05+delay:.05;
          m.t=.05*i+delay;m.seqTick(dt);
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(dt);
          if(a.cut&&events.length){
            check(a.end==null&&!v.ultDim&&!v.vu[u.id].cast&&!v.scenes.length,'중단 뒤');
            check(!render().some(Boolean),'중단하면 그림도 멈춘다');
          }
          if(mode==='full'&&i===Math.ceil((a.go+.08)/.05))check(a.fired&&render().every(Boolean),'날아가는 은탄');
          if(!events.some(ev=>ev.t==='beat'&&ev.qid===q))continue;
          pulls++;
          check(a.end===v.gclk&&a.hit&&a.hit.x===w.x*16+8&&a.hit.y===w.y*16+7,'맞는 자리');
          check(events.filter(h=>h.t==='hit'&&h.by===u.id&&h.id===foe.id).length===1,'정확히 한 발');
          const drain=events.find(h=>h.t==='gauge'&&h.by===u.id&&h.id===foe.id&&h.v<0);
          check(a.drain===(drain?-drain.v:0),'깎인 게이지');
          const got=events.filter(h=>h.t==='buff'&&h.s==='def'&&h.p===20).map(h=>h.id);
          check(got.join()===a.friends.join()&&(!big||mode==='strong'||right||mode==='move'||got.length>0),'아군 방패 '+a.friends);
          check(!!M.worn(v,w,'seam')===!['immune','strong','death'].includes(mode),'표식');
          check(!!M.worn(v,w,'smudge')===(mode!=='death'),'공격 약화');
          check(render()[1],'탄환이 깨지는 순간');
          if(mode==='boss')check(foe.buffs.atk.p===(big?-20:-15)&&foe.st.mark.t===6,'우두머리의 저항');
          if(mode==='cleanse'&&big&&got.length){
            const p=v.scenes[0],finish=()=>p.motion(g,p,.31,v);
            check(draw(finish),'가호가 퍼진다');
            for(const id of got)delete m.byId[id].buffs.def;
            check(!draw(finish),'가호가 풀리면 방패도 사라진다');
          }
          if(mode==='reset')v.skReset();
        }
        const cancel=['cancel','cut','lost'].includes(mode);
        check(a.cut===cancel&&pulls===(cancel?0:1),'타격 수 '+pulls);
        check(!v.skSeq[q]&&!v.scenes.length&&!v.skq.length&&!v.skfx.some(p=>p.a===a),'마무리');
        function trace(body,slot,table,key,active){
          const r=M.worn(v,body,slot);
          check(!!r===(active&&mode!=='reset'),'남은 표시 '+slot);
          if(!r)return;
          check(draw(()=>M.dress(g,r,body,v,88,72,true,'','',0,1)),'표시 그림');
          if(right)body.u[table][key].t=0;
          else body.u[table][key]={...body.u[table][key]};
          check(!M.worn(v,body,slot),'교체와 만료 '+slot);
        }
        trace(w,'seam','st','mark',!cancel&&!['strong','immune','death'].includes(mode));
        trace(w,'smudge','buffs','atk',!cancel&&mode!=='death');
        for(const o of allies)trace(v.vu[o.id],'splinter','buffs','def',mode!=='cleanse'&&a.friends.includes(o.id));
        n++;
      }
    return [n,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='80,0,true','조준경과 은탄, 표식, 방패, 양쪽과 저장 '+report);
  await require('./skill-replay')(page,shot,L,'akai',[6,9,11,14,16,18,21,26],(mark,labels)=>{
    if(mark===21)L.assert(labels.every(t=>t.includes('1명 명중')&&t.includes('1명 표식')),'한 발과 표식');
  });
};
