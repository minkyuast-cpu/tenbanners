// 가위와 종이의 사이 타격, 마지막 바위가 실제로 깎은 게이지와 밀린 칸을 대조한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'cle',hero:'wusong'});await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0,peak=0,paths=0;
    const begin=g.beginPath;
    g.beginPath=function(){paths++;begin.call(this);};
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','cancel','resist','empty','block','lite','calm','auto','batch']){
        const base=D.wiUlt('wusong',big),key=mode==='inherit'?D.ascUltSk(base):base;
        const s=D.skillSample('cle',D.WI.wusong,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const [enemy,back]=m.live('enemy');
        if(mode==='block')m.moveTo(back,enemy.x+1,enemy.y);
        if(mode==='resist')enemy.role='boss';
        if(mode==='empty')enemy.gauge=0;
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=m.w-o.x-1;m.place(o);});
        }
        const startX=enemy.x;
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=124;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();check(s.cast(),'시전');
        const start=m.drain(),q=start.find(e=>e.t==='skill'&&e.sk===key).qid;
        v.handle(start);const a=v.skSeq[q].fold;
        check(a.big===big&&!a.rock&&!a.taps.length&&D.SKFX[base].motion,'발동 전');
        let beats=0,hits=0;
        function draw(){
          paths=0;
          g.clearRect(0,0,v.W,v.H);let n=0;
          for(const p of v.skfx)if(p.a===a){
            D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);n++;
          }
          check(n===2&&g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          peak=Math.max(peak,paths);
          const pixels=g.getImageData(0,0,v.W,v.H).data;
          check(pixels.some(x=>x)===(!a.cut&&!m.result),m.result?'승패 뒤 그림':'중단 뒤 그림');
          if(!m.result&&a.rock&&a.rock.at===v.gclk&&mode==='full'){
            // 바위와 주먹이 맞닿을 때 작은 불꽃만 남아도 통과하지 않게 한다.
            let area=0;
            for(let i=3;i<pixels.length;i+=4)if(pixels[i]>192)area++;
            check(area>(big?1700:1300),'결정타 크기 '+area);
          }
        }
        for(let i=1;i<=46;i++){
          if(mode==='cancel'&&i===6)u.dead=true;
          m.t=i/20;
          if(mode==='batch'&&i===1)m.seqFlush();else m.seqTick(.05);
          const events=m.drain();
          v.time=m.t;v.skClock();v.handle(events);v.skFrame(.05);
          const taps=events.filter(e=>e.qid===q&&(e.t==='beat'||e.t==='ultPulse'));
          beats+=taps.length;hits+=events.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).length;
          check(a.taps.length===beats&&a.taps.filter(t=>t.id===enemy.id).length===hits,'판정 수 '+i);
          for(const t of a.taps.slice(beats-taps.length)){
            check(t.at===v.gclk&&t.x===startX*16+8&&Math.cos(t.angle)===(right?-1:1),'타격 시각과 방향');
            if(!t.last){check(!t.loss&&!t.end,'바위 전');continue;}
            const loss=events.find(e=>e.t==='gauge'&&e.id===enemy.id&&e.by===u.id&&e.v<0);
            check(a.rock===t&&t.loss===(loss?-loss.v:0)&&t.loss===(mode==='empty'?0:(big?50:40)/(mode==='resist'?2:1)),'게이지');
            const distance=big&&mode!=='resist'&&mode!=='block'?2:0;
            check(enemy.x===startX+(right?-distance:distance)&&!!t.end===!!distance,'밀린 거리');
            if(distance)check(t.end.join()===[enemy.x*16+8,enemy.y*16+8].join(),'도착점');
          }
          check(a.cut===(mode==='cancel'&&i>=6),'중단');
          if(a.cut)check(!a.rock&&!v.ultDim&&!v.vu[u.id].cast,'중단 뒤 자세');
          if(i===1||i===6||taps.length||i===18||mode==='full'&&i===23){
            draw();
            const prev=m.result;
            for(const end of ['win','lose']){m.result=end;draw();}
            m.result=prev;
          }
        }
        check(beats===(a.cut?(big?2:1):(big?5:3))&&hits===beats,'연타 수');
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save),peak];
  });
  const paths=result.pop();L.assert(paths>0&&paths<40,'주 화면 경로 '+paths);
  L.assert(result.join()==='40,0,true','가위, 종이, 바위, 게이지와 밀기, 중단, 계승과 저장 '+result);
  await page.evaluate(()=>{DS.skillPair('wusong');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [5,6,7,8,9,10,12,13,15,17]){
    const info=await page.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(info.fit,'화면 너비 '+mark);
    if(mark===15)L.assert(info.labels[0].includes('3연타')&&info.labels[1].includes('5연타 · 2칸 밀침'),'세 타와 다섯 타');
    await shot('tiger-'+mark);
  }
};
