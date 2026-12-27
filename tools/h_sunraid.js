// node tools/h_sunraid.js — 한국 시각·장판·피격·공격·기여 추첨과 11단 10인 기준 모의전.
'use strict';
const assert=require('assert').strict, D=require('./load')(), R=D.sunRaid;
const day=86400000, start=Date.parse('2026-12-27T21:00:00+09:00');
const tiles=[];
for(let y=4;y<=13;y++)for(let x=0;x<11;x++) tiles.push({x,y});
const dist=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
function schedule(){
  assert.equal(R.first,start);
  assert.equal(R.length,300000);
  for(let d=0;d<3;d++) {
    const t=start+d*day, s=R.schedule(t);
    assert.equal(s.start,t);
    assert.equal(s.open,t-1800000);
    assert.equal(s.go,t+R.intro);
    assert.equal(s.end,s.go+R.length);
    for(const [ms,mode] of [[s.open-1,'early'],[s.open,'hall'],[t-1,'hall'],[t,'intro'],[s.go-1,'intro'],[s.go,'fight'],[s.end-1,'fight'],[s.end,'over']]) {
      assert.equal(R.schedule(ms).mode,mode);
      assert.equal(R.schedule(ms).d,d);
    }
    assert.equal(R.schedule(t+3*3600000).d,d+1);
  }
}
function hazards(){
  for(const t of tiles) assert(R.inside(t.x,t.y));
  for(const [x,y] of [[0,3],[0,14],[-1,4],[11,13]]) assert(!R.inside(x,y));
  assert.equal(R.hazard(0,0),null);
  assert.equal(R.hazard(0,R.length),null);
  // 마지막 400ms에 새로 시작하면 끝나기 전에 맞을 수 없는 경고다.
  assert.equal(R.hazard(0,R.length-1),null);
  const seen=new Set(), max=Array(6).fill(0);
  // 가로 무늬와 원형 안팎을 모두 돌기까지 날짜와 회차가 정하는 나머지는 11개다.
  for(let d=0;d<11;d++)for(let i=0;;i++) {
    let p=R.pattern(d,i);
    if(p.hit>=R.length)break;
    assert.deepEqual(R.hazard(d,p.hit),p);
    assert(p.hit>p.at && p.hit<p.at+R.period);
    seen.add(p.k+':'+p.phase);
    const safe=tiles.filter(t=>!R.red(p,t)), hot=tiles.filter(t=>R.red(p,t));
    assert(hot.length && safe.length,p.name);
    for(const t of hot) {
      const steps=Math.min(...safe.map(n=>dist(n,t)));
      max[p.k]=Math.max(steps,max[p.k]);
      assert(steps*120+450 < p.hit-p.at,p.name+' '+steps+'칸 회피');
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
  for(const i of [0,1,2,3,4,5,42,45]){
    const hit=R.pattern(0,i), push=[0,3].includes(i%6);
    assert.equal(hit.push,push?2:0);
    for(const t of tiles){
      const v={d:0,hp:2400,tick:i-1,...t};
      R.bounds(v,hit.hit);
      const y=push&&R.red(hit,t)?Math.min(13,t.y+2):t.y;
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
  const st=R.stats({tier:11,atk:1100,hp:2450,rng:[1,1]}),u={d:1,x:5,y:st.reach,hp:st.hp,dmg:0};
  assert.equal(R.strike(u,st,-1,false),0);
  u.y++;
  assert.equal(R.strike(u,st,0,true),0);
  u.y--;
  const light=R.strike(u,st,0,false);
  assert(light>0);
  assert.equal(u.act,R.first+day+R.intro);
  assert.equal(R.strike(u,st,349,true),0);
  const heavy=R.strike(u,st,350,true);
  assert(heavy>2*light);
  assert.equal(R.strike(u,st,st.time-1,false),0);
  u.focus=1;
  assert(R.strike(u,st,st.time,false)>light);
  assert.equal(u.focus,0);
  assert.equal(R.strike(u,st,9749,true),0);
  assert.equal(R.strike(u,st,9750,true),heavy);
  assert.equal(R.strike(u,st,R.length,true),0);
  u.dead=1;
  assert.equal(R.strike(u,st,20000,false),0);
}
function draw(){
  const hi={id:'a',hero:{},d:0,joined:start-100,dmg:Math.floor(R.hp*.75)}, lo={...hi,id:'b',dmg:R.hp-hi.dmg};
  const board=[lo,hi,{...hi,dmg:1},{...hi,id:'c',d:1},{...lo,id:'d',dmg:0},
    {...hi,id:'e',dmg:Infinity},{...hi,id:'f',hero:null},{...hi,id:'g',dmg:R.hp+1}];
  assert.equal(R.draw([hi,{...lo,dmg:lo.dmg-1}],0),null);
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
  assert.equal(R.cleared([{...hi,d:1,dmg:R.hp},hi,lo]).day,0);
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
    const h=D.hallChampRow('h'+i,{name:'시험',cls,tk,L:105,g:3,hp:st.hp,atk:st.atk,mag:st.mag,r0:rng[0],r1:rng[1]});
    assert(h && h.tier===11,tk);
    return R.stats(h);
  });
}
// 사람마다 공격과 강타를 평균 재사용 시간의 1/0.7배 간격으로 누른다.
// 빨간 칸 위에서 실수할 때는 피하지 못하고, 사거리를 벗어나면 폭발 뒤 돌아온다.
function battle(st,pats,mistakes,rng){
  const u={x:Math.floor(rng()*11),y:Math.min(9,st.reach),tick:-1,d:0,hp:st.hp,dmg:0};
  let light=rng()*1800,heavy=rng()*2500,moving=0,returning=0,miss=0,i=0,p=pats[i],alert=false;
  const record=[];
  for(let t=0;t<R.length && !u.dead;t+=50) {
    if(p && t>=p.at && !alert){
      alert=true;
      if(R.red(p,u)) {
        if(miss<mistakes && (p.i>=58 || rng()<(mistakes-miss)/Math.max(1,(62-p.i)*.6))) miss++;
        else {
          const safe=tiles.filter(n=>!R.red(p,n));
          const best=safe.reduce((a,b)=>dist(b,u)<dist(a,u) || dist(b,u)===dist(a,u)&&Math.abs(b.y-st.reach)<Math.abs(a.y-st.reach)?b:a);
          moving=t+450+120*dist(best,u);
          assert(moving<=p.hit);
          u.x=best.x;u.y=best.y;u.dodge=p.i;
        }
      }
    }
    if(p && t>=p.hit){
      R.bounds(u,t);
      if(u.y>st.reach)returning=t+500+(u.y-st.reach)*120;
      p=pats[++i];alert=false;
    }
    if(returning && t>=returning) {u.y=st.reach;returning=0;}
    if(t<moving||returning||t<u.busy)continue;
    const strong=t>=heavy;
    if(!strong&&t<light)continue;
    const hit=R.strike(u,st,t,strong);
    if(!hit)continue;
    record.push([t,hit]);
    const gap=(.8+.4*rng())/.7;
    if(strong)heavy=t+9400*gap;
    else light=t+st.time*gap;
  }
  return {dmg:u.dmg,dead:u.dead||0,miss,record};
}
function balance(){
  let seed=789;
  function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
  const all=roster(),pats=[];
  for(let i=0;R.pattern(0,i).hit<R.length;i++)pats.push(R.pattern(0,i));
  console.log('11단 Lv105 표준 장비',all.length,'종 / 평균 체력',Math.round(all.reduce((a,b)=>a+b.hp,0)/all.length),'공격',Math.round(all.reduce((a,b)=>a+b.power,0)/all.length));
  for(const err of [2,4,6]) {
    const runs=[];
    for(let i=0;i<60;i++){
      const team=Array.from({length:10},()=>battle(all[Math.floor(rng()*all.length)],pats,err+Math.floor(3*rng()),rng));
      let total=0,at=0;
      for(const [t,n] of team.flatMap(u=>u.record).sort((a,b)=>a[0]-b[0])){
        total+=n;
        if(!at && total>=R.hp)at=t;
      }
      runs.push({total,at,dead:team.reduce((a,u)=>a+u.dead,0),miss:team.reduce((a,u)=>a+u.miss,0)});
    }
    const avg=k=>runs.reduce((a,r)=>a+r[k],0)/runs.length;
    const won=runs.filter(r=>r.at);
    console.log('실수',err+'~'+(err+2),'평균 피격',(avg('miss')/10).toFixed(2),'전사',avg('dead').toFixed(2),'총 피해',Math.round(avg('total')),'평균 1인',Math.round(avg('total')/10),'승리',won.length+'/'+runs.length,'평균 격파',Math.round(won.reduce((n,r)=>n+r.at,0)/won.length/1000)||'-','초');
    if(err===4) {
      console.log('10인 피해 10/50/90 분위', ...[6,30,54].map(i=>runs.slice().sort((a,b)=>a.total-b.total)[i].total));
      assert(won.length>=runs.length*.75,'11단 10명이 네 번 정도 피격되어도 대부분 격파');
      assert(won.every(r=>r.at>=R.pattern(0,42).at),'10인 기준 마지막 단계까지 진행');
    }
    if(err===6) assert(won.length<runs.length*.5,'회피를 소홀히 하면 대부분 시간 초과');
  }
}
schedule();hazards();attacks();draw();balance();
console.log('PASS 고대신 토벌');
