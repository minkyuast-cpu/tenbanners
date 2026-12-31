// 명품 필살기의 규칙: 박자로 나눠도 겨눔 · 거리 · 효과가 그대로, 설명에 약점이 남는다, 쉬운 말
'use strict';
const D=require('./load')({checkKinds:true}),A=require('node:assert/strict');let n=0;
for(const w of Object.values(D.WI))for(const s of ['','_x']){
  const id='w_'+w.id+s,S=D.SKILLS[id],F=D.SKFX[id];A.ok(/약점: ./.test(S.desc),id+' 약점');A.ok(!/위력|—|–|대장(?!간|장이)/.test(S.desc),id+' 말');A.ok(S.desc.length<=210,id+' 길이 '+S.desc.length);
  if(!F||!F.own)continue;n++;
  if(D.sk2&&D.sk2.HERO[w.id])continue;      // 새로 설계한 영웅은 h_sk2.js 가 본다
  const was=D.skfx.DEFS[id]&&D.skfx.DEFS[id].was;if(!was)continue;
  for(const k of ['tg','rng','len','area','side','n','mp','cd','tick'])A.deepEqual(S[k],was[k],id+' '+k);
  const rest=l=>{let kn=0;const o=l.filter(e=>{if(e.t==='knock')kn+=e.n;return e.t!=='dmg'&&e.t!=='knock';}).map(e=>{const q={...e};delete q.b;return JSON.stringify(q);}).sort();return o.join()+'|'+kn;};
  if(w.id!=='mihawk')A.equal(rest(S.eff),rest(was.eff),id+' 효과');
  const last=S.beats?S.beats.length-1:0;S.eff.forEach(e=>A.ok((e.b||0)<=last,id+' 박자 밖의 효과'));if(S.beats)A.ok(S.beats.every((t,i)=>!i||t>S.beats[i-1])&&S.beats[last]<=2.6,id+' 박자');
}
// 소리 이름이 틀리면 오류 없이 조용하다: 있는 이름만 부른다
const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'../src');
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  if(!/^ultfx/.test(f)&&!src.includes('M.bindCast(')&&!src.includes('M.sprintPath(')&&!src.includes('M.bindBreach(')&&!src.includes('M.bindVolley('))continue;
  for(const m of src.matchAll(/(?:sfx|boom)\(([^()]*)\)/g))
    for(const q of m[1].matchAll(/'([a-zA-Z0-9_]+)'/g))A.ok(D.Audio.has(q[1]),f+' 없는 소리 '+q[1]);
}
console.log('PASS 명품 필살기 '+n+'개');
