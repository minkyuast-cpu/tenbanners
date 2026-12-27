// node tools/h_sunraid.js — 한국 시각·장판·피격·공격·기여 추첨과 11단 10인 기준 모의전.
'use strict';
const assert=require('assert').strict, D=require('./load')(), R=D.sunRaid;
const day=86400000, start=Date.parse('2026-12-27T22:00:00+09:00');
const tiles=[];
for(let y=4;y<=13;y++)for(let x=0;x<11;x++) tiles.push({x,y});
const dist=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
function schedule(){
  assert.equal(R.first,start);
  assert.equal(R.length+R.intro,1800000);assert.equal(R.retryMs,300000);
  for(let d=0;d<3;d++) {
    const t=start+d*day, s=R.schedule(t);
    assert.equal(s.start,t);
    assert.equal(s.open,t-1800000);
    assert.equal(s.go,t+R.intro);
    assert.equal(s.end,s.go+R.length);assert.equal(s.end,t+1800000);
    for(const [ms,mode] of [[t-3600000,'early'],[s.open-1,'early'],[s.open,'hall'],[t-1,'hall'],[t,'intro'],[s.go-1,'intro'],[s.go,'fight'],[s.end-1,'fight'],[s.end,'over']]) {
      assert.equal(R.schedule(ms).mode,mode);
      assert.equal(R.schedule(ms).d,d);
    }
    const midnight=t+2*3600000;
    assert.equal(R.schedule(midnight-1).d,d);
    assert.equal(R.schedule(midnight).d,d+1);
    assert.equal(R.schedule(midnight).mode,'early');
  }
}
function hazards(){
  for(const t of tiles) assert(R.inside(t.x,t.y));
  for(const [x,y] of [[0,3],[0,14],[-1,4],[11,13]]) assert(!R.inside(x,y));
  assert.equal(R.hazard(0,0),null);
  assert.equal(R.hazard(0,R.length),null);
  // 마지막 순간에 새로 시작하면 끝나기 전에 맞을 수 없는 경고다.
  const last=R.hazard(0,R.length-1);assert(!last||last.hit<R.length);
  const seen=new Set(), max=Array(6).fill(0);
  // 가로 무늬와 원형 안팎을 모두 돌기까지 날짜와 회차가 정하는 나머지는 11개다.
  for(let d=0;d<11;d++)for(let i=0;;i++) {
    let p=R.pattern(d,i);
    if(p.hit>=R.length)break;
    assert.deepEqual(R.hazard(d,p.hit),p);
    assert.equal(R.hazard(d,p.at-1)?.i??-1,i-1);
    assert.equal(R.hazard(d,p.at).i,i);
    if(p.k===5){
      const a=R.pattern(d,i-1),b=R.bossAt(d,p.at-280);
      assert.equal(p.at-a.hit,1080);
      assert.equal(a.across,p.across);
      assert.equal(R.pattern(d,i+6).across,!p.across);
      assert(b.leap>.99&&b.x>Math.min(a.origin.x,p.origin.x)&&b.x<Math.max(a.origin.x,p.origin.x));
      // 일식의 길은 반드시 불타고, 근접 챔프가 두 칸 안에 다시 공격할 자리도 있다.
      const way=tiles.filter(t=>!R.red(a,t));
      assert(way.every(t=>R.red(p,t)));
      assert(way.some(t=>R.inRange(t,a.origin,4)&&tiles.some(v=>
        dist(t,v)<=2&&!R.red(p,v)&&R.inRange(v,p.origin,4))));
      const fighter={...way[0],d,hp:2500,tick:i-2};
      assert.deepEqual(R.bounds(fighter,p.hit-1),[]);
      assert.equal(fighter.tick,i-1);
      assert.equal(R.bounds(fighter,p.hit).length,1);
      assert.deepEqual(R.bounds(fighter,p.hit+1),[]);
    }
    assert(p.hit>p.at && p.hit<p.at+R.period);
    seen.add(p.k+':'+p.phase);
    const back=R.spawn(d,p.hit-5);
    assert(!R.red(p,back)&&back.tick===i-1&&R.inRange(back,p.origin,4));
    assert.equal(R.spawn(d,p.hit).tick,i);
    const safe=tiles.filter(t=>!R.red(p,t)), hot=tiles.filter(t=>R.red(p,t));
    assert(hot.length && safe.length,p.name);
    for(const t of hot) {
      const steps=Math.min(...safe.map(n=>dist(n,t)));
      max[p.k]=Math.max(steps,max[p.k]);
      assert(steps*230+450 < p.hit-p.at,p.name+' '+steps+'칸 회피');
    }
  }
  assert.equal(seen.size,18);
  console.log('패턴별 최장 대각 이동',max.join('/'),'칸');
  const p=R.pattern(0,0), bad=tiles.find(t=>R.red(p,t)), good=tiles.find(t=>!R.red(p,t));
  const u={d:0,hp:2400,tick:-1,focus:1,...bad};
  assert.deepEqual(R.bounds(u,p.hit-1),[]);
  assert.equal(R.bounds(u,p.hit)[0].hurt,508);
  assert.equal(u.hp,1892);
  assert.equal(u.y,bad.y+2);
  for(const i of [0,1,2,3,4,5,66,69,180,183]){
    const hit=R.pattern(0,i), push=[0,3].includes(i%6);
    assert.equal(hit.push,push?2:0);
    for(const ms of [hit.at,hit.hit-1,hit.hit]){
      const b=R.bossAt(0,ms);assert.equal(b.x,hit.origin.x);assert.equal(b.y,hit.origin.y);
    }
    for(const t of tiles){
      const v={d:0,hp:2400,tick:i-1,...t};
      R.bounds(v,hit.hit);
      const outward=hit.k===3;
      const dx=outward?Math.sign(t.x-hit.origin.x):0;
      const dy=outward&&(dx||t.y!==hit.origin.y)?Math.sign(t.y-hit.origin.y):1;
      const n=push&&R.red(hit,t)?2:0;
      const y=Math.min(13,Math.max(4,t.y+n*dy));
      assert.equal(v.x,Math.min(10,Math.max(0,t.x+n*dx)));
      assert.equal(v.y,y);
      assert.deepEqual(R.bounds(v,hit.hit+1),[]);
      assert.equal(v.y,y);
    }
  }
  assert.equal(u.focus,0);
  assert.deepEqual(R.bounds(u,p.hit+1),[]);
  const dodge={d:0,hp:2400,tick:-1,dodge:0,...good};
  assert(R.bounds(dodge,p.hit)[0].evade);
  assert.equal(dodge.focus,1);
  assert.equal(dodge.hp,2400);
  assert.deepEqual(R.bounds(dodge,p.hit),[]);
  const afk={d:0,hp:2500,tick:-1,...bad};
  R.bounds(afk,R.length+1000);
  assert.equal(afk.dead,1);
  assert.equal(afk.hp,0);
  assert.deepEqual(R.bounds(afk,R.length+2000),[]);
}
function attacks(){
  const hero=R.demo(),st=R.stats(hero);
  const u={hero,d:1,x:5,y:9,hp:st.hp,dmg:0,tick:-1},play=R.combat(u,start+day+R.intro,false);
  assert.equal(play.ids[1],D.ASC[hero.tk].sk);
  assert.equal(play.ids.at(-1),hero.ult);
  assert(!play.use(0,-1));
  // 성광돌파는 평타 밖도 겨눈다. 평타로 닿지 않는 칸, 기술로도 닿지 않는 칸과 경계를 각각 확인한다.
  const reach=play.state(1,0).radius;
  assert(reach>st.radius&&reach<=8);
  assert(!play.use(0,0));assert(play.state(1,0).ready);
  u.y=4+reach+1;assert(!play.use(1,0));
  u.y--;assert(play.state(1,0).ready);
  u.y=8;
  assert(play.use(0,0));assert(play.me.gauge<100);
  assert(u.dmg>0);assert.equal(u.act,start+day+R.intro);
  assert(!play.use(1,349));
  assert(!play.use(play.ids.length-1,1200));
  play.hurt(508,R.pattern(1,0));
  const hp=u.hp;
  u.focus=1;assert(play.use(1,4700));play.advance(5900);
  assert(play.me.mp<hero.mp);assert(u.hp>hp);
  assert.equal(u.kind,3);assert.equal(u.focus,0);
  assert(!play.use(1,6000));
  const save=play.pack(),again=R.combat({...u,fight:save},start+day+R.intro,false);
  assert.deepEqual(again.pack(),save);assert(!again.use(1,6100));
  play.advance(27000);
  assert(play.use(play.ids.length-1,27000));play.advance(29300);
  assert(play.me.uc<100);assert(!play.use(1,R.length));
  u.dead=1;assert(!play.use(0,30000));
}
function draw(){
  const hi={id:'a',hero:{},d:0,joined:start-100,dmg:Math.floor(R.hp*.75)}, lo={...hi,id:'b',dmg:R.hp-hi.dmg};
  const board=[lo,hi,{...hi,dmg:1},{...hi,id:'c',d:1},{...lo,id:'d',dmg:0},
    {...hi,id:'e',dmg:Infinity},{...hi,id:'f',hero:null},{...hi,id:'g',dmg:R.hp+1}];
  assert.equal(R.maxHp(0),4250000);
  for(const d of [1,2,365]){
    assert.equal(R.maxHp(d),637500);
    const team=[{...hi,d,dmg:470000},{...lo,d,dmg:167499}];
    assert.equal(R.draw(team,d),null);
    team[1].dmg++;
    assert.equal(R.draw(team,d).sum,637500);
    assert.equal(R.draw(team,d).parts[0].end,470000/637500);
    assert.equal(R.contrib([{...hi,d,dmg:637501}],d).sum,0);
  }
  const base=R.boltBase, left=Math.round(R.hp/20);
  assert.equal(R.bossLife(0,base),left);
  assert.equal(R.bossLife(0,base+17),left-17);
  assert.equal(R.bossLife(1,base),637500-base);
  assert.equal(R.bossLife(null,base),637500-base);
  const before={...hi,dmg:base}, last={...lo,dmg:left};
  assert.equal(R.draw([before,before,{...last,dmg:left-1}],0),null);
  const clear=R.draw([last,before,before],0);
  assert.equal(clear.sum,base+left);
  assert.equal(clear.parts.length,2);
  assert.equal(clear.parts[0].end,base/(base+left));
  assert.equal(R.draw([before,last],0).winner.id,clear.winner.id);
  assert.equal(R.returnAt(1,123456),123456);
  const win=R.draw(board,0);
  assert.equal(win.sum,R.hp);
  assert.equal(win.parts.length,2);
  assert.equal(win.parts[0].start,0);
  assert.equal(win.parts[0].end,hi.dmg/R.hp);
  assert.equal(win.parts[1].end,1);
  assert.equal(win.winner.id,R.draw(board.slice().reverse(),0).winner.id);
  assert.equal(win.parts.filter(p=>win.target>p.start && win.target<p.end).length,1);
  assert.equal(win.parts[win.index].row.id,win.winner.id);
  assert.equal(R.draw([hi,{...lo,claimed:1}],0).winner.id,'b');
  const support={...lo,id:'support',dmg:0,at:start+12000};
  const joined=R.draw([{...hi,offDraw:true},lo,support,{...support,id:'lobby',at:start-1}],0);
  assert.equal(joined.sum,R.hp);
  assert.equal(joined.parts.length,1);
  assert.equal(joined.parts[0].end,1);
  assert.equal(joined.winner.id,lo.id);
  assert.equal(joined.list.length,3);
  assert.equal(R.draw([{...hi,offDraw:true,dmg:R.hp}],0).winner,null);
  assert.equal(R.draw([{...lo,paid:true},hi],0).winner.id,win.winner.id);
  assert.equal(R.cleared([{...hi,d:1,dmg:R.maxHp(1)},hi,lo]).day,0);
  let n=0;
  for(let i=0;i<3000;i++) if(R.draw([{...hi,joined:start-i},lo],0).winner.id==='a') n++;
  assert(Math.abs(n/3000-.75)<.035);
  console.log('75% 기여자 당첨률', (100*n/3000).toFixed(2)+'%');
}
function roster(){
  return Object.keys(D.ASC).map((tk,i)=>{
    const cls=D.CLASSES[D.ascCls(tk)].role[0], ch={id:i+1,cls,L:105,tk};
    D.stdGear(ch,11);
    const st=D.charStats(ch),rng=D.cmdSpec(ch,true).rng;
    const h=D.hallChampRow('h'+i,{name:'시험',cls,tk,L:105,g:3,hp:st.hp,atk:st.atk,mag:st.mag,mp:st.mp,spd:Math.round(st.spd*100),sk:D.charSkills(ch).join(','),r0:rng[0],r1:rng[1]});
    assert(h && h.tier===11,tk);
    return {...R.stats(h),hero:h};
  });
}
// 행동력·마나·재사용에 따라 평타, 초월 기술, 필살기를 섞어서 누른다.
// 빨간 칸 위에서 실수할 때는 피하지 못하고, 사거리를 벗어나면 폭발 뒤 돌아온다.
function battle(st,pats,mistakes,rng){
  const u={hero:st.hero,x:3+Math.floor(rng()*5),y:7,tick:-1,d:0,hp:st.hp,dmg:0};
  let play=R.combat(u,start+R.intro,false),dead=0;
  let next=rng()*1800,miss=0,i=0,p=pats[i],alert=false,target=null,moveAt=0;
  const record=[];
  for(let t=0;t<R.length;t+=50) {
    if(u.dead){
      dead++;
      t=u.fell+R.retryMs+1500;
      if(t>=R.length)break;
      Object.assign(u,R.spawn(0,t),{hp:st.hp,dead:0,returned:t,dodge:-1,busy:0});
      play=R.combat(u,start+R.intro,false);target=null;alert=false;next=t+550;
      i=u.tick+1;p=pats[i];
    }
    if(p && t>=p.at && !alert){
      alert=true;
      if(R.red(p,u)) {
        target=null;
        if(rng()>=mistakes/34){
          const safe=tiles.filter(n=>!R.red(p,n)&&R.inRange(n,p.origin,st.radius));
          const score=n=>dist(n,u)*10+dist(n,p.origin);
          target=safe.reduce((a,b)=>score(b)<score(a)?b:a);
          moveAt=t+450;
        }
      }
    }
    if(p && t>=p.hit){
      const ev=R.bounds(u,t,play);
      if(ev.some(e=>e.hurt!=null)){miss++;target=null;}
      p=pats[++i];alert=false;
    }
    if(!alert&&!target&&!R.inRange(u,R.bossAt(0,t),st.radius)){
      const pos=R.bossAt(0,t);
      target={x:Math.round(pos.x),y:Math.round(pos.y)+2};moveAt=t+300;
    }
    if(target&&t>=moveAt){
      if(play.step(target.x,target.y,t)&&alert)u.dodge=p.i;
      if(u.x===target.x&&u.y===target.y)target=null;
    }
    if(t<next)continue;
    play.advance(t);
    if(!target){
      const ult=play.ids.length-1;
      const choice=play.state(ult,t).ready?ult:play.state(1,t).ready?1:0;
      if(play.use(choice,t))next=t+1200+rng()*1100;
      else next=t+300;
    }
    const delta=u.dmg-(u.prev||0);u.prev=u.dmg;
    if(delta)record.push([t,delta]);
    assert(u.dmg<=R.limit(t));
  }
  return {dmg:u.dmg,dead,miss,record};
}
function balance(){
  let seed=789;
  function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
  const all=roster(),pats=[];
  for(let i=0;R.pattern(0,i).hit<R.length;i++)pats.push(R.pattern(0,i));
  console.log('11단 Lv105 표준 장비',all.length,'종 / 평균 체력',Math.round(all.reduce((a,b)=>a+b.hp,0)/all.length),'공격',Math.round(all.reduce((a,b)=>a+b.power,0)/all.length));
  // 각 난도에서 같은 조합으로 싸운다. 사망 뒤에는 전당의 재입장 대기 시간까지 포함한다.
  const groups=Array.from({length:20},()=>Array.from({length:10},()=>[all[Math.floor(rng()*all.length)],Math.floor(3*rng()),Math.floor(1e8*rng())]));
  let better=groups.length+1;
  for(const err of [2,4,7]) {
    const runs=[];
    for(let i=0;i<20;i++){
      const team=groups[i].map(([hero,extra,roll])=>{seed=roll;return battle(hero,pats,err+extra,rng);});
      let total=0,at=0,nextAt=0;
      for(const [t,n] of team.flatMap(u=>u.record).sort((a,b)=>a[0]-b[0])){
        total+=n;
        if(!at && total>=R.hp)at=t;
        if(!nextAt && total>=R.maxHp(1))nextAt=t;
      }
      runs.push({total,at,nextAt,dead:team.reduce((a,u)=>a+u.dead,0),miss:team.reduce((a,u)=>a+u.miss,0)});
    }
    const avg=k=>runs.reduce((a,r)=>a+r[k],0)/runs.length;
    const won=runs.filter(r=>r.at);
    assert(won.length<better,'같은 팀이면 회피가 좋을수록 더 자주 격파한다');better=won.length;
    console.log('교전 중 5분당 예상 실수',err+'~'+(err+2),'평균 피격',(avg('miss')/10).toFixed(2),'전사',avg('dead').toFixed(2),'총 피해',Math.round(avg('total')),'평균 1인',Math.round(avg('total')/10),'승리',won.length+'/'+runs.length,'평균 격파',Math.round(won.reduce((n,r)=>n+r.at,0)/won.length/1000)||'-','초');
    if(err===2) assert(won.length>=runs.length*.75,'잘 피하는 11단 10명은 안정적으로 격파');
    if(err===4) {
      console.log('같은 기록에서 다음 토벌의 체력까지 걸린 초 10/50/90 분위', ...[2,10,18].map(i=>runs.map(r=>r.nextAt/1000).sort((a,b)=>a-b)[i]));
      console.log('10인 피해 10/50/90 분위', ...[2,10,18].map(i=>runs.slice().sort((a,b)=>a.total-b.total)[i].total));
      assert(won.length>=runs.length*.35&&won.length<=runs.length*.70,'중간 숙련도 10인은 성공과 시간 초과 모두 가능');
      assert(won.every(r=>r.at>=R.pattern(0,180).at),'10인 기준 마지막 단계까지 진행');
    }
    if(err===7) assert(won.length<runs.length*.5,'회피를 소홀히 하면 대부분 시간 초과');
  }
}
schedule();hazards();attacks();draw();balance();
console.log('PASS 고대신 토벌');
