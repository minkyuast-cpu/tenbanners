// 시전 때 이미 날아오는 세 돌과 각성의 사이 세 타. 돌추와 칼 표식은 실제로 걸린 사람만 지닌다.
'use strict';
module.exports=async(page,shot,L)=>{
  const summary=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv),g=cv.getContext('2d',{willReadFrequently:true});
    D.G.save=D.newSave('한울','mar');
    const before=JSON.stringify(D.G.save);
    let n=0,paths=0,peak=0;
    const begin=g.beginPath;
    g.beginPath=function(){paths++;return begin.call(g);};
    for(const big of [false,true])for(const enemy of [false,true])
      for(const mode of ['full','inherit','calm','lite','batch','early','late','move','immune','strong','boss','clean','away','off','veil','expire','replace','dead','win','lose','reset']){
        const key=D.wiUlt('nelson',big),id=mode==='inherit'?D.ascUltSk(key):key;
        const s=D.skillSample('mar',D.WI.nelson,id,true),m=s.sim,u=m.byId[m.heroId],foes=m.live('enemy'),foe=foes[0];
        const check=(ok,msg)=>{if(!ok)throw Error([id,enemy,mode,msg].join(' '));};
        if(enemy)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
        if(mode==='boss')foe.role='boss';
        if(mode==='immune')foe.fx={immune:{slow:true}};
        if(mode==='strong')foe.st.mark={t:16,p:34,by:'other'};
        if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',pois:[],decor:[],seed:42});
        v.skReset();v.sim=m;v.time=0;v.vu={};v.tele={};v.ultDim=null;
        for(const k of ['parts','rings','floats','shapes','lights','lines','projs'])v[k]=[];
        v.W=cv.width=192;v.H=cv.height=152;v.k=v.spd=1;v.cam={x:0,y:0};
        v.sfx=()=>{};v.onScreen=()=>mode!=='off';v.lite=mode==='lite';v.fxK=v.lite?.55:1;v.calmN=mode==='calm';
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));m.drain();v.skClock();
        check(s.cast(),'시전');v.handle(m.drain());
        const c=v.skLast[u.id],a=c.ore,w=v.vu[u.id],z=v.vu[foe.id],fx=v.skfx.filter(p=>p.a===a),times=M.beatTimes(c.S);
        check(a.big===big&&fx.length===(mode==='off'?0:2)&&D.SKFX[key].motion,'전용 동작');
        function pixels(fn){
          g.clearRect(0,0,192,152);fn();
          check(g.getTransform().isIdentity&&g.globalAlpha===1,'그림 복구');
          const rgba=g.getImageData(0,0,192,152).data;
          let sum=0;for(let i=3;i<rgba.length;i+=4)sum+=(rgba[i]+rgba[i-1])*(i%1361+1);
          return sum;
        }
        const paintFx=()=>fx.filter(p=>v.skfx.includes(p)).forEach(p=>X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v));
        const draw=()=>pixels(paintFx);
        // 바닥, 운석, 시전자의 돌, 각성 검, 발의 추와 표식까지 한 번에 센다.
        function scene(){
          paintFx();
          for(const p of v.scenes){p.draw(g,p);if(p.motion&&a.end)p.motion(g,p,.76,v);}
        }
        function all(){
          paths=0;
          pixels(()=>{
            scene();
            for(const o of foes)M.drawTraces(g,v.vu[o.id],v,96,76,'','hit',1,1);
          });
          peak=Math.max(peak,paths);
        }
        // 종료 직후 그림 시계가 멈춘 채로 같은 장면을 다시 그린다.
        function stopped(){
          const prev=m.result;
          for(const result of ['win','lose']){
            m.result=result;
            check(!pixels(scene),result+' 잔상');
            if(a.end&&v.gclk>a.end.at){
              for(const layer of [0,2])check(!pixels(()=>v.skDraw(g,layer)),result+' 공통 그림 '+layer);
            }
          }
          m.result=prev;
        }
        const first=draw(),hits=[];
        check(!!first===(mode!=='off'),'첫 장면');
        const impacts=[];
        if(mode==='full')stopped();
        for(let i=1;i<=62;i++){
          if(mode==='early'&&i===1||mode==='late'&&i===14)u.dead=true;
          if(mode==='move'&&i===14)m.moveTo(u,1,1);
          if(mode==='away'&&i===14)m.moveTo(foe,1,1);
          const dt=mode==='batch'&&i===1?1.75:.05;
          m.t+=dt;m.seqTick(dt);const ev=m.drain();
          if(mode==='clean'&&ev.some(e=>e.last)){foe.st={};ev.push({t:'cleanse',id:foe.id});}
          for(const h of ev){
            if(h.qid===c.qid&&(h.t==='beat'||h.t==='ultPulse')){
              if(mode!=='batch')check(Math.abs(m.t-times[hits.length])<.05001,'판정 시각');
              hits.push([]);
            }
            if(h.t==='hit'&&h.v>0&&h.by===u.id)hits.at(-1).push(h.id);
          }
          v.time=m.t;v.skClock();v.handle(ev);v.skFrame(dt);
          if(i===1&&first&&!a.cut&&mode!=='batch')check((first===draw())===v.calmN,'동작 줄이기');
          if(mode==='full'){
            all();
            // 첫 낙하 때 하늘에서 움직이는 불덩이가 작아지거나 늦게 뜨지 않도록 본다.
            if(!big&&i===6){
              const sky=g.getImageData(0,0,192,40).data;
              let solid=0;for(let j=3;j<sky.length;j+=4)if(sky[j]>220)solid++;
              check(solid>950,'첫 운석과 불꼬리 '+solid);
            }
            // 전용 불길 외에 마지막 운석이 남긴 균열과 각성 때의 화면색도 검사한다.
            if(a.end&&Math.abs(v.gclk-a.end.at-.1)<.001){
              const crack=v.skfx.find(p=>p.k==='crack');
              check(crack&&crack.t>0&&pixels(()=>v.skDraw(g,0)),'충돌 뒤 갈라진 땅');
              if(big)check(pixels(()=>v.skDraw(g,2)),'각성의 여운');
              stopped();
            }else if(i%4===1||ev.length)stopped();
            const hit=a.landed.at(-1);
            if(hit&&Math.abs(v.gclk-hit.at-.1)<.001){
              // 공중의 다음 운석은 빼고 충돌로 벌어진 지면의 폭을 잰다.
              const floor=fx.find(p=>p.k==='oreBasin');
              pixels(()=>X.KINDS[floor.k].draw(g,floor,floor.t/floor.dur,v.time,v));
              const rgba=g.getImageData(0,0,192,152).data;
              let left=192,right=0;
              for(let j=3;j<rgba.length;j+=4)if(rgba[j]>150){
                const x=(j>>2)%192;left=Math.min(left,x);right=Math.max(right,x);
              }
              impacts.push(right-left);
            }
          }
          if(!ev.length)continue;
          check(a.taps.length===hits.length&&a.taps.every((b,j)=>b.hits.join()===hits[j].join()),'명중');
          if(a.cut)check(!a.end&&!draw()&&!v.scenes.length&&!v.ultDim&&!w.cast&&!w.skp,'중단');
          if(!a.end)check(!a.slow.length&&!a.mark.length,'마지막 전');
          else if(mode==='full'){
            check(draw()&&a.end.at===v.gclk&&a.end===a.landed[2],'세 번째 착지');
            if(big){
              const p=v.scenes[0],tail=t=>pixels(()=>p.motion(g,p,t,v));
              check(tail(.21)&&tail(.21)!==tail(.63),'칼 마무리');
              const x=z.x,y=z.y,home=tail(.83);
              z.x=1;z.y=7;
              check(home!==tail(.83),'표식 따라가는 파편');
              const seam=z.seam;z.seam=null;const gone=tail(.83);
              z.x=x;z.y=y;check(gone===tail(.83),'표식 해제 뒤 추적 중단');
              z.seam=seam;
            }
          }
        }
        if(mode==='full')check(impacts.length===3&&impacts[2]>110&&impacts[2]>Math.max(impacts[0],impacts[1]),'세 번째 충돌 폭 '+impacts);
        const cancel=['early','late','move'].includes(mode);
        check(a.cut===cancel&&!v.skSeq[c.qid]&&!v.scenes.length&&!draw(),'종료');
        check(a.landed.length===(cancel?mode==='early'?0:1:3)&&hits.length===a.landed.length*(big?2:1),'세 돌과 칼');
        const count=cancel?0:mode==='clean'||mode==='away'?4:5;
        check(a.slow.length===(mode==='immune'?4:count)&&a.mark.length===(big?count-(mode==='strong'?1:0):0),'둔화와 표식 '+[a.slow.length,a.mark.length]);
        for(const o of foes){
          const r=v.vu[o.id],snare=M.worn(v,r,'snare'),seam=M.worn(v,r,'seam');
          check(!!snare===a.slow.includes(o.id)&&!!seam===a.mark.includes(o.id),'대상별 상태');
          if(snare)check(snare.full===(big?10:8)*(o.role==='boss'?.5:1),'둔화 시간');
          if(seam)check(seam.full===(o.role==='boss'?5:10),'표식 시간');
        }
        if(!cancel&&z.snare){
          const paint=(step=0)=>pixels(()=>M.drawTraces(g,z,v,96,76,'','',step,3));
          z.lunge=z.hit=null;
          const idle=paint();check(idle&&(paint(1)===paint(2))===v.calmN,'걸음');
          z.lunge={t:.5};check((paint()===idle)===v.calmN,'공격');z.lunge=null;
          if(big&&z.seam){
            z.hit={t:.5};check((paint()===idle)===v.calmN,'표식 피격');z.hit=null;
          }
          if(mode==='veil')foe.veil=true;
          else if(mode==='dead')foe.dead=true;
          else if(mode==='win'||mode==='lose')m.result=mode;
          else if(mode==='reset')v.skReset();
          else if(mode==='replace'){for(const k in foe.st)foe.st[k]={...foe.st[k]};}
          else if(mode==='expire'){
            for(let i=0;i<209;i++){
              m.tick(.05);m.drain();
              check(!!M.worn(v,z,'snare')===!!foe.st.slow&&!!M.worn(v,z,'seam')===!!foe.st.mark,'만료 '+i);
            }
          }else{
            delete foe.st.slow;check(!!paint()===a.mark.includes(foe.id),'표식만 유지');
            delete foe.st.mark;
          }
          check(!paint(),'해제');
        }
        n++;
      }
    return [n,X.stat.err,X.stat.over,before===JSON.stringify(D.G.save),peak];
  });
  L.assert(summary.slice(0,4).join()==='84,0,0,true'&&summary[4]<40,'운석과 칼, 상태와 저장 '+summary);
  await require('./skill-replay')(page,shot,L,'nelson',[7,9,13,17,19,22,24,31]);
};
