// 준비 동작으로 명중을 짐작하지 않고 실제 전투가 보낸 중간 타격과 끝 박자를 센다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'fly',hero:'honggildong'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const save=JSON.stringify(D.G.save),bad=[],modes={},counts={},samples=new Set();
    cv.width=192;cv.height=160;
    function run(id,aw,mode,enemy,inherit){
      const blade=id==='honggildong',base=D.wiUlt(id,aw),key=inherit?D.ascUltSk(base):base;
      const sample=D.skillSample(D.WI[id].cls,D.WI[id],key,true),sim=sample.sim,hero=sim.byId[sim.heroId];
      if(enemy){
        sim.units.forEach(u=>u.side=u.side==='ally'?'enemy':'ally');hero.face=-1;
      }
      const v=new D.View(cv);
      v.setScene(sim,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=104;v.cam={x:0,y:10};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};v.vu={};
      v.lite=mode==='lite'||mode==='auto';v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=mode==='lite'?.55:1;
      sim.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));sim.drain();v.skClock();
      if(!sample.cast())throw Error('첫 시전 '+key);
      const start=sim.drain(),cast=start.find(e=>e.t==='skill'&&e.sk===key);
      v.handle(start);
      const c=v.skSeq[cast.qid],track=c.story;
      const prefix=[key,mode,enemy].join('/');
      function check(ok,why){if(!ok)bad.push(prefix+' '+why);}
      let n=0,cut=false,actual=0,drawn=0,finish=false,returning=false;
      const drawnFx=new Set();
      // 짧은 화면의 실제 그림에서 수면 폭, 돛, 심청의 얼굴과 착수 지점을 찾는다.
      function coast(){
        const [ox,oy]=track.origin,pix=g.getImageData(0,0,192,160).data;
        let water=0,sail=0,face=0,head=0,spray=0,petals=0;
        for(let y=v.cam.y;y<v.cam.y+v.H;y++)for(let x=0;x<192;x++){
          const i=(y*192+x)*4,r=pix[i],g1=pix[i+1],b=pix[i+2],dx=(x-ox)*track.sign;
          if(pix[i+3]<190)continue;
          if(y===oy+7&&b-r>55)water++;
          if(y<oy-18&&dx<-32&&r>210&&g1>180&&b<180)sail++;
          if(r===255&&g1===207&&b===156){face++;head+=dx;}
          if(y<oy-16&&dx>0&&b>220&&g1>190)spray++;
          if(y<oy-3&&Math.abs(dx)>24&&r>180&&r-g1>35)petals++;
        }
        return {water,sail,face,x:head/face,spray,petals};
      }
      function step(events){
        for(const e of events){
          if(e.sk===key&&(e.t==='beat'||e.t==='ultPulse')){
            n++;
            if(blade){
              const slash=v.skfx.find(f=>f.k==='windCut'&&f.i===n-1);
              check(e.ids.length&&slash&&slash.hits.length===e.ids.length,'맞은 자리 '+n);
            }
            if(e.last)finish=true;
          }
          if(e.t==='seqEnd'&&e.cancel)cut=true;
          if(blade?e.t==='hit'&&e.by===hero.id:e.t==='heal')actual++;
        }
        check(track.n===n&&track.fin===finish,'박자 '+n);
        check(track.cancel===cut,'중단');
        g.clearRect(0,0,192,160);
        for(const f of v.skfx){
          if(f.a!==track)continue;
          if(f.k==='gatReturn'){
            check(finish,'귀환 시각');
            if(!returning&&f.t>.28){
              g.clearRect(0,0,192,160);
              D.skfx.KINDS.gatReturn.draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
              check(g.getImageData(0,0,192,160).data.some(a=>a!==0)===(mode==='auto'),'자동 절약 귀환');
              returning=true;
            }
            continue;
          }
          drawnFx.add(f.k);
          D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,f.x*16+8,f.y*16+8);
        }
        check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 상태');
        if(cut||drawn<n){
          const data=g.getImageData(0,0,192,160).data;
          const visible=data.some(a=>a!==0);
          check(visible!==cut,'그림 '+n);
          if(visible){
            if(mode==='full'&&!inherit&&!enemy)samples.add(cv.toDataURL());
            drawn=n;
          }
        }
        if(cut)check(!v.scenes.length,'중단 뒤 끝동작');
        if(!blade&&aw&&finish&&!cut&&!v.lite){
          check(track.origin[1]-40>=v.cam.y,'짧은 화면에서 연꽃이 잘림');
        }
      }
      if(blade){
        // 첫 박자 전 분신 얼굴의 실제 화면 위치를 센다. 절약 모드에서는 한 명만 남는다.
        const faces=[],ellipse=g.ellipse;
        g.ellipse=function(x,y,...args){
          if(this.fillStyle==='#ffcd96'&&this.globalAlpha>.85){
            const pt=this.getTransform().transformPoint({x,y});
            if(faces.every(p=>Math.hypot(p.x-pt.x,p.y-pt.y)>14))faces.push(pt);
          }
          ellipse.call(this,x,y,...args);
        };
        try{step(start);}finally{g.ellipse=ellipse;}
        const full=!v.lite&&!v.calmN;
        check(faces.length===(v.calmN?0:aw&&full?8:1),'분신 '+faces.length);
        const pixels=g.getImageData(0,0,192,160).data;
        let clouds=0;
        for(let i=0;i<pixels.length;i+=4){
          if(pixels[i]===149&&pixels[i+1]===215&&pixels[i+2]===255&&pixels[i+3]>224)clouds++;
        }
        check(full?clouds>(aw?300:60):!clouds,'구름 '+clouds);
      }else{
        step(start);
        const startSea=coast();
        check(startSea.water>120,'인당수 폭 '+startSea.water);
        if(!aw)check(startSea.sail>120&&startSea.face>4&&startSea.x<-15,'출항 '+JSON.stringify(startSea));
      }
      for(let i=0;i<84;i++){
        if(!blade&&i===11&&mode!=='cancel')sim.hurt(hero,1,sim.units.find(u=>u.side!==hero.side),{});
        if(mode==='cancel'&&n===1&&!cut){
          if(!blade&&aw)sim.moveTo(hero,hero.x,hero.y+2);
          else hero.dead=true;
        }
        sim.t+=1/30;v.time+=1/30;sim.seqTick(1/30);
        const events=sim.drain();v.skClock();v.handle(events);v.skFrame(1/30);
        step(events);
        if(!blade&&!cut){
          if(!aw&&i===17){
            const jump=coast();
            check(jump.face>4&&(v.calmN?jump.x<-15:jump.x> -12),'도약 '+JSON.stringify(jump));
          }
          if(i===(aw?51:35)){
            const end=coast();
            check(finish&&(aw?end.face>4&&end.petals>16:!end.face&&end.spray>24),'귀환 또는 물보라 '+JSON.stringify(end));
          }
        }
      }
      if(blade&&aw)check(returning===(!cut&&mode!=='calm'&&mode!=='lite'),'귀환 유무');
      check(actual>0&&drawnFx.size===2,'첫 타격 또는 회복');
      check(cut===(mode==='cancel')&&finish!==cut,'마지막');
      check(n===(cut?1:blade?aw?8:4:aw?4:2),'횟수 '+n);
      check(!v.skSeq[cast.qid]&&!v.skfx.some(f=>f.a===track),'여운 종료');
      if(!cut)counts[key]=n;
      modes[mode]=(modes[mode]||0)+1;
    }
    for(const id of ['honggildong','simcheong'])for(const aw of [false,true]){
      for(const mode of ['full','auto','lite','calm','cancel'])run(id,aw,mode,false,false);
      for(const enemy of [false,true])run(id,aw,'full',enemy,true);
    }
    return {bad:bad.slice(0,8),counts,modes,frames:samples.size,errors:D.skfx.stat.err,same:save===JSON.stringify(D.G.save)};
  });
  console.log(JSON.stringify(report));
  L.assert(!report.bad.length&&report.frames===18&&!report.errors&&report.same,'시전·중단·절약·양쪽 계승과 18개 박자');
  for(const id of ['honggildong','simcheong']){
    await p.evaluate(id=>{DS.skillPair(id);document.querySelector('.sg-pair [data-hold]').click();},id);
    await L.sleep(360);
    let prev=0;
    for(const i of [8,12,16,21]){
      const data=await p.evaluate(n=>{
        const el=document.querySelector('.sg-pair'),step=el.querySelector('[data-step]');
        for(let j=0;j<n;j++)step.click();
        return {lines:[...el.querySelectorAll('small')].map(v=>v.textContent),
          ok:el.scrollWidth<=el.clientWidth+1&&el.querySelectorAll('canvas').length>=2&&!DS.skfx.stat.err};
      },i-prev);
      prev=i;L.assert(data.ok,'세로 구도 '+id+' '+i);await shot(id+i);
      if(i===21)L.assert(data.lines[0].includes(id==='honggildong'?'4타':'2회')&&
        data.lines[1].includes(id==='honggildong'?'8타':'4회'),'도감과 판정 '+id);
    }
    await p.locator('.sg-pair [data-close]').tap();await L.sleep(360);
  }
};
