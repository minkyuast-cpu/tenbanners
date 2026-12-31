// 찌르기는 직선 끝까지 가지만 빈칸이 없으면 돌파하지 않는다. 떨어진 방어는 쓴 이에게만 남는다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'inf',hero:'puss'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,save=JSON.stringify(D.G.save);
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    let count=0,paths=0;
    const rays=new Set(),paint=g.drawImage.bind(g),begin=g.beginPath.bind(g);
    g.beginPath=function(){paths++;begin();};
    // 찌르기가 한꺼번에 들어와도 서로 다른 각도로 찍힌 긴 칼자국을 센다.
    g.drawImage=function(img,x,y,width,height){
      if(width>height*5){
        const r=g.getTransform();
        rays.add(Math.round(Math.atan2(r.b,r.a)*100));
      }
      paint(img,x,y,width,height);
    };
    for(const big of [false,true])for(const right of [false,true])
      for(const mode of ['full','inherit','blocked','down','miss','shield','kill','cap','lite','calm','auto','batch','cancel','cut','expire','dispel','veil','replace']){
        if(!big&&mode==='cut')continue;
        const id=D.wiUlt('puss',big),key=mode==='inherit'?D.ascUltSk(id):id;
        const s=D.skillSample('inf',D.WI.puss,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
        const check=(ok,msg)=>{if(!ok)throw Error([key,right,mode,msg].join(' '));};
        const foes=m.live('enemy');
        if(mode==='miss')foes.forEach((o,i)=>m.moveTo(o,i+2,1));
        if(mode==='shield')foes.forEach(o=>o.buffs.shd={t:5,p:1e6});
        if(mode==='blocked'){
          const o=D.enemySpec('goblin',50,{x:9,y:4});o.hp=o.mhp*=8;m.add(o);
        }
        if(right){
          m.units.forEach(o=>m.unplace(o));
          m.units.forEach(o=>{o.side=o.side==='ally'?'enemy':'ally';o.x=10-o.x;m.place(o);});
        }
        v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
        v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.sfx=()=>{};
        v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();u.busy=0;
        const down=mode==='down',w=v.vu[u.id];
        check(m.cast(u,key,{x:u.x+(down?0:right?-1:1),y:u.y+(down?1:0)},true),'시전');
        const start=m.drain(),e=start.find(e=>e.t==='skill'&&e.sk===key),q=e.qid;
        v.handle(start);const a=v.skSeq[q].foil;
        check(a.big===big&&a.angle===(down?Math.PI/2:right?Math.PI:0)&&a.len===(down?64:big?96:80)&&D.SKFX[id].motion,'방향과 길이');
        check(e.dur===(big?.382:.05),'박자');
        if(mode==='kill'||mode==='cap')u.gauge=mode==='kill'?0:100;
        let jump,open=false,gain=0;
        const taps=[];
        function verify(ev){
          for(const e of ev){
            if(e.qid===q&&(e.t==='beat'||e.t==='ultPulse'))taps.push([]);
            if(e.t==='hit'&&e.by===u.id&&e.v>0&&e.type!=='reflect')taps.at(-1).push(e.id);
            if(e.t==='buff'&&e.id===u.id&&e.s==='def'&&e.p<0)open=mode!=='replace';
            if(e.t==='gauge'&&e.id===u.id&&e.v>0&&e.by===u.id)gain=e.v;
            if(e.t==='leap'&&e.dash&&e.id===u.id)jump=[e.x*16+8,e.y*16+14];
          }
          check(JSON.stringify(a.jabs.map(b=>b.hits.map(h=>h.id)))===JSON.stringify(taps),'피해 '+taps.length);
          check(!!a.open===open&&!!M.worn(v,w,'splinter')===open,'방어 감소');
          check(!foes.some(f=>v.vu[f.id].splinter),'적에게 없는 빈틈');
          check(String(a.land)===String(jump)&&a.gain===gain,'돌파와 게이지');
          if(taps.length<(big?9:1))check(a.end==null&&!open&&!jump,'찌르기 도중');
          if(ev.some(e=>e.t==='beat'))check(a.end===v.gclk,'도착 순간');
        }
        function draw(fn,on){
          g.clearRect(0,0,v.W,v.H);fn();
          check(g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          check(g.getImageData(0,0,v.W,v.H).data.some(x=>x)===on,'그림 '+m.t);
        }
        const parts=v.skfx.filter(p=>p.a===a);check(parts.length===2,'칼과 발밑');
        function finished(fn){
          const prev=m.result;
          for(const result of ['win','lose']){m.result=result;draw(fn,false);}
          m.result=prev;
        }
        function render(){
          paths=0;rays.clear();
          for(const p of parts){
            const paintPart=()=>D.skfx.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
            draw(paintPart,!a.cut);
            if(mode==='full')finished(paintPart);
          }
          check(paths<40,'한 화면 그림 경로 '+paths);
          if(!a.cut)check(rays.size===(big?taps.length:0),'갈라지는 칼자국 '+rays.size);
          if(!taps.length&&mode==='full'){
            const wind=()=>M.solo.puss.scene(g,{foil:a});
            draw(wind,true);finished(wind);
          }
        }
        verify(start);render();
        const dt=mode==='batch'?.46:.05;
        for(let i=1;i*Math.min(dt,.25)<2.45;i++){
          if(i===1&&mode==='cancel'||i===4&&mode==='cut')u.dead=true;
          if((mode==='kill'||mode==='cap')&&i===(big?8:1))foes[0].hp=1;
          m.t=i*dt;m.seqTick(dt);const ev=m.drain();
          // 같은 묶음 뒤에서 똑같은 약화를 새로 받으면 앞의 칼질과는 관계가 없다.
          if(mode==='replace'&&ev.some(e=>e.t==='beat')){
            const loss=ev.find(e=>e.t==='buff'&&e.id===u.id&&e.s==='def');
            check(loss&&loss.p===-40,'교체 전 약화');
            ev.push({...loss});u.buffs.def={...u.buffs.def};
          }
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);verify(ev);
          if(m.t<.53||ev.some(e=>e.t==='beat'))render();
          if(a.cut)check(!v.ultDim&&!w.cast&&!v.scenes.length,'시전 중단');
          if(mode==='full'&&big&&m.t===1){
            const p=v.scenes[0],salute=()=>p.motion(g,p,.45,v);
            draw(salute,true);finished(salute);delete u.buffs.def;draw(salute,false);u.buffs.def=a.open;
          }
        }
        check(a.cut===(mode==='cancel'||mode==='cut')&&taps.length===(mode==='cancel'?0:mode==='cut'?3:big?9:1),'타수와 중단 '+taps.length);
        if(mode==='full')check(taps.every(b=>b.length===5)&&!!jump===big,'다섯 명과 돌파');
        if(mode==='blocked')check(!jump,'막힌 길');
        if(mode==='miss'||mode==='shield'||down)check(taps.every(b=>!b.length),'빈칸과 보호막');
        if(mode==='kill'||mode==='cap')check(gain===(mode==='cap'?0:big?40:30),'처치 보너스 '+gain);
        check(!v.skSeq[q]&&!v.skfx.some(p=>p.a===a)&&!v.scenes.length,'마무리');
        if(mode==='replace')check(!a.open&&!M.worn(v,w,'splinter'),'뒤의 약화로 교체');
        else if(!a.cut){
          const r=M.worn(v,w,'splinter');
          check(a.open.p===-40&&a.open.t===(big?5:6)&&r.a===a,'가호의 주인과 시간');
          for(const step of [0,1,2])draw(()=>M.dress(g,r,w,v,88,72,true,'inf_6',step===2?'atk':'',step,1),true);
          const trace=()=>M.dress(g,r,w,v,88,72,true,'inf_6','atk',1,1);
          if(mode==='full')finished(trace);
          if(mode==='expire')a.open.t=0;
          else if(mode==='dispel')delete u.buffs.def;
          else if(mode==='veil')u.veil=true;
          else u.buffs.def={...a.open};
          draw(trace,false);
          check(!M.worn(v,w,'splinter'),'가호 교체와 종료');
        }
        count++;
      }
    return [count,D.skfx.stat.err,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='70,0,true','직선 찌르기, 방어 감소, 양쪽과 계승, 저장 '+report);
  await require('./skill-replay')(page,shot,L,'puss',[5,6,7,8,9,10,11,12,14,16,19,22,30],(mark,labels)=>{
    if(mark===9)L.assert(labels[0].includes('5명 명중')&&labels[1].includes('9타씩'),'다섯 명에게 한 번과 아홉 번');
  });
};
