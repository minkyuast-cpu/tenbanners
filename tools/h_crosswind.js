// 게임의 모든 칸 지정 공격에 대해 사거리 안의 모든 중심을 직접 대조한다.
// 서로 다른 배치에서도 큰 몸은 한 번, 숨은 적은 빼고, 조준이 전장이나 난수를 건드리지 않아야 한다.
'use strict';
const DS=require('./load.js')(), A=require('node:assert/strict');
let seed=5371, tested=0;
function roll(n) { seed=(Math.imul(seed,1664525)+1013904223)>>>0; return Math.floor(seed/4294967296*n); }
function field() {
  const s=Object.assign(Object.create(DS.Sim.prototype),{w:13,h:12,units:[],byId:{},occ:[]});
  s.rand=()=>A.fail('조준 중 난수');
  for (let i=0;i<18;i++) {
    const size=i===1||i===5?2:1;
    const v={id:'t'+i,side:i?'enemy':'ally',fw:size,fh:size,role:i===1?'boss':'mon',aggro:i%5!==0,veil:i===6};
    do {
      v.x=roll(s.w-size+1); v.y=roll(s.h-size+1);
    } while (s.units.some(o=>DS.fpDist(v,o)===0));
    s.units.push(v); s.byId[v.id]=v; s.place(v);
  }
  return s;
}
const skills=Object.values(DS.SKILLS).filter(S=>DS.windSkill({side:'ally'},S));
A(skills.length>0);
for (let i=0;i<30;i++) {
  const s=field(),u=s.units[0], state=JSON.stringify(s);
  // 같은 모양과 사거리의 기술은 정답을 같이 써도 되지만, 실제 조준은 기술마다 다시 검사한다.
  const tables=new Map();
  for (const S of skills) {
    const key=JSON.stringify([S.area,S.rng,S.r0,S.mercOnly]);
    if (!tables.has(key)) {
      const table={};
      for (let x=0;x<s.w;x++) for (let y=0;y<s.h;y++) {
        const d=Math.abs(u.x-x)+Math.abs(u.y-y);
        if (d<S.rng[0]||d>S.rng[1]) continue;
        const vs=s.victims(u,S,s.areaTiles(u,S,x,y));
        for (const v of vs) {
          const safe=!v.aggro || vs.every(o=>o.aggro);
          const score=(safe?s.units.length:0)+vs.length;
          table[v.id]=Math.max(table[v.id]||0,score);
        }
      }
      tables.set(key,table);
    }
    for (const v of s.units.slice(1)) {
      const a=DS.windPlan(s,u,S,v), best=tables.get(key)[v.id];
      tested++;
      A.equal(!!a,!!best,S.name);
      if (!a) continue;
      const d=DS.fpTile(a.x,a.y,u), hits=s.victims(u,S,s.areaTiles(u,S,a.x,a.y));
      A(d>=S.rng[0] && d<=S.rng[1] && hits.includes(v),S.name);
      A.deepEqual(a.ids,hits.map(o=>o.id));
      A.equal(a.ids.length,new Set(a.ids).size);
      A.equal(best,(!v.aggro||hits.every(o=>o.aggro)?s.units.length:0)+hits.length,S.name);
      A.deepEqual(a,DS.windPlan(s,u,S,v));
    }
  }
  A.equal(JSON.stringify(s),state);
}
console.log('PASS',skills.length,'기술',tested,'조준');
