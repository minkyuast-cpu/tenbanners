// 깊은 잠 도중 움직여도 이미 받은 보호막은 남는다. 막은 뒤 다른 보호막으로 바뀌면 마무리도 거둔다.
'use strict';
module.exports=async(page,shot,L)=>{
  await require('./ward-heal')(page,L,'grogu');
  const result=await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,id=D.wiUlt('grogu',true),sample=D.skillSample('mon',D.WI.grogu,id,true);
    const m=sample.sim,u=m.byId[m.heroId],cv=document.createElement('canvas'),v=new D.View(cv);
    v.setScene(m,{rows:sample.rows,theme:'grass',seed:61,pois:[],decor:[]});
    v.W=cv.width=176;v.H=cv.height=144;v.k=v.spd=1;v.cam={x:0,y:0};v.sfx=()=>{};
    const g=cv.getContext('2d'),team=m.live(u.side);
    const check=(ok,msg)=>{if(!ok)throw Error(msg);};
    m.drain();v.skClock();check(sample.cast(),'시전');v.handle(m.drain());
    const c=v.skLast[u.id],a=c.cradle,p=v.scenes.find(r=>r.qid===c.qid);
    check(p.cradle===a&&p.motion===M.solo.grogu.draw&&p.draw===M.solo.grogu.scene,'현재 시전과 마무리 연결');
    check(!D.skfx.KINDS.grogu_rock&&!D.skfx.KINDS.wi_scr_grogu,'예전 연출 중복 없음');
    const ally=team[1],other=team[2],ward=o=>M.worn(v,v.vu[o.id],'vow'),shield=ward(ally);
    m.hurt(ally,Math.ceil(shield.shd.p*.4),null);v.handle(m.drain());
    check(ward(ally)===shield&&shield.shd.p<shield.full,'남은 보호량');
    other.buffs.shd={...other.buffs.shd};
    // 납작한 기술 구경에서도 구슬 꼭대기 별이 잘리지 않는지 네 박자 모두 본다.
    const rock=v.skfx.find(f=>f.a===a&&f.k==='cradleRock');
    v.H=104;v.cam.y=20;
    for(let i=1;i<=32;i++){
      m.t=i*.05;m.seqTick(.05);v.skClock();v.handle(m.drain());v.skFrame(.05);
      g.clearRect(0,0,176,144);g.save();g.translate(0,-v.cam.y);
      D.skfx.KINDS[rock.k].draw(g,rock,rock.t/rock.dur,v.time,v);g.restore();
      check(!g.getImageData(0,0,176,1).data.some(x=>x),'구슬 위쪽 여백 '+i);
    }
    check(a.end&&a.beats.length===4&&a.party.length===3,'네 번의 회복');
    check(a.beats.every((b,i)=>Math.abs(b.at-M.beatTimes(c.S)[i])<.051),'네 박자의 실제 시각');
    function tail(){
      g.clearRect(0,0,176,144);p.motion(g,p,.48,v);
      return g.getImageData(0,0,176,144).data.reduce((s,x,i)=>s+(i%4===3?x:0),0);
    }
    check(tail()>0&&!ward(other)&&ward(ally)===shield,'이전 가호에만 남는 조각');
    m.hurt(ally,shield.shd.p,null);m.hurt(u,ward(u).shd.p,null);v.handle(m.drain());
    check(!ward(u)&&!ward(ally)&&!tail(),'깨진 두 보호막과 바뀐 보호막에는 조각이 없음');
    return [D.skfx.stat.err,a.beats.length];
  });
  L.assert(result.join()==='0,4','다른 보호막과 구슬을 구별');
  await require('./skill-replay')(page,shot,L,'grogu',[5,7,10,13,16,20,24,29,33],(t,labels)=>{
    if(t===5)L.assert(labels.every(s=>s==='2명 회복 · 3명 보호막'),'첫 박자에 모두 보호');
    if(t===13)L.assert(labels.every(s=>s.includes('2회')),'두 번째 회복');
    if(t===16)L.assert(labels[0].includes('2회')&&labels[1].includes('3회'),'각성의 세 번째 회복');
    if(t===20)L.assert(labels[1]==='2명 회복 · 4회 · 3명 보호막','각성의 마지막 회복');
  });
};
