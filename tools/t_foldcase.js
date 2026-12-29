// 첫 회복에 동료 셋에게 걸린 보호막과 실제로 약을 받은 두 사람을 따로 센다.
'use strict';
module.exports=async(page,shot,L)=>{
  await require('./ward-heal')(page,L,'doraeng');
  await page.evaluate(()=>{
    const D=DS,M=D.ultMotion,X=D.skfx,cv=document.createElement('canvas'),v=new D.View(cv);
    const check=(ok,msg)=>{if(!ok)throw Error(msg);};
    const g=cv.getContext('2d',{willReadFrequently:true});
    check(!['dr_cat','dr_tools','dr_door','dr_care','wi_guest_doraeng'].some(k=>X.KINDS[k]),'옛 그림이 남음');
    for(const big of [false,true]){
      const key=D.wiUlt('doraeng',big),s=D.skillSample('mon',D.WI.doraeng,key,true),m=s.sim,u=m.byId[m.heroId];
      if(!v.map)v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.sim=m;v.skReset();v.vu={};v.time=0;v.sfx=()=>{};v.onScreen=()=>true;
      v.W=cv.width=240;v.H=cv.height=108;v.cam={x:-32,y:8};v.k=v.spd=v.fxK=1;
      m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));u.face=1;
      const ally=m.live(u.side)[2],caster=v.vu[u.id];
      m.drain();v.skClock();check(s.cast(),'시전');v.handle(m.drain());
      const a=v.skLast[u.id].foldcase,parts=v.skfx.filter(p=>p.a===a);
      check(parts.length===2&&parts.every(p=>p.k==='foldcase'),'한 상자의 앞과 뒤');
      function draw(layer){
        g.clearRect(0,0,v.W,v.H);
        const p=parts.find(o=>o.L===layer);
        X.KINDS[p.k].draw(g,p,p.t/p.dur,v.time,v);
        const pix=g.getImageData(0,0,v.W,v.H).data;
        let x=0,y=0,n=0;
        for(let j=0;j<pix.length;j+=4)if(pix[j+3]){
          x+=j/4%v.W;y+=Math.floor(j/4/v.W);n++;
        }
        return {x:x/n,y:y/n,n};
      }
      function step(d){
        m.t+=d;m.seqTick(d);v.skClock();v.handle(m.drain());v.skFrame(d);
      }
      step(.15);
      // 한 칸을 걷거나 카메라가 움직일 때 반대편으로 튀지 않아야 한다.
      const before=draw(1);
      caster.x+=1;caster.y-=1;
      const after=draw(1);
      check(before.n&&Math.abs(after.x-before.x-16)<1&&Math.abs(after.y-before.y)<=16,'화면 가운데를 건너는 상자');
      caster.x-=1;caster.y+=1;
      const all=draw(0);ally.veil=true;
      check(draw(0).n<all.n,'숨은 아군에게 날아가는 약병');ally.veil=false;
      u.veil=true;check(!draw(0).n&&!draw(1).n,'숨은 주인');u.veil=false;
      if(!big)continue;
      const w=v.vu[ally.id],guard=M.worn(v,w,'vow');
      check(guard&&guard.a===a,'진행 중인 첫 보호막');
      const hp=ally.hp;
      m.hurt(ally,guard.shd.p,null);v.handle(m.drain());
      check(ally.hp===hp&&!M.worn(v,w,'vow'),'치료 도중 깨진 보호막');
      step(.2);step(.2);step(.1);
      check(a.end&&a.beats.length===3&&!M.worn(v,w,'vow')&&M.worn(v,caster,'vow'),'다음 치료에 다시 생기지 않음');
      m.result='win';check(!draw(0).n&&!draw(1).n,'종료와 함께 상자 거두기');
    }
  });
  await require('./skill-replay')(page,shot,L,'doraeng',[5,6,7,8,9,10,11,12,14,16,18,21],(mark,labels)=>{
    if(mark===5)L.assert(labels[0]==='2명 회복'&&labels[1]==='2명 회복 · 3명 보호막','첫 박자와 보호막');
    if(mark===8)L.assert(labels[0]==='2명 회복'&&labels[1]==='2명 회복 · 2회 · 3명 보호막','각성의 두 번째 약병');
    if(mark===10)L.assert(labels[0]==='2명 회복 · 2회'&&!labels[1].includes('3회'),'기본의 마지막 약병');
    if(mark===11)L.assert(labels[1]==='2명 회복 · 3회 · 3명 보호막','각성의 마지막 약병');
  });
};
