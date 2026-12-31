// 뉴턴. 끌림과 낙하 사이에 시전이 끊기거나 대상이 바뀌면, 화면은 실제 사건만 따라야 한다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.newGame(p,{cls:'mag',hero:'newton'});await L.closeAll(p);
  const report=await p.evaluate(()=>{
    const D=DS,save=JSON.stringify(D.G.save),cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const frames=new Set();
    let count=0,stops=0,books=0;
    function run(aw,mode,right){
      const id=D.wiUlt('newton',aw),inherit=mode.startsWith('inherit'),key=inherit?D.ascUltSk(id):id;
      const w=D.WI.newton,s=D.skillSample(w.cls,w,key,true),m=s.sim,u=m.byId[m.heroId],v=new D.View(cv);
      function check(x,msg){if(!x)throw Error([key,mode,right,msg].join(' '));}
      if(inherit)check(D.SKILLS[key].asx===id&&!D.SKILLS[key].ult,'11단 계승');
      const cancel=mode.endsWith('cancel'),simple=mode.endsWith('lite');
      if(right)m.units.forEach(o=>o.side=o.side==='ally'?'enemy':'ally');
      const foes=m.live(right?'ally':'enemy');
      v.setScene(m,{rows:s.rows,theme:'grass',seed:43,pois:[],decor:[]});
      v.W=cv.width=224;v.H=cv.height=152;v.cam={x:0,y:0};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};
      v.lite=mode==='auto'||simple;v.lowFx=mode==='auto';v.calmN=mode==='calm';v.fxK=simple?.55:1;
      foes.forEach(a=>{a.gauge=mode==='empty'?0:90;if(mode==='boss')a.role='boss';});
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
      m.drain();v.skClock();check(s.cast(),'첫 시전');
      const start=m.drain(),qid=start.find(e=>e.t==='skill'&&e.sk===key).qid;
      v.handle(start);const a=v.skSeq[qid].gravity;
      check(a.big===aw&&a.span===.8&&!a.hit&&!a.cut&&!a.spent.length,'첫 박자');
      check(a.paths.length===start.filter(e=>e.t==='knock'&&e.pull).length&&a.paths.length===(mode==='boss'?0:2),'끌려온 길 '+a.paths.length);
      // 같은 프레임에 이어진 다른 공격의 당김은 물려받지 않는다.
      const pathCount=a.paths.length;
      for(const t of ['beat','ultPulse','skill','seqEnd','zoneTick','atk']){
        const c=v.skSeq[qid];
        c.readBeat(c,[{}, {t}, {t:'knock',pull:true,id:foes[0].id,x:0,y:0}],0);
        check(a.paths.length===pathCount,'다음 동작과 구분 '+t);
      }
      const apple={};
      // 바닥 그림과 떨어지는 사과를 함께 그린다. 시계를 움직이지 않고 승리와 패배를 각각 적용한다.
      const draw=(i)=>{
        const pieces=v.skfx.filter(f=>f.a===a);
        function paint(){
          g.clearRect(0,0,v.W,v.H);
          for(const f of pieces)D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,112,80);
          check(pieces.length===2&&g.globalAlpha===1&&g.getTransform().isIdentity,'그림 복구');
          return g.getImageData(0,0,v.W,v.H).data;
        }
        const pixels=paint();
        check(pixels.some(x=>x)!==a.cut,'그림과 중단');
        if(mode==='full'&&!right&&[3,7,12,17,22,26].includes(i))frames.add(cv.toDataURL());
        if(a.cut)return;
        // 껍질의 붉은 부분만 재서, 착지 때 폭이 늘고 통째로 튀어 오른 다음 갈라지는지 확인한다.
        let l=v.W,r=0,t=v.H,b=0,center=false;
        for(let j=0;j<pixels.length;j+=4){
          if(pixels[j+3]<100||pixels[j]<180||pixels[j+1]>80||pixels[j+2]>105)continue;
          const x=(j/4)%v.W,y=Math.floor(j/4/v.W);
          l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
          if(Math.abs(x-112)<4)center=true;
        }
        check(r>l,'사과가 보여야 함 '+i);
        apple[i]={w:r-l,h:b-t,x:(r+l)/2,y:(t+b)/2,center};
        if(i===3||i===20||i===29){
          const result=m.result;
          for(const state of ['win','lose']){
            m.result=state;check(!paint().some(x=>x),state+' 뒤 그림 '+i);stops++;
          }
          m.result=result;
        }
      };
      function book(){
        g.clearRect(0,0,v.W,v.H);
        D.ultMotion.draw(v,g,1);
        return g.getImageData(0,0,v.W,v.H).data.some(x=>x);
      }
      let hit=start.filter(e=>e.t==='hit'&&e.by===u.id).length;
      check(hit===5,'첫 타격');
      for(let i=1;i<=56;i++){
        if(cancel&&i===5)u.dead=true;
        m.t=i/25;m.seqTick(.04);const ev=m.drain();
        v.time=m.t;v.skClock();v.handle(ev);v.skFrame(.04);
        for(const e of ev){
          if(e.t==='beat'&&e.qid===qid&&e.last){
            check(i===20&&a.hit&&!a.cut,'낙하 시점');
            const used=ev.filter(o=>o.t==='gauge'&&o.by===u.id&&o.v<0);
            check(used.every(o=>o.v===Math.round((aw?-35:-20)/(mode==='boss'?2:1))),'실제 감소량');
            check(used.length===(mode==='empty'?0:5)&&used.map(o=>o.id).join()===a.spent.join(),'게이지 감소');
          }
          if(e.t==='hit'&&e.by===u.id)hit++;
        }
        check(a.hit===(!cancel&&i>=20)&&a.cut===(cancel&&i>=5),'타격 동기화');
        if(a.cut)check(!v.ultDim&&!v.vu[u.id].cast,'중단 뒤 자세와 조명');
        if([3,7,12,15,17,19,20,22,24,26,29,32].includes(i))draw(i);
        if(i===24||i===40){
          const opened=i===40&&aw&&!cancel&&!v.calmN&&!v.lite;
          check(book()===opened,'각성의 책과 컴퍼스 '+i);
          if(opened){
            const result=m.result;
            for(const state of ['win','lose']){
              m.result=state;check(!book(),state+' 뒤 남은 책');books++;
            }
            m.result=result;
          }
        }
      }
      if(!cancel){
        if(v.calmN){
          check(JSON.stringify(apple[3])===JSON.stringify(apple[19])&&JSON.stringify(apple[20])===JSON.stringify(apple[29]),'동작 줄이기');
        }else{
          check([12,15,19].every(i=>Math.abs(apple[i].x-112)<3),'표적 위 수직 낙하');
          check(apple[15].y>apple[12].y&&apple[19].y-apple[15].y>apple[15].y-apple[12].y,'가속 낙하');
          check(apple[20].w>apple[19].w&&apple[20].h<apple[19].h&&apple[20].center,'착지');
          check(apple[24].center&&apple[24].y<apple[20].y-10&&apple[24].h>apple[20].h,'온 사과의 반동');
          check(!apple[29].center&&apple[29].w>apple[20].w,'갈라진 두 쪽');
        }
      }
      check(hit===(cancel?5:10)&&!v.skSeq[qid]&&!v.scenes.length&&!v.skfx.some(f=>f.a===a),'타격과 끝동작 정리');count++;
    }
    for(const aw of [false,true])for(const mode of ['full','auto','lite','calm','boss','empty','cancel','inherit','inherit-lite','inherit-cancel'])
      for(const right of [false,true])run(aw,mode,right);
    return [count,stops,books,frames.size,D.skfx.stat.err,D.skfx.stat.over,save===JSON.stringify(D.G.save)];
  });
  L.assert(report.join()==='40,208,16,12,0,0,true','낙하와 반동, 승패와 중단, 보스, 게이지, 계승과 저장 '+report);
  await p.evaluate(()=>{DS.skillPair('newton');document.querySelector('.sg-pair [data-hold]').click();});
  let last=0;
  for(const mark of [5,7,10,13,15,16,19,22]){
    const q=await p.evaluate(n=>{
      const box=document.querySelector('.sg-pair'),step=box.querySelector('[data-step]');
      for(let i=0;i<n;i++)step.click();
      return {fit:box.scrollWidth<=box.clientWidth+1,labels:[...box.querySelectorAll('small')].map(e=>e.innerText)};
    },mark-last);
    last=mark;L.assert(q.fit,'화면 안 '+mark);
    if(mark===16)L.assert(q.labels.length===2&&q.labels.every(t=>t.includes('2타')&&t.includes('2명 끌어당김')),'끌림과 낙하');
    await shot('gravity-'+mark);
  }
};
