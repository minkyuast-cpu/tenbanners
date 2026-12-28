// 갈대 피리와 검은 가마. 타격할 때마다 명중한 칸을 확인하고, 추와 심지는 실제 상태가 풀릴 때 따로 걷는다.
'use strict';
module.exports=async(page,shot,L)=>{
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,cv=document.createElement('canvas'),v=new D.View(cv);
    const g=cv.getContext('2d',{willReadFrequently:true}),save=D.newSave('봄','mag'),before=JSON.stringify(save);
    const modes=['full','batch','boss','break','move','empty','shield','strong','cleanse','immune','again','half','swap','dead','end','hide','reset','auto','calm','lite','off','inherit'];
    let n=0;
    for(const big of [false,true])for(const right of [false,true])for(const mode of modes){
      const base=D.wiUlt('saruman',big),id=mode==='inherit'?D.ascUltSk(base):base;
      const check=(pass,label)=>{if(!pass)throw Error([id,right,mode,label].join(' '));};
      const s=D.skillSample('mag',D.WI.saruman,id,true),m=s.sim,u=m.byId[m.heroId];
      if(right){
        m.units.forEach(o=>m.unplace(o));
        m.units.forEach(o=>{o.x=m.w-1-o.x;o.side=o.side==='ally'?'enemy':'ally';m.place(o);});
      }
      const foes=m.live(right?'ally':'enemy'),t=foes[0],off=mode==='off',aborted=mode==='break';
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:19,pois:[],decor:[]});
      v.sim=m;v.skReset();v.time=0;v.vu={};v.ultDim=null;v.sfxT={};v.tele={};v.shake=0;
      for(const k of ['parts','rings','shapes','floats','lights','lines','projs'])v[k]=[];
      v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};
      v.onScreen=()=>!off;v.sfx=()=>{};v.lowFx=mode==='auto';v.lite=mode==='lite'||v.lowFx;
      v.calmN=mode==='calm';v.fxK=v.lite?.55:1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
      u.busy=0;check(right?m.cast(u,id,{x:4,y:4},true):s.cast(),'시전');v.handle(m.drain());
      const c=v.skLast[u.id],a=c.reed,w=v.vu[t.id],fx=v.skfx.filter(p=>p.a===a);
      const plan=M.beatTimes(c.S).map(x=>x+.4);
      check(a.big===big&&a.x===(right?4:6)&&a.y===4&&fx.length===(off?0:2)&&a.first===plan[0],'낙하 위치와 시간');
      function picture(fn){
        g.clearRect(0,0,176,144);fn();
        check(g.globalAlpha===1&&g.getTransform().isIdentity,'화면 복원');
        const px=g.getImageData(0,0,176,144).data;
        let sum=0;for(let i=3;i<px.length;i+=4)sum+=px[i]*(i%1009);
        return sum;
      }
      const layer=()=>picture(()=>fx.forEach(p=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v)));
      const gear=(step=0)=>picture(()=>M.drawTraces(g,w,v,88,72,'','',step,3));
      if(mode==='empty')foes.forEach((o,i)=>m.moveTo(o,i+1,1));
      if(mode==='boss')t.role='boss';
      if(mode==='shield')t.buffs.shd={p:1e6,t:8};
      if(mode==='immune')t.fx={immune:{slow:true,mark:true}};
      if(mode==='strong')t.st.mark={p:80,t:21,by:'other'};
      const pulses=[];let painted=false;
      for(let i=1;i<=90;i++){
        if(aborted&&i===4)u.dead=true;
        if(mode==='move'&&i===5)m.moveTo(u,u.x,1);
        const dt=mode==='batch'?.34:.05;
        m.t+=dt;m.seqTick(dt);v.time=m.t;v.skClock();
        const ev=m.drain();
        if(ev.some(e=>e.last)){
          if(mode==='again')ev.push({t:'status',s:'slow',id:t.id});
          if(mode==='cleanse')ev.push({t:'cleanse',id:t.id});
        }
        for(const h of ev){
          if(h.t==='beat'||h.t==='ultPulse'){
            check(m.t>=plan[pulses.length]-1e-5&&m.t<plan[pulses.length]+dt+.0001,'시각');
            pulses.push(0);
          }
          if(h.t==='hit'&&h.by===u.id&&h.v>0&&h.type==='magic')pulses[pulses.length-1]++;
        }
        v.handle(ev);v.skFrame(dt);
        if(i===2)check(!!layer()!==off&&!gear(),'타격 전');
        check(pulses.length===a.taps.length&&pulses.every((k,j)=>a.taps[j].hits.length===k),'타격마다 명중한 적');
        if(!a.end)continue;
        if(!painted){
          check(!!layer()!==off,'마지막 박자');
          if(mode==='full'&&big){
            const p=v.scenes[0];check(picture(()=>p.motion(g,p,.5,v)),'어깨에 내리는 관');
          }
          painted=true;
        }
      }
      check(pulses.length===(aborted?0:big?6:3)&&a.cut===aborted&&painted!==aborted,'전 타격');
      check(!v.skSeq[c.qid]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'끝동작 종료');
      const valid=!aborted&&!['empty','immune','cleanse'].includes(mode);
      const slow=()=>!!M.worn(v,w,'snare'),mark=()=>!!M.worn(v,w,'seam');
      check(slow()===(valid&&mode!=='again')&&mark()===(valid&&big&&mode!=='strong'),'두 상태 구별');
      if(slow()){
        check(t.st.slow.t===(big?12:9)*(mode==='boss'?.5:1),'둔화 시간');
        w.hit=w.lunge=null;w.t=1;
        const idle=gear();w.t=.5;const walk=gear(2);w.t=1;w.lunge={t:.5,dx:1,dy:0};
        check(idle>0&&(v.calmN?walk===idle&&gear()===idle:idle!==walk&&idle!==gear()),'이동과 공격');
        if(mode==='half'&&big){
          check(t.st.mark.t===8,'표식 시간');t.st.mark.t=0;
          check(slow()&&!mark(),'추만 남음');
        }
        if(mode==='swap'){t.st.slow={...t.st.slow};check(!slow(),'교체');}
        if(mode==='hide'){t.veil=true;check(!gear(),'숨음');t.veil=false;check(gear(),'나타남');}
        if(mode==='dead')t.dead=true;
        else if(mode==='reset')v.skReset();
        else if(mode==='end')m.result='win';
        else t.st={};
        check(!gear(),'남은 장비 없음');
      }
      n++;
    }
    return [n,D.skfx.stat.err,JSON.stringify(save)===before];
  });
  L.assert(result.join()==='88,0,true','갈대 피리와 가마, 추와 심지 '+result);
  await require('./skill-replay')(page,shot,L,'saruman',[7,10,13,16,19,23,26,30,35],(m,l)=>{
    if(m===35)L.assert(l[0].includes('3타씩')&&l[1].includes('6타씩')&&l[1].includes('표식'),'세 번과 여섯 번');
  });
};
